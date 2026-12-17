import {
  getIssuerInitials,
  getIssuerLogo,
} from '@/lib/certifications/certifications'
import { cn } from '@/lib/styling'
import Image from 'next/image'

// Decorative: the issuer's name is always written next to it.
export function IssuerLogo({
  issuer,
  size,
  className,
}: {
  issuer: string
  size: number
  className?: string
}) {
  const logo = getIssuerLogo(issuer)

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={cn(
        'flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white text-xs font-bold text-black',
        className
      )}
    >
      {logo ? (
        <Image
          src={logo.src}
          alt=""
          width={size}
          height={size}
          className={cn('h-full w-full object-contain', logo.padded && 'p-1.5')}
        />
      ) : (
        getIssuerInitials(issuer)
      )}
    </span>
  )
}
