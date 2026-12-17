import { getCertificationLinks } from '@/lib/certifications/links'
import type { Certification } from '@/lib/site-data'
import type { ReactNode } from 'react'

// Wraps a certification's row or card in its primary link (credential first,
// then file); with no link it renders a plain block with the same classes.
export function CertificationLink({
  certification,
  credentialLabel,
  fileLabel,
  className,
  children,
}: {
  certification: Certification
  credentialLabel: string
  fileLabel: string
  className?: string
  children: (hasLink: boolean) => ReactNode
}) {
  const [primary] = getCertificationLinks(certification)

  if (!primary) {
    return <div className={className}>{children(false)}</div>
  }

  return (
    <a
      href={primary.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={primary.kind === 'credential' ? credentialLabel : fileLabel}
      className={className}
    >
      {children(true)}
    </a>
  )
}
