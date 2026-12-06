import {
  Activity,
  Bell,
  BookOpen,
  Bot,
  CloudSun,
  LayoutDashboard,
  MapPin,
  Menu,
  Settings,
  Shield,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {AssistantView} from './components/AssistantView';
import {DashboardView} from './components/DashboardView';
import {EarthquakesView} from './components/EarthquakesView';
import {GuidesView} from './components/GuidesView';
import {LocationSelectorModal} from './components/LocationSelectorModal';
import {NotificationsView} from './components/NotificationsView';
import {SettingsView} from './components/SettingsView';
import {WeatherView} from './components/WeatherView';
import {translationsByLang} from './i18n/translations';
import {
  buildNotificationsFromRealData,
  fetchScopedEarthquakes,
  fetchWeather,
  PRESET_CITIES,
} from './services/safetyApi';
import type {
  EarthquakeEvent,
  EarthquakeWindowDays,
  EmergencyGuideId,
  NavSection,
  SelectedLocation,
  UserPreferences,
  WeatherResponse,
} from './types/safety';

const PREFS_STORAGE_KEY = 'safeworld_ai_prefs_v2';
const DESIGNATED_LOCATIONS_KEY = 'safeworld_ai_designated_locations_v2';
const ACTIVE_LOCATION_ID_KEY = 'safeworld_ai_active_location_id_v2';

const DEFAULT_PREFERENCES: UserPreferences = {
  language: 'uz',
  theme: 'light',
  seismicAlertRadiusKm: 500,
  enableWeatherAdvisories: true,
  enableSeismicAlerts: true,
  showDemoNotifications: true,
};

function loadSavedPreferences(): UserPreferences {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    return {
      language: parsed.language === 'ru' || parsed.language === 'en' || parsed.language === 'uz' ? parsed.language : 'uz',
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      seismicAlertRadiusKm: typeof parsed.seismicAlertRadiusKm === 'number' ? parsed.seismicAlertRadiusKm : 500,
      enableWeatherAdvisories: parsed.enableWeatherAdvisories ?? true,
      enableSeismicAlerts: parsed.enableSeismicAlerts ?? true,
      showDemoNotifications: parsed.showDemoNotifications ?? true,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function loadSavedDesignatedLocations(): SelectedLocation[] {
  try {
    const raw = localStorage.getItem(DESIGNATED_LOCATIONS_KEY);
    if (!raw) return [PRESET_CITIES[0]];
    const parsed = JSON.parse(raw) as SelectedLocation[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter(
        (loc) =>
          loc &&
          typeof loc.id === 'string' &&
          typeof loc.name === 'string' &&
          typeof loc.latitude === 'number' &&
          typeof loc.longitude === 'number',
      );
    }
    return [PRESET_CITIES[0]];
  } catch {
    return [PRESET_CITIES[0]];
  }
}

export default function App() {
  const [preferences, setPreferences] = useState<UserPreferences>(loadSavedPreferences);
  const [designatedLocations, setDesignatedLocations] = useState<SelectedLocation[]>(loadSavedDesignatedLocations);
  const [activeLocationId, setActiveLocationId] = useState<string>(() => {
    const saved = localStorage.getItem(ACTIVE_LOCATION_ID_KEY);
    return saved || PRESET_CITIES[0].id;
  });

  const activeLocation = useMemo(() => {
    return designatedLocations.find((l) => l.id === activeLocationId) ?? designatedLocations[0] ?? PRESET_CITIES[0];
  }, [designatedLocations, activeLocationId]);

  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [activeGuideId, setActiveGuideId] = useState<EmergencyGuideId>('earthquakes');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  const [quakeDays, setQuakeDays] = useState<EarthquakeWindowDays>(30);
  const [quakeMinMag, setQuakeMinMag] = useState<number>(1.5);
  const [earthquakes, setEarthquakes] = useState<EarthquakeEvent[]>([]);
  const [quakesLoading, setQuakesLoading] = useState(true);
  const [quakesError, setQuakesError] = useState<string | null>(null);

  const t = translationsByLang[preferences.language];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', preferences.theme === 'dark');
    document.documentElement.lang = preferences.language;
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    localStorage.setItem(DESIGNATED_LOCATIONS_KEY, JSON.stringify(designatedLocations));
  }, [designatedLocations]);

  useEffect(() => {
    localStorage.setItem(ACTIVE_LOCATION_ID_KEY, activeLocation.id);
  }, [activeLocation.id]);

  const handleSelectLocation = (loc: SelectedLocation) => {
    setActiveLocationId(loc.id);
  };

  const handleAddDesignatedLocation = (loc: SelectedLocation) => {
    setDesignatedLocations((prev) => {
      const exists = prev.some((item) => item.id === loc.id);
      return exists ? prev : [...prev, loc];
    });
    setActiveLocationId(loc.id);
  };

  const handleRemoveDesignatedLocation = (id: string) => {
    setDesignatedLocations((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((item) => item.id !== id);
      if (activeLocationId === id && next[0]) {
        setActiveLocationId(next[0].id);
      }
      return next;
    });
  };

  const loadWeather = useCallback(async () => {
    setWeatherLoading(true);
    setWeatherError(null);
    try {
      const data = await fetchWeather(activeLocation.latitude, activeLocation.longitude);
      setWeather(data);
    } catch (err) {
      setWeatherError(err instanceof Error ? err.message : 'Weather error');
    } finally {
      setWeatherLoading(false);
    }
  }, [activeLocation.latitude, activeLocation.longitude]);

  const loadQuakes = useCallback(async () => {
    setQuakesLoading(true);
    setQuakesError(null);
    try {
      const data = await fetchScopedEarthquakes({
        location: activeLocation,
        radiusKm: preferences.seismicAlertRadiusKm,
        days: quakeDays,
        minMag: quakeMinMag,
      });
      setEarthquakes(data);
    } catch (err) {
      setQuakesError(err instanceof Error ? err.message : 'Earthquake error');
    } finally {
      setQuakesLoading(false);
    }
  }, [activeLocation, preferences.seismicAlertRadiusKm, quakeDays, quakeMinMag]);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  useEffect(() => {
    loadQuakes();
  }, [loadQuakes]);

  const notifications = useMemo(
    () =>
      buildNotificationsFromRealData(weather, earthquakes, activeLocation, preferences.language, {
        radiusKm: preferences.seismicAlertRadiusKm,
        enableWeather: preferences.enableWeatherAdvisories,
        enableSeismic: preferences.enableSeismicAlerts,
        showDemo: preferences.showDemoNotifications,
      }),
    [weather, earthquakes, activeLocation, preferences],
  );

  const navItems: Array<{id: NavSection; label: string; icon: typeof LayoutDashboard}> = [
    {id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard},
    {id: 'weather', label: t.nav.weather, icon: CloudSun},
    {id: 'earthquakes', label: t.nav.earthquakes, icon: Activity},
    {id: 'assistant', label: t.nav.assistant, icon: Bot},
    {id: 'guides', label: t.nav.guides, icon: BookOpen},
    {id: 'notifications', label: t.nav.notifications, icon: Bell},
    {id: 'settings', label: t.nav.settings, icon: Settings},
  ];

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
  };

  const handleOpenGuide = (guideId: EmergencyGuideId) => {
    setActiveGuideId(guideId);
    setActiveSection('guides');
    setMobileMenuOpen(false);
  };

  const activeNavLabel = navItems.find((item) => item.id === activeSection)?.label ?? t.nav.dashboard;

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#0A1628] dark:bg-[#050B18] dark:text-slate-100 lg:flex">
      {/* Desktop Deep Navy Navigation Rail */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-800/80 bg-[#08142B] text-slate-100 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="flex items-center gap-2.5 border-b border-slate-800/80 px-6 py-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
            <Shield className="h-4 w-4" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap text-white">
            SafeWorld AI
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:bg-[#0F2244] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-800/80 p-4 text-xs text-slate-400">
          <div className="font-medium text-slate-200">{t.common.emergencyBannerTitle}</div>
          <div className="mt-1 tabular-nums">{t.common.emergencyNumbersShort}</div>
        </div>
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/65"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-50 flex w-72 max-w-[85vw] flex-col bg-[#08142B] text-slate-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-400" />
                <span className="font-display text-base font-bold text-white">SafeWorld AI</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 px-3 py-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-colors ${
                      active ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-[#0F2244] hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean 3-Zone Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200/90 bg-white/95 px-4 py-3 backdrop-blur-xs dark:border-slate-800 dark:bg-[#0A1529]/95 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="truncate font-display text-sm font-semibold text-slate-900 dark:text-white">
              {activeNavLabel}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F6F8FC] px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#071021] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <MapPin className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" />
              <span className="max-w-[140px] truncate">{activeLocation.name}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('assistant')}
              className="hidden items-center gap-1.5 rounded-lg bg-[#08142B] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#10244a] dark:bg-blue-600 dark:hover:bg-blue-500 sm:inline-flex whitespace-nowrap shrink-0"
            >
              <Bot className="h-3.5 w-3.5" />
              <span>{t.nav.assistant}</span>
            </button>
          </div>
        </header>

        {/* Active View Viewport */}
        <main className="mx-auto w-full max-w-[1280px] flex-1 p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSection}-${activeLocation.id}`}
              initial={{opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -4}}
              transition={{duration: 0.16}}
            >
              {activeSection === 'dashboard' && (
                <DashboardView
                  language={preferences.language}
                  t={t}
                  location={activeLocation}
                  designatedLocations={designatedLocations}
                  onSelectLocation={handleSelectLocation}
                  radiusKm={preferences.seismicAlertRadiusKm}
                  weather={weather}
                  weatherLoading={weatherLoading}
                  weatherError={weatherError}
                  onRetryWeather={loadWeather}
                  earthquakes={earthquakes}
                  quakesLoading={quakesLoading}
                  quakesError={quakesError}
                  onRetryQuakes={loadQuakes}
                  notifications={notifications}
                  onNavigate={handleNavigate}
                  onOpenGuide={handleOpenGuide}
                  onOpenLocationModal={() => setLocationModalOpen(true)}
                />
              )}

              {activeSection === 'weather' && (
                <WeatherView
                  language={preferences.language}
                  t={t}
                  location={activeLocation}
                  designatedLocations={designatedLocations}
                  onSelectLocation={handleSelectLocation}
                  onOpenLocationModal={() => setLocationModalOpen(true)}
                  weather={weather}
                  loading={weatherLoading}
                  error={weatherError}
                  onRefresh={loadWeather}
                />
              )}

              {activeSection === 'earthquakes' && (
                <EarthquakesView
                  language={preferences.language}
                  theme={preferences.theme}
                  t={t}
                  location={activeLocation}
                  designatedLocations={designatedLocations}
                  onSelectLocation={handleSelectLocation}
                  onOpenLocationModal={() => setLocationModalOpen(true)}
                  days={quakeDays}
                  onChangeDays={setQuakeDays}
                  minMag={quakeMinMag}
                  onChangeMinMag={setQuakeMinMag}
                  earthquakes={earthquakes}
                  loading={quakesLoading}
                  error={quakesError}
                  onRefresh={loadQuakes}
                  radiusKm={preferences.seismicAlertRadiusKm}
                />
              )}

              {activeSection === 'assistant' && (
                <AssistantView
                  language={preferences.language}
                  t={t}
                  location={activeLocation}
                  weather={weather}
                  earthquakes={earthquakes}
                />
              )}

              {activeSection === 'guides' && (
                <GuidesView
                  language={preferences.language}
                  t={t}
                  activeGuideId={activeGuideId}
                  onSelectGuide={setActiveGuideId}
                />
              )}

              {activeSection === 'notifications' && (
                <NotificationsView
                  language={preferences.language}
                  t={t}
                  location={activeLocation}
                  notifications={notifications}
                />
              )}

              {activeSection === 'settings' && (
                <SettingsView
                  t={t}
                  preferences={preferences}
                  onUpdatePreferences={(patch) => setPreferences((prev) => ({...prev, ...patch}))}
                  location={activeLocation}
                  designatedLocations={designatedLocations}
                  onSelectLocation={handleSelectLocation}
                  onAddDesignatedLocation={handleAddDesignatedLocation}
                  onRemoveDesignatedLocation={handleRemoveDesignatedLocation}
                  onOpenLocationModal={() => setLocationModalOpen(true)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Quiet Institutional Footer */}
        <footer className="border-t border-slate-200 px-4 py-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2">
            <span>SafeWorld AI · {t.appTagline}</span>
            <span>Open-Meteo · USGS Earthquake Hazards · Gemini AI</span>
          </div>
        </footer>
      </div>

      {/* Location Selector Modal */}
      <LocationSelectorModal
        isOpen={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        selectedLocation={activeLocation}
        designatedLocations={designatedLocations}
        onSelectLocation={handleSelectLocation}
        onAddDesignatedLocation={handleAddDesignatedLocation}
        onRemoveDesignatedLocation={handleRemoveDesignatedLocation}
        language={preferences.language}
        t={t}
      />
    </div>
  );
}
