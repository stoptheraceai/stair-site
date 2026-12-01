// Every photo the site uses, with alt text and credit. Sources are web-sized (≤ 1800 px, ≤ 500 KB);
// originals live on Drive. Astro's <Image>/<Picture> make the responsive WebP/AVIF sizes at build.
import type { ImageMetadata } from 'astro';

import jul11Bujalski1 from '../assets/photos/jul11-bujalski-1.jpg';
import jul11Bujalski2 from '../assets/photos/jul11-bujalski-2.jpg';
import jul11Bujalski3 from '../assets/photos/jul11-bujalski-3.jpg';
import jul11Bujalski4 from '../assets/photos/jul11-bujalski-4.jpg';
import jul11Cohen1 from '../assets/photos/jul11-cohen-1.jpg';
import jul11Cohen2 from '../assets/photos/jul11-cohen-2.jpg';
import jul11Cohen3 from '../assets/photos/jul11-cohen-3.jpg';
import nov19Signs from '../assets/photos/nov19-banrsi-signs.jpg';
import nov19Coxon from '../assets/photos/nov19-coxon.jpg';
import nov19Cliff from '../assets/photos/nov19-cliff-sign.jpg';
import nov19Crowd from '../assets/photos/nov19-crowd.jpg';
import hsDay1 from '../assets/photos/hungerstrike-day1.jpg';
import hsDay5 from '../assets/photos/hungerstrike-day5.jpg';
import bannerWalk from '../assets/photos/march-banner-walk.jpg';

export type Photo = { src: ImageMetadata; alt: string; credit: string; caption?: string };

const BUJALSKI = 'Rachel Bujalski';
const COHEN = 'Camille Elize Cohen';
const BANRSI = 'Ban RSI / Stop the AI Race';

export const photos = {
  'jul11-bujalski-1': { src: jul11Bujalski1, alt: 'A marcher with a megaphone leads the crowd past office towers', credit: BUJALSKI, caption: 'March on the AI labs, San Francisco, July 11, 2026' },
  'jul11-bujalski-2': { src: jul11Bujalski2, alt: 'Marchers carry a banner and handmade signs down a San Francisco street', credit: BUJALSKI, caption: 'San Francisco, July 11, 2026' },
  'jul11-bujalski-3': { src: jul11Bujalski3, alt: "A marcher holds a sign reading Let's Stop Frontier AI Together", credit: BUJALSKI, caption: 'San Francisco, July 11, 2026' },
  'jul11-bujalski-4': { src: jul11Bujalski4, alt: 'A young marcher in a Stop The AI Race shirt looks into the camera', credit: BUJALSKI, caption: 'San Francisco, July 11, 2026' },
  'jul11-cohen-1': { src: jul11Cohen1, alt: 'An organizer with a megaphone stands on a ledge above the march', credit: COHEN, caption: 'San Francisco, July 11, 2026' },
  'jul11-cohen-2': { src: jul11Cohen2, alt: 'Marchers under an orange Pause AI banner on a sunny street', credit: COHEN, caption: 'San Francisco, July 11, 2026' },
  'jul11-cohen-3': { src: jul11Cohen3, alt: 'Signs reading Be Prepared to Stop and PIs Do Not Kill above the crowd', credit: COHEN, caption: 'San Francisco, July 11, 2026' },
  'nov19-banrsi-signs': { src: nov19Signs, alt: 'Protesters hold giant letters spelling BAN RSI outside Anthropic', credit: BANRSI, caption: 'Ban RSI rally outside Anthropic, November 19, 2026' },
  'nov19-coxon': { src: nov19Coxon, alt: 'Jacob Coxon speaks to the crowd outside Anthropic', credit: BANRSI, caption: 'Jacob Coxon outside Anthropic, November 19, 2026' },
  'nov19-cliff-sign': { src: nov19Cliff, alt: 'A sign reading In a race off a cliff, no one wins', credit: BANRSI, caption: 'Outside Anthropic, November 19, 2026' },
  'nov19-crowd': { src: nov19Crowd, alt: 'A crowd with signs fills the plaza outside 500 Howard Street', credit: BANRSI, caption: '500 Howard St, San Francisco, November 19, 2026' },
  'hungerstrike-day1': { src: hsDay1, alt: 'Elliot Callender sits beside a stop sign and a chalkboard reading Hunger Strike Day 1', credit: 'Courtesy of Elliot Callender', caption: 'Hunger strike outside Anthropic, day 1' },
  'hungerstrike-day5': { src: hsDay5, alt: 'Three hunger strikers stand behind a chalkboard reading Day 5, Ban RSI', credit: 'Courtesy of Elliot Callender', caption: 'Hunger strike outside Anthropic, day 5' },
  'march-banner-walk': { src: bannerWalk, alt: 'Marchers walk behind a Stop The AI Race banner', credit: 'Stop The AI Race', caption: 'Marching in San Francisco' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
export const photo = (key?: string): Photo | undefined => (key ? (photos as Record<string, Photo>)[key] : undefined);
