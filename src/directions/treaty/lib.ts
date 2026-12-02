// Treaty helpers. Read-only over the shared content: nothing here invents a fact.
// Facts that only existed on the old homepage (the timeline, press photo descriptions) are copied
// here verbatim from it, with their links, so the mockup can show them.
import { fmtDate, fmtRange, isOngoing, type Event } from '../../lib/content';

const TZ = 'America/Los_Angeles';

/** "2026-11-30" in San Francisco time. */
export const isoDay = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: TZ });

/** Roman numerals for plates and annex rows. */
export function roman(n: number) {
  const map: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
  return out;
}

/** Where an event happens, as one line: venue and address, or the city. */
export const place = (e: Event) =>
  e.data.online ? 'Online' : [e.data.venue, e.data.address].filter(Boolean).join(', ') || e.data.city;

/** The caption under a signature line: "San Francisco · Dec 17, 2026 · 5pm". */
export function signLine(e: Event) {
  const where = e.data.online ? 'Online' : e.data.city;
  const when = e.data.ongoing
    ? `since ${fmtDate(e.data.start)}`
    : e.data.end
      ? fmtRange(e)
      : fmtDate(e.data.start);
  return [where, when, e.data.time].filter(Boolean).join(' · ');
}

/** Ongoing first, then the next dated action. */
export function liveAndNext(upcoming: Event[]) {
  return { live: upcoming.find(isOngoing), next: upcoming.find((e) => !isOngoing(e)) };
}

/** Language name for international press: "fr" -> "French". */
const languages = new Intl.DisplayNames(['en'], { type: 'language' });
export const langName = (code: string) => languages.of(code) ?? code;

/** Press thumbnail descriptions, copied from the old homepage's alt text. */
export const pressAlt: Record<string, string> = {
  'sfchronicle-2026-09-17': 'Stop The AI Race organizer Michaël Trazzi speaks to a crowd of protesters outside OpenAI headquarters in San Francisco',
  'sfchronicle-2026-07-11': 'Michaël Trazzi addresses protesters through a megaphone outside OpenAI’s Mission Bay headquarters',
  'sfstandard-2026-07-11': 'Protesters chant and carry handmade signs reading ‘Everyone Dies’ during the San Francisco anti-AI march',
  'latimes-2026-07-22': 'Marchers carry a large ‘Stop the AI Race’ banner down a San Francisco street',
  'nyt-2026-09-09': 'Protesters with flags and a literature table outside an AI company office',
  'wapo-2026-09-10': 'Protesters carry the ‘Stop the AI Race’ banner across a downtown San Francisco intersection',
  'vox-2026-09-14': 'A protester in a ‘Stop the AI Race’ shirt among a crowd holding hand-painted signs',
  'asahi-2026-08-09': 'Young demonstrators shout and hold anti-AI placards during a San Francisco protest',
  'estadao-2026-08': 'A protester leads chants with a megaphone ahead of a ‘Pause AI’ banner during the march',
  'liberation-2026-09-05': 'Michaël Trazzi speaks into a megaphone in front of a large crossed-out AI banner',
};

export const pressSections = [
  { key: 'feature', label: 'Feature stories' },
  { key: 'mention', label: 'Appears in' },
  { key: 'international', label: 'International' },
] as const;

/**
 * "How we got here": the five moments from the old homepage, set as treaty recitals.
 * The leading verb is the only framing added; facts and links are the old homepage's.
 */
export type Recital = { date: string; iso: string; verb: string; html: string; now?: boolean };
export const recitals = (eventsHref: string): Recital[] => [
  {
    date: 'Feb 2026',
    iso: '2026-02',
    verb: 'Noting',
    html: 'that Anthropic <a href="https://www.lesswrong.com/posts/HzKuzrKfaDJvQqmjh/responsible-scaling-policy-v3" rel="noopener">dropped its commitment</a> to pause development if its own AI became too dangerous;',
  },
  {
    date: 'Mar 21, 2026',
    iso: '2026-03-21',
    verb: 'Recalling',
    html: 'that we marched on Anthropic, OpenAI and xAI for a conditional pause, covered by the <a href="https://www.nytimes.com/2026/04/10/briefing/claude-mythos-preview.html" rel="noopener">NYT</a>, <a href="https://www.washingtonpost.com/technology/2026/04/18/ai-doom-influencers-safety/" rel="noopener">Washington Post</a> and <a href="https://www.theatlantic.com/technology/2026/04/ai-industry-self-improving-bots/686686/" rel="noopener">The Atlantic</a>;',
  },
  {
    date: 'Jul 11, 2026',
    iso: '2026-07-11',
    verb: 'Recalling',
    html: 'that about 400 people, including <a href="https://theprotest.ai" rel="noopener">12 coalition partners</a>, marched on OpenAI, Anthropic and Google DeepMind, the <a href="https://www.instagram.com/p/Day9MyiES_m" rel="noopener">largest AI protest in US history</a>;',
  },
  {
    date: 'Jul 22 – Sep 14, 2026',
    iso: '2026-07-22',
    verb: 'Recalling',
    html: `that from July 22 to September 14 we <a href="${eventsHref}">occupied OpenAI</a>, asking Sam Altman to call for an AI Treaty, and that after Altman and Dario called for a pacing on September 12, we stopped our protest;`,
  },
  {
    date: 'Nov 14, 2026',
    iso: '2026-11-14',
    verb: 'Noting',
    html: 'that about 1,000 people <a href="https://x.com/MichaelTrazzi/status/2122422033359528411" rel="noopener">marched for an AI Treaty</a> in 17 cities across 6 countries,',
    now: true,
  },
];

// ---------- color math for the brand board's contrast table ----------

function channel(c: number) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}
function luminance(hex: string) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}
export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// ---------- guilloche: the engraved line patterns of certificates and passports ----------

const f1 = (n: number) => n.toFixed(1);

/** One sine-modulated circle; rotated copies of it weave the rosette. */
export function rosetteRing(cx: number, cy: number, R: number, A: number, N: number, steps = 480) {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = (2 * Math.PI * i) / steps;
    const r = R + A * Math.sin(N * t);
    d += `${i ? 'L' : 'M'}${f1(cx + r * Math.sin(t))} ${f1(cy - r * Math.cos(t))}`;
  }
  return d + 'Z';
}

/** One sine wave across a band; shifted copies weave the border. */
export function bandWave(width: number, mid: number, A: number, wavelength: number, step = 3) {
  let d = '';
  for (let x = -wavelength; x <= width + wavelength; x += step) {
    const y = mid + A * Math.sin((2 * Math.PI * x) / wavelength);
    d += `${x === -wavelength ? 'M' : 'L'}${f1(x)} ${f1(y)}`;
  }
  return d;
}
