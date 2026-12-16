import { useEffect, type ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import { FoodNutritionSection } from './FoodNutritionSection'
import { SportsEducationSection } from './SportsEducationSection'
import { ExperiencesSection } from './ExperiencesSection'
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
    renderContent: () => <FoodNutritionSection id="food-and-nutrition" />,
  },
  sports: {
    kicker: 'LIFE AT GENBRIGHT · SPORTS & PHYSICAL EDUCATION',
    titleLine1: 'Play. Learn.',
    titleAccent: 'Grow.',
    lead: 'We believe in the power of sports to build confidence, promote teamwork, and create healthy habits for life.',
    breadcrumbLabel: 'Sports',
    renderContent: () => <SportsEducationSection />,
  },
  'experiences-and-experiments': {
    kicker: 'LIFE AT GENBRIGHT · HANDS-ON DISCOVERY',
    titleLine1: 'Experiences &',
    titleAccent: 'Experiments',
    lead: 'From asking why to trying it ourselves, children turn ideas into experiences — and experiences into understanding.',
    breadcrumbLabel: 'Experiences and Experiments',
    renderContent: () => <ExperiencesSection />,
  },
}

const LIFE_DIRECTORY_LINKS = [
  { label: 'Campus', href: '/campus' },
  { label: 'Academic Calendar', href: '/calendar' },
  { label: 'Food and Nutrition', href: '/food-and-nutrition' },
  { label: 'Sports', href: '/sports' },
  { label: 'Experiences and Experiments', href: '/experiences-and-experiments' },
  { label: 'Weekend Club', href: '/weekend-club' },
] as const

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

        {/* EXPLORE MORE IN LIFE */}
        <section className="gb-lifesub-more" aria-label="More in Life at GenBright">
          <div className="gb-container">
            <div className="gb-lifesub-more__card">
              <h2 className="gb-lifesub-more__title">Explore Life at GenBright</h2>
              <nav className="gb-lifesub-more__nav" aria-label="Life at GenBright pages">
                {LIFE_DIRECTORY_LINKS.filter((item) => item.href !== `/${slug}`).map((item) => (
                  <a key={item.href} href={item.href} className="gb-lifesub-more__pill">
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
