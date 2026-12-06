import {Check, Crosshair, MapPin, Search, ShieldCheck, Trash2, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {Translations} from '../i18n/translations';
import {PRESET_CITIES, reverseGeocode, searchCities} from '../services/safetyApi';
import type {GeocodingResult, Language, SelectedLocation} from '../types/safety';

interface LocationSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedLocation: SelectedLocation;
  designatedLocations: SelectedLocation[];
  onSelectLocation: (loc: SelectedLocation) => void;
  onAddDesignatedLocation: (loc: SelectedLocation) => void;
  onRemoveDesignatedLocation: (id: string) => void;
  language: Language;
  t: Translations;
}

export function LocationSelectorModal({
  isOpen,
  onClose,
  selectedLocation,
  designatedLocations,
  onSelectLocation,
  onAddDesignatedLocation,
  onRemoveDesignatedLocation,
  language,
  t,
}: LocationSelectorModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setSearchError(null);
      setGpsError(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearchError(null);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      setSearchError(null);
      try {
        const list = await searchCities(trimmed, language);
        setResults(list);
      } catch {
        setSearchError(t.common.apiUnavailable);
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 320);

    return () => clearTimeout(timer);
  }, [query, language, t.common.apiUnavailable]);

  if (!isOpen) return null;

  const handleRequestGeolocation = () => {
    setGpsError(null);
    if (!('geolocation' in navigator)) {
      setGpsError(t.common.gpsNotSupported);
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const approxLat = Number(position.coords.latitude.toFixed(2));
        const approxLon = Number(position.coords.longitude.toFixed(2));
        const geo = await reverseGeocode(approxLat, approxLon);
        onAddDesignatedLocation({
          id: `gps-${approxLat}-${approxLon}`,
          name: geo.name,
          region: geo.region,
          country: geo.country || '',
          latitude: approxLat,
          longitude: approxLon,
          source: 'gps',
        });
        setGpsLoading(false);
        onClose();
      },
      () => {
        setGpsLoading(false);
        setGpsError(t.common.gpsPermissionDenied);
      },
      {enableHighAccuracy: false, timeout: 9000, maximumAge: 300000},
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0A1529]">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 id="location-modal-title" className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {t.common.designatedLocations}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.common.designatedOnlyNotice}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Saved Designated Locations List */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.settings.savedLocationsTitle}
              </span>
              <button
                type="button"
                onClick={handleRequestGeolocation}
                disabled={gpsLoading}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#08142B] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#12264d] disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Crosshair className="h-3.5 w-3.5" />
                <span>{gpsLoading ? t.common.gpsRequesting : t.common.useMyLocation}</span>
              </button>
            </div>

            {gpsError && (
              <p className="mb-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
                {gpsError}
              </p>
            )}

            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {designatedLocations.map((loc) => {
                const isActive = loc.id === selectedLocation.id;
                return (
                  <div key={loc.id} className="flex items-center justify-between gap-3 px-4 py-3">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectLocation(loc);
                        onClose();
                      }}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                          isActive
                            ? 'bg-[#08142B] text-white dark:bg-blue-600'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {isActive ? <Check className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {loc.name}
                          {loc.country ? ` · ${loc.country}` : ''}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {isActive ? t.common.active : loc.region || loc.country}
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
            <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{t.common.locationPrivacyNote}</span>
            </div>
          </div>

          {/* Search & Add New Designated City */}
          <div>
            <label htmlFor="modal-city-search" className="mb-2 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t.common.addLocation}
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="modal-city-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.weather.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#071021] dark:text-white"
              />
            </div>

            {searching && <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{t.weather.searchingCities}</p>}
            {searchError && <p className="mt-2 text-xs text-red-600 dark:text-red-400">{searchError}</p>}

            {results.length > 0 && (
              <div className="mt-2 max-h-48 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {results.map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => {
                      onAddDesignatedLocation({
                        id: `city-${city.id}`,
                        name: city.name,
                        region: city.admin1,
                        country: city.country,
                        latitude: city.latitude,
                        longitude: city.longitude,
                        source: 'search',
                      });
                      setQuery('');
                      setResults([]);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
                  >
                    <span className="font-medium text-slate-900 dark:text-white">{city.name}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {[city.admin1, city.country].filter(Boolean).join(' · ')}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {query.trim().length >= 2 && !searching && !searchError && results.length === 0 && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{t.weather.noCitiesFound}</p>
            )}
          </div>

          {/* Regional Presets */}
          <div>
            <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">{t.weather.popularCities}</div>
            <div className="flex flex-wrap gap-2">
              {PRESET_CITIES.map((city) => {
                const alreadyAdded = designatedLocations.some((d) => d.id === city.id);
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => {
                      onAddDesignatedLocation(city);
                      onClose();
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      alreadyAdded
                        ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#071021] dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="whitespace-nowrap">{city.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
