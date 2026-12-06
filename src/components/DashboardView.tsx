import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  Bot,
  CloudRain,
  Compass,
  Droplets,
  ExternalLink,
  Flame,
  MapPin,
  Plus,
  RefreshCw,
  Shield,
  ShieldCheck,
  Snowflake,
  Sun,
  Wind,
} from 'lucide-react';
import {EMERGENCY_GUIDES_BY_LANG, GUIDE_ORDER} from '../data/guidesData';
import {getGuideVisual, getWeatherCategoryVisual, VISUAL_ASSETS} from '../data/visualAssets';
import {decodeWeatherCode, type Translations} from '../i18n/translations';
import {evaluateWeatherRisks} from '../services/safetyApi';
import type {
  EarthquakeEvent,
  EmergencyGuideId,
  Language,
  NavSection,
  SafetyNotification,
  SelectedLocation,
  WeatherResponse,
} from '../types/safety';
import {EventImage} from './EventImage';
import {HourlyWeatherChart} from './HourlyWeatherChart';
import {WeatherEventSearch} from './WeatherEventSearch';

interface DashboardViewProps {
  language: Language;
  t: Translations;
  location: SelectedLocation;
  designatedLocations: SelectedLocation[];
  onSelectLocation: (loc: SelectedLocation) => void;
  radiusKm: number;
  weather: WeatherResponse | null;
  weatherLoading: boolean;
  weatherError: string | null;
  onRetryWeather: () => void;
  earthquakes: EarthquakeEvent[];
  quakesLoading: boolean;
  quakesError: string | null;
  onRetryQuakes: () => void;
  notifications: SafetyNotification[];
  onNavigate: (section: NavSection) => void;
  onOpenGuide: (guideId: EmergencyGuideId) => void;
  onOpenLocationModal: () => void;
}

function getGuideIcon(id: EmergencyGuideId) {
  switch (id) {
    case 'earthquakes':
      return Activity;
    case 'floods':
      return CloudRain;
    case 'fires':
      return Flame;
    case 'winds':
      return Wind;
    case 'heat':
      return Sun;
    case 'cold':
      return Snowflake;
  }
}

function getGuideImageKind(id: EmergencyGuideId): 'earthquake' | 'rain' | 'fire' | 'wind' | 'sun' | 'snow' {
  switch (id) {
    case 'earthquakes':
      return 'earthquake';
    case 'floods':
      return 'rain';
    case 'fires':
      return 'fire';
    case 'winds':
      return 'wind';
    case 'heat':
      return 'sun';
    case 'cold':
      return 'snow';
  }
}

export function DashboardView({
  language,
  t,
  location,
  designatedLocations,
  onSelectLocation,
  radiusKm,
  weather,
  weatherLoading,
  weatherError,
  onRetryWeather,
  earthquakes,
  quakesLoading,
  quakesError,
  onRetryQuakes,
  notifications,
  onNavigate,
  onOpenGuide,
  onOpenLocationModal,
}: DashboardViewProps) {
  const weatherCondition = weather ? decodeWeatherCode(weather.current.weatherCode, language) : null;
  const risks = weather ? evaluateWeatherRisks(weather, language) : [];
  const guides = EMERGENCY_GUIDES_BY_LANG[language];

  const weatherImageSrc = weatherCondition
    ? getWeatherCategoryVisual(weatherCondition.category)
    : VISUAL_ASSETS.sunHeat;

  const formatTime = (ms: number) =>
    new Intl.DateTimeFormat(language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));

  return (
    <div className="space-y-7">
      {/* Executive Dark Navy Command Hero with Visual Weather Context & Telemetry Matrix */}
      <section className="overflow-hidden rounded-2xl border border-[#172B4D] bg-[#08142B] bg-navy-grid text-white shadow-sm">
        <div className="grid grid-cols-1 divide-y divide-slate-800/90 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left Command Identity & Designated Location Switcher */}
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-blue-200/90">
                <span>SafeWorld AI</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>{t.dashboard.designatedScopeBadge}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="font-mono tabular-nums">
                  {location.name} ({radiusKm} {t.common.km})
                </span>
              </div>

              <h1 className="font-display text-2xl font-bold tracking-tight text-balance text-white sm:text-3xl">
                {location.name} — {t.dashboard.welcomeTitle}
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-300">{t.dashboard.welcomeSubtitle}</p>
            </div>

            {/* Designated Locations Quick Switcher */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {designatedLocations.map((loc) => {
                  const isActive = loc.id === location.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => onSelectLocation(loc)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'border-blue-400 bg-blue-600 text-white'
                          : 'border-slate-700 bg-[#0D1E3D] text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      <MapPin className="h-3 w-3" />
                      <span>{loc.name}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={onOpenLocationModal}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-600 px-3 py-1.5 text-xs font-medium text-blue-300 transition-colors hover:border-blue-400 hover:text-white whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{t.common.addLocation}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('assistant')}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#08142B] transition-colors hover:bg-blue-50 whitespace-nowrap shrink-0"
                >
                  <Bot className="h-4 w-4 text-blue-700" />
                  <span>{t.common.askAi}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('earthquakes')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0D1E3D] px-4 py-2 text-xs font-medium text-slate-100 transition-colors hover:bg-[#142952] whitespace-nowrap shrink-0"
                >
                  <Activity className="h-4 w-4 text-blue-300" />
                  <span>{t.nav.earthquakes}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Visual Condition Header + Regional Telemetry Matrix */}
          <div className="flex flex-col divide-y divide-slate-800/90 bg-[#0A1833]/85 lg:col-span-5">
            <div className="relative h-32 overflow-hidden">
              <EventImage
                src={weatherImageSrc}
                alt={weatherCondition?.label || location.name}
                kind={weatherCondition?.category === 'rain' ? 'rain' : weatherCondition?.category === 'snow' ? 'snow' : 'sun'}
                className="h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08142B] via-[#08142B]/55 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between px-5 pb-3.5">
                <div>
                  <div className="text-xs text-blue-200">{t.dashboard.currentWeatherTitle}</div>
                  <div className="text-base font-semibold text-white">
                    {weather ? weatherCondition?.label : weatherLoading ? t.common.loading : t.common.noData}
                  </div>
                </div>
                <div className="font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                  {weather ? `${Math.round(weather.current.temperature)}°C` : '—'}
                </div>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-3 divide-x divide-slate-800/90">
              <div className="p-4 sm:p-5">
                <div className="text-xs text-slate-400">{t.dashboard.wind}</div>
                <div className="mt-1.5 font-mono text-xl font-bold text-white tabular-nums">
                  {weatherLoading ? '...' : weather ? Math.round(weather.current.windSpeed) : '—'}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                  {t.common.kmh}
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="text-xs text-slate-400">{t.earthquakes.totalEvents}</div>
                <div className="mt-1.5 font-mono text-xl font-bold text-white tabular-nums">
                  {quakesLoading ? '...' : quakesError ? '—' : earthquakes.length}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                  {radiusKm} {t.common.km}
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="text-xs text-slate-400">{t.dashboard.precipitation}</div>
                <div className="mt-1.5 font-mono text-xl font-bold text-white tabular-nums">
                  {weatherLoading ? '...' : weather ? weather.current.precipitation.toFixed(1) : '—'}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                  {t.common.mm}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/90 bg-[#061023] px-6 py-3 text-xs text-slate-300 sm:px-8">
          <span>
            {t.common.emergencyBannerTitle}: <strong className="font-semibold text-white">{t.common.emergencyNumbersShort}</strong>
          </span>
          <span className="text-slate-400">{t.common.designatedOnlyNotice}</span>
        </div>
      </section>

      {/* Row 2: Weather Event Finder ("Qachon yomg'ir, qor, shamol yog'adi?") with Visual Cards */}
      {weather && !weatherLoading && !weatherError && (
        <WeatherEventSearch weather={weather} location={location} language={language} t={t} />
      )}

      {/* Row 3: Hourly Weather Curve (7 cols) & Forecast Risk Posture (5 cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {t.dashboard.hourlyCurveTitle}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {location.name} · Open-Meteo
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('weather')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400 whitespace-nowrap shrink-0"
            >
              <span>{t.common.viewAll}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {weatherLoading ? (
            <div className="mt-6 h-44 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800/60" />
          ) : weatherError || !weather ? (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-300">
              <p>{t.common.apiUnavailable}</p>
              <button
                type="button"
                onClick={onRetryWeather}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>{t.common.retry}</span>
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <HourlyWeatherChart hourly={weather.hourly} language={language} precipLabel={t.weather.precipProb} />

              <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Droplets className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                  <span>
                    {t.dashboard.humidity}: <strong className="tabular-nums text-slate-900 dark:text-white">{Math.round(weather.current.humidity)}%</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Compass className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                  <span>
                    {t.dashboard.windDirection}: <strong className="tabular-nums text-slate-900 dark:text-white">{Math.round(weather.current.windDirection)}°</strong>
                  </span>
                </div>
                <div className="flex items-center justify-end gap-2 text-slate-600 dark:text-slate-300">
                  <span>
                    {t.dashboard.feelsLike}: <strong className="tabular-nums text-slate-900 dark:text-white">{Math.round(weather.current.apparentTemperature)}°C</strong>
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Weather Risk Indicators */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-5">
          <div>
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {t.dashboard.weatherRiskTitle}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {location.name} · {t.common.forecastOnlyBadge}
                </p>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">Open-Meteo</span>
            </div>

            {weatherLoading ? (
              <div className="mt-5 space-y-3">
                <div className="h-14 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800/60" />
                <div className="h-14 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800/60" />
              </div>
            ) : weatherError || !weather ? (
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{t.common.noData}</p>
            ) : (
              <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                {risks.map((risk) => {
                  const levelLabel =
                    risk.level === 'high'
                      ? t.dashboard.riskHigh
                      : risk.level === 'moderate'
                        ? t.dashboard.riskModerate
                        : t.dashboard.riskLow;
                  const levelColor =
                    risk.level === 'high'
                      ? 'text-red-700 dark:text-red-400'
                      : risk.level === 'moderate'
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-emerald-700 dark:text-emerald-400';

                  return (
                    <div key={risk.id} className="flex items-start justify-between gap-3 py-3.5 first:pt-2 last:pb-1">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                          <span>{risk.title}</span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                          <span className={`text-xs ${levelColor}`}>{levelLabel}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{risk.detail}</p>
                      </div>
                      <div className="shrink-0 font-mono text-xs font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                        {risk.metric}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {t.common.officialWarningDistinction}
          </p>
        </section>
      </div>

      {/* Row 4: Regional Earthquakes (with visual seismic illustration) & Regional Notifications */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-7">
          <div className="relative h-28 overflow-hidden bg-[#08142B]">
            <EventImage
              src={VISUAL_ASSETS.earthquake}
              alt={t.dashboard.recentEarthquakesTitle}
              kind="earthquake"
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08142B]/90 via-[#08142B]/45 to-transparent" />
            <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between px-6 pb-3.5 text-white">
              <div>
                <h2 className="font-display text-base font-semibold">{t.dashboard.recentEarthquakesTitle}</h2>
                <p className="text-xs text-slate-200">
                  {location.name} ({radiusKm} {t.common.km}) · USGS
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('earthquakes')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-200 hover:text-white hover:underline whitespace-nowrap shrink-0"
              >
                <span>{t.common.viewAll}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="p-6">
            {quakesLoading ? (
              <div className="space-y-2.5">
                {[0, 1, 2].map((row) => (
                  <div key={row} className="h-12 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800/60" />
                ))}
              </div>
            ) : quakesError ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-300">
                <p>{t.common.apiUnavailable}</p>
                <button
                  type="button"
                  onClick={onRetryQuakes}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>{t.common.retry}</span>
                </button>
              </div>
            ) : earthquakes.length === 0 ? (
              <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F6F8FC] p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-300">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{t.dashboard.noRecentQuakesInRadius}</span>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {earthquakes.slice(0, 5).map((eq) => {
                  const magTone =
                    eq.magnitude >= 5.0
                      ? 'text-red-700 dark:text-red-400'
                      : eq.magnitude >= 3.8
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-[#08142B] dark:text-blue-300';
                  return (
                    <div key={eq.id} className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className={`w-14 shrink-0 font-mono text-sm font-bold tabular-nums ${magTone}`}>
                          M {eq.magnitude.toFixed(1)}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-slate-900 dark:text-white">{eq.place}</div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                            <span>{formatTime(eq.time)}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {t.dashboard.depthLabel}: {eq.depthKm} {t.common.km}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              ~{eq.distanceKm} {t.common.km}
                            </span>
                          </div>
                        </div>
                      </div>
                      <a
                        href={eq.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.earthquakes.usgsLink}
                        className="shrink-0 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-5">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-slate-500 dark:text-slate-400" />
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {t.dashboard.notificationsTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('notifications')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400 whitespace-nowrap shrink-0"
            >
              <span>{t.common.viewAll}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {notifications.length === 0 ? (
            <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{t.notifications.emptyState}</p>
          ) : (
            <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
              {notifications.slice(0, 4).map((note) => (
                <div key={note.id} className="py-3 first:pt-2 last:pb-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    {note.severity === 'high' ? (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-red-600 dark:text-red-400" />
                    ) : (
                      <Shield className="h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-blue-400" />
                    )}
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {note.isDemo ? t.common.demoLabel : note.sourceLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatTime(note.timestamp)}</span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-900 dark:text-white">{note.title}</div>
                  <p className="mt-0.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">{note.message}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Row 5: Visual Emergency Guides Gallery (Instant visual recognition per hazard) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {t.dashboard.quickGuidesTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.guides.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('guides')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400 whitespace-nowrap shrink-0"
          >
            <span>{t.common.viewAll}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_ORDER.map((guideId) => {
            const guide = guides[guideId];
            const Icon = getGuideIcon(guideId);
            return (
              <button
                key={guideId}
                type="button"
                onClick={() => onOpenGuide(guideId)}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-[#F9FBFE] text-left transition-colors hover:border-blue-400 dark:border-slate-800 dark:bg-[#071021] dark:hover:border-blue-600"
              >
                <div className="relative h-36 w-full overflow-hidden bg-[#08142B]">
                  <EventImage
                    src={getGuideVisual(guideId)}
                    alt={guide.title}
                    kind={getGuideImageKind(guideId)}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/85 via-[#050B18]/25 to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-blue-200" />
                      <span className="font-display text-base font-bold">{guide.title}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-200 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
                <div className="p-4">
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {guide.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
