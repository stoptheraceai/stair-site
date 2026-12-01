// Broadsheet helpers: datelines, typographic quotes, excerpts and pull quotes.
// Read-only over the shared content; nothing here invents a fact.
import { fmtDate, isOngoing, type Event, type NewsPost } from '../../lib/content';

const TZ = 'America/Los_Angeles';

/** "2026-11-30" in San Francisco time, for <time datetime> and day arithmetic. */
export const isoDay = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: TZ });

/** The edition line in the masthead: "Monday, November 30, 2026". */
export const edition = (d = new Date()) =>
  fmtDate(d, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

/**
 * News dates are calendar days with no time ("2026-11-30"), which parse as UTC midnight.
 * The shared fmtDate formats in Los Angeles time and would show Nov 29, so posts format in UTC.
 */
export const postDate = (d: Date, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) =>
  d.toLocaleDateString('en-US', { timeZone: 'UTC', ...opts });
export const postIso = (d: Date) => d.toISOString().slice(0, 10);
export const postLong = (d: Date) => postDate(d, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

/** Day N of an action that is still going, counting the first day as day 1. */
export function dayOf(e: Event, now = new Date()) {
  const ms = Date.parse(isoDay(now)) - Date.parse(isoDay(e.data.start));
  return Math.floor(ms / 86_400_000) + 1;
}

/** The date column of a listing: a small line above a big one. */
export function dateBlock(e: Event) {
  if (isOngoing(e)) return { top: 'Now', main: `Day ${dayOf(e)}` };
  return {
    top: fmtDate(e.data.start, { weekday: 'short' }),
    main: fmtDate(e.data.start, { month: 'short', day: 'numeric' }),
  };
}

/** Where an event happens, as one line. */
export const place = (e: Event) =>
  e.data.online ? 'Online' : [e.data.venue, e.data.address].filter(Boolean).join(', ') || e.data.city;

/** Curly quotes and apostrophes for display copy that comes from frontmatter. */
export const smart = (s = '') =>
  s
    .replace(/(^|[\s([{—–-])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s([{—–-])'/g, '$1‘')
    .replace(/'/g, '’');

/** "~1,000 people · 17 cities · 6 countries" -> head "~1,000 people", rest "17 cities · 6 countries". */
export function splitStat(stat?: string) {
  if (!stat) return undefined;
  const [head, ...rest] = stat.split(' · ');
  return { head, rest: rest.join(' · ') };
}

/** Top-level paragraphs of a rendered Markdown entry. */
export const paragraphs = (html = '') => html.match(/<p>[\s\S]*?<\/p>/g) ?? [];

/**
 * Split rendered HTML after its nth paragraph, so a pull quote can sit inside the text.
 * Falls back to "everything before" when the split would land inside a list or quote.
 */
export function splitAfter(html: string, n: number): [string, string] {
  let at = -1;
  for (let i = 0; i < n; i++) {
    at = html.indexOf('</p>', at + 1);
    if (at === -1) return [html, ''];
  }
  const cut = at + 4;
  const head = html.slice(0, cut);
  const open = (head.match(/<(ul|ol|blockquote)\b/g) ?? []).length;
  const close = (head.match(/<\/(ul|ol|blockquote)>/g) ?? []).length;
  return open === close ? [head, html.slice(cut)] : [html, ''];
}

/** Plain-text word count of a Markdown body, for "3 min read". */
export const readMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

// Pull quotes are chosen by hand, but each one is checked against the post body at build time:
// if the wording changes in src/content, the quote silently drops out instead of drifting.
const PULL_QUOTES: Record<string, { text: string; who: string }> = {
  '2026-11-30-hunger-strike-day-8': {
    text: 'They should stop doing RSI, put all of their money into lobbying for a bilateral AI treaty, and directly warn their users about their product.',
    who: 'Elliot Callender, his demand from day 1',
  },
  '2026-11-19-ban-rsi-rally': {
    text: 'will increase as AI systems substantially automate AI research and development.',
    who: 'Anthropic’s own prospectus, on catastrophic and existential risks',
  },
};

export function pullQuote(post: NewsPost) {
  const q = PULL_QUOTES[post.id];
  if (!q || !post.body?.includes(q.text)) return undefined;
  const text = /^[a-z]/.test(q.text) ? `…${q.text}` : q.text;
  return { text, who: q.who };
}

/** Newest news post that reports on each event, keyed by event id. */
export function reportsByEvent(news: NewsPost[]) {
  const map = new Map<string, NewsPost>();
  for (const n of news) if (n.data.event && !map.has(n.data.event)) map.set(n.data.event, n);
  return map;
}

/** "fr" -> "French". */
const languages = new Intl.DisplayNames(['en'], { type: 'language' });
export const langName = (code: string) => languages.of(code) ?? code;

/** The ongoing action's note from its Markdown body, as plain text (first paragraph). */
export const eventNote = (e: Event) => e.body?.trim().split(/\n\s*\n/)[0]?.trim() || undefined;
