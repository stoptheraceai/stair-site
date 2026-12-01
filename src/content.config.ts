import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { readFileSync } from 'node:fs';

// News: announcements, updates, press releases and recaps. One Markdown file per post.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    // YAML reads 2026-11-30 as UTC midnight, which is the evening before in San Francisco.
    // Pin date-only values to noon UTC so they format as the same day from UTC-12 to UTC+11.
    date: z.coerce.date().transform((d) => (d.getUTCHours() === 0 && d.getUTCMinutes() === 0 ? new Date(d.getTime() + 12 * 3_600_000) : d)),
    kind: z.enum(['announcement', 'update', 'press-release', 'recap']),
    summary: z.string(),
    photo: z.string().optional(), // key in src/data/photos.ts
    event: z.string().optional(), // id of a related event
    draft: z.boolean().default(false),
  }),
});

// Events: past and upcoming actions. Upcoming/past is decided at build time.
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['march', 'rally', 'occupation', 'hunger-strike', 'call', 'training']),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    ongoing: z.boolean().default(false), // no end date yet; always listed as happening now
    time: z.string().optional(), // display only, e.g. "5pm"
    city: z.string(),
    venue: z.string().optional(),
    address: z.string().optional(),
    online: z.boolean().default(false),
    rsvp: z.url().optional(),
    summary: z.string(),
    stat: z.string().optional(), // one-line headline number for recaps
    photo: z.string().optional(),
  }),
});

// Press coverage, newest first in src/content/press.json.
const press = defineCollection({
  loader: file('src/content/press.json'),
  schema: z.object({
    outlet: z.string(),
    date: z.string(), // "2026-09-17" or "2026-08" when only the month is known
    title: z.string(),
    url: z.url(),
    section: z.enum(['feature', 'mention', 'international']),
    lang: z.string().default('en'),
  }),
});

// Open roles. STAIR Admin owns hiring: when STAIR_ADMIN_URL is set, roles come from its public API
// (GET /api/public/jobs). Otherwise, and if that request fails, the build uses src/content/jobs.json.
const jobSchema = z.object({
  title: z.string(),
  summary: z.string(),
  location_label: z.string(),
  employment_type: z.string().nullish(),
  comp: z.string().nullish(),
  url: z.string(),
  apply_url: z.string(),
  closes_at: z.string().nullish(),
  source: z.enum(['stair-admin', 'local']),
});
type Job = z.infer<typeof jobSchema> & { slug: string };

const jobs = defineCollection({
  loader: async () => {
    const admin = process.env.STAIR_ADMIN_URL?.replace(/\/$/, '');
    if (admin) {
      try {
        const res = await fetch(`${admin}/api/public/jobs`, { signal: AbortSignal.timeout(8000) });
        if (res.ok) {
          const { data } = (await res.json()) as { data: Job[] };
          return data.map((j) => ({ ...j, id: j.slug, source: 'stair-admin' as const }));
        }
        console.warn(`[jobs] ${admin}/api/public/jobs returned ${res.status}; using src/content/jobs.json`);
      } catch (err) {
        console.warn(`[jobs] couldn't reach STAIR Admin (${String(err)}); using src/content/jobs.json`);
      }
    }
    const local = JSON.parse(readFileSync('src/content/jobs.json', 'utf8')) as Omit<Job, 'source'>[];
    return local.map((j) => ({ ...j, id: j.slug, source: 'local' as const }));
  },
  schema: jobSchema,
});

// Long-form page copy (about, theory of change). Rendered with <Content />.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), summary: z.string().optional() }),
});

export const collections = { news, events, press, jobs, pages };
