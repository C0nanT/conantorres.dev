import { useTranslations } from 'next-intl'
import { ArchitectureDiagram } from './architecture-diagram'

export function HighlightQuote() {
  const t = useTranslations('highlightQuote')

  return (
    <section className="relative isolate overflow-hidden py-20 lg:py-28">
      {/* Below xl the wide drawing would be cut or reach the text */}
      <ArchitectureDiagram
        layout="compact"
        className="mx-auto mb-8 w-full max-w-sm px-4 opacity-60 xl:hidden"
      />
      <ArchitectureDiagram
        layout="band"
        className="-z-10 absolute top-1/2 left-1/2 hidden size-full -translate-x-1/2 -translate-y-1/2 opacity-45 xl:block"
      />
      <div className="mx-auto max-w-4xl px-4">
        <blockquote className="text-balance text-center font-bold text-3xl leading-tight md:text-4xl lg:text-5xl">
          {t('text')}
        </blockquote>
      </div>
    </section>
  )
}
