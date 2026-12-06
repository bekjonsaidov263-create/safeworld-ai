import type {
  EarthquakeEvent,
  EarthquakeWindowDays,
  GeocodingResult,
  Language,
  SafetyNotification,
  SelectedLocation,
  WeatherEventFilterKey,
  WeatherEventWindow,
  WeatherHourlyItem,
  WeatherResponse,
  WeatherRiskIndicator,
} from '../types/safety';

export const PRESET_CITIES: SelectedLocation[] = [
  {id: 'uz-toshkent', name: 'Toshkent', region: 'Toshkent shahri', country: "O'zbekiston", latitude: 41.2995, longitude: 69.2401, source: 'preset'},
  {id: 'uz-samarqand', name: 'Samarqand', region: 'Samarqand viloyati', country: "O'zbekiston", latitude: 39.6542, longitude: 66.9597, source: 'preset'},
  {id: 'uz-buxoro', name: 'Buxoro', region: 'Buxoro viloyati', country: "O'zbekiston", latitude: 39.7747, longitude: 64.4286, source: 'preset'},
  {id: 'uz-andijon', name: 'Andijon', region: 'Andijon viloyati', country: "O'zbekiston", latitude: 40.7821, longitude: 72.3442, source: 'preset'},
  {id: 'uz-namangan', name: 'Namangan', region: 'Namangan viloyati', country: "O'zbekiston", latitude: 41.0011, longitude: 71.6726, source: 'preset'},
  {id: 'uz-fargona', name: "Farg'ona", region: "Farg'ona viloyati", country: "O'zbekiston", latitude: 40.3842, longitude: 71.7843, source: 'preset'},
  {id: 'uz-nukus', name: 'Nukus', region: "Qoraqalpog'iston", country: "O'zbekiston", latitude: 42.4619, longitude: 59.6166, source: 'preset'},
  {id: 'uz-qarshi', name: 'Qarshi', region: 'Qashqadaryo viloyati', country: "O'zbekiston", latitude: 38.8606, longitude: 65.7891, source: 'preset'},
  {id: 'uz-termiz', name: 'Termiz', region: 'Surxondaryo viloyati', country: "O'zbekiston", latitude: 37.2242, longitude: 67.2783, source: 'preset'},
];

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export async function searchCities(query: string, lang: Language): Promise<GeocodingResult[]> {
  const res = await fetch(`/api/geocode?q=${encodeURIComponent(query)}&lang=${lang}`);
  if (!res.ok) {
    throw new Error('Geocoding service unavailable');
  }
  const data = (await res.json()) as {results?: GeocodingResult[]};
  return Array.isArray(data.results) ? data.results : [];
}

export async function reverseGeocode(lat: number, lon: number): Promise<{name: string; region: string; country: string}> {
  const res = await fetch(`/api/reverse-geocode?lat=${lat}&lon=${lon}`);
  if (!res.ok) {
    return {name: 'Current Region', region: '', country: ''};
  }
  return (await res.json()) as {name: string; region: string; country: string};
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherResponse> {
  const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
  if (!res.ok) {
    throw new Error('Weather API unavailable');
  }
  const raw = (await res.json()) as {
    timezone?: string;
    current?: Record<string, number | string>;
    hourly?: {
      time?: string[];
      temperature_2m?: number[];
      precipitation_probability?: number[];
      precipitation?: number[];
      rain?: number[];
      snowfall?: number[];
      weather_code?: number[];
      wind_speed_10m?: number[];
      wind_gusts_10m?: number[];
    };
    daily?: {
      time?: string[];
      weather_code?: number[];
      temperature_2m_max?: number[];
      temperature_2m_min?: number[];
      precipitation_sum?: number[];
      wind_speed_10m_max?: number[];
      wind_gusts_10m_max?: number[];
    };
  };

  if (!raw.current) {
    throw new Error('Invalid weather response');
  }

  const c = raw.current;
  const current = {
    time: String(c.time ?? ''),
    temperature: Number(c.temperature_2m ?? 0),
    apparentTemperature: Number(c.apparent_temperature ?? 0),
    humidity: Number(c.relative_humidity_2m ?? 0),
    precipitation: Number(c.precipitation ?? 0),
    rain: Number(c.rain ?? 0),
    showers: Number(c.showers ?? 0),
    snowfall: Number(c.snowfall ?? 0),
    weatherCode: Number(c.weather_code ?? 0),
    cloudCover: Number(c.cloud_cover ?? 0),
    pressure: Number(c.surface_pressure ?? 0),
    windSpeed: Number(c.wind_speed_10m ?? 0),
    windDirection: Number(c.wind_direction_10m ?? 0),
    windGusts: Number(c.wind_gusts_10m ?? 0),
  };

  const hourlyTimes = raw.hourly?.time ?? [];
  const nowMs = Date.now();
  const hourlyAll: WeatherHourlyItem[] = hourlyTimes
    .map((time, idx) => ({
      time,
      temperature: Number(raw.hourly?.temperature_2m?.[idx] ?? 0),
      precipitationProbability: Number(raw.hourly?.precipitation_probability?.[idx] ?? 0),
      precipitation: Number(raw.hourly?.precipitation?.[idx] ?? 0),
      rain: Number(raw.hourly?.rain?.[idx] ?? 0),
      snowfall: Number(raw.hourly?.snowfall?.[idx] ?? 0),
      weatherCode: Number(raw.hourly?.weather_code?.[idx] ?? 0),
      windSpeed: Number(raw.hourly?.wind_speed_10m?.[idx] ?? 0),
      windGusts: Number(raw.hourly?.wind_gusts_10m?.[idx] ?? 0),
    }))
    .filter((item) => new Date(item.time).getTime() >= nowMs - 3600 * 1000);

  const hourly = hourlyAll.slice(0, 12);

  const dailyTimes = raw.daily?.time ?? [];
  const daily = dailyTimes.map((date, idx) => ({
    date,
    weatherCode: Number(raw.daily?.weather_code?.[idx] ?? 0),
    tempMax: Number(raw.daily?.temperature_2m_max?.[idx] ?? 0),
    tempMin: Number(raw.daily?.temperature_2m_min?.[idx] ?? 0),
    precipitationSum: Number(raw.daily?.precipitation_sum?.[idx] ?? 0),
    windSpeedMax: Number(raw.daily?.wind_speed_10m_max?.[idx] ?? 0),
    windGustsMax: Number(raw.daily?.wind_gusts_10m_max?.[idx] ?? 0),
  }));

  return {
    timezone: raw.timezone ?? 'UTC',
    current,
    hourly,
    hourlyAll,
    daily,
  };
}

export function resolveWeatherEventQuery(input: string): WeatherEventFilterKey | null {
  const q = input.trim().toLowerCase();
  if (!q) return null;
  if (/(yomg|rain|дожд|jala|shower|drizzl)/.test(q)) return 'rain';
  if (/(qor|snow|снег|qirov|blizz)/.test(q)) return 'snow';
  if (/(shamol|bo'ron|boron|wind|gale|ветер|ураган)/.test(q)) return 'wind';
  if (/(momaqaldiroq|chaqmoq|thunder|storm|гроза)/.test(q)) return 'storm';
  if (/(muz|sovuq|ayoz|frost|cold|freez|мороз|холод)/.test(q)) return 'frost';
  if (/(issiq|jazirama|heat|hot|жара)/.test(q)) return 'heat';
  if (/(quyosh|ochiq|clear|sun|ясно|солн)/.test(q)) return 'clear';
  return null;
}

function matchesHourCondition(item: WeatherHourlyItem, eventType: WeatherEventFilterKey): boolean {
  const code = item.weatherCode;
  switch (eventType) {
    case 'rain':
      return (
        item.rain > 0.05 ||
        (item.precipitation > 0.1 && item.snowfall === 0) ||
        (code >= 51 && code <= 67) ||
        (code >= 80 && code <= 82)
      );
    case 'snow':
      return item.snowfall > 0.05 || (code >= 71 && code <= 77) || code === 85 || code === 86;
    case 'wind':
      return item.windSpeed >= 25 || item.windGusts >= 38;
    case 'storm':
      return code >= 95;
    case 'frost':
      return item.temperature <= 0;
    case 'heat':
      return item.temperature >= 32;
    case 'clear':
      return code === 0 || code === 1;
  }
}

export function findWeatherEventWindows(
  weather: WeatherResponse,
  eventType: WeatherEventFilterKey,
): WeatherEventWindow[] {
  const hours = weather.hourlyAll;
  const windows: WeatherEventWindow[] = [];
  let currentGroup: WeatherHourlyItem[] = [];

  const flushGroup = () => {
    if (currentGroup.length === 0) return;
    const temps = currentGroup.map((h) => h.temperature);
    windows.push({
      id: `${eventType}-${currentGroup[0].time}`,
      eventType,
      startTime: currentGroup[0].time,
      endTime: currentGroup[currentGroup.length - 1].time,
      hoursCount: currentGroup.length,
      minTemp: Math.min(...temps),
      maxTemp: Math.max(...temps),
      totalPrecipMm: currentGroup.reduce((sum, h) => sum + h.precipitation, 0),
      totalSnowCm: currentGroup.reduce((sum, h) => sum + h.snowfall, 0),
      maxPrecipProb: Math.max(...currentGroup.map((h) => h.precipitationProbability)),
      maxWindKmh: Math.max(...currentGroup.map((h) => h.windSpeed)),
      maxGustKmh: Math.max(...currentGroup.map((h) => h.windGusts)),
    });
    currentGroup = [];
  };

  for (let i = 0; i < hours.length; i++) {
    const item = hours[i];
    if (matchesHourCondition(item, eventType)) {
      if (currentGroup.length === 0) {
        currentGroup.push(item);
      } else {
        const prevMs = new Date(currentGroup[currentGroup.length - 1].time).getTime();
        const currMs = new Date(item.time).getTime();
        if (currMs - prevMs <= 2 * 3600 * 1000) {
          currentGroup.push(item);
        } else {
          flushGroup();
          currentGroup.push(item);
        }
      }
    } else {
      flushGroup();
    }
  }
  flushGroup();

  return windows.slice(0, 10);
}

export async function fetchScopedEarthquakes(params: {
  location: SelectedLocation;
  radiusKm: number;
  days: EarthquakeWindowDays;
  minMag: number;
}): Promise<EarthquakeEvent[]> {
  const search = new URLSearchParams({
    lat: params.location.latitude.toFixed(4),
    lon: params.location.longitude.toFixed(4),
    radiusKm: String(params.radiusKm),
    days: String(params.days),
    minMag: String(params.minMag),
  });

  const res = await fetch(`/api/earthquakes?${search.toString()}`);
  if (!res.ok) {
    throw new Error('USGS Earthquake feed unavailable');
  }
  const raw = (await res.json()) as {
    features?: Array<{
      id: string;
      properties?: {
        mag?: number | null;
        place?: string | null;
        time?: number | null;
        updated?: number | null;
        url?: string | null;
        tsunami?: number | null;
        alert?: string | null;
      };
      geometry?: {
        coordinates?: [number, number, number];
      };
    }>;
  };

  if (!Array.isArray(raw.features)) {
    throw new Error('Malformed USGS feed');
  }

  return raw.features
    .filter((f) => f.properties && f.geometry?.coordinates && typeof f.properties.mag === 'number')
    .map((f) => {
      const [lon, lat, depth] = f.geometry!.coordinates!;
      const props = f.properties!;
      const distanceKm = haversineKm(params.location.latitude, params.location.longitude, lat, lon);
      return {
        id: f.id,
        magnitude: Number(props.mag ?? 0),
        place: props.place || params.location.name,
        time: Number(props.time ?? Date.now()),
        updated: Number(props.updated ?? Date.now()),
        url: props.url || 'https://earthquake.usgs.gov/',
        depthKm: Number(Number(depth ?? 0).toFixed(1)),
        latitude: lat,
        longitude: lon,
        tsunami: Number(props.tsunami ?? 0),
        alert: props.alert ?? null,
        distanceKm,
      };
    })
    .filter((eq) => eq.distanceKm <= params.radiusKm)
    .sort((a, b) => b.time - a.time);
}

export function evaluateWeatherRisks(weather: WeatherResponse, lang: Language): WeatherRiskIndicator[] {
  const {current, daily} = weather;
  const today = daily[0];
  const maxGust = Math.max(current.windGusts, today?.windGustsMax ?? 0);
  const maxWind = Math.max(current.windSpeed, today?.windSpeedMax ?? 0);
  const precipToday = Math.max(current.precipitation, today?.precipitationSum ?? 0);
  const tempMax = Math.max(current.temperature, today?.tempMax ?? current.temperature);
  const tempMin = Math.min(current.temperature, today?.tempMin ?? current.temperature);

  const labels: Record<
    Language,
    {
      windTitle: string;
      windHigh: string;
      windMod: string;
      windLow: string;
      precipTitle: string;
      precipHigh: string;
      precipMod: string;
      precipLow: string;
      tempTitleHeat: string;
      tempHeatHigh: string;
      tempHeatMod: string;
      tempTitleCold: string;
      tempColdHigh: string;
      tempColdMod: string;
      tempNormal: string;
      stormTitle: string;
      stormActive: string;
    }
  > = {
    uz: {
      windTitle: 'Shamol xavfi',
      windHigh: 'Kuchli shamol va shiddatli esishlar kutilmoqda.',
      windMod: "O'rtacha kuchaygan shamol kuzatilmoqda.",
      windLow: 'Shamol tezligi me’yoriy darajada.',
      precipTitle: "Yog'ingarchilik xavfi",
      precipHigh: "Kuchli yog'ingarchilik va suv to'planish ehtimoli mavjud.",
      precipMod: "Sezilarli yog'ingarchilik kuzatilishi mumkin.",
      precipLow: "Kuchli yog'ingarchilik xavfi yo'q.",
      tempTitleHeat: 'Issiqlik yuklamasi',
      tempHeatHigh: 'Haddan tashqari issiqlik — suvsizlanishdan saqlaning.',
      tempHeatMod: 'Yuqori harorat — tush payti quyoshdan saqlaning.',
      tempTitleCold: 'Sovuq harorat xavfi',
      tempColdHigh: 'Qattiq sovuq — muzlash va gipotermiya xavfi.',
      tempColdMod: 'Sovuq ob-havo — issiq kiyining.',
      tempNormal: 'Harorat xavfsiz oraliqda.',
      stormTitle: 'Momaqaldiroq faolligi',
      stormActive: 'Prognozda momaqaldiroq kodi qayd etilgan.',
    },
    ru: {
      windTitle: 'Ветровая нагрузка',
      windHigh: 'Прогнозируются сильные порывы ветра.',
      windMod: 'Наблюдается умеренное усиление ветра.',
      windLow: 'Скорость ветра в пределах нормы.',
      precipTitle: 'Риск осадков',
      precipHigh: 'Возможны интенсивные осадки и подтопления.',
      precipMod: 'Прогнозируются заметные осадки.',
      precipLow: 'Существенных осадков не ожидается.',
      tempTitleHeat: 'Тепловая нагрузка',
      tempHeatHigh: 'Экстремальная жара — берегитесь перегрева.',
      tempHeatMod: 'Повышенная температура — избегайте палящего солнца.',
      tempTitleCold: 'Риск переохлаждения',
      tempColdHigh: 'Сильный мороз — высокий риск обморожения.',
      tempColdMod: 'Морозная погода — одевайтесь теплее.',
      tempNormal: 'Температура в комфортном диапазоне.',
      stormTitle: 'Грозовая активность',
      stormActive: 'В прогнозе зафиксирована гроза.',
    },
    en: {
      windTitle: 'Wind hazard',
      windHigh: 'Strong wind gusts forecasted; secure loose outdoor objects.',
      windMod: 'Elevated wind gusts detected in forecast.',
      windLow: 'Wind speeds remain within normal bounds.',
      precipTitle: 'Precipitation risk',
      precipHigh: 'Heavy precipitation volume forecasted; monitor drainage.',
      precipMod: 'Moderate rainfall or snowfall expected.',
      precipLow: 'No heavy precipitation forecasted.',
      tempTitleHeat: 'Heat stress',
      tempHeatHigh: 'Extreme heat threshold reached; hydrate and seek shade.',
      tempHeatMod: 'Elevated daytime heat forecasted.',
      tempTitleCold: 'Cold stress',
      tempColdHigh: 'Severe freezing temperatures; frostbite risk outdoors.',
      tempColdMod: 'Sub-freezing conditions forecasted.',
      tempNormal: 'Temperatures within standard range.',
      stormTitle: 'Thunderstorm code',
      stormActive: 'Thunderstorm weather code reported by Open-Meteo.',
    },
  };

  const l = labels[lang];
  const indicators: WeatherRiskIndicator[] = [];

  const windLevel = maxGust >= 65 || maxWind >= 48 ? 'high' : maxGust >= 42 || maxWind >= 30 ? 'moderate' : 'low';
  indicators.push({
    id: 'wind',
    level: windLevel,
    title: l.windTitle,
    metric: `${Math.round(current.windSpeed)} (${Math.round(maxGust)}) km/h`,
    detail: windLevel === 'high' ? l.windHigh : windLevel === 'moderate' ? l.windMod : l.windLow,
  });

  const precipLevel = precipToday >= 25 || current.precipitation >= 8 ? 'high' : precipToday >= 8 ? 'moderate' : 'low';
  indicators.push({
    id: 'precipitation',
    level: precipLevel,
    title: l.precipTitle,
    metric: `${precipToday.toFixed(1)} mm`,
    detail: precipLevel === 'high' ? l.precipHigh : precipLevel === 'moderate' ? l.precipMod : l.precipLow,
  });

  if (tempMax >= 32) {
    const heatLevel = tempMax >= 38 ? 'high' : 'moderate';
    indicators.push({
      id: 'heat',
      level: heatLevel,
      title: l.tempTitleHeat,
      metric: `${Math.round(tempMax)}°C`,
      detail: heatLevel === 'high' ? l.tempHeatHigh : l.tempHeatMod,
    });
  } else if (tempMin <= 0) {
    const coldLevel = tempMin <= -12 ? 'high' : 'moderate';
    indicators.push({
      id: 'cold',
      level: coldLevel,
      title: l.tempTitleCold,
      metric: `${Math.round(tempMin)}°C`,
      detail: coldLevel === 'high' ? l.tempColdHigh : l.tempColdMod,
    });
  } else {
    indicators.push({
      id: 'heat',
      level: 'low',
      title: l.tempTitleHeat,
      metric: `${Math.round(current.temperature)}°C`,
      detail: l.tempNormal,
    });
  }

  if (current.weatherCode >= 95) {
    indicators.push({
      id: 'storm',
      level: 'high',
      title: l.stormTitle,
      metric: `WMO ${current.weatherCode}`,
      detail: l.stormActive,
    });
  }

  return indicators;
}

export function buildNotificationsFromRealData(
  weather: WeatherResponse | null,
  earthquakes: EarthquakeEvent[],
  location: SelectedLocation,
  lang: Language,
  options: {
    radiusKm: number;
    enableWeather: boolean;
    enableSeismic: boolean;
    showDemo: boolean;
  },
): SafetyNotification[] {
  const items: SafetyNotification[] = [];

  if (options.enableWeather && weather) {
    const risks = evaluateWeatherRisks(weather, lang).filter((r) => r.level !== 'low');
    risks.forEach((risk) => {
      items.push({
        id: `weather-${location.id}-${risk.id}-${weather.current.time}`,
        locationName: location.name,
        sourceType: 'weather_forecast',
        severity: risk.level === 'high' ? 'high' : 'advisory',
        title: `${location.name}: ${risk.title}`,
        message: `${risk.detail} (${risk.metric})`,
        timestamp: Date.now(),
        sourceLabel: 'Open-Meteo',
        isDemo: false,
      });
    });
  }

  if (options.enableSeismic && earthquakes.length > 0) {
    earthquakes
      .filter((eq) => eq.distanceKm <= options.radiusKm)
      .slice(0, 6)
      .forEach((eq) => {
        const msg =
          lang === 'uz'
            ? `Magnituda M ${eq.magnitude.toFixed(1)}, chuqurlik ${eq.depthKm} km, ${location.name}dan ~${eq.distanceKm} km masofada.`
            : lang === 'ru'
              ? `Магнитуда M ${eq.magnitude.toFixed(1)}, глубина ${eq.depthKm} км, ~${eq.distanceKm} км от ${location.name}.`
              : `Magnitude M ${eq.magnitude.toFixed(1)}, depth ${eq.depthKm} km, ~${eq.distanceKm} km from ${location.name}.`;

        items.push({
          id: `usgs-${location.id}-${eq.id}`,
          locationName: location.name,
          sourceType: 'usgs_seismic',
          severity: eq.magnitude >= 5.0 ? 'high' : 'advisory',
          title: eq.place,
          message: msg,
          timestamp: eq.time,
          sourceLabel: 'USGS',
          linkUrl: eq.url,
          isDemo: false,
        });
      });
  }

  if (options.showDemo) {
    const demoNow = Date.now() - 1000 * 60 * 45;
    if (lang === 'uz') {
      items.push(
        {
          id: 'demo-preparedness-1',
          locationName: location.name,
          sourceType: 'demo',
          severity: 'info',
          title: `${location.name} — Namuna: Favqulodda sumkani tekshirish eslatmasi`,
          message:
            "Bu namunaviy (Demo) bildirishnomadir. Har 6 oyda ichimlik suvi, dori vositalari va zaxira fonar batareyalarini yangilab turish tavsiya etiladi.",
          timestamp: demoNow,
          sourceLabel: 'SafeWorld AI Demo',
          isDemo: true,
        },
        {
          id: 'demo-drill-2',
          locationName: location.name,
          sourceType: 'demo',
          severity: 'advisory',
          title: `${location.name} — Namuna: Kuchli shamol o'quv ogohlantirishi ko'rinishi`,
          message:
            "Bu haqiqiy ogohlantirish emas. Belgilangan hududda haqiqiy meteorologik xavf aniqlanganda xabarlar Open-Meteo manbasi bilan ko'rsatiladi.",
          timestamp: demoNow - 1000 * 60 * 120,
          sourceLabel: 'SafeWorld AI Demo',
          isDemo: true,
        },
      );
    } else if (lang === 'ru') {
      items.push(
        {
          id: 'demo-preparedness-1',
          locationName: location.name,
          sourceType: 'demo',
          severity: 'info',
          title: `${location.name} — Демо: Проверка тревожного набора`,
          message:
            'Это демонстрационное уведомление. Рекомендуется каждые 6 месяцев проверять запас воды, аптечку и батарейки фонаря.',
          timestamp: demoNow,
          sourceLabel: 'SafeWorld AI Demo',
          isDemo: true,
        },
        {
          id: 'demo-drill-2',
          locationName: location.name,
          sourceType: 'demo',
          severity: 'advisory',
          title: `${location.name} — Демо: Пример погодного предупреждения`,
          message:
            'Это учебный пример. При реальных погодных рисках для вашей локации уведомления формируются по данным Open-Meteo.',
          timestamp: demoNow - 1000 * 60 * 120,
          sourceLabel: 'SafeWorld AI Demo',
          isDemo: true,
        },
      );
    } else {
      items.push(
        {
          id: 'demo-preparedness-1',
          locationName: location.name,
          sourceType: 'demo',
          severity: 'info',
          title: `${location.name} — Demo: Emergency kit readiness check`,
          message:
            'This is a clearly labeled demo sample. Inspect stored water, first-aid supplies, and flashlight batteries every 6 months.',
          timestamp: demoNow,
          sourceLabel: 'SafeWorld AI Demo',
          isDemo: true,
        },
        {
          id: 'demo-drill-2',
          locationName: location.name,
          sourceType: 'demo',
          severity: 'advisory',
          title: `${location.name} — Demo: Sample wind advisory layout`,
          message:
            'This is not a real-world alert. Live advisories appear when Open-Meteo or USGS thresholds are crossed in your designated area.',
          timestamp: demoNow - 1000 * 60 * 120,
          sourceLabel: 'SafeWorld AI Demo',
          isDemo: true,
        },
      );
    }
  }

  return items.sort((a, b) => Number(a.isDemo) - Number(b.isDemo) || b.timestamp - a.timestamp);
}

export async function askSafetyAssistant(params: {
  message: string;
  language: Language;
  history: Array<{role: 'user' | 'model'; text: string}>;
  context?: {
    cityName?: string;
    weatherSummary?: string;
    nearbyQuakeSummary?: string;
  };
}): Promise<string> {
  const res = await fetch('/api/safety-assistant', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(params),
  });

  const data = (await res.json().catch(() => ({}))) as {reply?: string; error?: string; message?: string};
  if (!res.ok) {
    const err = new Error(data.message || 'AI request failed');
    (err as Error & {code?: string}).code = data.error;
    throw err;
  }
  if (!data.reply) {
    throw new Error('Empty AI reply');
  }
  return data.reply;
}
