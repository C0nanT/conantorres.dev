'use client'

import { Popover, PopoverAnchor, PopoverContent } from '@/components/ui/popover'
import { playKeyDown, playKeyUp } from '@/lib/keycap/sound'
import {
  DEFAULT_SWITCH,
  SWITCH_COLORS,
  SWITCH_IDS,
  type SwitchId,
  isSwitchId,
} from '@/lib/keycap/switches'
import { cn } from '@/lib/styling'
import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { KeycapHoldRing } from './keycap-hold-ring'

const HOLD_MS = 1000
// the ring waits a little so a normal click never flashes it
const RING_DELAY_MS = 200
const ENDPOINT = '/api/keycap-switch'

type Measurable = { getBoundingClientRect: () => DOMRect }

type Hold = { left: number; top: number; isReady: boolean }

// Plays a switch sound on any element marked `data-keycap` (the pressable
// "C" logo): down on press, up on release, like a real switch. Holding for
// 1 s and releasing opens a picker of switch colours instead of following the
// logo's link; the choice is saved on the server and applies to everyone.
// One listener for the whole page, so the logos stay server components.
export function KeycapSound() {
  const t = useTranslations('keycap')
  const [switchId, setSwitchId] = useState<SwitchId>(DEFAULT_SWITCH)
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [hold, setHold] = useState<Hold | null>(null)
  const switchRef = useRef(switchId)
  const anchorRef = useRef<Measurable | null>(null)

  switchRef.current = switchId

  // Picks up the shared choice on load and whenever the tab comes back.
  useEffect(() => {
    async function loadSwitch() {
      try {
        const response = await fetch(ENDPOINT, { cache: 'no-store' })
        const data: unknown = await response.json()
        if (data && typeof data === 'object' && 'switch' in data) {
          const value = data.switch
          if (isSwitchId(value)) {
            setSwitchId(value)
          }
        }
      } catch {
        // keeps the current switch
      }
    }

    function handleVisibilityChange() {
      if (document.visibilityState === 'visible') {
        loadSwitch()
      }
    }

    loadSwitch()
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () =>
      document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  useEffect(() => {
    let pressed: Element | null = null
    let holdTimer: ReturnType<typeof setTimeout> | undefined
    let ringTimer: ReturnType<typeof setTimeout> | undefined
    let isLongPress = false
    // the click that follows a long press must not follow the logo's link
    let shouldSuppressClick = false

    function reset() {
      clearTimeout(holdTimer)
      clearTimeout(ringTimer)
      setHold(null)
      pressed = null
      isLongPress = false
    }

    function handlePointerDown(event: PointerEvent) {
      shouldSuppressClick = false
      if (event.button !== 0) {
        return
      }
      const keycap = (event.target as Element).closest('[data-keycap]')
      if (!keycap) {
        return
      }
      reset()
      pressed = keycap
      // the ring sits on the icon itself, not on the logo's text
      const icon = keycap.querySelector('[data-keycap-icon]') ?? keycap
      ringTimer = setTimeout(() => {
        const rect = icon.getBoundingClientRect()
        setHold({ left: rect.right, top: rect.bottom, isReady: false })
      }, RING_DELAY_MS)
      holdTimer = setTimeout(() => {
        isLongPress = true
        setHold((current) => current && { ...current, isReady: true })
      }, HOLD_MS)
      playKeyDown(switchRef.current)
    }

    function handlePointerUp() {
      if (!pressed) {
        return
      }
      playKeyUp(switchRef.current)
      if (isLongPress) {
        const keycap = pressed
        anchorRef.current = {
          getBoundingClientRect: () => keycap.getBoundingClientRect(),
        }
        shouldSuppressClick = true
        setIsPickerOpen(true)
      }
      reset()
    }

    function handleClick(event: MouseEvent) {
      if (!shouldSuppressClick) {
        return
      }
      shouldSuppressClick = false
      event.preventDefault()
      event.stopPropagation()
    }

    // a touch long press would open the OS menu for the image or link
    function handleContextMenu(event: MouseEvent) {
      if (pressed) {
        event.preventDefault()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('pointerup', handlePointerUp)
    document.addEventListener('pointercancel', reset)
    document.addEventListener('click', handleClick, true)
    document.addEventListener('contextmenu', handleContextMenu)
    return () => {
      reset()
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('pointerup', handlePointerUp)
      document.removeEventListener('pointercancel', reset)
      document.removeEventListener('click', handleClick, true)
      document.removeEventListener('contextmenu', handleContextMenu)
    }
  }, [])

  async function handleSelect(next: SwitchId) {
    const previous = switchId
    setSwitchId(next)
    setIsPickerOpen(false)
    playKeyDown(next)
    setTimeout(() => playKeyUp(next), 90)

    try {
      const response = await fetch(ENDPOINT, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ switch: next }),
      })
      if (response.ok) {
        return
      }
      setSwitchId(previous)
      toast.error(response.status === 429 ? t('tooSoon') : t('saveFailed'))
    } catch {
      setSwitchId(previous)
      toast.error(t('saveFailed'))
    }
  }

  return (
    <>
      {hold && (
        <KeycapHoldRing
          left={hold.left}
          top={hold.top}
          durationMs={HOLD_MS - RING_DELAY_MS}
          isReady={hold.isReady}
        />
      )}
      <Popover open={isPickerOpen} onOpenChange={setIsPickerOpen}>
        {isPickerOpen && (
          <PopoverAnchor
            virtualRef={anchorRef as React.RefObject<Measurable>}
          />
        )}
        <PopoverContent
          side="bottom"
          align="start"
          sideOffset={10}
          className="w-64 p-2"
          onCloseAutoFocus={(event) => event.preventDefault()}
        >
          <div className="px-2 pb-2 pt-1">
            <p className="text-sm font-semibold">{t('pickerTitle')}</p>
            <p className="text-xs text-muted-foreground">
              {t('pickerDescription')}
            </p>
          </div>
          <ul className="space-y-0.5">
            {SWITCH_IDS.map((id) => {
              const isCurrent = id === switchId

              return (
                <li key={id}>
                  <button
                    type="button"
                    aria-pressed={isCurrent}
                    onClick={() => handleSelect(id)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-md px-2 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none',
                      isCurrent ? 'bg-muted font-medium' : 'hover:bg-muted/50'
                    )}
                  >
                    {/* the switch stem, seen from above */}
                    <span
                      aria-hidden="true"
                      className="relative flex size-6 shrink-0 items-center justify-center rounded border border-border bg-foreground"
                    >
                      <span
                        className="size-3 rounded-[2px]"
                        style={{ backgroundColor: SWITCH_COLORS[id] }}
                      />
                    </span>
                    <span className="flex-1">{t(`switches.${id}.name`)}</span>
                    <span className="text-xs text-muted-foreground">
                      {t(`switches.${id}.feel`)}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </PopoverContent>
      </Popover>
    </>
  )
}
