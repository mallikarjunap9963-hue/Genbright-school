import { useEffect, type CSSProperties } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './PhilosophyPage.css'

type PillarKey = 'THINK' | 'FEEL' | 'MOVE' | 'PAUSE'

interface PhilosophyCardItem {
  id: string
  iconKind: PillarKey
  title: string
  description: string
  ctaLabel: string
  image: string
  imageAlt: string
  themeColor: string
  gradientOverlay: string
  pillBg: string
}

const PHILOSOPHY_PILLAR_CARDS: readonly PhilosophyCardItem[] = [
  {
    id: 'think',
    iconKind: 'THINK',
    title: 'Think',
    description:
      'Children question, investigate, reason and develop independent perspectives.',
    ctaLabel: 'CURIOUS MINDS',
    image: '/images/scene-04-sandbox-inquiry-hd.jpg',
    imageAlt: 'GenBright students investigating and thinking together outdoors',
    themeColor: '#ea5930',
    gradientOverlay:
      'linear-gradient(180deg, rgba(16, 24, 40, 0.56) 0%, rgba(16, 24, 40, 0.34) 36%, rgba(234, 89, 48, 0.88) 82%, rgba(234, 89, 48, 0.96) 100%)',
    pillBg: 'rgba(138, 41, 16, 0.88)',
  },
  {
    id: 'feel',
    iconKind: 'FEEL',
    title: 'Feel',
    description:
      'Children learn to recognise emotions, develop empathy, communicate and build healthy relationships.',
    ctaLabel: 'KIND HEARTS',
    image: '/images/life-dining-mentor-conversation.jpg',
    imageAlt: 'Mentor and learners sharing an empathetic conversation together',
    themeColor: '#00b273',
    gradientOverlay:
      'linear-gradient(180deg, rgba(16, 24, 40, 0.56) 0%, rgba(16, 24, 40, 0.34) 36%, rgba(0, 178, 115, 0.88) 82%, rgba(0, 148, 96, 0.96) 100%)',
    pillBg: 'rgba(0, 96, 62, 0.88)',
  },
  {
    id: 'move',
    iconKind: 'MOVE',
    title: 'Move',
    description:
      'Physical challenges, sport and active discovery develop coordination, teamwork, confidence and wellbeing.',
    ctaLabel: 'ACTIVE BODIES',
    image: '/images/scene-08-centre-sports-hd.jpg',
    imageAlt: 'Learners building physical confidence and teamwork through sports',
    themeColor: '#e5a00d',
    gradientOverlay:
      'linear-gradient(180deg, rgba(16, 24, 40, 0.56) 0%, rgba(16, 24, 40, 0.36) 36%, rgba(217, 147, 6, 0.9) 82%, rgba(202, 134, 0, 0.97) 100%)',
    pillBg: 'rgba(120, 74, 0, 0.9)',
  },
  {
    id: 'pause',
    iconKind: 'PAUSE',
    title: 'Pause',
    description:
      'Rest, reflection and self-regulation give children time to process experience and understand themselves.',
    ctaLabel: 'REFLECTIVE SELVES',
    image: '/images/scene-14-archives-nature-pavilion-hd.jpg',
    imageAlt: 'Shaded nature pavilion at GenBright for calm reflection and pause',
    themeColor: '#358da2',
    gradientOverlay:
      'linear-gradient(180deg, rgba(16, 24, 40, 0.56) 0%, rgba(16, 24, 40, 0.34) 36%, rgba(53, 141, 162, 0.88) 82%, rgba(35, 111, 130, 0.96) 100%)',
    pillBg: 'rgba(19, 71, 84, 0.9)',
  },
] as const

function renderCardIcon(kind: PillarKey) {
  switch (kind) {
    case 'THINK':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
        </svg>
      )
    case 'FEEL':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 21s-7.2-4.6-9.4-8.8C.9 8.9 2.7 4.8 6.7 4.3c2.2-.3 4.1.9 5.3 2.7 1.2-1.8 3.1-3 5.3-2.7 4 .5 5.8 4.6 4.1 7.9C19.2 16.4 12 21 12 21Z" />
        </svg>
      )
    case 'MOVE':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="13.5" cy="4" r="2" />
          <path d="M6 19l4-3.5 3 2 4.5-1.5" />
          <path d="M8 12.5l3.5-3 3 1.5 3-2" />
          <path d="M12.5 11l-1 5" />
          <path d="M6.5 11.5L4 14" />
        </svg>
      )
    case 'PAUSE':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="6" y="4" width="4" height="16" rx="2" />
          <rect x="14" y="4" width="4" height="16" rx="2" />
        </svg>
      )
  }
}

function OverlayCardGrid({
  cards,
  columns,
}: {
  cards: readonly PhilosophyCardItem[]
  columns: 3 | 4
}) {
  return (
    <div
      className={`gb-phil-overlay-grid gb-phil-overlay-grid--${columns}`}
      role="list"
    >
      {cards.map((card) => (
        <article
          key={card.id}
          role="listitem"
          className="gb-phil-overlay-card"
          style={
            {
              '--card-theme': card.themeColor,
              '--card-gradient': card.gradientOverlay,
              '--card-pill-bg': card.pillBg,
            } as CSSProperties
          }
        >
          <img
            src={card.image}
            alt={card.imageAlt}
            className="gb-phil-overlay-card__bg"
            loading="lazy"
            decoding="async"
          />
          <div className="gb-phil-overlay-card__shade" aria-hidden="true" />

          <div className="gb-phil-overlay-card__content">
            <span className="gb-phil-overlay-card__icon" aria-hidden="true">
              {renderCardIcon(card.iconKind)}
            </span>

            <h3 className="gb-phil-overlay-card__title">{card.title}</h3>
            <p className="gb-phil-overlay-card__desc">{card.description}</p>

            <span className="gb-phil-overlay-card__btn">
              {card.ctaLabel}
            </span>
          </div>
        </article>
      ))}
    </div>
  )
}

interface PhilosophyPageProps {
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

export function PhilosophyPage({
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
}: PhilosophyPageProps) {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <div className="gb-phil-page">
      <Header
        activeScene="philosophy"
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

      <main className="gb-phil-main">
        {/* HERO SECTION */}
        <section className="gb-learn-hero gb-phil-hero" aria-labelledby="gb-phil-hero-title">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                <div className="gb-learn-hero__kicker-pill-wrap">
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                  <span className="gb-learn-hero__kicker-pill">LEARNING AT GENBRIGHT · WHOLE-CHILD PHILOSOPHY</span>
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                </div>

                <h1 id="gb-phil-hero-title" className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">Look Within. Look Around.</span>
                  <span className="gb-learn-hero__title-accent">Look Beyond.</span>
                </h1>

                <div className="gb-learn-hero__lead-wrap">
                  <p className="gb-learn-hero__lead">
                    A place where children can Think, Feel, Move, and Pause — where questions are welcomed and learning is lived every day.
                  </p>
                </div>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel="Philosophy"
              parentItem={{ label: 'Learning', href: '/learning' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        {/* FOUR DIMENSIONS OF LEARNING */}
        <section
          className="gb-phil-band"
          id="four-pillars"
          aria-labelledby="gb-phil-dimensions-title"
        >
          <div className="gb-container">
            <div className="gb-phil-section-head">
              <h2 id="gb-phil-dimensions-title" className="gb-phil-section-title">
                Four dimensions of learning. <span>One whole child.</span>
              </h2>
              <p className="gb-phil-section-lead">
                These are not four disconnected programmes. They are complementary dimensions of the everyday learning experience.
              </p>
            </div>

            <OverlayCardGrid cards={PHILOSOPHY_PILLAR_CARDS} columns={4} />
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
