// Base-aware links. The site may be served under a path (stoptheraceai.github.io/stair-site/),
// so never write href="/..." directly: use url('/news/') or a direction's link() helper.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path = '/') => `${BASE}/${path.replace(/^\//, '')}`;

// Links inside one mockup direction: linker('a')('news/') -> /mockups/a/news/
export const linker = (dir: string) => (path = '') => url(`/mockups/${dir}/${path.replace(/^\//, '')}`);

export const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

// The production build: made for stoptherace.ai at the root. Dev and the /stair-site/ preview are not live.
export const isLive = import.meta.env.PROD && BASE === '';

// Pages the old site (stoptheraceai/stoptherace.ai) still serves. Off the live build they link to
// stoptherace.ai so the preview works; before cutover each one is rebuilt here or imported into public/.
export const legacy = (path: string) => (isLive ? url(path) : `https://stoptherace.ai${path}`);
