// The design directions under /mockups/<id>/. Add yours here; the gallery at / lists them in order.
export type Direction = {
  id: string;
  name: string;
  summary: string; // one or two sentences: the idea, not the adjectives
  palette: string[]; // 3-5 hex colors for the gallery card
  status: 'draft' | 'review' | 'chosen' | 'parked';
};

export const directions: Direction[] = [
  {
    id: 'wireframe',
    name: 'Wireframe',
    summary: 'Every page and section the new site needs, with real content and no design. The reference the other directions build from.',
    palette: ['#ffffff', '#e5e5e5', '#999999', '#111111'],
    status: 'draft',
  },
  {
    id: 'night',
    name: 'Night March',
    summary: "Today's look, grown up: black, paper and red, full-bleed photography, big uppercase Outfit. Urgent and cinematic, built for the moment someone lands from a news story.",
    palette: ['#0a0a0a', '#161512', '#f0ece4', '#d62828', '#ff3333'],
    status: 'draft',
  },
  {
    id: 'broadsheet',
    name: 'Broadsheet',
    summary: 'A newsroom on paper: serif-led, dense, dated and sourced. The home page reads like a front page, so news, announcements and press carry the credibility.',
    palette: ['#f0ece4', '#e6e0d4', '#0a0a0a', '#a31f1f', '#d62828'],
    status: 'draft',
  },
  {
    id: 'placard',
    name: 'Placard',
    summary: 'The protest sign as a layout system: poster-scale condensed capitals, hard red, black and paper blocks, duotone photos. The slogan, then the next action and its RSVP, on the first phone screen.',
    palette: ['#d62828', '#0a0a0a', '#f0ece4', '#ffffff'],
    status: 'draft',
  },
];
