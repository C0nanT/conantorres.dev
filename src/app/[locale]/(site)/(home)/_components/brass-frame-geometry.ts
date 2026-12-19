export type BrassFrameVariant = 'full' | 'compact'

interface BrassFrameGeometry {
  /** viewBox of the whole drawing */
  width: number
  height: number
  /** opening where the photo shows; `cut` is the side of each cut corner */
  window: { x: number; y: number; width: number; height: number; cut: number }
  /** thickness of the brass band around the opening */
  band: number
  cornerKey: number
  /** the photo is centred on the opening and stands on its bottom edge */
  photoWidth: number
}

/** height / width of the cut-out photo (1044 x 1024) */
const PHOTO_RATIO = 1024 / 1044

// `full` leaves room on both sides for the gears and whatever else sits
// behind the frame; `compact` is the tight version for small screens.
export const BRASS_FRAMES: Record<BrassFrameVariant, BrassFrameGeometry> = {
  full: {
    width: 640,
    height: 480,
    window: { x: 160, y: 42, width: 320, height: 384, cut: 30 },
    band: 6,
    cornerKey: 18,
    photoWidth: 386,
  },
  compact: {
    width: 200,
    height: 244,
    window: { x: 12, y: 12, width: 176, height: 212, cut: 18 },
    band: 4,
    cornerKey: 12,
    photoWidth: 208,
  },
}

type Point = [x: number, y: number]

/** Corners of the opening, pushed `offset` outwards with an even gap. */
function getOutline({ window }: BrassFrameGeometry, offset: number): Point[] {
  const left = window.x - offset
  const top = window.y - offset
  const right = window.x + window.width + offset
  const bottom = window.y + window.height + offset
  // keeps the diagonal sides parallel and at the same distance
  const cut = window.cut + offset * (2 - Math.SQRT2)

  return [
    [left + cut, top],
    [right - cut, top],
    [right, top + cut],
    [right, bottom - cut],
    [right - cut, bottom],
    [left + cut, bottom],
    [left, bottom - cut],
    [left, top + cut],
  ]
}

export function getOutlinePath(frame: BrassFrameGeometry, offset: number) {
  const points = getOutline(frame, offset).map(
    ([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`
  )
  return `M${points.join('L')}Z`
}

const toPercent = (value: number, total: number) =>
  `${((value / total) * 100).toFixed(3)}%`

/** CSS `clip-path` with the shape of the opening, in % of the drawing. */
export function getWindowClipPath(frame: BrassFrameGeometry) {
  const points = getOutline(frame, 1).map(
    ([x, y]) => `${toPercent(x, frame.width)} ${toPercent(y, frame.height)}`
  )
  return `polygon(${points.join(', ')})`
}

/** Where the photo goes, in % of the drawing. */
export function getPhotoBox(frame: BrassFrameGeometry) {
  const { window, photoWidth } = frame
  const photoHeight = photoWidth * PHOTO_RATIO

  return {
    left: toPercent(window.x + (window.width - photoWidth) / 2, frame.width),
    top: toPercent(window.y + window.height + 1 - photoHeight, frame.height),
    width: toPercent(photoWidth, frame.width),
    height: toPercent(photoHeight, frame.height),
  }
}
