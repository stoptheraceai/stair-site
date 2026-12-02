// The logo sketches as raw SVG strings, so components can inline them and CSS can set
// --logo-ink and --logo-flag. The files in ./logo/ are the source of truth and also work standalone.
import flagAtTheLine from './logo/flag-at-the-line.svg?raw';
import stopBlock from './logo/stop-block.svg?raw';
import fiveLamps from './logo/five-lamps.svg?raw';
import wordmark from './logo/stair-flag-wordmark.svg?raw';

export const logos = {
  'flag-at-the-line': flagAtTheLine,
  'stop-block': stopBlock,
  'five-lamps': fiveLamps,
  'stair-flag-wordmark': wordmark,
};
export type LogoName = keyof typeof logos;
