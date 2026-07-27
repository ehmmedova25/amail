"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  RefreshIcon,
  TrashIcon,
  ArchiveIcon,
  MoveToFolderIcon,
  MoreIcon,
  MailCheckboxIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  StarIcon,
  MuteIcon,
} from "../icons";
import MailRow from "./MailRow";
import FilterDropdown from "./FilterDropdown";
import MailContextMenu from "./MailContextMenu";
import { useFetch } from "@/lib/hooks/useFetch";
import {
  getMailList,
  deleteMail,
  moveMailToFolder,
  toggleMailStar,
  toggleMailMute,
  markMailRead,
  type MailFolder,
} from "@/lib/api/mail";

type MailListProps = {
  folder: MailFolder;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onReply: (id: string) => void;
  onForward: (id: string) => void;
};

const PAGE_SIZE = 50;

export default function MailList({ folder, selectedId, onSelect, onReply, onForward }: MailListProps) {
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [contextMenu, setContextMenu] = useState<{ id: string; x: number; y: number } | null>(null);
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [moreOpen, setMoreOpen] = useState(false);

  // Reset pagination/selection when the folder or filter changes, without an
  // effect (React's recommended "adjusting state during render" pattern).
  const [prevScopeKey, setPrevScopeKey] = useState(`${folder}:${filter}`);
  const scopeKey = `${folder}:${filter}`;
  if (scopeKey !== prevScopeKey) {
    setPrevScopeKey(scopeKey);
    setPage(1);
    setCheckedIds(new Set());
  }

  const { data, loading, error, refetch } = useFetch(
    () => getMailList(folder, { filter: filter === "all" ? undefined : filter, page }),
    [folder, filter, page]
  );

  const searchParams = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();

  const items = (data?.items ?? []).filter(
    (m) =>
      !query ||
      m.senderName.toLowerCase().includes(query) ||
      m.subject.toLowerCase().includes(query) ||
      m.snippet.toLowerCase().includes(query)
  );
  const allChecked = items.length > 0 && checkedIds.size === items.length;
  const total = query ? items.length : data?.total ?? 0;
  const rangeStart = total === 0 ? 0 : query ? 1 : (page - 1) * PAGE_SIZE + 1;
  const rangeEnd = query ? items.length : Math.min(page * PAGE_SIZE, total);
  const hasPrevPage = page > 1;
  const hasNextPage = page * PAGE_SIZE < total;

  function toggleCheck(id: string) {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleCheckAll() {
    setCheckedIds(allChecked ? new Set() : new Set(items.map((m) => m.id)));
  }

  async function handleDelete(id: string) {
    await deleteMail(id).catch(() => {});
    refetch();
  }

  async function handleArchive(id: string) {
    await moveMailToFolder(id, "archive").catch(() => {});
    refetch();
  }

  async function handleSpam(id: string) {
    await moveMailToFolder(id, "spam").catch(() => {});
    refetch();
  }

  async function handleStar(id: string, current: boolean) {
    await toggleMailStar(id, !current).catch(() => {});
    refetch();
  }

  async function handleMute(id: string) {
    await toggleMailMute(id, true).catch(() => {});
    refetch();
  }

  async function handleMarkUnread(id: string) {
    await markMailRead(id, false).catch(() => {});
    refetch();
  }

  async function handleForwardAll(id: string) {
    await handleMute(id);
  }

  async function handleBulk(action: (id: string) => Promise<void>) {
    await Promise.all(Array.from(checkedIds).map(action));
    setCheckedIds(new Set());
    refetch();
  }

  return (
    <div className="flex w-full flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-3 py-5 sm:px-6 xl:py-7">
        {checkedIds.size > 0 ? (
          <div className="flex items-center gap-4">
            <button type="button" onClick={toggleCheckAll} aria-label="Hamısını seç">
              <MailCheckboxIcon checked={allChecked} className="h-5 w-5" />
            </button>
            <span className="font-open-sans text-base text-text-secondary">
              {checkedIds.size} seçilmiş
            </span>
            <button
              type="button"
              onClick={() => handleBulk(handleDelete)}
              aria-label="Seçilənləri sil"
              className="text-text-secondary hover:text-text-primary"
            >
              <TrashIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => handleBulk(handleArchive)}
              aria-label="Seçilənləri arşivlə"
              className="text-text-secondary hover:text-text-primary"
            >
              <ArchiveIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => handleBulk(handleForwardAll)}
              aria-label="Seçilənləri köçür"
              className="text-text-secondary hover:text-text-primary"
            >
              <MoveToFolderIcon className="h-5 w-5" />
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((o) => !o)}
                aria-label="Daha çox"
                className="text-text-secondary hover:text-text-primary"
              >
                <MoreIcon className="h-5 w-5" />
              </button>
              {moreOpen && (
                <div className="absolute left-0 top-full z-20 mt-2 flex w-[184px] flex-col gap-3 rounded-xl bg-white p-5 shadow-[0px_0px_6px_0px_rgba(158,158,158,0.25)]">
                  <button
                    type="button"
                    onClick={() => {
                      handleBulk((id) => markMailRead(id, false));
                      setMoreOpen(false);
                    }}
                    className="flex items-center gap-2 text-left font-poppins text-base text-text-secondary hover:text-text-primary"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-brand-green-accent" />
                    Oxunmamış kimi qeyd edin
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleBulk((id) => handleStar(id, false));
                      setMoreOpen(false);
                    }}
                    className="flex items-center gap-2 text-left font-poppins text-base text-text-secondary hover:text-text-primary"
                  >
                    <StarIcon className="h-5 w-5" />
                    Ulduz əlavə edin
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleBulk(handleMute);
                      setMoreOpen(false);
                    }}
                    className="flex items-center gap-2 text-left font-poppins text-base text-text-secondary hover:text-text-primary"
                  >
                    <MuteIcon className="h-5 w-5" />
                    Səssizə alın
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleCheckAll}
              aria-label="Hamısını seç"
              className="text-text-secondary hover:text-text-primary"
            >
              <MailCheckboxIcon className="h-5 w-5" />
            </button>
            <button type="button" onClick={refetch} className="text-text-secondary hover:text-text-primary" aria-label="Yenilə">
              <RefreshIcon />
            </button>
          </div>
        )}
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="flex items-center gap-2">
            <span className="hidden font-open-sans text-base text-text-secondary sm:inline">
              {data ? `${data.total} aralığından` : "—"}
            </span>
            <span className="hidden h-6 w-px bg-[#BECAB9] sm:inline-block" />
            <span className="font-open-sans text-base text-text-secondary">
              {rangeStart}-{rangeEnd} aralığı
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={!hasPrevPage}
              aria-label="Əvvəlki səhifə"
              className="text-text-secondary hover:text-text-primary disabled:opacity-30"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => p + 1)}
              disabled={!hasNextPage}
              aria-label="Növbəti səhifə"
              className="text-text-secondary hover:text-text-primary disabled:opacity-30"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
          <FilterDropdown value={filter} onChange={setFilter} />
        </div>
      </div>

      <div className="flex flex-1 flex-col bg-white">
        {loading && (
          <p className="px-6 py-8 text-center font-open-sans text-text-secondary">Yüklənir...</p>
        )}
        {error && !loading && (
          <p className="px-6 py-8 text-center font-open-sans text-error">
            Məktublar yüklənə bilmədi.
          </p>
        )}
        {!loading && !error && items.length === 0 && (
          <p className="px-6 py-8 text-center font-open-sans text-text-secondary">
            Bu qovluqda məktub yoxdur.
          </p>
        )}
        {items.map((mail) => (
          <div
            key={mail.id}
            onContextMenu={(e) => {
              e.preventDefault();
              setContextMenu({ id: mail.id, x: e.clientX, y: e.clientY });
            }}
          >
            <MailRow
              mail={mail}
              isSelected={mail.id === selectedId}
              isChecked={checkedIds.has(mail.id)}
              selectionMode={checkedIds.size > 0}
              onSelect={() => onSelect(mail.id)}
              onToggleCheck={() => toggleCheck(mail.id)}
              onMarkUnread={() => handleMarkUnread(mail.id)}
              onStar={() => handleStar(mail.id, mail.isStarred)}
              onMute={() => handleMute(mail.id)}
            />
          </div>
        ))}
      </div>

      {contextMenu && (
        <MailContextMenu
          position={{ x: contextMenu.x, y: contextMenu.y }}
          onClose={() => setContextMenu(null)}
          onReply={() => onReply(contextMenu.id)}
          onForward={() => onForward(contextMenu.id)}
          onDelete={() => handleDelete(contextMenu.id)}
          onArchive={() => handleArchive(contextMenu.id)}
          onSpam={() => handleSpam(contextMenu.id)}
          onMute={() => handleMute(contextMenu.id)}
          onStar={() => {
            const mail = items.find((m) => m.id === contextMenu.id);
            if (mail) handleStar(mail.id, mail.isStarred);
          }}
          onPrint={() => window.print()}
          onMarkUnread={() => handleMarkUnread(contextMenu.id)}
          onDownload={() => {}}
        />
      )}
    </div>
  );
}
