import {
  countByIssuer,
  getAllTechnologies,
  sortByNewest,
} from '@/lib/certifications/certifications'
import type { Certification } from '@/lib/site-data'
import { getTranslations } from 'next-intl/server'

export async function CertificationStats({
  certifications,
}: {
  certifications: Certification[]
}) {
  const t = await getTranslations('certificates.stats')
  const sorted = sortByNewest(certifications)
  const newestYear = sorted[0]?.issuedAt.slice(0, 4)
  const oldestYear = sorted.at(-1)?.issuedAt.slice(0, 4)
  const period =
    newestYear === oldestYear ? newestYear : `${oldestYear}–${newestYear}`

  const stats = [
    { label: t('certifications'), value: certifications.length },
    { label: t('issuers'), value: countByIssuer(certifications).length },
    { label: t('period'), value: period },
    {
      label: t('technologies'),
      value: getAllTechnologies(certifications).length,
    },
  ]

  return (
    <dl
      aria-label={t('label')}
      className="mb-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col-reverse bg-background px-5 py-4"
        >
          <dt className="text-sm text-muted-foreground">{stat.label}</dt>
          <dd className="text-2xl font-bold tabular-nums">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
