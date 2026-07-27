"use client";

import { useState } from "react";
import Image from "next/image";
import { useFetch } from "@/lib/hooks/useFetch";
import { getLatestNews } from "@/lib/api/content";
import { ArrowLeftIcon, ArrowRightIcon } from "../icons";

// Manual DD.MM.YYYY, HH:MM formatting (matching the Figma copy) instead of
// toLocaleString, whose output depends on ICU locale data that can differ
// between server and browser and isn't guaranteed to include az-AZ.
function formatPublishedAt(iso: string) {
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}, ${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}

export default function NewsWidget() {
  const { data, loading } = useFetch(getLatestNews, []);
  const [index, setIndex] = useState(0);

  const articles = data ?? [];
  const current = articles[index];

  function goPrev() {
    setIndex((i) => (i - 1 + articles.length) % articles.length);
  }

  function goNext() {
    setIndex((i) => (i + 1) % articles.length);
  }

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col items-stretch gap-3 rounded-2xl border border-brand-green-light bg-white/70 p-5 backdrop-blur-[2.6px]">
      <div className="flex items-center justify-between">
        <span className="font-poppins text-base font-medium text-[#1E293B]">Xəbərlər</span>
        <a href="#" className="font-open-sans text-xs text-brand-green-accent underline">
          Hamısına bax
        </a>
      </div>

      <div className="relative min-h-[120px] w-full flex-1 overflow-hidden rounded-[10px] border border-black/[0.24] bg-section-bg">
        {current?.imageUrl ? (
          <Image
            src={current.imageUrl}
            alt={current.title}
            fill
            sizes="(min-width: 1024px) 373px, 100vw"
            className="object-cover"
          />
        ) : (
          <Image
            src="/images/news-thumb-29507f.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 373px, 100vw"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex flex-col items-end gap-2">
        <p className="font-open-sans text-xs text-text-secondary">
          {loading
            ? "Yüklənir..."
            : current
            ? formatPublishedAt(current.publishedAt)
            : "—"}
        </p>
        <p className="font-poppins text-sm text-text-primary">
          {current?.title ?? "Yeniliklər tezliklə burada görünəcək."}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {articles.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-[#00A859]" : "w-1.5 bg-[#EFEFEF]"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={articles.length < 2}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-green-accent text-brand-green-accent disabled:opacity-40"
            aria-label="Əvvəlki xəbər"
          >
            <ArrowLeftIcon className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={articles.length < 2}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-green-accent text-brand-green-accent disabled:opacity-40"
            aria-label="Növbəti xəbər"
          >
            <ArrowRightIcon className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
