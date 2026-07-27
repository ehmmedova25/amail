import { apiRequest } from "./client";
import { mockEnabled, mockDelay } from "./mock";
import { MOCK_MAIL_LIST, MOCK_MAIL_DETAIL, MOCK_USER } from "./mock/data";

// NOTE: Endpoint paths below are placeholders — update once the Swagger
// spec is shared. Response shapes drive the mail UI, so keep field names
// in sync with the real API when it's wired in.

export type MailFolder =
  | "inbox"
  | "sent"
  | "starred"
  | "archive"
  | "drafts"
  | "spam"
  | "trash";

export type MailListItem = {
  id: string;
  senderName: string;
  senderAvatarUrl: string | null;
  senderAvatarColor: string;
  senderInitial: string;
  subject: string;
  snippet: string;
  sentAt: string; // ISO datetime
  isRead: boolean;
  isStarred: boolean;
  hasAttachment: boolean;
  /** Mock-only: which folder currently holds this item, so archiving/
   * spamming/deleting can move it between folder views instead of just
   * vanishing. Defaults to "inbox" when absent. Real API responses are
   * scoped per-folder already, so this is unused outside the mock. */
  folder?: MailFolder;
};

export type MailListResponse = {
  items: MailListItem[];
  total: number;
  unreadCount: number;
};

export type MailAttachment = {
  id: string;
  fileName: string;
  fileSizeBytes: number;
  url: string;
};

export type MailDetail = MailListItem & {
  senderEmail: string;
  recipientLabel: string;
  bodyHtml: string;
  attachments: MailAttachment[];
};

const PAGE_SIZE = 50;

export function getMailList(
  folder: MailFolder,
  params?: { filter?: string; page?: number }
) {
  if (mockEnabled()) {
    const items =
      folder === "starred"
        ? MOCK_MAIL_LIST.filter((m) => m.isStarred && (m.folder ?? "inbox") !== "trash")
        : MOCK_MAIL_LIST.filter((m) => (m.folder ?? "inbox") === folder);
    return mockDelay({
      items,
      total: items.length,
      unreadCount: items.filter((m) => !m.isRead).length,
    });
  }
  const query = new URLSearchParams({
    folder,
    page: String(params?.page ?? 1),
    pageSize: String(PAGE_SIZE),
    ...(params?.filter ? { filter: params.filter } : {}),
  });
  return apiRequest<MailListResponse>(`/mail?${query.toString()}`);
}

export function getMailDetail(id: string) {
  if (mockEnabled()) return mockDelay(MOCK_MAIL_DETAIL[id]);
  return apiRequest<MailDetail>(`/mail/${id}`);
}

function findMockMail(id: string) {
  return MOCK_MAIL_LIST.find((m) => m.id === id);
}

function moveMockMail(id: string, folder: MailFolder) {
  const mail = findMockMail(id);
  if (mail) mail.folder = folder;
}

export function markMailRead(id: string, isRead: boolean) {
  if (mockEnabled()) {
    const mail = findMockMail(id);
    if (mail) mail.isRead = isRead;
    return mockDelay(undefined);
  }
  return apiRequest<void>(`/mail/${id}/read`, {
    method: "PATCH",
    body: { isRead },
  });
}

export function toggleMailMute(id: string, isMuted: boolean) {
  if (mockEnabled()) return mockDelay(undefined);
  return apiRequest<void>(`/mail/${id}/mute`, {
    method: "PATCH",
    body: { isMuted },
  });
}

export function toggleMailStar(id: string, isStarred: boolean) {
  if (mockEnabled()) {
    const mail = findMockMail(id);
    if (mail) mail.isStarred = isStarred;
    return mockDelay(undefined);
  }
  return apiRequest<void>(`/mail/${id}/star`, {
    method: "PATCH",
    body: { isStarred },
  });
}

export function moveMailToFolder(id: string, folder: MailFolder) {
  if (mockEnabled()) {
    moveMockMail(id, folder);
    return mockDelay(undefined);
  }
  return apiRequest<void>(`/mail/${id}/move`, {
    method: "PATCH",
    body: { folder },
  });
}

export function deleteMail(id: string) {
  if (mockEnabled()) {
    const mail = findMockMail(id);
    if (mail?.folder === "trash") {
      // Already in trash — this delete is the permanent one.
      const index = MOCK_MAIL_LIST.findIndex((m) => m.id === id);
      if (index !== -1) MOCK_MAIL_LIST.splice(index, 1);
    } else {
      moveMockMail(id, "trash");
    }
    return mockDelay(undefined);
  }
  return apiRequest<void>(`/mail/${id}`, { method: "DELETE" });
}

export type ComposePayload = {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  bodyHtml: string;
};

function pushMockSentOrDraft(
  folder: "sent" | "drafts",
  payload: Partial<ComposePayload>
) {
  const id = `mock-${folder}-${Date.now()}`;
  const snippetSource = (payload.bodyHtml ?? "").replace(/<[^>]+>/g, " ").trim();
  const item: MailListItem = {
    id,
    senderName: `${MOCK_USER.firstName} ${MOCK_USER.lastName}`,
    senderAvatarUrl: MOCK_USER.avatarUrl,
    senderAvatarColor: "#E5FFE9",
    senderInitial: MOCK_USER.firstName[0] ?? "L",
    subject: payload.subject || "(Mövzu yoxdur)",
    snippet: snippetSource.slice(0, 140) || "(Boş)",
    sentAt: new Date().toISOString(),
    isRead: true,
    isStarred: false,
    hasAttachment: false,
    folder,
  };
  MOCK_MAIL_LIST.unshift(item);
  MOCK_MAIL_DETAIL[id] = {
    ...item,
    senderEmail: MOCK_USER.email,
    recipientLabel: payload.to || "sənə",
    bodyHtml: payload.bodyHtml ?? "",
    attachments: [],
  };
  return id;
}

export function sendMail(payload: ComposePayload) {
  if (mockEnabled()) {
    const id = pushMockSentOrDraft("sent", payload);
    return mockDelay({ id });
  }
  return apiRequest<{ id: string }>("/mail/send", {
    method: "POST",
    body: payload,
  });
}

export function saveMailDraft(payload: Partial<ComposePayload>) {
  if (mockEnabled()) {
    const id = pushMockSentOrDraft("drafts", payload);
    return mockDelay({ id });
  }
  return apiRequest<{ id: string }>("/mail/drafts", {
    method: "POST",
    body: payload,
  });
}
