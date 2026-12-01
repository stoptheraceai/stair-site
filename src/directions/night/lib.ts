// Night March helpers: presentation-only derivations from the shared content. No new facts here.
import { fmtDate, type Event, type NewsPost } from '../../lib/content';

const TZ = 'America/Los_Angeles';
const DAY = 86_400_000;
// Calendar day in San Francisco, as a comparable number.
const dayKey = (d: Date) => Date.parse(`${d.toLocaleDateString('en-CA', { timeZone: TZ })}T00:00:00Z`);

/** Day N of an action, counting its first day as day 1 (San Francisco time, at build time). */
export const dayOf = (e: Event, now = new Date()) => Math.max(1, Math.floor((dayKey(now) - dayKey(e.data.start)) / DAY) + 1);

/** "~1,000 people · 17 cities · 6 countries" -> { value: "~1,000", unit: "people", rest: ["17 cities", "6 countries"] } */
export function splitStat(stat: string) {
  const [first, ...rest] = stat.split(' · ');
  const m = first.match(/^(\S+)\s+(.+)$/);
  return { value: m ? m[1] : first, unit: m ? m[2] : '', rest };
}

/** Where, in one line. */
export const place = (e: Event) =>
  e.data.online ? 'Online' : [e.data.venue, e.data.address ?? e.data.city].filter(Boolean).join(' · ');

/** Calendar-tile parts for a date. */
export const dateParts = (d: Date) => ({
  weekday: fmtDate(d, { weekday: 'short' }),
  day: fmtDate(d, { day: 'numeric' }),
  month: fmtDate(d, { month: 'short' }),
  iso: d.toISOString(),
});

/** "Photo: Rachel Bujalski", but "Courtesy of …" stays as written. */
export const creditLine = (credit: string) => (/^courtesy/i.test(credit) ? credit : `Photo: ${credit}`);

/** The next in-person action that isn't already under way (falls back to any dated event). */
export const nextAction = (upcoming: Event[], ongoing: (e: Event) => boolean) =>
  upcoming.find((e) => !ongoing(e) && !e.data.online) ?? upcoming.find((e) => !ongoing(e));

/** Newest news post attached to an event, if any. */
export const latestFor = (news: NewsPost[], e?: Event) => (e ? news.find((n) => n.data.event === e.id) : undefined);

/**
 * News dates are date-only, so they load as UTC midnight; the shared fmtDate formats in
 * San Francisco time and shows them a day early. Format them in UTC instead.
 */
export const postDate = (d: Date, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) =>
  d.toLocaleDateString('en-US', { timeZone: 'UTC', ...opts });
