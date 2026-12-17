import {
  type HighlightKind,
  formatCertificationDate,
  getHighlights,
} from '@/lib/certifications/certifications'
import type { Certification } from '@/lib/site-data'
import {
  ArrowUpRight,
  Award,
  GraduationCap,
  Languages,
  type LucideIcon,
  Mic,
} from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import { CertificationLink } from './certification-link'

const HIGHLIGHT_ICONS: Record<HighlightKind, LucideIcon> = {
  graduation: GraduationCap,
  talk: Mic,
  language: Languages,
  latest: Award,
}

export async function CertificationHighlights({
  certifications,
}: {
  certifications: Certification[]
}) {
  const t = await getTranslations('certificates')
  const highlights = getHighlights(certifications)

  if (highlights.length === 0) {
    return null
  }

  return (
    <section aria-labelledby="certificates-highlights" className="mb-14">
      <h2
        id="certificates-highlights"
        className="mb-4 text-sm font-medium uppercase tracking-wide text-muted-foreground"
      >
        {t('highlightsTitle')}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ kind, certification }) => {
          const Icon = HIGHLIGHT_ICONS[kind]
          const { title, issuer, issuedAt } = certification

          return (
            <li key={certification.id}>
              <CertificationLink
                certification={certification}
                credentialLabel={t('viewCredentialLabel', { title })}
                fileLabel={t('viewFileLabel', { title })}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-background p-5 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {(hasLink) => (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      {hasLink && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 text-muted-foreground group-hover:text-primary"
                        />
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium uppercase tracking-wide text-primary">
                        {t(`highlights.${kind}`)}
                      </p>
                      <p className="font-semibold leading-snug">{title}</p>
                    </div>
                    <p className="mt-auto text-sm text-muted-foreground">
                      {issuer} ·{' '}
                      <time dateTime={issuedAt} className="tabular-nums">
                        {formatCertificationDate(issuedAt)}
                      </time>
                    </p>
                  </>
                )}
              </CertificationLink>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
