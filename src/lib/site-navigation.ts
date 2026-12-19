// Single list of site destinations. Header, mobile menu and footer read it, so a
// destination changes in one place. An href with `#` points at a section of
// another page: the footer shows it, the header and mobile menu leave it out.
// `key` is the `navigation` message key.
export const siteNavigation = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'projects', href: '/#projetos' },
  { key: 'certificates', href: '/certificates' },
  { key: 'books', href: '/books' },
] as const

export type SiteNavigationKey = (typeof siteNavigation)[number]['key']

// Sections of the home page, in page order. `id` is the element id,
// `key` is the `navigation.sections` message key. Used by the quick search.
export const homeSections = [
  { key: 'experience', id: 'experiencias' },
  { key: 'projects', id: 'projetos' },
  { key: 'recommendations', id: 'recomendacoes' },
  { key: 'studies', id: 'estudos-e-certificados' },
  { key: 'youtube', id: 'youtube' },
] as const
