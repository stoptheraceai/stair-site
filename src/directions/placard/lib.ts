// Placard helpers: small derivations from the shared content API. No new facts, only arithmetic and formatting.
import { fmtDate, isOngoing, type Event } from '../../lib/content';

const TZ = 'America/Los_Angeles';
const ymd = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: TZ }); // YYYY-MM-DD in Pacific time

/** Day N of an ongoing action, counting the start day as day 1. Computed at build time (the site rebuilds daily). */
export const dayOf = (start: Date, now = new Date()) =>
  Math.floor((Date.parse(ymd(now)) - Date.parse(ymd(start))) / 86_400_000) + 1;

const ACTION_KINDS = ['march', 'rally', 'occupation'];

/** The next street action to put on the placard: the first upcoming march, rally or occupation that isn't already under way. */
export const nextAction = (upcoming: Event[]) =>
  upcoming.find((e) => !isOngoing(e) && ACTION_KINDS.includes(e.data.kind)) ??
  upcoming.find((e) => !isOngoing(e) && e.data.rsvp) ??
  upcoming[0];

/** "~1,000 people · 17 cities · 6 countries" -> { figure: "~1,000", unit: "people", rest: ["17 cities", "6 countries"] } */
export function splitStat(stat: string) {
  const [head, ...rest] = stat.split(/\s*·\s*/);
  const m = head.match(/^(~?[\d.,]+\+?)\s*(.*)$/);
  return { figure: m?.[1] ?? head, unit: m?.[2] ?? '', rest };
}

/** Where an event happens, as one line. */
export const where = (e: Event) =>
  e.data.online ? 'Online' : [e.data.venue, e.data.address ?? e.data.city].filter(Boolean).join(' · ');

/** Calendar-block parts for a date, in Pacific time. */
export const dateParts = (d: Date) => ({
  weekday: fmtDate(d, { weekday: 'short' }),
  month: fmtDate(d, { month: 'short' }),
  day: fmtDate(d, { day: 'numeric' }),
  year: fmtDate(d, { year: 'numeric' }),
});

/** "Thu, Dec 17" */
export const shortDay = (d: Date) => fmtDate(d, { weekday: 'short', month: 'short', day: 'numeric' });

/** ISO date for <time datetime>. */
export const isoDay = (d: Date) => ymd(d);

// News dates are calendar dates ("2026-11-30" -> midnight UTC). Formatting them in Pacific time, as the shared
// fmtDate does, shows the day before, so posts are formatted in UTC here.
/** "Nov 30, 2026" for a news post's date. */
export const postDate = (d: Date) => d.toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' });
/** "2026-11-30" for a news post's <time datetime>. */
export const postIso = (d: Date) => d.toISOString().slice(0, 10);
