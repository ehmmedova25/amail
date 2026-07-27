import type { MailDetail } from "@/lib/api/mail";

export function formatQuoteDate(iso: string) {
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** "Bugün, 09:09" for same-day mail, matching Figma's forward-quote date label. */
export function formatQuoteDateLabel(iso: string) {
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  const isToday = date.toDateString() === new Date().toDateString();
  return isToday ? `Bugün, ${time}` : `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}, ${time}`;
}

export function htmlToPlainText(html: string) {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function buildQuoteText(mail: MailDetail, mode: "reply" | "forward") {
  const bodyText = htmlToPlainText(mail.bodyHtml)
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
  const header =
    mode === "forward"
      ? `Kimdən: ${mail.senderName} <${mail.senderEmail}>\nTarix: ${formatQuoteDate(mail.sentAt)}\nMövzu: ${mail.subject}\n\n`
      : `${formatQuoteDate(mail.sentAt)} tarixində ${mail.senderName} <${mail.senderEmail}> yazdı:\n`;
  return `\n\n${header}${bodyText}`;
}

export function buildQuoteSubject(mail: MailDetail, mode: "reply" | "forward") {
  if (mode === "reply") {
    return mail.subject.toLowerCase().startsWith("cavab:") ? mail.subject : `Cavab: ${mail.subject}`;
  }
  return mail.subject.toLowerCase().startsWith("yönləndirildi:")
    ? mail.subject
    : `Yönləndirildi: ${mail.subject}`;
}

/** Structured lines matching the "Yönləndirilmiş mesaj" block in Figma's
 * "Mail detail (Yonlendir)" frame — separator + Kimdən/Tarix/Mövzu + the
 * original message's own paragraphs. */
export function buildForwardQuote(mail: MailDetail) {
  return {
    separator: "---------- Yönləndirilmiş mesaj ----------",
    from: `Kimdən: ${mail.senderName} <${mail.senderEmail}>`,
    date: `Tarix: ${formatQuoteDateLabel(mail.sentAt)}`,
    subject: `Mövzu: ${mail.subject}`,
    paragraphs: htmlToPlainText(mail.bodyHtml)
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
  };
}
