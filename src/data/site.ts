// Site-wide facts: names, contact, links. Directions read these rather than hard-coding them.

export const site = {
  name: 'Stop The AI Race',
  short: 'STAIR',
  tagline: 'Sustained, nonviolent pressure on the AI labs to stop racing.',
  email: 'contact@stoptherace.ai',
  pressEmail: 'contact@stoptherace.ai',
  mailingList:
    'https://stoptherace.us19.list-manage.com/subscribe/post?u=0c24053c9eb5c67a0fe52dd43&id=6c3370e4dc&f_id=008ac2e1f0',
  calendar: 'https://luma.com/stop-the-ai-race',
  mediaKit: 'https://stoptherace.ai/mediakit', // full-res photos; points at the Drive folder once originals move there
  // The homepage hero video. Video never goes in git: this is served by the old site until media.stoptherace.ai
  // exists, and must move there before stoptherace.ai points at this site.
  heroVideo: 'https://stoptherace.ai/walking_video.mp4',
  analyticsId: 'G-HN7TDTHLH6', // Google Analytics, loaded on the live build only
};

export const socials = [
  { name: 'Signal', handle: 'Announcements and discussion', url: 'https://signal.group/#CjQKII4dmeVPfVysu6RZHew2_kFUI3z-8PSzxqifwXWcvX9lEhBCkMW6DhOacl6zvfQAeboD' },
  { name: 'Discord', handle: 'Organizing chat', url: 'https://discord.gg/vJJvtdNFQc' },
  { name: 'Instagram', handle: '@stoptherace.ai', url: 'https://www.instagram.com/stoptherace.ai' },
  { name: 'TikTok', handle: '@stoptherace.ai', url: 'https://www.tiktok.com/@stoptherace.ai' },
  { name: 'Luma', handle: 'Event calendar', url: 'https://luma.com/stop-the-ai-race' },
];

// Primary navigation, in order. Paths are relative to the site (or to a mockup's root).
export const nav = [
  { label: 'About', path: 'about/' },
  { label: 'News', path: 'news/' },
  { label: 'Events', path: 'events/' },
  { label: 'Press', path: 'press/' },
  { label: 'Jobs', path: 'jobs/' },
  { label: 'Contact', path: 'contact/' },
];
export const cta = { label: 'Join', path: 'join/' };

// The ask, as it stands. Short forms for heroes and footers.
export const demands = [
  { short: 'An international AI treaty', long: 'An international treaty that halts the race to more powerful AI, with verification.' },
  { short: 'Declare an AI emergency', long: 'Local, state and national governments declaring an AI emergency.' },
  { short: 'Ban recursive self-improvement', long: 'No AI company puts a system stronger than today\'s to work building its successor.' },
];
