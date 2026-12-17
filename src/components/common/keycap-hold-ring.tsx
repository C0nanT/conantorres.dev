'use client'

import { cn } from '@/lib/styling'
import { motion, useReducedMotion } from 'framer-motion'

const SIZE = 18
const STROKE = 2.5
const RADIUS = (SIZE - STROKE) / 2

// Small ring on the keycap's bottom-right corner while it is held: it fills
// over `durationMs` and turns solid once releasing opens the switch picker.
// `left`/`top` are viewport coordinates of that corner. Decorative.
export function KeycapHoldRing({
  left,
  top,
  durationMs,
  isReady,
}: {
  left: number
  top: number
  durationMs: number
  isReady: boolean
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      style={{ left, top, width: SIZE, height: SIZE }}
      className="pointer-events-none fixed z-[60] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.svg
        aria-hidden="true"
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: 1,
          scale: isReady && !prefersReducedMotion ? 1.15 : 1,
        }}
        transition={{ duration: 0.12, ease: 'easeOut' }}
        className={cn(
          'rounded-full bg-background shadow-sm',
          isReady ? 'text-primary' : 'text-foreground'
        )}
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.2}
          strokeWidth={STROKE}
        />
        {/* starts at 12 o'clock and fills clockwise; with reduced motion it
            only appears, full, once ready */}
        <motion.circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill={isReady ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth={STROKE}
          strokeLinecap="round"
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          initial={{ pathLength: 0 }}
          animate={{
            pathLength: prefersReducedMotion && !isReady ? 0 : 1,
          }}
          transition={{
            duration: prefersReducedMotion ? 0 : durationMs / 1000,
            ease: 'linear',
          }}
        />
      </motion.svg>
    </div>
  )
}
