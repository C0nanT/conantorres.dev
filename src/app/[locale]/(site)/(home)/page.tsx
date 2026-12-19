import { projects } from '@/lib/projects'
import {
  ExperienceSection,
  HeroSection,
  HighlightQuote,
  ProductionProjects,
  RecommendationsSection,
  StudyingCertificates,
  YouTubeChannels,
} from './_components'

export default function HomePage() {
  return (
    <>
      <HeroSection projectsCount={projects.length} />
      <ExperienceSection />
      <HighlightQuote />
      <ProductionProjects />
      <RecommendationsSection />
      <StudyingCertificates />
      <YouTubeChannels />
    </>
  )
}
