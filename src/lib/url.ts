// Base-aware links. The site may be served under a path (stoptheraceai.github.io/stair-site/),
// so never write href="/..." directly: use url('/news/') or a direction's link() helper.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path = '/') => `${BASE}/${path.replace(/^\//, '')}`;

// Links inside one mockup direction: linker('a')('news/') -> /mockups/a/news/
export const linker = (dir: string) => (path = '') => url(`/mockups/${dir}/${path.replace(/^\//, '')}`);

export const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);
