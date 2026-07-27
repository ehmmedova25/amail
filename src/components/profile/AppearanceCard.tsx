"use client";

import { SunIcon, MonitorIcon, MoonIcon, RadioCheckedIcon } from "../icons";
import { useFetch } from "@/lib/hooks/useFetch";
import { getThemePreference, updateThemePreference, type ThemePreference } from "@/lib/api/settings";

const OPTIONS: { value: ThemePreference; label: string; icon: typeof SunIcon }[] = [
  { value: "light", label: "Açıq rejim", icon: SunIcon },
  { value: "system", label: "Sistem", icon: MonitorIcon },
  { value: "dark", label: "Tünd rejim", icon: MoonIcon },
];

export default function AppearanceCard() {
  const { data: theme, setData } = useFetch(getThemePreference, []);

  function handleSelect(value: ThemePreference) {
    setData(value);
    updateThemePreference(value);
  }

  return (
    <div className="w-full rounded-2xl border border-[rgba(36,143,52,0.2)] bg-white p-5 lg:p-[28px_32px]">
      <h2 className="mb-4 font-poppins text-base font-medium text-text-primary">Görünüş</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {OPTIONS.map(({ value, label, icon: Icon }) => {
          const isActive = theme === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => handleSelect(value)}
              className={`flex items-center gap-3 rounded-xl border p-4 ${
                isActive ? "border-brand-green-accent bg-white" : "border-border-light bg-panel-bg"
              }`}
            >
              <Icon className="text-text-primary" />
              <span className="flex-1 text-left font-poppins text-base text-text-primary">{label}</span>
              {isActive && <RadioCheckedIcon className="shrink-0 text-brand-green-accent" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
