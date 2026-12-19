'use client'

import {
  type IssuerCount,
  formatCertificationDate,
  sortByNewest,
} from '@/lib/certifications/certifications'
import type { Certification } from '@/lib/site-data'
import { cn } from '@/lib/styling'
import { ArrowUpRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { CertificationLink } from './certification-link'
import { IssuerLogo } from './issuer-logo'

const filterButtonClass =
  'flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none'

export function CertificationBrowser({
  certifications,
  issuers,
}: {
  certifications: Certification[]
  issuers: IssuerCount[]
}) {
  const t = useTranslations('certificates')
  const [selectedIssuer, setSelectedIssuer] = useState<string | null>(null)
  const sorted = sortByNewest(certifications)
  const visible = selectedIssuer
    ? sorted.filter((item) => item.issuer === selectedIssuer)
    : sorted

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <nav
        aria-labelledby="certificates-issuers"
        className="min-w-0 lg:sticky lg:top-24 lg:self-start"
      >
        <h2
          id="certificates-issuers"
          className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground"
        >
          {t('issuersTitle')}
        </h2>
        {/* below lg the issuers scroll sideways in one row */}
        <ul className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:px-0 lg:pb-0">
          <li className="shrink-0 lg:shrink">
            <button
              type="button"
              aria-pressed={selectedIssuer === null}
              onClick={() => setSelectedIssuer(null)}
              className={cn(
                filterButtonClass,
                'justify-between',
                selectedIssuer === null
                  ? 'bg-muted font-medium'
                  : 'hover:bg-muted/50'
              )}
            >
              {t('allIssuers')}
              <span className="tabular-nums text-muted-foreground">
                {certifications.length}
              </span>
            </button>
          </li>
          {issuers.map(({ issuer, count }) => {
            const isSelected = selectedIssuer === issuer

            return (
              <li key={issuer} className="shrink-0 lg:shrink">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedIssuer(issuer)}
                  className={cn(
                    filterButtonClass,
                    isSelected ? 'bg-muted font-medium' : 'hover:bg-muted/50'
                  )}
                >
                  <IssuerLogo
                    issuer={issuer}
                    size={24}
                    className="rounded-md"
                  />
                  <span className="flex-1 lg:truncate">{issuer}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {count}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <section aria-labelledby="certificates-list" className="min-w-0">
        <h2 id="certificates-list" className="sr-only">
          {t('listTitle')}
        </h2>
        <p className="sr-only" aria-live="polite">
          {t('resultCount', { count: visible.length })}
        </p>
        <ol className="space-y-1 border-l border-border pl-6">
          {visible.map((certification) => {
            const { id, title, issuer, issuedAt } = certification

            return (
              <li key={id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.85rem] top-5 size-2.5 rounded-full border-2 border-border bg-background"
                />
                <CertificationLink
                  certification={certification}
                  credentialLabel={t('viewCredentialLabel', { title })}
                  fileLabel={t('viewFileLabel', { title })}
                  className="group flex items-center gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  {(hasLink) => (
                    <>
                      <IssuerLogo issuer={issuer} size={36} />
                      <div className="min-w-0 flex-1">
                        <p
                          className={cn(
                            'font-medium leading-snug',
                            hasLink && 'group-hover:text-primary'
                          )}
                        >
                          {title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {issuer} ·{' '}
                          <time dateTime={issuedAt} className="tabular-nums">
                            {formatCertificationDate(issuedAt)}
                          </time>
                        </p>
                      </div>
                      {hasLink && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted-foreground group-hover:text-primary"
                        />
                      )}
                    </>
                  )}
                </CertificationLink>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
