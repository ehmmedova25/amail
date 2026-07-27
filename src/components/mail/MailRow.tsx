"use client";

import { PaperclipIcon, MailCheckboxIcon, StarIcon } from "../icons";
import MailQuickMenu from "./MailQuickMenu";
import type { MailListItem } from "@/lib/api/mail";

function formatTimestamp(iso: string) {
  const date = new Date(iso);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();

  if (isToday) {
    return date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  if (isYesterday) return "Dünən";
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

type MailRowProps = {
  mail: MailListItem;
  isSelected: boolean;
  isChecked: boolean;
  selectionMode: boolean;
  onSelect: () => void;
  onToggleCheck: () => void;
  onMarkUnread: () => void;
  onStar: () => void;
  onMute: () => void;
};

export default function MailRow({
  mail,
  isSelected,
  isChecked,
  selectionMode,
  onSelect,
  onToggleCheck,
  onMarkUnread,
  onStar,
  onMute,
}: MailRowProps) {
  const rowBg = mail.isRead && !isSelected
    ? "border-b border-border-light bg-white hover:bg-section-bg"
    : "bg-brand-green-hover";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect()}
      className={`group relative w-full cursor-pointer text-left transition-colors ${rowBg} ${
        isSelected ? "ring-1 ring-inset ring-brand-green" : ""
      }`}
    >
      {!mail.isRead && (
        <span className="absolute left-0 top-0 h-full w-1 bg-brand-green-accent" aria-hidden />
      )}

      {/* Desktop / tablet row */}
      <div className="hidden h-14 items-center gap-4 px-6 md:flex">
        {/* Checkbox overlays the avatar in the same slot (Gmail-style)
            instead of pushing it right, so the avatar column always
            lines up under the toolbar's select-all checkbox. */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleCheck();
          }}
          aria-label={isChecked ? "Seçimi ləğv et" : "Seç"}
          className="relative flex h-9 w-9 shrink-0 items-center justify-center"
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full font-poppins text-base font-semibold text-text-primary transition-opacity ${
              selectionMode || isChecked ? "opacity-0" : "opacity-100 group-hover:opacity-0"
            }`}
            style={{ backgroundColor: mail.senderAvatarColor }}
          >
            {mail.senderInitial}
          </span>
          <span
            className={`absolute inset-0 flex items-center justify-center transition-opacity ${
              selectionMode || isChecked ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            <MailCheckboxIcon checked={isChecked} className="h-5 w-5" />
          </span>
        </button>

        <span className="w-[136px] shrink-0 truncate font-poppins text-base font-semibold text-text-primary">
          {mail.senderName}
        </span>

        <span
          className={`w-[220px] shrink-0 truncate font-poppins text-base text-text-primary ${
            mail.isRead ? "font-medium" : "font-semibold"
          }`}
        >
          {mail.subject}
        </span>

        <span className="min-w-0 flex-1 truncate font-open-sans text-base text-text-secondary">
          — {mail.snippet}
        </span>

        {mail.hasAttachment && <PaperclipIcon className="h-5 w-5 shrink-0 text-text-secondary" />}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onStar();
          }}
          aria-label={mail.isStarred ? "Ulduzu sil" : "Ulduz əlavə et"}
          className={`shrink-0 text-text-secondary transition-opacity hover:text-brand-green-accent ${
            mail.isStarred ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <StarIcon className="h-5 w-5" filled={mail.isStarred} />
        </button>

        <span className="w-16 shrink-0 text-right font-poppins text-base font-medium text-text-primary">
          {formatTimestamp(mail.sentAt)}
        </span>

        <span className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100">
          <MailQuickMenu onMarkUnread={onMarkUnread} onStar={onStar} onMute={onMute} />
        </span>
      </div>

      {/* Mobile row */}
      <div className="flex flex-col gap-1 px-4 py-3 md:hidden">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCheck();
            }}
            aria-label={isChecked ? "Seçimi ləğv et" : "Seç"}
            className="shrink-0"
          >
            <MailCheckboxIcon checked={isChecked} className="h-4 w-4" />
          </button>
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-poppins text-sm font-semibold text-text-primary"
            style={{ backgroundColor: mail.senderAvatarColor }}
          >
            {mail.senderInitial}
          </span>
          <span
            className={`min-w-0 flex-1 truncate font-poppins text-sm text-text-primary ${
              mail.isRead ? "font-medium" : "font-semibold"
            }`}
          >
            {mail.senderName}
          </span>
          {mail.hasAttachment && <PaperclipIcon className="h-4 w-4 shrink-0 text-text-secondary" />}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStar();
            }}
            aria-label={mail.isStarred ? "Ulduzu sil" : "Ulduz əlavə et"}
            className="shrink-0 text-text-secondary"
          >
            <StarIcon className="h-4 w-4" filled={mail.isStarred} />
          </button>
          <span className="shrink-0 font-poppins text-xs font-medium text-text-primary">
            {formatTimestamp(mail.sentAt)}
          </span>
        </div>
        <p
          className={`truncate pl-11 font-poppins text-sm text-text-primary ${
            mail.isRead ? "font-medium" : "font-semibold"
          }`}
        >
          {mail.subject}
        </p>
        <p className="truncate pl-11 font-open-sans text-xs text-text-secondary">— {mail.snippet}</p>
      </div>
    </div>
  );
}
