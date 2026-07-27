"use client";

import Image from "next/image";
import { useFetch } from "@/lib/hooks/useFetch";
import { getCurrentWeather } from "@/lib/api/content";

export default function WeatherWidget() {
  const { data, loading } = useFetch(getCurrentWeather, []);

  return (
    <div className="relative flex h-full min-h-0 w-full flex-1 flex-col justify-start rounded-2xl border border-brand-green-light bg-white/70 p-5 backdrop-blur-[2.6px]">
      <div className="flex flex-col gap-1">
        <p className="font-poppins text-base font-medium text-text-primary">
          {loading ? "Yüklənir..." : `${data?.city ?? "Baku"}, ${data?.country ?? "Azerbaijan"}`}
        </p>
        <p className="font-open-sans text-base text-brand-green-accent">
          {loading || !data
            ? "—"
            : `${Math.round(data.temperatureC)}°C, ${data.condition}`}
        </p>
      </div>
      <Image
        src="/icons/weather-sun-cloud.svg"
        alt=""
        width={90}
        height={65}
        className="pointer-events-none absolute bottom-3 right-3"
      />
    </div>
  );
}
