"use client";

import { useFetch } from "@/lib/hooks/useFetch";
import { getTodayCalendarEvent } from "@/lib/api/content";

const MONTHS_AZ = [
  "YAN", "FEV", "MAR", "APR", "MAY", "İYN",
  "İYL", "AVQ", "SEN", "OKT", "NOY", "DEK",
];

const WEEKDAYS_AZ = [
  "Bazar",
  "Bazar ertəsi",
  "Çərşənbə axşamı",
  "Çərşənbə",
  "Cümə axşamı",
  "Cümə",
  "Şənbə",
];

export default function CalendarWidget() {
  const { data, loading } = useFetch(getTodayCalendarEvent, []);

  // Computed without Intl/toLocaleDateString: ICU locale data (and thus the
  // weekday string) can differ between the server and browser runtimes,
  // which causes a hydration mismatch.
  const now = new Date();
  const month = MONTHS_AZ[now.getMonth()];
  const day = now.getDate();
  const weekday = WEEKDAYS_AZ[now.getDay()];

  return (
    <div className="flex h-full min-h-0 w-[173px] shrink-0 flex-col overflow-hidden rounded-2xl border border-brand-green-light bg-white/70 backdrop-blur-[2.6px]">
      <div className="flex h-14 shrink-0 items-center justify-center gap-1.5 bg-brand-green-accent text-white">
        <span className="font-poppins text-xl font-semibold leading-none">{day}</span>
        <span className="font-poppins text-xs font-medium">{month}</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 px-4 text-center">
        <p className="font-poppins text-base capitalize text-text-primary">{weekday}</p>
        <p className="font-open-sans text-sm text-text-secondary">
          {loading ? "Yüklənir..." : data?.title ?? "Bu günki təqvim"}
        </p>
      </div>
    </div>
  );
}
