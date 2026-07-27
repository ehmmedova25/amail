"use client";

import Toggle from "./Toggle";
import { useFetch } from "@/lib/hooks/useFetch";
import {
  getNotificationSettings,
  updateNotificationSettings,
  type NotificationSettings,
} from "@/lib/api/settings";

const ROWS: { key: keyof NotificationSettings; title: string; description: string }[] = [
  {
    key: "newMailEnabled",
    title: "Yeni məktub bildirişləri",
    description: "Gələnlər qutusuna yeni məktub düşdükdə xəbərdar et",
  },
  {
    key: "securityAlertsEnabled",
    title: "Təhlükəsizlik xəbərdarlıqları",
    description: "Hesaba giriş və ya şifrə dəyişikliyi zamanı bildiriş göndər",
  },
  {
    key: "systemUpdatesEnabled",
    title: "Sistem yenilənmələri",
    description: "Platforma yenilikləri haqqında məlumat al",
  },
];

export default function NotificationsCard() {
  const { data: settings, setData } = useFetch(getNotificationSettings, []);

  function handleToggle(key: keyof NotificationSettings, checked: boolean) {
    if (!settings) return;
    setData({ ...settings, [key]: checked });
    updateNotificationSettings({ [key]: checked });
  }

  return (
    <div className="flex w-full flex-1 flex-col gap-4 rounded-2xl border border-[rgba(36,143,52,0.2)] bg-white p-5 lg:p-[28px_32px]">
      <h2 className="font-poppins text-base font-medium text-text-primary">Bildirişlər</h2>
      <div className="flex flex-col gap-5">
        {ROWS.map(({ key, title, description }) => (
          <div
            key={key}
            className="flex items-center justify-between gap-4 rounded-xl border border-border-light bg-panel-bg p-4"
          >
            <div className="flex flex-col gap-1">
              <span className="font-poppins text-base font-medium text-text-primary">{title}</span>
              <span className="font-open-sans text-xs text-text-secondary">{description}</span>
            </div>
            {settings && (
              <Toggle
                checked={settings[key]}
                onChange={(checked) => handleToggle(key, checked)}
                label={title}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
