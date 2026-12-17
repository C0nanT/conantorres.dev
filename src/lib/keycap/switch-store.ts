import { getDb } from '@/lib/reader/db'
import { DEFAULT_SWITCH, type SwitchId, isSwitchId } from './switches'

// The keycap switch colour shared by every visitor, kept in leitor.db's
// `site_settings`. The only code with SQL for it. Held in memory after the
// first read, so requests do not touch the database.

const SETTING_KEY = 'keycap-switch'
const LOG_PREFIX = '[keycap-switch]'

declare global {
  // Kept on globalThis so dev hot reloads do not drop it.
  var keycapSwitch: SwitchId | undefined
}

function logFailure(operation: string, error: unknown) {
  const detail = error instanceof Error ? error.message : String(error)
  console.warn(
    `${LOG_PREFIX} ${new Date().toISOString()} operacao=${operation} erro=${detail}`
  )
}

// Falls back to the default (not cached) when the database is unreadable.
export function getSwitch(): SwitchId {
  if (globalThis.keycapSwitch) {
    return globalThis.keycapSwitch
  }
  try {
    const row = getDb()
      .prepare('SELECT value FROM site_settings WHERE key = ?')
      .get(SETTING_KEY) as { value: string } | undefined
    const value = isSwitchId(row?.value) ? row.value : DEFAULT_SWITCH
    globalThis.keycapSwitch = value
    return value
  } catch (error) {
    logFailure('ler', error)
    return DEFAULT_SWITCH
  }
}

// Returns false when it could not be saved.
export function setSwitch(value: SwitchId): boolean {
  try {
    getDb()
      .prepare(
        `INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)
         ON CONFLICT (key) DO UPDATE
         SET value = excluded.value, updated_at = excluded.updated_at`
      )
      .run(SETTING_KEY, value, new Date().toISOString())
    globalThis.keycapSwitch = value
    return true
  } catch (error) {
    logFailure('salvar', error)
    return false
  }
}
