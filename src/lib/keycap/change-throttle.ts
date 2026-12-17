// One switch change per client IP every few seconds, so a loop cannot flip
// it for everyone nonstop. In process memory: a restart clears it.

const MIN_INTERVAL_MS = 3000
const MAX_TRACKED_IPS = 10_000

declare global {
  var keycapChanges: Map<string, number> | undefined
}
globalThis.keycapChanges ??= new Map<string, number>()

// Records the change and returns true when this IP may change it now.
export function tryChange(ip: string, now = Date.now()): boolean {
  const changes = globalThis.keycapChanges as Map<string, number>
  const last = changes.get(ip)
  if (last !== undefined && now - last < MIN_INTERVAL_MS) {
    return false
  }
  if (changes.size >= MAX_TRACKED_IPS) {
    changes.clear()
  }
  changes.set(ip, now)
  return true
}
