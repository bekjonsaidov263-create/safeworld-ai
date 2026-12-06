import type {EmergencyGuideId, WeatherEventFilterKey} from '../types/safety';

export const VISUAL_ASSETS = {
  earthquake: '/src/assets/images/hazard_earthquake_1796546730743.jpg',
  rainFlood: '/src/assets/images/weather_rain_flood_1796546731679.jpg',
  fire: '/src/assets/images/hazard_fire_1796546732061.jpg',
  windStorm: '/src/assets/images/weather_wind_storm_1796546731776.jpg',
  snowCold: '/src/assets/images/weather_snow_cold_1796546731189.jpg',
  sunHeat: '/src/assets/images/weather_sun_heat_1796546732896.jpg',
} as const;

export function getGuideVisual(id: EmergencyGuideId): string {
  switch (id) {
    case 'earthquakes':
      return VISUAL_ASSETS.earthquake;
    case 'floods':
      return VISUAL_ASSETS.rainFlood;
    case 'fires':
      return VISUAL_ASSETS.fire;
    case 'winds':
      return VISUAL_ASSETS.windStorm;
    case 'heat':
      return VISUAL_ASSETS.sunHeat;
    case 'cold':
      return VISUAL_ASSETS.snowCold;
  }
}

export function getWeatherCategoryVisual(
  category: 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm',
): string {
  switch (category) {
    case 'rain':
      return VISUAL_ASSETS.rainFlood;
    case 'snow':
      return VISUAL_ASSETS.snowCold;
    case 'storm':
      return VISUAL_ASSETS.windStorm;
    case 'clear':
      return VISUAL_ASSETS.sunHeat;
    case 'fog':
    case 'cloudy':
      return VISUAL_ASSETS.windStorm;
  }
}

export function getWeatherEventVisual(eventType: WeatherEventFilterKey): string {
  switch (eventType) {
    case 'rain':
      return VISUAL_ASSETS.rainFlood;
    case 'snow':
    case 'frost':
      return VISUAL_ASSETS.snowCold;
    case 'wind':
    case 'storm':
      return VISUAL_ASSETS.windStorm;
    case 'clear':
    case 'heat':
      return VISUAL_ASSETS.sunHeat;
  }
}
