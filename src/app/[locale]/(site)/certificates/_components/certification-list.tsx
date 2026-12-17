import { countByIssuer } from '@/lib/certifications/certifications'
import { certifications } from '@/lib/site-data'
import { getTranslations } from 'next-intl/server'
import { CertificationBrowser } from './certification-browser'
import { CertificationHighlights } from './certification-highlights'
import { CertificationStats } from './certification-stats'

export async function CertificationList() {
  const t = await getTranslations('certificates')

  return (
    <section className="section-tone py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <header className="mb-10 max-w-3xl space-y-3">
          <h1 className="text-3xl font-bold lg:text-4xl">{t('title')}</h1>
          <p className="text-lg text-muted-foreground">{t('description')}</p>
        </header>

        {certifications.length === 0 ? (
          <p className="text-center text-muted-foreground">{t('empty')}</p>
        ) : (
          <>
            <CertificationStats certifications={certifications} />
            <CertificationHighlights certifications={certifications} />
            <CertificationBrowser
              certifications={certifications}
              issuers={countByIssuer(certifications)}
            />
          </>
        )}
      </div>
    </section>
  )
}
