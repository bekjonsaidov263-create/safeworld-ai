import {Activity, ExternalLink, Info, MapPin, Plus, RefreshCw, ShieldCheck} from 'lucide-react';
import {useMemo, useState} from 'react';
import type {Translations} from '../i18n/translations';
import type {
  EarthquakeEvent,
  EarthquakeWindowDays,
  Language,
  SelectedLocation,
  ThemeMode,
} from '../types/safety';
import {EarthquakeMap} from './EarthquakeMap';

interface EarthquakesViewProps {
  language: Language;
  theme: ThemeMode;
  t: Translations;
  location: SelectedLocation;
  designatedLocations: SelectedLocation[];
  onSelectLocation: (loc: SelectedLocation) => void;
  onOpenLocationModal: () => void;
  days: EarthquakeWindowDays;
  onChangeDays: (days: EarthquakeWindowDays) => void;
  minMag: number;
  onChangeMinMag: (mag: number) => void;
  earthquakes: EarthquakeEvent[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
  radiusKm: number;
}

export function EarthquakesView({
  language,
  theme,
  t,
  location,
  designatedLocations,
  onSelectLocation,
  onOpenLocationModal,
  days,
  onChangeDays,
  minMag,
  onChangeMinMag,
  earthquakes,
  loading,
  error,
  onRefresh,
  radiusKm,
}: EarthquakesViewProps) {
  const [selectedQuakeId, setSelectedQuakeId] = useState<string | null>(null);
  const locale = language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US';

  const stats = useMemo(() => {
    if (earthquakes.length === 0) {
      return {count: 0, maxMag: null as number | null, nearestKm: null as number | null};
    }
    let maxMag = earthquakes[0].magnitude;
    let nearestKm = earthquakes[0].distanceKm;
    for (const eq of earthquakes) {
      if (eq.magnitude > maxMag) maxMag = eq.magnitude;
      if (eq.distanceKm < nearestKm) nearestKm = eq.distanceKm;
    }
    return {count: earthquakes.length, maxMag, nearestKm};
  }, [earthquakes]);

  const dayOptions: Array<{value: EarthquakeWindowDays; label: string}> = [
    {value: 7, label: t.earthquakes.window7d},
    {value: 30, label: t.earthquakes.window30d},
    {value: 90, label: t.earthquakes.window90d},
  ];

  const magOptions: Array<{value: number; label: string}> = [
    {value: 1.5, label: t.earthquakes.minMagAll},
    {value: 2.5, label: t.earthquakes.minMag25},
    {value: 4.0, label: t.earthquakes.minMag40},
  ];

  const formatDateTime = (ms: number) =>
    new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));

  return (
    <div className="space-y-6">
      {/* Header & Designated Location Controls */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">{t.earthquakes.title}</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.earthquakes.subtitle}</p>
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

        {/* Designated Location Bar */}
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
                onClick={() => {
                  setSelectedQuakeId(null);
                  onSelectLocation(loc);
                }}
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

        {/* Time Window & Magnitude Filter */}
        <div className="mt-4 flex flex-col justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1.5">
            {dayOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setSelectedQuakeId(null);
                  onChangeDays(opt.value);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  days === opt.value
                    ? 'bg-[#08142B] text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#071021] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="inline-flex self-start rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-[#071021]">
            {magOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setSelectedQuakeId(null);
                  onChangeMinMag(opt.value);
                }}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                  minMag === opt.value
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-[#112240] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Non-prediction scientific note */}
      <section className="rounded-xl border border-slate-200 bg-white/80 px-5 py-3.5 dark:border-slate-800 dark:bg-[#08142B]">
        <div className="flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
          <span>{t.earthquakes.cannotPredictNote}</span>
        </div>
      </section>

      {/* Summary KPI Row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0A1529]">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.earthquakes.monitoringRadius}</div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {radiusKm} {t.common.km}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0A1529]">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.earthquakes.totalEvents}</div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {stats.count}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0A1529]">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.earthquakes.maxMagnitude}</div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {stats.maxMag !== null ? `M ${stats.maxMag.toFixed(1)}` : '—'}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0A1529]">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {t.earthquakes.nearestEvent} ({location.name})
          </div>
          <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {stats.nearestKm !== null ? `~${stats.nearestKm} ${t.common.km}` : '—'}
          </div>
        </div>
      </div>

      {error ? (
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
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Interactive Map */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0A1529] xl:col-span-7">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {t.earthquakes.mapTitle} — {location.name}
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                R = {radiusKm} {t.common.km}
              </span>
            </div>
            {loading ? (
              <div className="h-[380px] animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60 sm:h-[460px]" />
            ) : (
              <EarthquakeMap
                earthquakes={earthquakes}
                selectedQuakeId={selectedQuakeId}
                onSelectQuake={(eq) => setSelectedQuakeId(eq.id)}
                userLocation={location}
                radiusKm={radiusKm}
                theme={theme}
                language={language}
                t={t}
              />
            )}
          </section>

          {/* Scoped Events List */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0A1529] xl:col-span-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {t.earthquakes.listTitle}
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {earthquakes.length}
              </span>
            </div>

            {loading ? (
              <div className="space-y-2.5">
                {[0, 1, 2, 3, 4].map((row) => (
                  <div key={row} className="h-14 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800/60" />
                ))}
              </div>
            ) : earthquakes.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F6F8FC] p-8 text-center dark:border-slate-800 dark:bg-[#071021]">
                <ShieldCheck className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">{t.earthquakes.noMatchingQuakes}</p>
              </div>
            ) : (
              <div className="max-h-[460px] divide-y divide-slate-100 overflow-y-auto pr-1 dark:divide-slate-800">
                {earthquakes.map((eq) => {
                  const selected = eq.id === selectedQuakeId;
                  const magTone =
                    eq.magnitude >= 5.0
                      ? 'text-red-700 dark:text-red-400'
                      : eq.magnitude >= 3.8
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-[#08142B] dark:text-blue-300';

                  return (
                    <div
                      key={eq.id}
                      className={`flex items-center justify-between gap-3 rounded-lg px-2.5 py-3 transition-colors ${
                        selected ? 'bg-blue-50/80 dark:bg-blue-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedQuakeId(eq.id)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <span className={`w-13 shrink-0 font-mono text-sm font-bold tabular-nums ${magTone}`}>
                          M {eq.magnitude.toFixed(1)}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-slate-900 dark:text-white">{eq.place}</div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                            <span>{formatDateTime(eq.time)}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {t.earthquakes.depth}: {eq.depthKm} {t.common.km}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              ~{eq.distanceKm} {t.common.km}
                            </span>
                            {eq.tsunami === 1 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-semibold text-red-700 dark:text-red-400">
                                  {t.earthquakes.tsunamiFlag}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </button>
                      <a
                        href={eq.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        <span>USGS</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
