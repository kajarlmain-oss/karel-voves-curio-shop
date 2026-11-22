// Single source of truth for the shop's facts (hours, contacts, listings).

export const SHOP = {
  name: "Lovecké potřeby a puškařství Karel Voves",
  shortName: "Karel Voves",
  phones: [
    { label: "Prodejna", display: "+420 353 224 455", href: "tel:+420353224455" },
    { label: "Mobil / WhatsApp", display: "+420 777 603 066", href: "tel:+420777603066" },
  ],
  email: "info@karelvoves.cz",
  whatsapp: "https://wa.me/420777603066",
  shopAddress: {
    title: "Lovecké potřeby – Puškařství",
    street: "U Koupaliště 874/18",
    city: "360 05 Karlovy Vary",
  },
  billingAddress: {
    title: "Martin Voves",
    street: "Brigádníků 1405/16",
    city: "360 01 Karlovy Vary",
  },
  ico: "43301436",
  dic: "CZ7007091894",
  licence: "CF 113155",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=U+Koupali%C5%A1t%C4%9B+874%2F18%2C+360+05+Karlovy+Vary",
  mapsEmbed:
    "https://www.google.com/maps?q=U+Koupali%C5%A1t%C4%9B+874%2F18,+360+05+Karlovy+Vary&output=embed",
} as const;

/** Opening hours per weekday (0 = Sunday … 6 = Saturday), minutes from midnight. */
export const OPENING_HOURS: Record<number, { open: number; close: number } | null> = {
  0: null,
  1: { open: 13 * 60, close: 18 * 60 },
  2: { open: 13 * 60, close: 18 * 60 },
  3: { open: 13 * 60, close: 18 * 60 },
  4: { open: 13 * 60, close: 18 * 60 },
  5: { open: 13 * 60, close: 17 * 60 },
  6: null,
};

export const HOURS_DISPLAY = [
  { days: "Pondělí – Čtvrtek", time: "13:00 – 18:00" },
  { days: "Pátek", time: "13:00 – 17:00" },
  { days: "Sobota – Neděle", time: "Zavřeno" },
] as const;

export type ClosedDay = { date: string; label: string };

/** Extra closed days (YYYY-MM-DD, Prague time). Shown as a notice bar until the day has passed. */
export const CLOSED_DAYS: ClosedDay[] = [];

const DAY_NAMES = ["neděle", "pondělí", "úterý", "středa", "čtvrtek", "pátek", "sobota"];

function pragueParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Prague",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const weekdayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    isoDate: `${get("year")}-${get("month")}-${get("day")}`,
    weekday: weekdayMap[get("weekday")] ?? 0,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

function fmt(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}:${m.toString().padStart(2, "0")}`;
}

export type OpenStatus = { open: boolean; text: string };

/** Whether the shop is open at the given moment (evaluated in Prague time). */
export function getOpenStatus(now: Date, closedDays: ClosedDay[] = CLOSED_DAYS): OpenStatus {
  const { isoDate, weekday, minutes } = pragueParts(now);
  const closedToday = closedDays.some((d) => d.date === isoDate);
  const today = closedToday ? null : OPENING_HOURS[weekday];

  if (today && minutes >= today.open && minutes < today.close) {
    return { open: true, text: `Otevřeno do ${fmt(today.close)}` };
  }
  if (today && minutes < today.open) {
    return { open: false, text: `Zavřeno · otevíráme dnes ve ${fmt(today.open)}` };
  }
  // Find next opening day
  for (let i = 1; i <= 7; i++) {
    const d = (weekday + i) % 7;
    const h = OPENING_HOURS[d];
    if (h) {
      const when = i === 1 ? "zítra" : `v ${DAY_NAMES[d]}`;
      return { open: false, text: `Zavřeno · otevíráme ${when} ve ${fmt(h.open)}` };
    }
  }
  return { open: false, text: "Zavřeno" };
}

/** Closed-day notices that are still relevant (today or in the future). */
export function getUpcomingClosures(now: Date, closedDays: ClosedDay[] = CLOSED_DAYS) {
  const { isoDate } = pragueParts(now);
  return closedDays.filter((d) => d.date >= isoDate);
}

export const SERVICES = [
  {
    title: "Zbraně a střelivo",
    text: "Krátké i dlouhé zbraně, střelivo předních výrobců, lovecké potřeby a doplňky.",
    icon: "crosshair",
  },
  {
    title: "Oblečení a obuv",
    text: "Oblečení a obuv do přírody, na lov i pro volný čas.",
    icon: "shirt",
  },
  {
    title: "Nože a obrana",
    text: "Obranné prostředky, velký sortiment nožů a dárkových předmětů.",
    icon: "swords",
  },
  {
    title: "Komisní prodej",
    text: "Prodáme vaši zbraň za vás, nebo si vyberte z ověřených kusů z druhé ruky.",
    icon: "handshake",
  },
  {
    title: "Puškařská dílna",
    text: "Opravy, úpravy a servis zbraní. Řezání závitů pro tlumiče na většinu zbraní.",
    icon: "wrench",
  },
  {
    title: "Soudní znalectví",
    text: "Technické a ekonomické znalecké posudky v oboru zbraně a střelivo.",
    icon: "scale",
  },
] as const;

export type ConsignmentCategory = "kratke" | "dlouhe" | "doplnky";

export const CATEGORY_LABELS: Record<ConsignmentCategory, string> = {
  kratke: "Krátké zbraně",
  dlouhe: "Dlouhé zbraně",
  doplnky: "Doplňky",
};

export type ConsignmentItem = {
  id: string;
  type: string;
  name: string;
  caliber: string;
  category: ConsignmentCategory;
  price: number;
  originalPrice?: number;
  description: string;
  photo: string;
};

export function formatCzk(value: number) {
  return `${new Intl.NumberFormat("cs-CZ").format(value)} Kč`;
}
