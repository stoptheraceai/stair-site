// Made by Hand helpers: small derivations from the shared content API. No new facts, only arithmetic and formatting.
import { fmtDate, isOngoing, type Event } from '../../lib/content';

const TZ = 'America/Los_Angeles';

/** YYYY-MM-DD in Pacific time, for <time datetime> and the client-side day count. */
export const isoDay = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: TZ });

/** Calendar-block parts for a date, in Pacific time. */
export const dateParts = (d: Date) => ({
  weekday: fmtDate(d, { weekday: 'short' }),
  month: fmtDate(d, { month: 'short' }),
  day: fmtDate(d, { day: 'numeric' }),
  year: fmtDate(d, { year: 'numeric' }),
});

/** Where an event happens, as one line. */
export const where = (e: Event) =>
  e.data.online ? 'Online' : [e.data.venue, e.data.address ?? e.data.city].filter(Boolean).join(' · ');

/** "~1,000 people · 17 cities · 6 countries" -> { figure: "~1,000", unit: "people", rest: ["17 cities", "6 countries"] } */
export function splitStat(stat: string) {
  const [head, ...rest] = stat.split(/\s*·\s*/);
  const m = head.match(/^(~?[\d.,]+\+?)\s*(.*)$/);
  return { figure: m?.[1] ?? head, unit: m?.[2] ?? '', rest };
}

/** Upcoming events split into the one under way (gets the chalkboard) and the rest (the list). */
export const splitOngoing = (upcoming: Event[]) => ({
  now: upcoming.find((e) => isOngoing(e)),
  next: upcoming.filter((e) => !isOngoing(e)),
});

/** Photo credit line: "Photo: Rachel Bujalski", but "Courtesy of …" stays as written. */
export const creditLine = (credit: string) => (/^courtesy/i.test(credit) ? credit : `Photo: ${credit}`);

// ---------- contrast, so the brand board's AA table is computed rather than typed ----------
const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** The palette as data, for the brand board's swatches and contrast table. Mirrors the --hm-* tokens in handmade.css. */
export const palette = {
  board: '#f4efe4',
  paper: '#fffdf8',
  ink: '#1a1a1a',
  red: '#c4261d',
  kraft: '#c8a46e',
  tape: '#e8dcb5',
  graphite: '#5c574f',
  boardDim: '#b9b3a6',
  chalkboard: '#262b28',
  chalk: '#efece3',
  chalkYellow: '#e9d27c',
  todayRed: '#d62828', // the current brand red, for comparison only
} as const;
