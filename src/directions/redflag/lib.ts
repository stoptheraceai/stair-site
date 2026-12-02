// Red Flag helpers: presentation-only derivations from the shared content. No new facts here.
import { fmtDate, type Event, type PressItem } from '../../lib/content';

export const ID = 'redflag';

/** Where, in one line. */
export const place = (e: Event) =>
  e.data.online ? 'Online' : [e.data.venue, e.data.address ?? e.data.city].filter(Boolean).join(' · ');

/** Timing-board date parts, San Francisco time. */
export const dateParts = (d: Date) => ({
  weekday: fmtDate(d, { weekday: 'short' }),
  day: fmtDate(d, { day: '2-digit' }),
  month: fmtDate(d, { month: 'short' }),
  year: fmtDate(d, { year: 'numeric' }),
  iso: d.toISOString(),
});

/** "Photo: Rachel Bujalski", but "Courtesy of …" stays as written. */
export const creditLine = (credit: string) => (/^courtesy/i.test(credit) ? credit : `Photo: ${credit}`);

/** Two-digit position numbers for timing-tower rows. */
export const pos = (i: number) => String(i + 1).padStart(2, '0');

// ---------- press ----------

export const pressSections: { key: PressItem['data']['section']; label: string }[] = [
  { key: 'feature', label: 'Feature stories' },
  { key: 'mention', label: 'Appears in' },
  { key: 'international', label: 'International' },
];

// Alt text for the press thumbnails in public/press/, as written on the old stoptherace.ai homepage.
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

export const langLabel: Record<string, string> = { fr: 'FR', ja: 'JA', pt: 'PT', en: 'EN' };

// ---------- palette (the brand board reads these, so the swatches and the CSS can't drift far) ----------

export type Swatch = { name: string; hex: string; varName: string; role: string };

export const palette: Swatch[] = [
  { name: 'Asphalt', hex: '#1C1D1F', varName: '--rf-asphalt', role: 'The ground. Charcoal with a little warmth, never pure black.' },
  { name: 'Tarmac', hex: '#26272A', varName: '--rf-tarmac', role: 'Raised surfaces on asphalt: rows, panels, the menu.' },
  { name: 'Pit wall', hex: '#121314', varName: '--rf-pit', role: 'Housings for lamps and counters. Hardware, not ground.' },
  { name: 'Signal white', hex: '#F4F4F1', varName: '--rf-white', role: 'Text on asphalt, the second ground, painted marks.' },
  { name: 'Flag red', hex: '#D42A06', varName: '--rf-red', role: 'The flag. Solid fields and primary actions only. Never a tint, never a glow.' },
  { name: 'Lamp red', hex: '#FF6B4A', varName: '--rf-lamp', role: 'A lit lamp: LED numerals and small red text on asphalt.' },
  { name: 'Caution yellow', hex: '#FFD400', varName: '--rf-caution', role: 'Look here, take care: focus rings, “now”, a hazard. Rare.' },
  { name: 'Gravel', hex: '#A7A8A6', varName: '--rf-gravel', role: 'Secondary text and labels on asphalt.' },
  { name: 'Kerb', hex: '#5C5D5F', varName: '--rf-kerb', role: 'Secondary text and labels on signal white.' },
];

const channel = (c: number) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex: string) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => channel(parseInt(h.slice(i, i + 2), 16)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** WCAG 2 contrast ratio between two hex colors. */
export const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
export const grade = (ratio: number) => (ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large' : 'Fail');
