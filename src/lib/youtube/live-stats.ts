import { site } from '@/lib/site-data'
import type { RecommendedYouTubeChannel } from '@/lib/site-data'
import { unstable_cache } from 'next/cache'
import { logScrapeFailure, logScrapeSuccess } from './stats-log'

const REVALIDATE_SECONDS = 60 * 60 * 24
const FETCH_TIMEOUT_MS = 8000
// The channel header reads "32,1 mil inscritos, 932 vídeos".
const CHANNEL_STATS_PATTERN =
  /"accessibilityLabel":"(\d[^"]*?) (?:de )?inscritos, (\d[\d.]*) víde(?:o|os)"/
const COMPACT_MULTIPLIERS: Record<string, number> = {
  mil: 1e3,
  mi: 1e6,
  milhão: 1e6,
  milhões: 1e6,
}

type ChannelStats = {
  subscribers: number
  videoCount: number
  fetchedAt: number
}

export type LiveChannelStats =
  | ({ isFallback: false } & ChannelStats)
  | { isFallback: true; subscribers: string; videoCount: string }

const compactFormatter = new Intl.NumberFormat('pt-BR', {
  notation: 'compact',
  maximumFractionDigits: 0,
})

async function fetchPageText(url: string) {
  const response = await fetch(url, {
    cache: 'no-store',
    headers: {
      'Accept-Language': 'pt-BR',
      'User-Agent': 'Mozilla/5.0 (compatible; conan-torres-site)',
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  })
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }
  return response.text()
}

// Parses pt-BR compact counts such as "414 mil", "30,3 mil" or "1,08 mi".
function parseCompactCount(text: string) {
  const [amount = '', unit] = text.trim().split(/\s+/)
  const multiplier = unit ? COMPACT_MULTIPLIERS[unit] : 1
  const value = Number(amount.replace(/\./g, '').replace(',', '.'))
  if (multiplier === undefined || Number.isNaN(value)) {
    throw new Error(`contagem inválida: ${text}`)
  }
  return Math.round(value * multiplier)
}

async function scrapeChannelStats(channelUrl: string) {
  const html = await fetchPageText(channelUrl)
  const match = CHANNEL_STATS_PATTERN.exec(html)
  if (!(match?.[1] && match[2])) {
    throw new Error('inscritos não encontrado')
  }
  return {
    subscribers: parseCompactCount(match[1]),
    videoCount: parseCompactCount(match[2]),
  }
}

// Last good numbers per channel. In memory only: resets on restart.
const lastStats = new Map<string, ChannelStats>()

// Never throws inside the cache: a failure is cached like a success, so each
// channel is fetched at most once per revalidate window (YouTube answers 429
// to repeated requests).
function getCachedChannelStats(channel: RecommendedYouTubeChannel) {
  return unstable_cache(
    async () => {
      try {
        const stats = {
          ...(await scrapeChannelStats(channel.url)),
          fetchedAt: Date.now(),
        }
        lastStats.set(channel.id, stats)
        logScrapeSuccess(channel.id)
        return stats
      } catch (error) {
        const previous = lastStats.get(channel.id) ?? null
        logScrapeFailure(channel.id, error, previous === null)
        return previous
      }
    },
    ['youtube-live-stats', 'channel-stats', channel.id, channel.url],
    { revalidate: REVALIDATE_SECONDS }
  )()
}

async function getLiveChannelStats(
  channel: RecommendedYouTubeChannel
): Promise<LiveChannelStats> {
  const stats = await getCachedChannelStats(channel)
  if (stats) {
    // A cache hit after a restart still counts as the last good value, so a
    // failed revalidation does not replace it with the data/site one.
    lastStats.set(channel.id, stats)
    return { isFallback: false, ...stats }
  }
  return {
    isFallback: true,
    subscribers: channel.subscribers,
    videoCount: channel.videoCount,
  }
}

export async function getLiveStatsByChannelId() {
  const entries = await Promise.all(
    site.youtube.recommendedChannels.map(
      async (channel) =>
        [channel.id, await getLiveChannelStats(channel)] as const
    )
  )
  return new Map(entries)
}

// Fallback values are data/site strings, already formatted for display.
function formatCount(value: number | string) {
  return typeof value === 'string' ? value : compactFormatter.format(value)
}

export function formatSubscribers(stats: LiveChannelStats) {
  return formatCount(stats.subscribers)
}

export function formatChannelVideoCount(stats: LiveChannelStats) {
  return formatCount(stats.videoCount)
}
