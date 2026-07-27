import { apiRequest } from "./client";
import { mockEnabled, mockDelay } from "./mock";
import { MOCK_CALENDAR_EVENT, MOCK_NEWS, MOCK_WEATHER } from "./mock/data";

// NOTE: Endpoint paths below are placeholders — update once the Swagger
// spec is shared. Response shapes drive the widget UI, so keep the field
// names in sync with the real API when it's wired in.

export type WeatherInfo = {
  city: string;
  country: string;
  temperatureC: number;
  condition: string;
  feelsLikeC: number;
  windKmh: number;
  humidityPercent: number;
};

export function getCurrentWeather() {
  if (mockEnabled()) return mockDelay(MOCK_WEATHER);
  return apiRequest<WeatherInfo>("/content/weather");
}

export type CalendarEvent = {
  date: string; // ISO date
  title: string;
};

export function getTodayCalendarEvent() {
  if (mockEnabled()) return mockDelay(MOCK_CALENDAR_EVENT);
  return apiRequest<CalendarEvent>("/content/calendar/today");
}

export type NewsArticle = {
  id: string;
  title: string;
  publishedAt: string; // ISO datetime
  imageUrl: string;
};

export function getLatestNews() {
  if (mockEnabled()) return mockDelay(MOCK_NEWS);
  return apiRequest<NewsArticle[]>("/content/news?limit=5");
}
