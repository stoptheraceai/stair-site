// Content queries and formatting shared by every direction. Pages call these; directions only style.
import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsPost = CollectionEntry<'news'>;
export type Event = CollectionEntry<'events'>;
export type PressItem = CollectionEntry<'press'>;
export type Job = CollectionEntry<'jobs'>;

// Static build: "now" is build time. A scheduled daily rebuild keeps upcoming/past honest.
const now = () => new Date();
const TZ = 'America/Los_Angeles';

export async function getNews(kind?: NewsPost['data']['kind']) {
  const all = await getCollection('news', (p) => !p.data.draft && (!kind || p.data.kind === kind));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

const FOREVER = new Date('9999-12-31');
const endOf = (e: Event) => (e.data.ongoing ? FOREVER : (e.data.end ?? e.data.start));
export const isOngoing = (e: Event) => e.data.start <= now() && endOf(e) >= now();

export async function getEvents() {
  const all = await getCollection('events');
  const t = now();
  const upcoming = all.filter((e) => endOf(e) >= startOfDay(t)).sort((a, b) => a.data.start.valueOf() - b.data.start.valueOf());
  const past = all.filter((e) => endOf(e) < startOfDay(t)).sort((a, b) => b.data.start.valueOf() - a.data.start.valueOf());
  return { upcoming, past };
}

export async function getPress() {
  const all = await getCollection('press');
  return all.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export async function getJobs() {
  return getCollection('jobs');
}

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

// ---------- formatting ----------

export const fmtDate = (d: Date, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) =>
  d.toLocaleDateString('en-US', { timeZone: TZ, ...opts });

export const fmtDay = (d: Date) => fmtDate(d, { weekday: 'long', month: 'long', day: 'numeric' });

export function fmtRange(e: Event) {
  const { start, end, ongoing } = e.data;
  if (ongoing) return `Since ${fmtDate(start, { month: 'short', day: 'numeric' })}`;
  if (!end || fmtDate(start) === fmtDate(end)) return fmtDate(start);
  const sameYear = start.getFullYear() === end.getFullYear();
  return `${fmtDate(start, { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) })} – ${fmtDate(end)}`;
}

// "2026-08" -> "Aug 2026", "2026-09-17" -> "Sep 17, 2026"
export function fmtPressDate(s: string) {
  const [y, m, d] = s.split('-').map(Number);
  const date = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1, 12));
  return d ? fmtDate(date) : date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export const kindLabel: Record<string, string> = {
  announcement: 'Announcement',
  update: 'Update',
  'press-release': 'Press release',
  recap: 'Recap',
  march: 'March',
  rally: 'Rally',
  occupation: 'Occupation',
  'hunger-strike': 'Hunger strike',
  call: 'Call',
  training: 'Training',
};
