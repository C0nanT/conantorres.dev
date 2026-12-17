// Failure and recovery log for the YouTube live stats scraper. One console
// line per event, prefixed so it is easy to grep in `docker compose logs web`.
// Plain successes are silent.

const LOG_PREFIX = '[youtube-stats]'

// Channels whose last scrape failed. In memory only: resets on restart.
const failedChannels = new Set<string>()

function getErrorCode(error: Error) {
  const cause: unknown = error.cause
  if (cause && typeof cause === 'object' && 'code' in cause) {
    return String(cause.code)
  }
  return undefined
}

function describeFailure(error: unknown) {
  if (!(error instanceof Error)) {
    return String(error)
  }
  if (error.name === 'TimeoutError' || error.name === 'AbortError') {
    return 'erro de rede: timeout'
  }
  if (error instanceof TypeError) {
    return `erro de rede: ${getErrorCode(error) ?? error.message}`
  }
  return error.message
}

export function logScrapeFailure(
  channelId: string,
  error: unknown,
  isFallbackUsed: boolean
) {
  failedChannels.add(channelId)
  const fallback = isFallbackUsed
    ? 'sim (valor do data/site)'
    : 'não (último valor obtido)'
  console.warn(
    `${LOG_PREFIX} ${new Date().toISOString()} falha alvo=channel id=${channelId} motivo="${describeFailure(error)}" fallback=${fallback}`
  )
}

export function logScrapeSuccess(channelId: string) {
  if (!failedChannels.delete(channelId)) {
    return
  }
  console.info(
    `${LOG_PREFIX} ${new Date().toISOString()} recuperado alvo=channel id=${channelId}`
  )
}
