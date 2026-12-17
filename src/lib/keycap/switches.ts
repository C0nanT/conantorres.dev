// The switch colours anyone can pick for the "C" keycap. Pure and safe in the
// browser: the store, the API route and the sound all read this list.

export const SWITCH_IDS = ['blue', 'brown', 'red', 'black'] as const

export type SwitchId = (typeof SWITCH_IDS)[number]

export const DEFAULT_SWITCH: SwitchId = 'blue'

// Stem colour shown in the picker.
export const SWITCH_COLORS: Record<SwitchId, string> = {
  blue: '#2563eb',
  brown: '#92400e',
  red: '#dc2626',
  black: '#18181b',
}

export function isSwitchId(value: unknown): value is SwitchId {
  return SWITCH_IDS.includes(value as SwitchId)
}
