import { useEffect, type ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import { FoodNutritionPageSection } from './FoodNutritionPageSection'
import { SportsPageSection } from './SportsPageSection'
import { ExperiencesPageSection } from './ExperiencesPageSection'
import './LifeSubpage.css'

export type LifeSubpageSlug =
  | 'food-and-nutrition'
  | 'sports'
  | 'experiences-and-experiments'

interface LifeSubpageConfig {
  kicker: string
  titleLine1: string
  titleAccent: string
  lead: string
  breadcrumbLabel: string
  renderContent: () => ReactNode
}

const LIFE_SUBPAGE_CONFIG: Record<LifeSubpageSlug, LifeSubpageConfig> = {
  'food-and-nutrition': {
    kicker: 'LIFE AT GENBRIGHT · MEALTIMES',
    titleLine1: 'Food, Nourishment',
    titleAccent: 'and Independence',
    lead: 'Mealtimes offer opportunities for routines, conversation, self-care, and growing independence.',
    breadcrumbLabel: 'Food and Nutrition',
    renderContent: () => <FoodNutritionPageSection />,
  },
  sports: {
    kicker: 'LIFE AT GENBRIGHT · SPORTS & PHYSICAL EDUCATION',
    titleLine1: 'Play. Learn.',
    titleAccent: 'Grow.',
    lead: 'We believe in the power of sports to build confidence, promote teamwork, and create healthy habits for life.',
    breadcrumbLabel: 'Sports',
    renderContent: () => <SportsPageSection />,
  },
  'experiences-and-experiments': {
    kicker: 'LIFE AT GENBRIGHT · HANDS-ON DISCOVERY',
    titleLine1: 'Experiences &',
    titleAccent: 'Experiments',
    lead: 'From asking why to trying it ourselves, children turn ideas into experiences — and experiences into understanding.',
    breadcrumbLabel: 'Experiences and Experiments',
    renderContent: () => <ExperiencesPageSection />,
  },
}

interface LifeSubpageProps {
  slug: LifeSubpageSlug
  onBackHome: (targetScene?: string) => void
  onOpenModal: (modalId: string) => void
  onOpenDiscover2: () => void
  onOpenDiscover3: () => void
  onOpenLearning?: (sectionId?: string) => void
  onOpenLife?: (sectionId?: string) => void
  onOpenDiscover?: (sectionId?: string) => void
  onOpenJourney?: (sectionId?: string) => void
  onOpenCommunity?: (sectionId?: string) => void
  onOpenAdmissions?: (sectionId?: string) => void
  onOpenStories?: () => void
}

/**
 * Shared page shell for standalone Life at GenBright subpages
 * (Food and Nutrition, Sports, Experiences and Experiments).
 */
export function LifeSubpage({
  slug,
  onBackHome,
  onOpenModal,
  onOpenDiscover2,
  onOpenDiscover3,
  onOpenLearning,
  onOpenLife,
  onOpenDiscover,
  onOpenJourney,
  onOpenCommunity,
  onOpenAdmissions,
  onOpenStories,
}: LifeSubpageProps) {
  const config = LIFE_SUBPAGE_CONFIG[slug]

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [slug])

  return (
    <div className={`gb-lifesub-page gb-lifesub-page--${slug}`}>
      <Header
        activeScene={slug}
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
        onOpenDiscover2={onOpenDiscover2}
        onOpenDiscover3={onOpenDiscover3}
        onOpenLearning={() => onOpenLearning?.()}
        onOpenLife={() => onOpenLife?.()}
        onOpenDiscover={() => onOpenDiscover?.()}
        onOpenJourney={() => onOpenJourney?.()}
        onOpenCommunity={() => onOpenCommunity?.()}
        onOpenAdmissions={() => onOpenAdmissions?.()}
        onOpenStories={onOpenStories}
      />

      <main className="gb-lifesub-main">
        {/* HERO SECTION */}
        <section className="gb-learn-hero gb-lifesub-hero" aria-labelledby="gb-lifesub-hero-title">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                <div className="gb-learn-hero__kicker-pill-wrap">
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                  <span className="gb-learn-hero__kicker-pill">{config.kicker}</span>
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                </div>

                <h1 id="gb-lifesub-hero-title" className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">{config.titleLine1}</span>
                  <span className="gb-learn-hero__title-accent">{config.titleAccent}</span>
                </h1>

                <div className="gb-learn-hero__lead-wrap">
                  <p className="gb-learn-hero__lead">{config.lead}</p>
                </div>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel={config.breadcrumbLabel}
              parentItem={{ label: 'Life', href: '/life-at-genbright' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        {/* SECTION CONTENT */}
        <div className="gb-lifesub-body">
          {config.renderContent()}
        </div>
      </main>

      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
