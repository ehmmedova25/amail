"use client";

import { useEffect, useRef, useState } from "react";
import {
  MoreIcon,
  BackArrowIcon,
  ReplyIcon,
  ForwardIcon,
  DownloadIcon,
  PaperclipIcon,
  ChevronDownIcon,
  StarIcon,
  ArchiveIcon,
  SpamIcon,
  TrashIcon,
  MuteIcon,
  PrinterIcon,
} from "../icons";
import Button from "../Button";
import InlineComposer from "./InlineComposer";
import { useFetch } from "@/lib/hooks/useFetch";
import {
  getMailDetail,
  toggleMailStar,
  toggleMailMute,
  moveMailToFolder,
  deleteMail,
  markMailRead,
} from "@/lib/api/mail";

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatSentTime(iso: string) {
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

type MailDetailProps = {
  mailId: string;
  onBack: () => void;
};

export default function MailDetail({ mailId, onBack }: MailDetailProps) {
  const { data: mail, loading } = useFetch(() => getMailDetail(mailId), [mailId]);
  const [composerMode, setComposerMode] = useState<"reply" | "forward" | null>(null);
  const [composerMailId, setComposerMailId] = useState(mailId);
  const composerRef = useRef<HTMLDivElement>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const [isStarred, setIsStarred] = useState(false);

  if (composerMailId !== mailId) {
    setComposerMailId(mailId);
    setComposerMode(null);
    setMoreOpen(false);
  }

  useEffect(() => {
    if (mail) setIsStarred(mail.isStarred);
  }, [mail]);

  useEffect(() => {
    if (composerMode) {
      composerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [composerMode]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleStar() {
    setIsStarred((s) => !s);
    toggleMailStar(mailId, !isStarred).catch(() => {});
  }

  const moreActions = [
    { label: "Cavab verin", icon: ReplyIcon, onClick: () => setComposerMode("reply") },
    { label: "Yönləndirin", icon: ForwardIcon, onClick: () => setComposerMode("forward") },
    { label: "Silin", icon: TrashIcon, onClick: () => deleteMail(mailId).then(onBack).catch(() => {}) },
    { label: "Arxivləyin", icon: ArchiveIcon, onClick: () => moveMailToFolder(mailId, "archive").then(onBack).catch(() => {}) },
    { label: "Spam", icon: SpamIcon, onClick: () => moveMailToFolder(mailId, "spam").then(onBack).catch(() => {}) },
    { label: "Səssizə alın", icon: MuteIcon, onClick: () => toggleMailMute(mailId, true).catch(() => {}) },
    { label: "Ulduzlayın", icon: StarIcon, onClick: handleStar },
    { label: "Çap edin", icon: PrinterIcon, onClick: () => window.print() },
    { label: "Oxunmamış kimi qeyd edin", icon: null, onClick: () => markMailRead(mailId, false).then(onBack).catch(() => {}) },
    { label: "Mesajı endirin", icon: DownloadIcon, onClick: () => {} },
  ];

  return (
    <div className="flex h-full w-full flex-col overflow-y-auto bg-white">
      <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-8 py-5 xl:py-7">
        <div className="flex items-center gap-4">
          <button type="button" onClick={onBack} className="text-text-primary" aria-label="Geri">
            <BackArrowIcon />
          </button>
          <span className="h-6 w-px bg-border-light" />
          <button
            type="button"
            onClick={handleStar}
            aria-label={isStarred ? "Ulduzu sil" : "Ulduz əlavə et"}
            className="text-text-secondary hover:text-brand-green-accent"
          >
            <StarIcon className="h-5 w-5" filled={isStarred} />
          </button>
          <button
            type="button"
            onClick={() => moveMailToFolder(mailId, "archive").then(onBack).catch(() => {})}
            aria-label="Arxivlə"
            className="text-text-secondary hover:text-text-primary"
          >
            <ArchiveIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => moveMailToFolder(mailId, "spam").then(onBack).catch(() => {})}
            aria-label="Spam et"
            className="text-text-secondary hover:text-text-primary"
          >
            <SpamIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => deleteMail(mailId).then(onBack).catch(() => {})}
            aria-label="Sil"
            className="text-text-secondary hover:text-text-primary"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="relative" ref={moreRef}>
          <button
            type="button"
            onClick={() => setMoreOpen((o) => !o)}
            className="text-text-secondary hover:text-text-primary"
            aria-label="Daha çox"
          >
            <MoreIcon />
          </button>
          {moreOpen && (
            <div className="absolute right-0 top-full z-20 mt-2 flex w-[220px] flex-col gap-3 rounded-xl bg-white p-5 shadow-[0px_0px_6px_0px_rgba(158,158,158,0.25)]">
              {moreActions.map(({ label, icon: Icon, onClick }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    onClick();
                    setMoreOpen(false);
                  }}
                  className="flex items-center gap-2 text-left font-poppins text-base text-text-secondary hover:text-text-primary"
                >
                  {Icon ? (
                    <Icon className="h-5 w-5" />
                  ) : (
                    <span className="h-2 w-2 shrink-0 rounded-full bg-brand-green-accent" />
                  )}
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {loading && (
        <p className="px-8 py-8 font-open-sans text-text-secondary">Yüklənir...</p>
      )}

      {mail && (
        <div className="flex flex-1 flex-col gap-10 px-8 py-6">
          <div className="flex flex-col gap-5">
            <h1 className="font-poppins text-2xl font-medium text-text-primary">{mail.subject}</h1>

            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-poppins text-base font-semibold text-text-primary"
                  style={{ backgroundColor: mail.senderAvatarColor }}
                >
                  {mail.senderInitial}
                </span>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-poppins text-base font-medium text-text-primary">
                      {mail.senderName}
                    </span>
                    <span className="h-6 w-px bg-border-light" />
                    <span className="font-open-sans text-sm text-text-secondary">
                      {mail.senderEmail}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-text-secondary">
                    <span className="font-open-sans text-sm">Kimə: {mail.recipientLabel}</span>
                    <ChevronDownIcon className="h-4 w-4" />
                  </div>
                </div>
              </div>
              <span className="shrink-0 font-open-sans text-sm text-text-secondary">
                {formatSentTime(mail.sentAt)}
              </span>
            </div>
          </div>

          <div
            className="flex flex-col gap-5 font-open-sans text-base text-text-primary"
            dangerouslySetInnerHTML={{ __html: mail.bodyHtml }}
          />

          {mail.attachments.length > 0 && (
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PaperclipIcon className="h-5 w-5 text-text-primary" />
                  <span className="font-poppins text-base font-medium text-text-primary">
                    Qoşmalar ({mail.attachments.length} fayl)
                  </span>
                </div>
                <button type="button" aria-label="Hamısını endir" className="text-text-primary">
                  <DownloadIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {mail.attachments.map((att) => (
                  <a
                    key={att.id}
                    href={att.url}
                    download
                    className="flex h-[86px] w-[220px] shrink-0 items-center gap-0 rounded-[7px] border border-text-primary p-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFDAD6]">
                      <DownloadIcon className="h-5 w-5 text-[#BA1A1A]" />
                    </span>
                    <span className="ml-3 min-w-0 flex-1">
                      <span className="block truncate font-poppins text-sm font-medium text-text-primary">
                        {att.fileName}
                      </span>
                      <span className="block font-open-sans text-xs text-text-secondary">
                        {formatFileSize(att.fileSizeBytes)}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {composerMode ? (
            <div ref={composerRef}>
              <InlineComposer mode={composerMode} mail={mail} onClose={() => setComposerMode(null)} />
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Button variant="outline" leftIcon={<ReplyIcon />} onClick={() => setComposerMode("reply")}>
                Cavabla
              </Button>
              <Button variant="outline-gray" rightIcon={<ForwardIcon />} onClick={() => setComposerMode("forward")}>
                Yönləndir
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
