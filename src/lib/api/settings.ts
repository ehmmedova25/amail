import { apiRequest } from "./client";
import { mockEnabled, mockDelay } from "./mock";
import { MOCK_NOTIFICATION_SETTINGS, MOCK_DEVICES, MOCK_THEME_PREFERENCE } from "./mock/data";

// NOTE: Endpoint paths below are placeholders — update once the Swagger
// spec is shared.

export type NotificationSettings = {
  newMailEnabled: boolean;
  securityAlertsEnabled: boolean;
  systemUpdatesEnabled: boolean;
};

export function getNotificationSettings() {
  if (mockEnabled()) return mockDelay(MOCK_NOTIFICATION_SETTINGS);
  return apiRequest<NotificationSettings>("/settings/notifications");
}

export function updateNotificationSettings(payload: Partial<NotificationSettings>) {
  if (mockEnabled()) return mockDelay({ ...MOCK_NOTIFICATION_SETTINGS, ...payload });
  return apiRequest<NotificationSettings>("/settings/notifications", {
    method: "PATCH",
    body: payload,
  });
}

export type Device = {
  id: string;
  name: string;
  os: string;
  location: string;
  activity: string;
  isCurrent: boolean;
};

export function getActiveDevices() {
  if (mockEnabled()) return mockDelay(MOCK_DEVICES);
  return apiRequest<Device[]>("/settings/devices");
}

export function logoutDevice(id: string) {
  if (mockEnabled()) return mockDelay(undefined);
  return apiRequest<void>(`/settings/devices/${id}`, { method: "DELETE" });
}

export type ThemePreference = "light" | "system" | "dark";

export function getThemePreference() {
  if (mockEnabled()) return mockDelay(MOCK_THEME_PREFERENCE);
  return apiRequest<ThemePreference>("/settings/theme");
}

export function updateThemePreference(theme: ThemePreference) {
  if (mockEnabled()) return mockDelay(theme);
  return apiRequest<ThemePreference>("/settings/theme", {
    method: "PATCH",
    body: { theme },
  });
}
