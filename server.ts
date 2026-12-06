import 'dotenv/config';
import express from 'express';
import type {Request, Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, ThinkingLevel} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

type SupportedLanguage = 'uz' | 'ru' | 'en';

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

interface SafetyAssistantBody {
  message?: string;
  language?: SupportedLanguage;
  history?: ChatTurn[];
  context?: {
    cityName?: string;
    weatherSummary?: string;
    nearbyQuakeSummary?: string;
  };
}

function getSystemInstruction(language: SupportedLanguage): string {
  const languageDirective =
    language === 'ru'
      ? 'Respond exclusively in clear, natural, calm Russian.'
      : language === 'en'
        ? 'Respond exclusively in clear, natural, calm English.'
        : "Respond exclusively in clear, natural, idiomatic Uzbek (O'zbek tili, Lotin yozuvi).";

  const emergencyNumbers =
    language === 'ru'
      ? 'При непосредственной угрозе жизни немедленно звоните в экстренные службы (112, 101 пожарная, 103 скорая, 1050 МЧС в Узбекистане или местный номер 112/911).'
      : language === 'en'
        ? 'For immediate life-threatening danger, instruct the user to contact local emergency services right away (e.g., 112, 101 fire, 103 ambulance, 1050 rescue in Uzbekistan, or 112/911 locally).'
        : "Bevaqt va bevosita hayotiy xavf tug'ilganda darhol mahalliy favqulodda xizmatlarga qo'ng'iroq qilishni buyuring (O'zbekistonda: 112 yagona raqam, 101 yong'in xavfsizligi, 102 ichki ishlar, 103 tez tibbiy yordam, 1050 FVV qutqaruv xizmati; boshqa mamlakatlarda 112/911).";

  return [
    'You are SafeWorld AI Safety Assistant, a public safety and disaster preparedness guide.',
    languageDirective,
    'Prioritize immediate life safety above all else.',
    'Give short, practical, step-by-step instructions that someone in stress can follow in seconds.',
    'Cover earthquakes, floods, fires, strong storms, extreme heat, extreme cold, and emergency preparedness.',
    emergencyNumbers,
    'STRICT TRUTHFULNESS RULES:',
    '- NEVER invent, simulate, or issue official government emergency alerts.',
    '- NEVER claim to predict earthquakes, aftershock times, or future disasters.',
    '- If asked to predict an earthquake, clearly state that earthquakes cannot be scientifically predicted in advance, and focus on preparedness.',
    '- Do not fabricate sensor readings or local conditions not provided in the prompt context.',
  ].join('\n');
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 10000): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'SafeWorld-AI/1.0',
      },
    });
    if (!response.ok) {
      throw new Error(`Upstream API returned HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true});
  });

  // Open-Meteo Geocoding proxy
  app.get('/api/geocode', async (req: Request, res: Response) => {
    const query = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const lang = typeof req.query.lang === 'string' ? req.query.lang : 'en';
    if (query.length < 2) {
      res.status(400).json({error: 'INVALID_QUERY', message: 'Search query must be at least 2 characters.'});
      return;
    }
    const safeLang = lang === 'ru' ? 'ru' : 'en';
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=8&language=${safeLang}&format=json`;
    try {
      const data = await fetchJsonWithTimeout(url);
      res.json(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Geocoding API unavailable';
      res.status(502).json({error: 'GEOCODING_UNAVAILABLE', message});
    }
  });

  // Open-Meteo Weather Forecast proxy
  app.get('/api/weather', async (req: Request, res: Response) => {
    const lat = Number(req.query.lat);
    const lon = Number(req.query.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      res.status(400).json({error: 'INVALID_COORDINATES', message: 'Valid latitude and longitude are required.'});
      return;
    }

    const params = new URLSearchParams({
      latitude: lat.toFixed(4),
      longitude: lon.toFixed(4),
      current:
        'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,showers,snowfall,weather_code,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
      hourly:
        'temperature_2m,precipitation_probability,precipitation,rain,snowfall,weather_code,wind_speed_10m,wind_gusts_10m',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,wind_gusts_10m_max',
      timezone: 'auto',
      forecast_days: '7',
    });

    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    try {
      const data = await fetchJsonWithTimeout(url);
      res.json(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Weather API unavailable';
      res.status(502).json({error: 'WEATHER_UNAVAILABLE', message});
    }
  });

  // Reverse geocode nearest city name when user grants geolocation
  app.get('/api/reverse-geocode', async (req: Request, res: Response) => {
    const lat = Number(req.query.lat);
    const lon = Number(req.query.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      res.status(400).json({error: 'INVALID_COORDINATES', message: 'Valid latitude and longitude are required.'});
      return;
    }
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat.toFixed(3)}&lon=${lon.toFixed(3)}&zoom=10`;
    try {
      const data = (await fetchJsonWithTimeout(url, 8000)) as {
        address?: {
          city?: string;
          town?: string;
          village?: string;
          state?: string;
          country?: string;
        };
      };
      const addr = data.address ?? {};
      const city = addr.city || addr.town || addr.village || addr.state || 'Current Region';
      res.json({
        name: city,
        region: addr.state || '',
        country: addr.country || '',
      });
    } catch {
      res.json({
        name: 'Current Region',
        region: '',
        country: '',
      });
    }
  });

  // USGS Earthquake API scoped strictly to the user's designated location & radius
  app.get('/api/earthquakes', async (req: Request, res: Response) => {
    const lat = Number(req.query.lat);
    const lon = Number(req.query.lon);
    const maxRadiusKm = Math.min(2000, Math.max(50, Number(req.query.radiusKm) || 500));
    const days = Math.min(90, Math.max(1, Number(req.query.days) || 30));
    const minMag = Math.min(8, Math.max(0, Number(req.query.minMag) || 1.5));

    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      res.status(400).json({error: 'INVALID_COORDINATES', message: 'Valid designated location coordinates are required.'});
      return;
    }

    const endTime = new Date();
    const startTime = new Date(endTime.getTime() - days * 24 * 60 * 60 * 1000);

    const params = new URLSearchParams({
      format: 'geojson',
      latitude: lat.toFixed(4),
      longitude: lon.toFixed(4),
      maxradiuskm: String(maxRadiusKm),
      starttime: startTime.toISOString(),
      endtime: endTime.toISOString(),
      minmagnitude: String(minMag),
      orderby: 'time',
      limit: '100',
    });

    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?${params.toString()}`;
    try {
      const data = await fetchJsonWithTimeout(url, 12000);
      res.json(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'USGS Earthquake API unavailable';
      res.status(502).json({error: 'EARTHQUAKE_UNAVAILABLE', message});
    }
  });

  // Gemini AI Safety Assistant route (server-side only)
  app.post('/api/safety-assistant', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as SafetyAssistantBody;
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

    if (!rawMessage) {
      res.status(400).json({error: 'EMPTY_MESSAGE', message: 'Please enter a safety question or situation.'});
      return;
    }

    if (rawMessage.length > 2000) {
      res.status(400).json({error: 'MESSAGE_TOO_LONG', message: 'Message exceeds 2000 characters.'});
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_NOT_CONFIGURED',
        message: 'Gemini API key is not configured on the server.',
      });
      return;
    }

    const language: SupportedLanguage =
      body.language === 'ru' || body.language === 'en' || body.language === 'uz' ? body.language : 'uz';

    const safeHistory = Array.isArray(body.history)
      ? body.history
          .slice(-8)
          .filter(
            (turn): turn is ChatTurn =>
              Boolean(turn) &&
              (turn.role === 'user' || turn.role === 'model') &&
              typeof turn.text === 'string' &&
              turn.text.trim().length > 0,
          )
      : [];

    const contextLines: string[] = [];
    if (body.context?.cityName) {
      contextLines.push(`Selected area (non-precise): ${body.context.cityName}`);
    }
    if (body.context?.weatherSummary) {
      contextLines.push(`Latest Open-Meteo data: ${body.context.weatherSummary}`);
    }
    if (body.context?.nearbyQuakeSummary) {
      contextLines.push(`Latest USGS seismic context: ${body.context.nearbyQuakeSummary}`);
    }

    const userPrompt =
      contextLines.length > 0
        ? `[Context from real feeds for user's selected region:\n${contextLines.join('\n')}]\n\nUser question/situation: ${rawMessage}`
        : rawMessage;

    const contents = [
      ...safeHistory.map((turn) => ({
        role: turn.role,
        parts: [{text: turn.text.slice(0, 2000)}],
      })),
      {
        role: 'user' as const,
        parts: [{text: userPrompt}],
      },
    ];

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: getSystemInstruction(language),
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'EMPTY_AI_RESPONSE',
          message: 'AI assistant returned an empty response.',
        });
        return;
      }

      res.json({reply: replyText});
    } catch (error) {
      const message = error instanceof Error ? error.message : 'AI service error';
      const status =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : message.includes('400') || message.includes('API_KEY_INVALID')
              ? 400
              : 502;
      res.status(status).json({
        error: 'AI_REQUEST_FAILED',
        message,
      });
    }
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SafeWorld AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SafeWorld AI server:', err);
  process.exit(1);
});
