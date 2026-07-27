"use client";

import { useEffect, useRef, useState } from "react";
import { MoreIcon, MailUnreadIcon, StarIcon, MuteIcon } from "../icons";

type MailQuickMenuProps = {
  onMarkUnread: () => void;
  onStar: () => void;
  onMute: () => void;
};

export default function MailQuickMenu({ onMarkUnread, onStar, onMute }: MailQuickMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const items = [
    { label: "Oxunmamış kimi qeyd edin", icon: MailUnreadIcon, onClick: onMarkUnread },
    { label: "Ulduz əlavə edin", icon: StarIcon, onClick: onStar },
    { label: "Səssizə alın", icon: MuteIcon, onClick: onMute },
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        aria-label="Sürətli əməliyyatlar"
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text-secondary hover:bg-white hover:text-text-primary ${
          open ? "bg-white text-text-primary" : ""
        }`}
      >
        <MoreIcon className="h-4 w-4" />
      </button>
      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute right-0 top-full z-20 mt-1 flex w-[290px] flex-col gap-[9px] rounded-xl bg-white p-5 shadow-[0px_0px_6px_0px_rgba(158,158,158,0.25)]"
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                item.onClick();
                setOpen(false);
              }}
              className="flex w-full items-center gap-2 text-left font-poppins text-base text-text-secondary hover:text-text-primary"
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
