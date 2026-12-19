import { site } from '@/lib/site-data'
import { cn } from '@/lib/styling'
import Image from 'next/image'
import { ArchitectureDiagram } from './architecture-diagram'
import { AvailableBadge } from './available-badge'
import { BrassFrame, FrameGears } from './brass-frame'
import {
  BRASS_FRAMES,
  type BrassFrameVariant,
  getPhotoBox,
  getWindowClipPath,
} from './brass-frame-geometry'

// The hero mounts one portrait per layout and CSS hides the other. `sizes`
// must stay the same in both, so the browser preloads and downloads a single
// file. Widths of the photo itself, not of the frame.
const PHOTO_SIZES = '(min-width: 1024px) 326px, (min-width: 640px) 250px, 160px'

interface HeroPortraitProps {
  variant: BrassFrameVariant
  className?: string
}

export function HeroPortrait({ variant, className }: HeroPortraitProps) {
  const { profile } = site
  const frame = BRASS_FRAMES[variant]
  const isFull = variant === 'full'

  return (
    <div
      className={cn('relative isolate', className)}
      style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
    >
      {/* Backdrop layer: everything drawn behind the frame goes in here, on
          the same 640 x 480 drawing. The frame covers the middle third. */}
      {isFull && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <FrameGears className="absolute inset-0 size-full opacity-15" />
          <ArchitectureDiagram
            layout="frame"
            className="absolute inset-0 size-full opacity-60"
          />
        </div>
      )}

      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,#2f8288,#17444f_42%,hsl(var(--background))_78%)]"
        style={{ clipPath: getWindowClipPath(frame) }}
      >
        <div className="absolute" style={getPhotoBox(frame)}>
          <Image
            src={profile.images.hero}
            alt={`${profile.displayName} - ${profile.jobTitle}`}
            fill={true}
            className="select-none object-contain"
            quality={90}
            priority={true}
            fetchPriority="high"
            sizes={PHOTO_SIZES}
          />
        </div>
      </div>

      <BrassFrame
        variant={variant}
        className="pointer-events-none absolute inset-0 size-full"
      />

      <AvailableBadge
        className={cn(
          'absolute left-1/2 -translate-x-1/2',
          isFull ? 'bottom-[4.5%]' : '-bottom-1'
        )}
      />
    </div>
  )
}
