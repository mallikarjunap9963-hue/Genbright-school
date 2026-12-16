import { useEffect, type CSSProperties } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import { LearningCentreIcon } from './LearningCentreIcon'
import { LEARNING_CENTRES_FULL_DATA } from '../data/learningCentres'
import './LearningCentresPage.css'

interface LearningCentresPageProps {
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

export function LearningCentresPage({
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
}: LearningCentresPageProps) {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <div className="gb-lcp-page">
      <Header
        activeScene="learning-centres"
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

      <main className="gb-lcp-main">
        {/* HERO BANNER — UNIFIED INNER-PAGE HERO SYSTEM */}
        <section className="gb-learn-hero gb-lcp-hero" aria-label="Learning Centres at GenBright">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                <div className="gb-learn-hero__kicker-pill-wrap">
                  <span className="gb-learn-hero__kicker-pill">LEARNING AT GENBRIGHT · 13 CENTRES</span>
                </div>

                <h1 className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">NOT THIRTEEN SEPARATE SUBJECTS.</span>
                  <span className="gb-learn-hero__title-accent">THIRTEEN WAYS TO DISCOVER.</span>
                </h1>

                <div className="gb-learn-hero__lead-wrap">
                  <p className="gb-learn-hero__lead">
                    The world is not divided into subjects—curiosity should not be either.
                  </p>
                </div>

                <div className="gb-learn-hero__story">
                  <p className="gb-learn-hero__text">
                    Your child may discover a love for living ecosystems in one space, creative persistence in another, and quiet leadership somewhere entirely unexpected.
                  </p>
                  <p className="gb-learn-hero__text">
                    Our 13 interconnected Learning Centres bring strong academic foundations into daily contact with ecology, making, arts, AI, movement, emotional wellbeing, and the wider community.
                  </p>
                </div>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel="Learning Centres"
              parentItem={{ label: 'Learning', href: '/learning' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        {/* SECTION 1: FULL 13-CENTRE DIRECTORY GRID */}
        <section className="gb-lcp-directory-section" id="all-learning-centres" aria-labelledby="gb-lcp-directory-heading">
          <div className="gb-container">
            <header className="gb-lcp-section-header">
              <span className="gb-lcp-eyebrow">THE GENBRIGHT LEARNING ECOSYSTEM</span>
              <h2 id="gb-lcp-directory-heading" className="gb-lcp-section-title">
                Explore All 13 <span>Learning Centres</span>
              </h2>
              <p className="gb-lcp-section-lead">
                Every centre carries a distinct purpose—from <strong>FARM</strong> to <strong>FIX</strong>—working together across Think, Feel, Move, and Pause so children experience knowledge in action.
              </p>
            </header>

            {/* Full Responsive Grid of All 13 Learning Centres */}
            <div className="gb-lcp-grid" role="list" aria-label="Learning Centres directory">
              {LEARNING_CENTRES_FULL_DATA.map((centre, index) => (
                <article
                  key={centre.num}
                  id={`centre-${centre.key}`}
                  className="gb-lcp-card"
                  role="listitem"
                  style={
                    {
                      '--lcp-theme': centre.themeColor,
                      '--lcp-theme-bg': centre.themeBgLight,
                      '--lcp-badge': centre.badgeColor,
                    } as CSSProperties
                  }
                >
                  <div className="gb-lcp-card__media">
                    <div className="gb-lcp-card__img-wrap">
                      <img
                        className="gb-lcp-card__img"
                        src={centre.imageUrl}
                        alt={`${centre.code} — ${centre.name} Learning Centre at GenBright`}
                        loading={index < 6 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </div>
                    <div className="gb-lcp-card__top-tags">
                      <span className="gb-lcp-card__code-pill">
                        <strong>{centre.num}</strong> · {centre.code}
                      </span>
                      <span className="gb-lcp-card__pillar-pill">{centre.pillarTag}</span>
                    </div>
                    <div className="gb-lcp-card__icon-badge" aria-hidden="true">
                      <LearningCentreIcon centreKey={centre.key} size={23} />
                    </div>
                  </div>

                  <div className="gb-lcp-card__body">
                    <span className="gb-lcp-card__domain">{centre.name}</span>
                    <h3 className="gb-lcp-card__tagline">{centre.tagline}</h3>
                    <p className="gb-lcp-card__summary">{centre.description}</p>
                    <p className="gb-lcp-card__extended">{centre.extendedCopy}</p>

                    <ul className="gb-lcp-card__highlights" aria-label={`Key experiences in ${centre.name}`}>
                      {centre.highlights.map((item) => (
                        <li key={item} className="gb-lcp-card__highlight-item">
                          <span className="gb-lcp-card__highlight-dot" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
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
