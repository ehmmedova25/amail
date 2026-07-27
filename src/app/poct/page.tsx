"use client";

import { useState } from "react";
import NavbarAfterLogin from "@/components/NavbarAfterLogin";
import Sidebar from "@/components/mail/Sidebar";
import MailList from "@/components/mail/MailList";
import MailDetail from "@/components/mail/MailDetail";
import ComposeModal from "@/components/mail/ComposeModal";
import { MenuIcon, CloseIcon } from "@/components/icons";
import { useFetch } from "@/lib/hooks/useFetch";
import { getMailList, getMailDetail, type MailFolder } from "@/lib/api/mail";
import { buildQuoteText, buildQuoteSubject } from "@/lib/mailQuote";

export default function PoctPage() {
  const [activeFolder, setActiveFolder] = useState<MailFolder>("inbox");
  const [selectedMailId, setSelectedMailId] = useState<string | null>(null);
  const [compose, setCompose] = useState<{ to?: string; subject?: string; body?: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: inboxData } = useFetch(() => getMailList("inbox"), []);

  function handleFolderChange(folder: MailFolder) {
    setActiveFolder(folder);
    setSelectedMailId(null);
    setSidebarOpen(false);
  }

  async function handleReply(id: string) {
    const mail = await getMailDetail(id);
    if (!mail) return;
    setCompose({ to: mail.senderEmail, subject: buildQuoteSubject(mail, "reply"), body: buildQuoteText(mail, "reply") });
  }

  async function handleForward(id: string) {
    const mail = await getMailDetail(id);
    if (!mail) return;
    setCompose({ subject: buildQuoteSubject(mail, "forward"), body: buildQuoteText(mail, "forward") });
  }

  return (
    <div className="flex h-screen flex-col bg-white">
      <NavbarAfterLogin />

      <div className="relative flex flex-1 overflow-hidden">
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div
          className={`fixed inset-y-0 left-0 z-30 border border-[rgba(239,239,239,0.36)] bg-white p-3 transition-transform lg:static lg:z-auto lg:translate-x-0 lg:p-3 xl:p-5 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Menyunu bağla"
            className="mb-3 flex items-center justify-end text-text-secondary lg:hidden"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
          <Sidebar
            activeFolder={activeFolder}
            onFolderChange={handleFolderChange}
            onCompose={() => {
              setCompose({});
              setSidebarOpen(false);
            }}
            unreadCount={inboxData?.unreadCount}
          />
        </div>

        <div className="flex flex-1 flex-col overflow-hidden bg-white">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Menyunu aç"
            className="flex items-center gap-2 px-4 py-3 text-text-primary lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
            <span className="font-poppins text-sm font-medium">Qovluqlar</span>
          </button>

          {selectedMailId ? (
            <MailDetail mailId={selectedMailId} onBack={() => setSelectedMailId(null)} />
          ) : (
            <div className="flex h-full w-full flex-col overflow-y-auto">
              <MailList
                folder={activeFolder}
                selectedId={selectedMailId}
                onSelect={setSelectedMailId}
                onReply={handleReply}
                onForward={handleForward}
              />
            </div>
          )}
        </div>
      </div>

      {compose && (
        <ComposeModal
          onClose={() => setCompose(null)}
          initialTo={compose.to}
          initialSubject={compose.subject}
          initialBody={compose.body}
        />
      )}
    </div>
  );
}
