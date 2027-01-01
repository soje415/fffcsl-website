// Federation news and official announcements.
//
// To publish a new item, add an entry to the TOP of NEWS (newest first).
// - slug:     the shareable link, /news/<slug>. Lowercase words joined by
//             hyphens. Never change a slug once shared, or old links break.
// - summary:  one or two sentences; shown on cards (clipped to 2 lines) and
//             as the preview text when the link is pasted into WhatsApp etc.
// - body:     the full text, as a list of blocks (paragraphs, numbered
//             lists, or a sign-off).

export type NewsBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: { title: string; detail?: string }[] }
  | { type: "signoff"; name: string; role: string; org?: string };

export type NewsCategory = "Announcement" | "Appointment" | "Programme" | "Event" | "Notice";

export type NewsItem = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  category: NewsCategory;
  summary: string;
  issuedBy?: string;
  body: NewsBlock[];
};

export const NEWS: NewsItem[] = [
  {
    slug: "appointment-of-south-west-and-north-west-regional-coordinators",
    title: "FFFCSL Announces Appointment of South-West and North-West Regional Coordinators",
    date: "2026-12-29",
    category: "Appointment",
    summary:
      "The National Executive Leadership has appointed Dr. Olanrewaju Olotu as South-West Regional Coordinator and Bashir Sule Bagwai as North-West Regional Coordinator.",
    issuedBy: "National Headquarters, Abuja · Official Publication",
    body: [
      {
        type: "p",
        text: "The National Executive Leadership of the Federation of Fadama Farmers Cooperative Society Limited (FFFCSL) is pleased to announce the appointment of the following individuals as Regional Coordinators of the Federation:",
      },
      {
        type: "list",
        items: [
          { title: "Dr. Olanrewaju Olotu", detail: "South-West Regional Coordinator" },
          { title: "Bashir Sule Bagwai", detail: "North-West Regional Coordinator" },
        ],
      },
      {
        type: "p",
        text: "These appointments are part of the Federation’s commitment to strengthening its national administrative structure, improving regional coordination, expanding membership engagement, and enhancing the effective implementation of its agricultural development programmes across Nigeria.",
      },
      {
        type: "p",
        text: "The newly appointed Regional Coordinators are expected to provide strategic leadership within their respective geopolitical zones, coordinate state chapters, strengthen relationships with primary cooperative societies, and promote the objectives and programmes of the Federation.",
      },
      {
        type: "p",
        text: "The National President, Ayuba Malami Yabo, congratulates the appointees and looks forward to their valuable contributions towards advancing the Federation’s vision of empowering farmers, promoting agricultural productivity, and strengthening cooperative development across Nigeria.",
      },
      { type: "p", text: "We wish them success in the discharge of their responsibilities." },
      {
        type: "signoff",
        name: "Ayuba Malami Yabo",
        role: "National President",
        org: "Federation of Fadama Farmers Cooperative Society Limited (FFFCSL)",
      },
    ],
  },
];

export function getNews(slug: string): NewsItem | undefined {
  return NEWS.find((n) => n.slug === slug);
}

export function formatNewsDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
