// Lowercase and strip accents so "recomendações" is found by "recomendacoes".
export function normalizeSearchText(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

// True when every word typed appears in the haystack (any order).
export function matchesAllWords(haystack: string, query: string): boolean {
  const words = normalizeSearchText(query).split(/\s+/).filter(Boolean)
  const target = normalizeSearchText(haystack)
  return words.every((word) => target.includes(word))
}
