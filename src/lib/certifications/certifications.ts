import type { Certification, CertificationHighlight } from '@/lib/site-data'

export function getAllTechnologies(list: Certification[]): string[] {
  const unique = new Set(list.flatMap((item) => item.technologies ?? []))
  return [...unique].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}

// issuedAt is YYYY-MM, so it compares as a string. Array#sort is stable, so
// ties keep the JSON order.
export function sortByNewest(list: Certification[]): Certification[] {
  return [...list].sort((a, b) => b.issuedAt.localeCompare(a.issuedAt))
}

export interface IssuerCount {
  issuer: string
  count: number
}

// Most certifications first; ties keep first-seen order.
export function countByIssuer(list: Certification[]): IssuerCount[] {
  const counts = new Map<string, number>()
  for (const item of list) {
    counts.set(item.issuer, (counts.get(item.issuer) ?? 0) + 1)
  }
  return [...counts]
    .map(([issuer, count]) => ({ issuer, count }))
    .sort((a, b) => b.count - a.count)
}

export type HighlightKind = CertificationHighlight | 'latest'

export interface CertificationHighlightItem {
  kind: HighlightKind
  certification: Certification
}

const HIGHLIGHT_ORDER: CertificationHighlight[] = [
  'graduation',
  'talk',
  'language',
]

// The pinned ones from the data, in a fixed order, then the newest
// certification that is not pinned, so the last card never goes stale.
export function getHighlights(
  list: Certification[]
): CertificationHighlightItem[] {
  const pinned = HIGHLIGHT_ORDER.flatMap((kind) => {
    const certification = list.find((item) => item.highlight === kind)
    return certification ? [{ kind, certification }] : []
  })
  const latest = sortByNewest(list).find((item) => !item.highlight)
  return latest
    ? [...pinned, { kind: 'latest', certification: latest }]
    : pinned
}

const monthFormatter = new Intl.DateTimeFormat('pt-BR', {
  month: 'short',
  timeZone: 'UTC',
})

// 'YYYY-MM' -> 'mai. 2026'
export function formatCertificationDate(issuedAt: string): string {
  const [year, month] = issuedAt.split('-').map(Number)
  if (!(year && month)) {
    return issuedAt
  }

  return `${monthFormatter.format(new Date(Date.UTC(year, month - 1, 1)))} ${year}`
}

// 'Full Cycle' -> 'FC'; first letters of the first two words.
export function getIssuerInitials(issuer: string): string {
  return issuer
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('')
}

export interface IssuerLogo {
  src: string
  // Transparent logos need breathing room; full-bleed ones fill the tile.
  padded?: boolean
}

const ISSUER_LOGOS = new Map<string, IssuerLogo>([
  ['Alura', { src: '/issuers/alura.png' }],
  ['Anthropic', { src: '/issuers/anthropic.png' }],
  ['Curso em Vídeo', { src: '/issuers/curso-em-video.png' }],
  [
    'Defensoria Pública do Estado do Rio Grande do Sul',
    { src: '/issuers/defensoria-rs.png', padded: true },
  ],
  ['EF SET', { src: '/issuers/ef-set.png' }],
  ['Full Cycle', { src: '/issuers/full-cycle.svg', padded: true }],
  ['Origamid', { src: '/issuers/origamid.png' }],
  [
    'Tribunal de Contas de Santa Catarina',
    { src: '/issuers/tce-sc.png', padded: true },
  ],
  ['UNIASSELVI', { src: '/issuers/uniasselvi.png' }],
])

export function getIssuerLogo(issuer: string): IssuerLogo | undefined {
  return ISSUER_LOGOS.get(issuer)
}

// The ones the data picked for the home page (`homeOrder`), in that order.
export function getHomeCertifications(list: Certification[]): Certification[] {
  return list
    .filter((item) => item.homeOrder !== undefined)
    .sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0))
}
