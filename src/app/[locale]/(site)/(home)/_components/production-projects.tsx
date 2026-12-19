import { CautionTape } from '@/components/common/caution-tape'
import { Badge } from '@/components/ui/badge'
import { type ProductionProject, site } from '@/lib/site-data'
import { cn } from '@/lib/styling'
import { ArrowUpRight, Layers } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

interface ProjectCardProps {
  project: ProductionProject
  missingImageLabel: string
  openLabel: string
}

function ProjectCard({
  project,
  missingImageLabel,
  openLabel,
}: ProjectCardProps) {
  const { featured } = project

  return (
    <li
      className={cn(
        'tech-card flex flex-col overflow-hidden rounded-xl border border-border/40 bg-card',
        featured && 'lg:col-span-3 lg:grid lg:grid-cols-2'
      )}
    >
      <div
        className={cn(
          'relative aspect-[16/9] w-full overflow-hidden bg-muted/30',
          featured && 'lg:aspect-auto lg:min-h-72'
        )}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name}, ${project.context}`}
            fill={true}
            sizes={featured ? '(min-width: 1024px) 560px, 100vw' : '400px'}
            className="object-cover"
          />
        ) : (
          <>
            <Layers
              aria-hidden="true"
              strokeWidth={1}
              className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 text-detail/20"
            />
            <CautionTape
              label={missingImageLabel}
              repeat={featured ? 3 : 2}
              className="absolute inset-x-[-15%] top-1/2 -translate-y-1/2 -rotate-[8deg]"
            />
          </>
        )}
      </div>
      <div
        className={cn(
          'flex flex-1 flex-col gap-3 p-5',
          featured && 'lg:justify-center lg:p-8'
        )}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-detail">
          {project.context}
        </p>
        <h3
          className={cn(
            'font-bold tracking-tight',
            featured ? 'text-3xl lg:text-4xl' : 'text-xl'
          )}
        >
          {project.name}
        </h3>
        <p
          className={cn(
            'text-muted-foreground',
            featured ? 'text-base lg:text-lg' : 'text-sm'
          )}
        >
          {project.text}
        </p>
        {project.stack && project.stack.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech}>
                <Badge variant="outline">{tech}</Badge>
              </li>
            ))}
          </ul>
        )}
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex w-fit items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {openLabel}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        )}
      </div>
    </li>
  )
}

export async function ProductionProjects() {
  const t = await getTranslations('productionProjects')
  // the featured card comes first, the rest keep the data order
  const ordered = [...site.projects.production].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
  )

  return (
    <section
      id="projetos"
      data-toc={t('toc')}
      className="scroll-mt-16 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-8 text-3xl font-bold lg:text-4xl">{t('title')}</h2>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ordered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              missingImageLabel={t('missingImage')}
              openLabel={t('open')}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
