// Sample data sourced from the Figma file's own example content, used only
// for local preview when NEXT_PUBLIC_USE_MOCK_DATA=true (see mockEnabled()
// in ../mock.ts). None of this is written by hand as "real" content — it's
// a stand-in for what the backend will eventually return.

import type { CurrentUser } from "../auth";
import type { MailDetail, MailListItem } from "../mail";
import type { CalendarEvent, NewsArticle, WeatherInfo } from "../content";
import type { NotificationSettings, Device, ThemePreference } from "../settings";

export const MOCK_USER: CurrentUser = {
  firstName: "Leyla",
  lastName: "Əliyeva",
  email: "leyla.memmedova21@amail.az",
  username: "leyla.memmedova21",
  phone: "+994 50 555 55 55",
  birthDate: "2002-02-02",
  avatarUrl: "/images/user-avatar-28a575.png",
};

const SECURITY_SUBJECT = "Yeni təhlükəsizlik xüsusiyyəti aktivləşdirildi";
const SECURITY_SNIPPET =
  "Hesabınızın təhlükəsizliyini qorumaq üçün iki-faktorlu təsdiqləmə artıq bütün cihazlarda...";
const TRENDYOL_SNIPPET =
  'Merhaba, Proforma faturana "Faturaya git" butonuna tıklayarak ulaşabilirsin.';

function leylaRow(
  id: string,
  isRead: boolean,
  hasAttachment: boolean,
  sentAt: string
): MailListItem {
  return {
    id,
    senderName: "Leyla Aliyeva",
    senderAvatarUrl: null,
    senderAvatarColor: "#FFC9C5",
    senderInitial: "L",
    subject: SECURITY_SUBJECT,
    snippet: SECURITY_SNIPPET,
    sentAt,
    isRead,
    isStarred: false,
    hasAttachment,
  };
}

// Full 18-row order, straight from the Figma "Mail (Gələnlər)" frame
// (mostly repeated placeholder rows in the file itself, kept as-is).
export const MOCK_MAIL_LIST: MailListItem[] = [
  {
    id: "1",
    senderName: "Trendyol",
    senderAvatarUrl: null,
    senderAvatarColor: "#F27A1B",
    senderInitial: "T",
    subject: "Trendyol Proforma Faturası",
    snippet: TRENDYOL_SNIPPET,
    sentAt: new Date().toISOString(),
    isRead: false,
    isStarred: false,
    hasAttachment: true,
  },
  {
    id: "2",
    senderName: "Trendyol",
    senderAvatarUrl: null,
    senderAvatarColor: "#FF8F3F",
    senderInitial: "T",
    subject: "Trendyol Proforma Faturası",
    snippet: TRENDYOL_SNIPPET,
    sentAt: new Date().toISOString(),
    isRead: false,
    isStarred: false,
    hasAttachment: true,
  },
  leylaRow("3", true, true, new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()),
  leylaRow("4", false, false, new Date().toISOString()),
  leylaRow("5", false, false, new Date().toISOString()),
  leylaRow("6", true, false, new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString()),
  leylaRow("7", true, false, new Date().toISOString()),
  leylaRow("8", true, false, new Date().toISOString()),
  leylaRow("9", true, false, new Date().toISOString()),
  leylaRow("10", true, true, new Date().toISOString()),
  leylaRow("11", false, false, new Date().toISOString()),
  leylaRow("12", true, false, new Date().toISOString()),
  leylaRow("13", true, true, new Date().toISOString()),
  leylaRow("14", true, false, new Date().toISOString()),
  leylaRow("15", false, false, new Date().toISOString()),
  leylaRow("16", true, false, new Date().toISOString()),
  leylaRow("17", true, true, new Date().toISOString()),
  leylaRow("18", true, true, new Date().toISOString()),
];

export const MOCK_MAIL_DETAIL: Record<string, MailDetail> = Object.fromEntries(
  MOCK_MAIL_LIST.map((item) => [
    item.id,
    {
      ...item,
      senderEmail:
        item.senderName === "Trendyol" ? "info@trendyolmail.com" : "leyla.aliyeva@amail.az",
      recipientLabel: "sənə",
      bodyHtml: `
        <p>Salam hörmətli Leyla xanım,</p>
        <p>Məlumat vermək istərdik ki, biz amail.az platformasında hesabınızın təhlükəsizliyini artırmaq üçün yeni alətlər və funksiyalar tətbiq etmişik. İstifadəçilərimizin məxfiliyi bizim üçün ən vacib prioritetdir.</p>
        <p>Bundan sonra hesabınıza daxil olarkən iki-faktorlu təsdiqləmə (2FA) xidmətindən istifadə edə bilərsiniz. Bu xüsusiyyət parolu bilsələr belə, kənar şəxslərin hesabınıza daxil olmasının qarşısını alır.</p>
        <p>Hörmətlə,<br/>Təhlükəsizlik Komandası</p>
      `,
      attachments: item.hasAttachment
        ? [
            { id: "a1", fileName: "tehlukesizlik_telimati.pdf", fileSizeBytes: 1_258_291, url: "#" },
            { id: "a2", fileName: "tehlukesizlik_telimati.pdf", fileSizeBytes: 1_258_291, url: "#" },
          ]
        : [],
    } satisfies MailDetail,
  ])
);

export const MOCK_WEATHER: WeatherInfo = {
  city: "Baku",
  country: "Azerbaijan",
  temperatureC: 24,
  condition: "Günəşli",
  feelsLikeC: 24,
  windKmh: 15,
  humidityPercent: 45,
};

export const MOCK_CALENDAR_EVENT: CalendarEvent = {
  date: new Date().toISOString(),
  title: "Bu günki təqvim",
};

export const MOCK_NOTIFICATION_SETTINGS: NotificationSettings = {
  newMailEnabled: true,
  securityAlertsEnabled: true,
  systemUpdatesEnabled: true,
};

export const MOCK_DEVICES: Device[] = [
  {
    id: "d1",
    name: "MacBook Pro",
    os: "macOS",
    location: "Bakı, Azərbaycan",
    activity: "Hazırda aktiv",
    isCurrent: true,
  },
  {
    id: "d2",
    name: "İphone 13",
    os: "IOS",
    location: "Bakı, Azərbaycan",
    activity: "2 saat əvvəl",
    isCurrent: false,
  },
  {
    id: "d3",
    name: "İphone 13",
    os: "IOS",
    location: "Bakı, Azərbaycan",
    activity: "2 saat əvvəl",
    isCurrent: false,
  },
];

export const MOCK_THEME_PREFERENCE: ThemePreference = "light";

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: "n1",
    title:
      "Azərbaycanda süni intellekt əsaslı yeni dövlət xidmətləri istifadəyə verilib",
    publishedAt: new Date().toISOString(),
    imageUrl: "/images/news-thumb-yeni.png.jpg",
  },
  {
    id: "n2",
    title: "Amail.az istifadəçi sayı 1 milyonu ötdü",
    publishedAt: new Date().toISOString(),
    imageUrl: "/images/news-thumb-yeni.png.jpg",
  },
  {
    id: "n3",
    title: "Amail Drive-da yeni fayl paylaşma imkanları təqdim olundu",
    publishedAt: new Date().toISOString(),
    imageUrl: "/images/news-thumb-yeni.png.jpg",
  },
];
