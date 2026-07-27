"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon, PaperclipIcon, StarIcon } from "../icons";

const OPTIONS = [
  { value: "all", label: "Hamısı", icon: (c: string) => <Image src="/icons/filter-all.svg" alt="" width={20} height={20} className={c} /> },
  { value: "unread", label: "Oxunmamış", icon: (c: string) => <Image src="/icons/filter-unread.svg" alt="" width={20} height={20} className={c} /> },
  { value: "read", label: "Oxunmuş", icon: (c: string) => <Image src="/icons/filter-read.svg" alt="" width={20} height={20} className={c} /> },
  { value: "attachment", label: "Qoşmalı", icon: (c: string) => <PaperclipIcon className={c} /> },
  { value: "starred", label: "Ulduzlu", icon: (c: string) => <StarIcon className={c} filled /> },
  { value: "unstarred", label: "Ulduzsuz", icon: (c: string) => <StarIcon className={c} /> },
];

type FilterDropdownProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function FilterDropdown({ value, onChange }: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-[76px] items-center justify-center gap-1 rounded-md bg-white py-1.5 pl-2 pr-1 font-poppins text-base font-medium text-text-primary hover:bg-section-bg"
      >
        Filtr
        <ChevronDownIcon />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-20 mt-2 flex w-[184px] flex-col gap-[9px] rounded-xl bg-white p-5 shadow-[0px_0px_6px_0px_rgba(158,158,158,0.25)]">
          {OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 text-left font-poppins text-base ${
                value === opt.value ? "text-brand-green" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {opt.icon("h-5 w-5")}
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
