// The design directions under /mockups/<id>/. Add yours here; the gallery at /mockups/ lists them in order.
export type Direction = {
  id: string;
  name: string;
  summary: string; // one or two sentences: the idea, not the adjectives
  palette: string[]; // 3-5 hex colors for the gallery card
  status: 'draft' | 'review' | 'chosen' | 'parked';
  // 'territory': a brand spike (brand board, home, events). 'pages': a full set of page mockups.
  kind: 'territory' | 'pages';
  from?: string; // the direction a territory grew out of
};

export const directions: Direction[] = [
  {
    id: 'redflag',
    name: 'Red Flag',
    summary: 'Race control. In motorsport a red flag stops the race, which is exactly the ask. The flag replaces the ring; timing boards, lap counters and lane lines carry the system.',
    palette: ['#1c1d1f', '#d42a06', '#f4f4f1', '#ffd400', '#a7a8a6'],
    status: 'draft',
    kind: 'territory',
    from: 'night',
  },
  {
    id: 'handmade',
    name: 'Made by Hand',
    summary: 'The movement\'s own handmade signs as the brand: poster board, marker, tape and the hunger-strike chalkboard, on a strict grid. The human-made answer to an AI race.',
    palette: ['#f4efe4', '#1a1a1a', '#c4261d', '#c8a46e', '#262b28'],
    status: 'draft',
    kind: 'territory',
    from: 'placard',
  },
  {
    id: 'treaty',
    name: 'Treaty',
    summary: 'The ask as a document already being drafted: ink blue, paper and a red seal, numbered articles and signature lines. Institutional, calm, credible.',
    palette: ['#1d2b4f', '#f3efe6', '#b3261e', '#8a8577'],
    status: 'draft',
    kind: 'territory',
  },
  {
    id: 'wireframe',
    name: 'Wireframe',
    summary: 'Every page and section the new site needs, with real content and no design. The reference the other directions build from.',
    palette: ['#ffffff', '#e5e5e5', '#999999', '#111111'],
    status: 'draft',
    kind: 'pages',
  },
  {
    id: 'night',
    name: 'Night March',
    summary: "Today's look, grown up: black, paper and red, full-bleed photography, big uppercase Outfit. Urgent and cinematic, built for the moment someone lands from a news story.",
    palette: ['#0a0a0a', '#161512', '#f0ece4', '#d62828', '#ff3333'],
    status: 'review',
    kind: 'pages',
  },
  {
    id: 'broadsheet',
    name: 'Broadsheet',
    summary: 'A newsroom on paper: serif-led, dense, dated and sourced. The home page reads like a front page, so news, announcements and press carry the credibility.',
    palette: ['#f0ece4', '#e6e0d4', '#0a0a0a', '#a31f1f', '#d62828'],
    status: 'parked',
    kind: 'pages',
  },
  {
    id: 'placard',
    name: 'Placard',
    summary: 'The protest sign as a layout system: poster-scale condensed capitals, hard red, black and paper blocks, duotone photos. The slogan, then the next action and its RSVP, on the first phone screen.',
    palette: ['#d62828', '#0a0a0a', '#f0ece4', '#ffffff'],
    status: 'review',
    kind: 'pages',
  },
];
