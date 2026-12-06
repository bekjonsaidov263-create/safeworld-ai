export type Language = 'uz' | 'ru' | 'en';
export type ThemeMode = 'light' | 'dark';

export type NavSection =
  | 'dashboard'
  | 'weather'
  | 'earthquakes'
  | 'assistant'
  | 'guides'
  | 'notifications'
  | 'settings';

export type LocationSource = 'preset' | 'search' | 'gps';

export interface SelectedLocation {
  id: string;
  name: string;
  region?: string;
  country: string;
  latitude: number;
  longitude: number;
  source: LocationSource;
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

export interface WeatherCurrent {
  time: string;
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  precipitation: number;
  rain: number;
  showers: number;
  snowfall: number;
  weatherCode: number;
  cloudCover: number;
  pressure: number;
  windSpeed: number;
  windDirection: number;
  windGusts: number;
}

export interface WeatherHourlyItem {
  time: string;
  temperature: number;
  precipitationProbability: number;
  precipitation: number;
  rain: number;
  snowfall: number;
  weatherCode: number;
  windSpeed: number;
  windGusts: number;
}

export interface WeatherDailyItem {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationSum: number;
  windSpeedMax: number;
  windGustsMax: number;
}

export interface WeatherResponse {
  timezone: string;
  current: WeatherCurrent;
  hourly: WeatherHourlyItem[];
  hourlyAll: WeatherHourlyItem[];
  daily: WeatherDailyItem[];
}

export type WeatherEventFilterKey = 'rain' | 'snow' | 'wind' | 'clear' | 'storm' | 'frost' | 'heat';

export interface WeatherEventWindow {
  id: string;
  eventType: WeatherEventFilterKey;
  startTime: string;
  endTime: string;
  hoursCount: number;
  minTemp: number;
  maxTemp: number;
  totalPrecipMm: number;
  totalSnowCm: number;
  maxPrecipProb: number;
  maxWindKmh: number;
  maxGustKmh: number;
}

export type RiskLevel = 'low' | 'moderate' | 'high';

export interface WeatherRiskIndicator {
  id: 'wind' | 'precipitation' | 'heat' | 'cold' | 'storm';
  level: RiskLevel;
  title: string;
  metric: string;
  detail: string;
}

export type EarthquakeWindowDays = 7 | 30 | 90;

export interface EarthquakeEvent {
  id: string;
  magnitude: number;
  place: string;
  time: number;
  updated: number;
  url: string;
  depthKm: number;
  latitude: number;
  longitude: number;
  tsunami: number;
  alert: string | null;
  distanceKm: number;
}

export type EmergencyGuideId = 'earthquakes' | 'floods' | 'fires' | 'winds' | 'heat' | 'cold';

export interface EmergencyGuideContent {
  id: EmergencyGuideId;
  title: string;
  summary: string;
  before: string[];
  during: string[];
  after: string[];
  warnings: string[];
}

export interface SafetyNotification {
  id: string;
  locationName: string;
  sourceType: 'weather_forecast' | 'usgs_seismic' | 'demo';
  severity: 'info' | 'advisory' | 'high';
  title: string;
  message: string;
  timestamp: number;
  sourceLabel: string;
  linkUrl?: string;
  isDemo: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export interface UserPreferences {
  language: Language;
  theme: ThemeMode;
  seismicAlertRadiusKm: number;
  enableWeatherAdvisories: boolean;
  enableSeismicAlerts: boolean;
  showDemoNotifications: boolean;
}
