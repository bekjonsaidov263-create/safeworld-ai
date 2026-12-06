import L from 'leaflet';
import {useEffect, useRef} from 'react';
import type {Translations} from '../i18n/translations';
import type {EarthquakeEvent, Language, SelectedLocation, ThemeMode} from '../types/safety';

interface EarthquakeMapProps {
  earthquakes: EarthquakeEvent[];
  selectedQuakeId: string | null;
  onSelectQuake: (eq: EarthquakeEvent) => void;
  userLocation: SelectedLocation;
  radiusKm: number;
  theme: ThemeMode;
  language: Language;
  t: Translations;
}

export function EarthquakeMap({
  earthquakes,
  selectedQuakeId,
  onSelectQuake,
  userLocation,
  radiusKm,
  theme,
  language,
  t,
}: EarthquakeMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [userLocation.latitude, userLocation.longitude],
      zoom: 6,
      minZoom: 3,
      maxZoom: 12,
    });

    const markersLayer = L.layerGroup().addTo(map);
    mapRef.current = map;
    markersLayerRef.current = markersLayer;

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Re-center map on designated location & radius whenever active location or radius changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const zoom = radiusKm <= 250 ? 7 : radiusKm <= 600 ? 6 : 5;
    map.setView([userLocation.latitude, userLocation.longitude], zoom, {animate: true});
  }, [userLocation.id, userLocation.latitude, userLocation.longitude, radiusKm]);

  // Update tile layer when light/dark mode switches
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileUrl =
      theme === 'dark'
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

    const layer = L.tileLayer(tileUrl, {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 18,
    }).addTo(map);

    tileLayerRef.current = layer;
  }, [theme]);

  // Render designated monitoring perimeter + scoped earthquakes inside radius
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    // Designated monitoring perimeter ring
    L.circle([userLocation.latitude, userLocation.longitude], {
      radius: radiusKm * 1000,
      color: theme === 'dark' ? '#60a5fa' : '#1d4ed8',
      weight: 1.5,
      dashArray: '6 5',
      fillColor: '#1d4ed8',
      fillOpacity: 0.06,
    })
      .bindTooltip(`${userLocation.name} (${radiusKm} ${t.common.km})`, {direction: 'top'})
      .addTo(layer);

    // Center region pin (non-precise generalized location)
    L.circleMarker([userLocation.latitude, userLocation.longitude], {
      radius: 6,
      color: '#ffffff',
      weight: 2,
      fillColor: '#08142b',
      fillOpacity: 1,
    })
      .bindTooltip(userLocation.name, {direction: 'bottom'})
      .addTo(layer);

    const locale = language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US';

    earthquakes.forEach((eq) => {
      const isSelected = eq.id === selectedQuakeId;
      const color = eq.magnitude >= 5.0 ? '#dc2626' : eq.magnitude >= 3.8 ? '#d97706' : '#1d4ed8';
      const radius = Math.max(6, Math.min(18, eq.magnitude * 2.8));

      const marker = L.circleMarker([eq.latitude, eq.longitude], {
        radius: isSelected ? radius + 3 : radius,
        color: isSelected ? '#ffffff' : color,
        weight: isSelected ? 2.5 : 1.5,
        fillColor: color,
        fillOpacity: isSelected ? 0.95 : 0.78,
      });

      const dateText = new Intl.DateTimeFormat(locale, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(eq.time));

      const popupContainer = document.createElement('div');
      popupContainer.className = 'text-xs space-y-1';

      const magLine = document.createElement('div');
      magLine.className = 'font-bold text-sm';
      magLine.textContent = `M ${eq.magnitude.toFixed(1)} — ${eq.place}`;

      const detailLine = document.createElement('div');
      detailLine.textContent = `${dateText} · ${t.earthquakes.depth}: ${eq.depthKm} ${t.common.km} · ~${eq.distanceKm} ${t.common.km}`;

      const linkLine = document.createElement('a');
      linkLine.href = eq.url;
      linkLine.target = '_blank';
      linkLine.rel = 'noopener noreferrer';
      linkLine.className = 'inline-block mt-1 font-medium text-blue-600 underline';
      linkLine.textContent = t.earthquakes.usgsLink;

      popupContainer.append(magLine, detailLine, linkLine);

      marker.bindPopup(popupContainer);
      marker.on('click', () => onSelectQuake(eq));
      marker.addTo(layer);

      if (isSelected) {
        marker.openPopup();
      }
    });
  }, [earthquakes, selectedQuakeId, userLocation, radiusKm, theme, language, t, onSelectQuake]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedQuakeId) return;
    const eq = earthquakes.find((item) => item.id === selectedQuakeId);
    if (eq) {
      map.flyTo([eq.latitude, eq.longitude], Math.max(map.getZoom(), 7), {duration: 0.5});
    }
  }, [selectedQuakeId, earthquakes]);

  return (
    <div
      ref={containerRef}
      className="h-[380px] w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 sm:h-[460px]"
    />
  );
}
