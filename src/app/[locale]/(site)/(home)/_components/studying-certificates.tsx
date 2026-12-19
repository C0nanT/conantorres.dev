import { Button } from '@/components/ui/button'
import {
  formatCertificationDate,
  getHomeCertifications,
} from '@/lib/certifications/certifications'
import { Link } from '@/lib/navigation'
import { certifications, site } from '@/lib/site-data'
import { ArrowUpRight, BookOpen, Hammer } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { CertificationLink } from '../../certificates/_components/certification-link'
import { IssuerLogo } from '../../certificates/_components/issuer-logo'

export async function StudyingCertificates() {
  const t = await getTranslations('studyCerts')
  const tc = await getTranslations('certificates')
  const { book: bookNote, project } = site.studying
  const book = site.books.recommended.find((item) => item.id === bookNote.id)
  const featured = getHomeCertifications(certifications)

  return (
    <section id="estudos-e-certificados" data-toc={t('toc')} className="py-14">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-[2fr_3fr]">
        <div className="min-w-0 space-y-6 rounded-2xl border border-detail/30 bg-detail/10 p-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">{t('title')}</h2>
            <p className="text-xs font-semibold uppercase tracking-widest text-detail">
              {t('studyingTitle')}
            </p>
          </div>

          {book && (
            <div className="flex items-start gap-4">
              {book.cover && (
                <div className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-md border border-border/40 bg-white shadow-lg">
                  <Image
                    src={book.cover}
                    alt={book.title}
                    fill={true}
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="min-w-0 space-y-1">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-detail">
                  <BookOpen aria-hidden="true" className="size-4" />
                  {t('reading')}
                </p>
                <p className="font-semibold leading-snug">{book.title}</p>
                <p className="text-sm text-muted-foreground">{bookNote.note}</p>
              </div>
            </div>
          )}

          <div className="min-w-0 space-y-1 border-t border-detail/20 pt-6">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-detail">
              <Hammer aria-hidden="true" className="size-4" />
              {t('building')}
            </p>
            <p className="font-mono text-lg font-bold">{project.name}</p>
            <p className="text-sm text-muted-foreground">
              {project.description}
            </p>
          </div>

          <Button asChild={true} variant="outline">
            <Link href="/about#como-estou-estudando">
              {t('aboutLink')}
              <ArrowUpRight aria-hidden="true" className="ml-2 size-4" />
            </Link>
          </Button>
        </div>

        <div className="min-w-0 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight">
              {t('certificatesTitle')}
            </h2>
            <Button asChild={true} size="sm">
              <Link href="/certificates">
                {t('viewAll')}
                <ArrowUpRight aria-hidden="true" className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {featured.map((certification) => {
              const { id, title, issuer, issuedAt } = certification

              return (
                <li key={id} className="min-w-0">
                  <CertificationLink
                    certification={certification}
                    credentialLabel={tc('viewCredentialLabel', { title })}
                    fileLabel={tc('viewFileLabel', { title })}
                    className="group flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    {() => (
                      <>
                        <IssuerLogo issuer={issuer} size={36} />
                        <div className="min-w-0 space-y-1">
                          <p className="text-sm font-medium leading-snug">
                            {title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {issuer} ·{' '}
                            <time dateTime={issuedAt} className="tabular-nums">
                              {formatCertificationDate(issuedAt)}
                            </time>
                          </p>
                        </div>
                      </>
                    )}
                  </CertificationLink>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
