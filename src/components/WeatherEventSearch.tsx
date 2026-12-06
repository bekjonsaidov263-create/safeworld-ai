import {
  CloudLightning,
  CloudRain,
  Search,
  Snowflake,
  Sun,
  ThermometerSnowflake,
  ThermometerSun,
  Wind,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {getWeatherEventVisual} from '../data/visualAssets';
import type {Translations} from '../i18n/translations';
import {findWeatherEventWindows, resolveWeatherEventQuery} from '../services/safetyApi';
import type {Language, SelectedLocation, WeatherEventFilterKey, WeatherResponse} from '../types/safety';
import {EventImage} from './EventImage';

interface WeatherEventSearchProps {
  weather: WeatherResponse;
  location: SelectedLocation;
  language: Language;
  t: Translations;
}

const EVENT_KEYS: WeatherEventFilterKey[] = ['rain', 'snow', 'wind', 'clear', 'storm', 'frost', 'heat'];

function getEventIcon(key: WeatherEventFilterKey) {
  switch (key) {
    case 'rain':
      return CloudRain;
    case 'snow':
      return Snowflake;
    case 'wind':
      return Wind;
    case 'clear':
      return Sun;
    case 'storm':
      return CloudLightning;
    case 'frost':
      return ThermometerSnowflake;
    case 'heat':
      return ThermometerSun;
  }
}

function getImageKind(key: WeatherEventFilterKey): 'rain' | 'snow' | 'wind' | 'sun' {
  switch (key) {
    case 'rain':
      return 'rain';
    case 'snow':
    case 'frost':
      return 'snow';
    case 'wind':
    case 'storm':
      return 'wind';
    case 'clear':
    case 'heat':
      return 'sun';
  }
}

export function WeatherEventSearch({weather, location, language, t}: WeatherEventSearchProps) {
  const [selectedEvent, setSelectedEvent] = useState<WeatherEventFilterKey>('rain');
  const [queryText, setQueryText] = useState('');
  const [unmatchedQuery, setUnmatchedQuery] = useState(false);

  const locale = language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US';

  const handleQueryChange = (val: string) => {
    setQueryText(val);
    if (!val.trim()) {
      setUnmatchedQuery(false);
      return;
    }
    const matched = resolveWeatherEventQuery(val);
    if (matched) {
      setSelectedEvent(matched);
      setUnmatchedQuery(false);
    } else {
      setUnmatchedQuery(val.trim().length >= 3);
    }
  };

  const windows = useMemo(() => findWeatherEventWindows(weather, selectedEvent), [weather, selectedEvent]);

  const formatDayAndTime = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));

  const formatHour = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));

  const ActiveIcon = getEventIcon(selectedEvent);
  const eventTitle = t.weather.eventTypes[selectedEvent];

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0A1529]">
      <div className="border-b border-slate-100 p-6 dark:border-slate-800">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {t.weather.eventFinderTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {location.name} · {t.weather.eventFinderSubtitle}
            </p>
          </div>

          <div className="relative w-full lg:w-96">
            <label htmlFor="weather-event-query" className="sr-only">
              {t.common.search}
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="weather-event-query"
              type="text"
              value={queryText}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={t.weather.eventSearchPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#071021] dark:text-white"
            />
          </div>
        </div>

        {/* Quick Weather Condition Filter Buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          {EVENT_KEYS.map((key) => {
            const Icon = getEventIcon(key);
            const active = selectedEvent === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setSelectedEvent(key);
                  setQueryText('');
                  setUnmatchedQuery(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#08142B] bg-[#08142B] text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 bg-[#F6F8FC] text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.weather.eventTypes[key]}</span>
              </button>
            );
          })}
        </div>

        {unmatchedQuery && (
          <p className="mt-3 text-xs text-amber-700 dark:text-amber-400">{t.weather.eventNotMatched}</p>
        )}
      </div>

      {/* Visual Illustration + Exact Matching Time Windows */}
      <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left Visual Condition Card */}
        <div className="relative min-h-[220px] overflow-hidden bg-[#08142B] lg:col-span-4">
          <EventImage
            src={getWeatherEventVisual(selectedEvent)}
            alt={eventTitle}
            kind={getImageKind(selectedEvent)}
            className="h-full w-full min-h-[220px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/90 via-[#050B18]/40 to-transparent" />
          <div className="absolute right-0 bottom-0 left-0 p-5 text-white">
            <div className="flex items-center gap-2 text-xs text-blue-200">
              <ActiveIcon className="h-4 w-4" />
              <span>{location.name}</span>
              <span aria-hidden="true">·</span>
              <span>Open-Meteo</span>
            </div>
            <div className="mt-1 font-display text-xl font-bold">{eventTitle}</div>
            <div className="mt-1 font-mono text-xs text-slate-200 tabular-nums">
              {windows.length > 0 ? `${windows.length}×` : '0×'} · 7d
            </div>
          </div>
        </div>

        {/* Right Forecast Windows List */}
        <div className="p-6 lg:col-span-8">
          {windows.length === 0 ? (
            <div className="flex h-full min-h-[160px] items-center justify-center rounded-xl border border-slate-200 bg-[#F6F8FC] p-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-300">
              {t.weather.eventNoWindows7d}
            </div>
          ) : (
            <div className="max-h-72 divide-y divide-slate-100 overflow-y-auto pr-1 dark:divide-slate-800">
              {windows.map((win) => (
                <div key={win.id} className="flex flex-col justify-between gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center">
                  <div>
                    <div className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                      {formatDayAndTime(win.startTime)}
                      {win.hoursCount > 1 ? ` – ${formatHour(win.endTime)}` : ''}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      <span>
                        {win.hoursCount} {t.weather.eventDurationHours}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {Math.round(win.minTemp)}°..{Math.round(win.maxTemp)}°C
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-medium text-slate-700 tabular-nums dark:text-slate-300">
                    {(win.eventType === 'rain' || win.eventType === 'storm') && (
                      <>
                        <span>{win.totalPrecipMm.toFixed(1)} {t.common.mm}</span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                        <span>{Math.round(win.maxPrecipProb)}%</span>
                      </>
                    )}
                    {win.eventType === 'snow' && (
                      <>
                        <span>{win.totalSnowCm.toFixed(1)} cm</span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                        <span>{Math.round(win.maxPrecipProb)}%</span>
                      </>
                    )}
                    {(win.eventType === 'wind' || win.eventType === 'storm') && (
                      <span>
                        {Math.round(win.maxWindKmh)} / {Math.round(win.maxGustKmh)} {t.common.kmh}
                      </span>
                    )}
                    {(win.eventType === 'clear' || win.eventType === 'frost' || win.eventType === 'heat') && (
                      <span>
                        {Math.round(win.minTemp)}° / {Math.round(win.maxTemp)}°C
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
