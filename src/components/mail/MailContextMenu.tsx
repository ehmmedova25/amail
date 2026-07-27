"use client";

import { useEffect, useRef } from "react";
import {
  ReplyIcon,
  ForwardIcon,
  TrashIcon,
  ArchiveIcon,
  SpamIcon,
  MuteIcon,
  StarIcon,
  PrinterIcon,
  MailUnreadIcon,
  DownloadIcon,
} from "../icons";

type MailContextMenuProps = {
  position: { x: number; y: number };
  onClose: () => void;
  onReply: () => void;
  onForward: () => void;
  onDelete: () => void;
  onArchive: () => void;
  onSpam: () => void;
  onMute: () => void;
  onStar: () => void;
  onPrint: () => void;
  onMarkUnread: () => void;
  onDownload: () => void;
};

export default function MailContextMenu({
  position,
  onClose,
  onReply,
  onForward,
  onDelete,
  onArchive,
  onSpam,
  onMute,
  onStar,
  onPrint,
  onMarkUnread,
  onDownload,
}: MailContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const items = [
    { label: "Cavab verin", icon: ReplyIcon, onClick: onReply },
    { label: "Yönləndirin", icon: ForwardIcon, onClick: onForward },
    "divider" as const,
    { label: "Silin", icon: TrashIcon, onClick: onDelete },
    { label: "Arşivləyin", icon: ArchiveIcon, onClick: onArchive },
    { label: "Spam", icon: SpamIcon, onClick: onSpam },
    { label: "Səssizə alın", icon: MuteIcon, onClick: onMute },
    "divider" as const,
    { label: "Ulduzlayın", icon: StarIcon, onClick: onStar },
    { label: "Çap edin", icon: PrinterIcon, onClick: onPrint },
    { label: "Oxunmamış kimi qeyd edin", icon: MailUnreadIcon, onClick: onMarkUnread },
    { label: "Mesajı endirin", icon: DownloadIcon, onClick: onDownload },
  ];

  return (
    <div
      ref={ref}
      style={{ top: position.y, left: position.x }}
      className="fixed z-30 flex w-[290px] flex-col gap-[9px] rounded-xl bg-white p-5 shadow-[0px_0px_6px_0px_rgba(158,158,158,0.25)]"
    >
      {items.map((item, i) =>
        item === "divider" ? (
          <div key={i} className="h-px w-full bg-border-light" />
        ) : (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              item.onClick();
              onClose();
            }}
            className="flex w-full items-center gap-2 text-left font-poppins text-base text-text-secondary hover:text-text-primary"
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </button>
        )
      )}
    </div>
  );
}
