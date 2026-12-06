import {
  AlertTriangle,
  Cloud,
  CloudRain,
  Droplets,
  Gauge,
  MapPin,
  Plus,
  RefreshCw,
  Thermometer,
} from 'lucide-react';
import {getWeatherCategoryVisual} from '../data/visualAssets';
import {decodeWeatherCode, type Translations} from '../i18n/translations';
import {evaluateWeatherRisks} from '../services/safetyApi';
import type {Language, SelectedLocation, WeatherResponse} from '../types/safety';
import {EventImage} from './EventImage';
import {HourlyWeatherChart} from './HourlyWeatherChart';
import {WeatherEventSearch} from './WeatherEventSearch';
import {WindCompassSvg} from './WindCompassSvg';

interface WeatherViewProps {
  language: Language;
  t: Translations;
  location: SelectedLocation;
  designatedLocations: SelectedLocation[];
  onSelectLocation: (loc: SelectedLocation) => void;
  onOpenLocationModal: () => void;
  weather: WeatherResponse | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

export function WeatherView({
  language,
  t,
  location,
  designatedLocations,
  onSelectLocation,
  onOpenLocationModal,
  weather,
  loading,
  error,
  onRefresh,
}: WeatherViewProps) {
  const locale = language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US';
  const risks = weather ? evaluateWeatherRisks(weather, language) : [];
  const elevatedRisks = risks.filter((r) => r.level !== 'low');
  const currentCondition = weather ? decodeWeatherCode(weather.current.weatherCode, language) : null;

  const weekMin = weather && weather.daily.length > 0 ? Math.min(...weather.daily.map((d) => d.tempMin)) : 0;
  const weekMax = weather && weather.daily.length > 0 ? Math.max(...weather.daily.map((d) => d.tempMax)) : 30;
  const weekRange = Math.max(1, weekMax - weekMin);

  return (
    <div className="space-y-6">
      {/* Designated Location Header Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">{t.weather.title}</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.weather.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-[#071021] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{t.common.refresh}</span>
          </button>
        </div>

        {/* Designated Locations Switcher */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.common.designatedLocations}:
          </span>
          {designatedLocations.map((loc) => {
            const active = loc.id === location.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => onSelectLocation(loc)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#08142B] bg-[#08142B] text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#071021] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>{loc.name}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenLocationModal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs font-medium text-blue-700 transition-colors hover:border-blue-500 hover:bg-blue-50/40 dark:border-slate-700 dark:text-blue-400 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t.common.addLocation}</span>
          </button>
        </div>
      </section>

      {/* Forecast vs Official Warning Distinction */}
      <section className="rounded-xl border border-slate-200 bg-white/80 px-5 py-3.5 dark:border-slate-800 dark:bg-[#08142B]">
        <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <strong className="font-semibold text-slate-900 dark:text-white">{t.weather.forecastVsOfficialTitle}: </strong>
            {t.weather.forecastVsOfficialBody}
          </div>
        </div>
      </section>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-7" />
          <div className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-5" />
        </div>
      ) : error || !weather ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0A1529]">
          <p className="text-sm text-slate-600 dark:text-slate-300">{t.common.apiUnavailable}</p>
          <button
            type="button"
            onClick={onRefresh}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#08142B] px-4 py-2 text-xs font-medium text-white hover:bg-[#10244a] dark:bg-blue-600"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{t.common.retry}</span>
          </button>
        </div>
      ) : (
        <>
          {/* Interactive 7-Day Weather Event Search ("Qachon yomg'ir / qor yog'adi?") */}
          <WeatherEventSearch weather={weather} location={location} language={language} t={t} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Current Conditions with Visual Condition Banner + Hourly SVG Curve */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-7">
              <div className="relative h-44 overflow-hidden bg-[#08142B]">
                <EventImage
                  src={getWeatherCategoryVisual(currentCondition?.category ?? 'clear')}
                  alt={currentCondition?.label ?? location.name}
                  kind={currentCondition?.category === 'rain' ? 'rain' : currentCondition?.category === 'snow' ? 'snow' : 'sun'}
                  className="h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/90 via-[#050B18]/45 to-transparent" />
                <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-end justify-between gap-4 p-6 text-white">
                  <div>
                    <div className="text-xs text-blue-200">
                      {t.weather.currentConditions} · {location.name}
                      {location.country ? `, ${location.country}` : ''}
                    </div>
                    <div className="mt-1 font-display text-4xl font-bold tracking-tight tabular-nums">
                      {Math.round(weather.current.temperature)}°C
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-slate-100">{currentCondition?.label}</div>
                  </div>
                  <div className="text-right text-xs text-slate-200">
                    <div>{weather.timezone}</div>
                    <div className="mt-1 tabular-nums">
                      {t.weather.feelsLike}: <strong>{Math.round(weather.current.apparentTemperature)}°C</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.weather.hourlyForecast}
                </div>
                <HourlyWeatherChart hourly={weather.hourly} language={language} precipLabel={t.weather.precipProb} />

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-4 dark:border-slate-800">
                  <div className="rounded-xl bg-[#F6F8FC] p-3 dark:bg-[#071021]">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <CloudRain className="h-3.5 w-3.5" />
                      <span>{t.weather.precipitation}</span>
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                      {weather.current.precipitation.toFixed(1)} {t.common.mm}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F6F8FC] p-3 dark:bg-[#071021]">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Droplets className="h-3.5 w-3.5" />
                      <span>{t.weather.humidity}</span>
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                      {Math.round(weather.current.humidity)}%
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F6F8FC] p-3 dark:bg-[#071021]">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Gauge className="h-3.5 w-3.5" />
                      <span>{t.weather.pressure}</span>
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                      {Math.round(weather.current.pressure)} {t.common.hpa}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F6F8FC] p-3 dark:bg-[#071021]">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Cloud className="h-3.5 w-3.5" />
                      <span>{t.weather.cloudCover}</span>
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                      {Math.round(weather.current.cloudCover)}%
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Wind Compass + Forecast Risk Analysis */}
            <section className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
                <div className="mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.weather.windCompass}
                </div>
                <WindCompassSvg
                  directionDeg={weather.current.windDirection}
                  speedKmh={weather.current.windSpeed}
                  gustsKmh={weather.current.windGusts}
                  unitLabel={t.common.kmh}
                />
              </div>

              <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {t.weather.forecastRiskTitle}
                  </h2>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{t.common.forecastOnlyBadge}</span>
                </div>

                {elevatedRisks.length === 0 ? (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200">
                    {t.weather.noForecastWarnings}
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {elevatedRisks.map((risk) => (
                      <div
                        key={risk.id}
                        className={`rounded-xl border p-4 ${
                          risk.level === 'high'
                            ? 'border-red-200 bg-red-50/70 dark:border-red-900/60 dark:bg-red-950/30'
                            : 'border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-white">{risk.title}</span>
                          <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                            {risk.metric}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{risk.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* 7-Day Forecast Table with Temperature Range Bars */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {t.weather.dailyForecast}
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2.5 pr-4">{t.earthquakes.dateTime}</th>
                    <th className="py-2.5 pr-4">{t.weather.currentConditions}</th>
                    <th className="py-2.5 pr-4">{t.weather.temperature}</th>
                    <th className="py-2.5 pr-4 text-right">{t.weather.windGusts}</th>
                    <th className="py-2.5 text-right">{t.weather.precipitation}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {weather.daily.map((day) => {
                    const cond = decodeWeatherCode(day.weatherCode, language);
                    const dateLabel = new Intl.DateTimeFormat(locale, {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    }).format(new Date(`${day.date}T12:00:00`));

                    const leftPct = ((day.tempMin - weekMin) / weekRange) * 100;
                    const widthPct = Math.max(8, ((day.tempMax - day.tempMin) / weekRange) * 100);

                    return (
                      <tr key={day.date} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">{dateLabel}</td>
                        <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{cond.label}</td>
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <span className="w-9 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                              {Math.round(day.tempMin)}°
                            </span>
                            <div className="relative h-1.5 w-28 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                              <div
                                className="absolute top-0 bottom-0 rounded-full bg-[#08142B] dark:bg-blue-400"
                                style={{left: `${leftPct}%`, width: `${Math.min(100 - leftPct, widthPct)}%`}}
                              />
                            </div>
                            <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-white">
                              <Thermometer className="h-3 w-3 text-slate-400" />
                              {Math.round(day.tempMax)}°C
                            </span>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-right font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                          {Math.round(day.windGustsMax)} {t.common.kmh}
                        </td>
                        <td className="py-3 text-right font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                          {day.precipitationSum.toFixed(1)} {t.common.mm}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
