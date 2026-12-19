import {
  BRASS_FRAMES,
  type BrassFrameVariant,
  getOutlinePath,
} from './brass-frame-geometry'

const BRASS = { light: '#c9a45c', base: '#a37a3a', edge: '#2f2110' }
const KEY_SIDE = '#0b1820'

const GEAR_TEETH = Array.from({ length: 16 }, (_, index) => index * 22.5)
const GEAR_HOLES = [0, 60, 120, 180, 240, 300]

interface GearProps {
  x: number
  y: number
  radius: number
  rotation?: number
}

function Gear({ x, y, radius, rotation = 0 }: GearProps) {
  const toothWidth = radius * 0.2
  const toothHeight = radius * 0.17

  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotation})`}
      fill="none"
      stroke={BRASS.base}
      strokeWidth="1.5"
    >
      {GEAR_TEETH.map((angle) => (
        <rect
          key={angle}
          x={-toothWidth / 2}
          y={-radius - toothHeight}
          width={toothWidth}
          height={toothHeight}
          rx="1.5"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r={radius} strokeWidth="2.5" />
      <circle r={radius * 0.82} />
      {GEAR_HOLES.map((angle) => (
        <circle
          key={angle}
          cy={-radius * 0.54}
          r={radius * 0.16}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r={radius * 0.22} strokeWidth="2.5" />
      <circle r={radius * 0.08} />
    </g>
  )
}

/** Faint gears behind the full frame. */
export function FrameGears({ className }: { className?: string }) {
  const { width, height } = BRASS_FRAMES.full

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      className={className}
    >
      <Gear x={92} y={134} radius={66} />
      <Gear x={52} y={243} radius={36} rotation={9} />
      <Gear x={556} y={342} radius={70} rotation={4} />
      <Gear x={590} y={226} radius={34} rotation={14} />
    </svg>
  )
}

interface CornerKeyProps {
  x: number
  y: number
  size: number
  fill: string
}

/** A small keycap seen from above: skirt and top. */
function CornerKey({ x, y, size, fill }: CornerKeyProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 32})`}>
      <rect
        x="-16"
        y="-16"
        width="32"
        height="32"
        rx="7"
        fill={KEY_SIDE}
        stroke={BRASS.edge}
        strokeWidth="1.5"
      />
      <rect x="-11.5" y="-13" width="23" height="23" rx="5" fill={fill} />
    </g>
  )
}

interface BrassFrameProps {
  variant: BrassFrameVariant
  className?: string
}

/**
 * Thin brass frame drawn over the photo: cut corners, a small keycap on each
 * one and a fine turquoise line inside the opening.
 */
export function BrassFrame({ variant, className }: BrassFrameProps) {
  const frame = BRASS_FRAMES[variant]
  const { window, band, cornerKey } = frame
  // Both variants can be in the page at once and one of them is hidden, so
  // each needs its own gradient.
  const brassId = `brass-${variant}`
  const brass = `url(#${brassId})`
  // middle of the diagonal side, on the middle of the band
  const inset = window.cut / 2 - band / 2 / Math.SQRT2
  const left = window.x + inset
  const right = window.x + window.width - inset
  const top = window.y + inset
  const bottom = window.y + window.height - inset
  const corners = [
    { id: 'top-left', x: left, y: top },
    { id: 'top-right', x: right, y: top },
    { id: 'bottom-left', x: left, y: bottom },
    { id: 'bottom-right', x: right, y: bottom },
  ]

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${frame.width} ${frame.height}`}
      className={className}
    >
      <defs>
        <linearGradient id={brassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={BRASS.light} />
          <stop offset="1" stopColor={BRASS.base} />
        </linearGradient>
      </defs>

      <path
        d={`${getOutlinePath(frame, band)}${getOutlinePath(frame, 0)}`}
        fillRule="evenodd"
        fill={brass}
      />
      <path
        d={getOutlinePath(frame, -band)}
        fill="none"
        stroke="hsl(var(--detail))"
        strokeOpacity="0.45"
      />

      {corners.map((corner) => (
        <CornerKey
          key={corner.id}
          x={corner.x}
          y={corner.y}
          size={cornerKey}
          fill={brass}
        />
      ))}
    </svg>
  )
}
