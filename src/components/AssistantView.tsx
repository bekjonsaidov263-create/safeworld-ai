import {AlertTriangle, Bot, PhoneCall, Send, Trash2, User} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {decodeWeatherCode, type Translations} from '../i18n/translations';
import {askSafetyAssistant} from '../services/safetyApi';
import type {ChatMessage, EarthquakeEvent, Language, SelectedLocation, WeatherResponse} from '../types/safety';

interface AssistantViewProps {
  language: Language;
  t: Translations;
  location: SelectedLocation;
  weather: WeatherResponse | null;
  earthquakes: EarthquakeEvent[];
}

function FormattedLines({text}: {text: string}) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={idx} className="h-1" />;
        }
        const cleaned = line.replace(/\*\*(.*?)\*\*/g, '$1');
        return (
          <p key={idx} className="break-words">
            {cleaned}
          </p>
        );
      })}
    </div>
  );
}

export function AssistantView({language, t, location, weather, earthquakes}: AssistantViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: t.assistant.welcomeMessage,
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [includeContext, setIncludeContext] = useState(true);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{...prev[0], text: t.assistant.welcomeMessage}];
      }
      return prev;
    });
  }, [t.assistant.welcomeMessage]);

  useEffect(() => {
    endRef.current?.scrollIntoView({behavior: 'smooth'});
  }, [messages, sending]);

  const buildContext = () => {
    if (!includeContext) return undefined;
    const weatherSummary = weather
      ? `${Math.round(weather.current.temperature)}°C, ${decodeWeatherCode(weather.current.weatherCode, language).label}, wind ${Math.round(weather.current.windSpeed)} km/h, gusts ${Math.round(weather.current.windGusts)} km/h, precip ${weather.current.precipitation} mm`
      : undefined;

    const nearest = earthquakes[0];
    const nearbyQuakeSummary = nearest
      ? `Nearest recent USGS event in designated radius: M ${nearest.magnitude.toFixed(1)} at ${nearest.place} (~${nearest.distanceKm} km away)`
      : 'No recent USGS earthquakes recorded inside designated monitoring radius.';

    return {
      cityName: `${location.name}${location.country ? `, ${location.country}` : ''}`,
      weatherSummary,
      nearbyQuakeSummary,
    };
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || sending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now(),
    };

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .map((m) => ({role: m.role, text: m.text}));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setSending(true);

    try {
      const reply = await askSafetyAssistant({
        message: trimmed,
        language,
        history: historyForApi,
        context: buildContext(),
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: reply,
          timestamp: Date.now(),
        },
      ]);
    } catch (err) {
      const code = (err as Error & {code?: string}).code;
      const errorText = code === 'GEMINI_NOT_CONFIGURED' ? t.assistant.errorMissingKey : t.assistant.errorGeneric;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'model',
          text: errorText,
          timestamp: Date.now(),
          isError: true,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">{t.assistant.title}</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.assistant.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setMessages([
                {
                  id: 'welcome',
                  role: 'model',
                  text: t.assistant.welcomeMessage,
                  timestamp: Date.now(),
                },
              ])
            }
            className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#071021] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>{t.assistant.clearChat}</span>
          </button>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-1">
            <div>
              <strong>{t.assistant.disclaimerTitle}: </strong>
              {t.assistant.disclaimerBody}
            </div>
            <div className="flex items-center gap-1.5 font-semibold">
              <PhoneCall className="h-3.5 w-3.5" />
              <span>{t.common.emergencyNumbersShort}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-4">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            {t.assistant.quickPromptsTitle}
          </h2>
          <div className="mt-3 space-y-2">
            {t.assistant.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={sending}
                onClick={() => sendMessage(prompt)}
                className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] px-3.5 py-2.5 text-left text-xs font-medium leading-relaxed text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/50 disabled:opacity-60 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-300 dark:hover:border-blue-700 dark:hover:bg-slate-800"
              >
                {prompt}
              </button>
            ))}
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
            <input
              type="checkbox"
              checked={includeContext}
              onChange={(e) => setIncludeContext(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>
              {t.assistant.includeContextLabel} ({location.name})
            </span>
          </label>
        </aside>

        <section className="flex h-[540px] flex-col rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-8">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div key={msg.id} className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
                  {!isUser && (
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#08142B] text-white dark:bg-blue-600">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 ${
                      isUser
                        ? 'bg-[#08142B] text-white dark:bg-blue-600'
                        : msg.isError
                          ? 'border border-red-200 bg-red-50 text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200'
                          : 'border border-slate-200 bg-[#F6F8FC] text-slate-900 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-100'
                    }`}
                  >
                    <FormattedLines text={msg.text} />
                  </div>

                  {isUser && (
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {sending && (
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#08142B] text-white dark:bg-blue-600">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-300">
                  {t.assistant.thinking}
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 p-4 dark:border-slate-800"
          >
            <label htmlFor="ai-safety-input" className="sr-only">
              {t.assistant.inputPlaceholder}
            </label>
            <input
              id="ai-safety-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.assistant.inputPlaceholder}
              disabled={sending}
              className="flex-1 rounded-xl border border-slate-200 bg-[#F6F8FC] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-[#071021] dark:text-white"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#08142B] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#10244a] disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">{t.assistant.send}</span>
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
