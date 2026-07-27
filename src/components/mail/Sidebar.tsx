"use client";

import Button from "../Button";
import { PenIcon, InboxIcon, SendIcon, StarIcon, ArchiveIcon, DraftIcon, SpamIcon, TrashIcon } from "../icons";
import type { MailFolder } from "@/lib/api/mail";

const FOLDERS: { folder: MailFolder; label: string; icon: typeof InboxIcon }[] = [
  { folder: "inbox", label: "Gələnlər", icon: InboxIcon },
  { folder: "sent", label: "Göndərilənlər", icon: SendIcon },
  { folder: "starred", label: "Seçilmişlər", icon: StarIcon },
  { folder: "archive", label: "Arxiv", icon: ArchiveIcon },
  { folder: "drafts", label: "Qaralamalar", icon: DraftIcon },
  { folder: "spam", label: "Spam", icon: SpamIcon },
  { folder: "trash", label: "Zibil qutusu", icon: TrashIcon },
];

type SidebarProps = {
  activeFolder: MailFolder;
  onFolderChange: (folder: MailFolder) => void;
  onCompose: () => void;
  unreadCount?: number;
};

export default function Sidebar({
  activeFolder,
  onFolderChange,
  onCompose,
  unreadCount,
}: SidebarProps) {
  return (
    <div className="flex w-[214px] shrink-0 flex-col gap-5">
      <Button variant="filled" leftIcon={<PenIcon />} fullWidth onClick={onCompose}>
        Yeni məktub
      </Button>

      <nav className="flex flex-col gap-2">
        {FOLDERS.map(({ folder, label, icon: Icon }) => {
          const isActive = folder === activeFolder;
          const badge = folder === "inbox" ? unreadCount : undefined;
          return (
            <button
              key={folder}
              type="button"
              onClick={() => onFolderChange(folder)}
              className={`flex items-center justify-between rounded-lg py-2 pl-2 pr-3 text-left transition-colors ${
                isActive
                  ? "border border-brand-green-badge bg-brand-green-hover text-brand-green-accent"
                  : "border border-transparent bg-white text-text-secondary hover:bg-section-bg"
              }`}
            >
              <span className="flex items-center gap-2">
                <Icon className="h-5 w-5" />
                <span className="font-poppins text-base">{label}</span>
              </span>
              {!!badge && (
                <span className="font-poppins text-xs font-medium text-brand-green-accent">{badge}</span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
