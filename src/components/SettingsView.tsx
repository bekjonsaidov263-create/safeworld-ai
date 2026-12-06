import {Bell, Check, Globe, MapPin, Moon, Plus, ShieldCheck, Sun, Trash2} from 'lucide-react';
import type {Translations} from '../i18n/translations';
import {PRESET_CITIES} from '../services/safetyApi';
import type {Language, SelectedLocation, ThemeMode, UserPreferences} from '../types/safety';

interface SettingsViewProps {
  t: Translations;
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  location: SelectedLocation;
  designatedLocations: SelectedLocation[];
  onSelectLocation: (loc: SelectedLocation) => void;
  onAddDesignatedLocation: (loc: SelectedLocation) => void;
  onRemoveDesignatedLocation: (id: string) => void;
  onOpenLocationModal: () => void;
}

export function SettingsView({
  t,
  preferences,
  onUpdatePreferences,
  location,
  designatedLocations,
  onSelectLocation,
  onAddDesignatedLocation,
  onRemoveDesignatedLocation,
  onOpenLocationModal,
}: SettingsViewProps) {
  const languages: Array<{code: Language; label: string; native: string}> = [
    {code: 'uz', label: "O'zbekcha", native: "O'zbek tili"},
    {code: 'ru', label: 'Русский', native: 'Русский язык'},
    {code: 'en', label: 'English', native: 'English'},
  ];

  const themes: Array<{mode: ThemeMode; label: string; icon: typeof Sun}> = [
    {mode: 'light', label: t.settings.lightMode, icon: Sun},
    {mode: 'dark', label: t.settings.darkMode, icon: Moon},
  ];

  const radiusOptions = [250, 500, 1000];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
        <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">{t.settings.title}</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.settings.subtitle}</p>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Language Selection */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {t.settings.languageSection}
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.settings.languageDesc}</p>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {languages.map((lang) => {
              const active = preferences.language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onUpdatePreferences({language: lang.code})}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[#08142B] bg-[#08142B] text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-[#F6F8FC] text-slate-900 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="text-sm font-semibold">{lang.label}</div>
                  <div className={`mt-0.5 text-xs ${active ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'}`}>
                    {lang.native}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Appearance */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
          <div className="flex items-center gap-2">
            <Sun className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {t.settings.appearanceSection}
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.settings.appearanceDesc}</p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {themes.map((item) => {
              const Icon = item.icon;
              const active = preferences.theme === item.mode;
              return (
                <button
                  key={item.mode}
                  type="button"
                  onClick={() => onUpdatePreferences({theme: item.mode})}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#08142B] bg-[#08142B] text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-[#F6F8FC] text-slate-900 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#071021] dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="text-sm font-semibold whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Designated Locations Manager */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-slate-500 dark:text-slate-400" />
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {t.settings.locationSection}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenLocationModal}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#08142B] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#10244a] dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{t.common.addLocation}</span>
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.settings.locationDesc}</p>

          <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {designatedLocations.map((loc) => {
              const active = loc.id === location.id;
              return (
                <div key={loc.id} className="flex items-center justify-between gap-3 px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onSelectLocation(loc)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                        active
                          ? 'bg-[#08142B] text-white dark:bg-blue-600'
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {active ? <Check className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {loc.name}
                        {loc.country ? ` · ${loc.country}` : ''}
                      </div>
                    </div>
                  </button>

                  {designatedLocations.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemoveDesignatedLocation(loc.id)}
                      aria-label={t.common.remove}
                      className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{t.common.preciseLocationHidden}</span>
          </div>

          <div className="mt-4">
            <div className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">{t.settings.manualCityTitle}</div>
            <div className="flex flex-wrap gap-2">
              {PRESET_CITIES.slice(0, 6).map((city) => (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => onAddDesignatedLocation(city)}
                  className="rounded-lg border border-slate-200 bg-[#F6F8FC] px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#071021] dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  + {city.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Notification & Radius Preferences */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {t.settings.notificationsSection}
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.settings.notificationsDesc}</p>

          <div className="mt-4 space-y-3">
            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F6F8FC] px-4 py-3 dark:border-slate-800 dark:bg-[#071021]">
              <span className="text-sm text-slate-800 dark:text-slate-200">{t.settings.toggleWeatherAdvisories}</span>
              <input
                type="checkbox"
                checked={preferences.enableWeatherAdvisories}
                onChange={(e) => onUpdatePreferences({enableWeatherAdvisories: e.target.checked})}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F6F8FC] px-4 py-3 dark:border-slate-800 dark:bg-[#071021]">
              <span className="text-sm text-slate-800 dark:text-slate-200">{t.settings.toggleSeismicAlerts}</span>
              <input
                type="checkbox"
                checked={preferences.enableSeismicAlerts}
                onChange={(e) => onUpdatePreferences({enableSeismicAlerts: e.target.checked})}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F6F8FC] px-4 py-3 dark:border-slate-800 dark:bg-[#071021]">
              <span className="text-sm text-slate-800 dark:text-slate-200">{t.settings.toggleDemoNotifications}</span>
              <input
                type="checkbox"
                checked={preferences.showDemoNotifications}
                onChange={(e) => onUpdatePreferences({showDemoNotifications: e.target.checked})}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
            </label>

            <div className="pt-2">
              <div className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.settings.seismicRadiusLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {radiusOptions.map((km) => (
                  <button
                    key={km}
                    type="button"
                    onClick={() => onUpdatePreferences({seismicAlertRadiusKm: km})}
                    className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-medium tabular-nums transition-colors ${
                      preferences.seismicAlertRadiusKm === km
                        ? 'border-[#08142B] bg-[#08142B] text-white dark:border-blue-500 dark:bg-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#071021] dark:text-slate-300'
                    }`}
                  >
                    {km} {t.common.km}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
