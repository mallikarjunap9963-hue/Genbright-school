import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './PhilosophyPage.css'

type PillarKey = 'THINK' | 'FEEL' | 'MOVE' | 'PAUSE'

interface PhilosophyPillarItem {
  key: PillarKey
  num: string
  kicker: string
  title: string
  description: string
  deepDive: string
  image: string
  imageAlt: string
  accent: string
  softBg: string
}

interface GuidingLensItem {
  num: string
  title: string
  subtitle: string
  description: string
  accent: string
}

const PHILOSOPHY_PILLARS: readonly PhilosophyPillarItem[] = [
  {
    key: 'THINK',
    num: '01',
    kicker: 'CURIOUS MINDS',
    title: 'THINK',
    description: 'Children question, investigate, reason and develop independent perspectives.',
    deepDive:
      'Through Montessori foundations, Cambridge inquiry, and open-ended problem solving, learners ask meaningful questions, test ideas, and build clarity of thought.',
    image: '/images/scene-04-sandbox-inquiry-hd.jpg',
    imageAlt: 'GenBright students investigating and thinking together outdoors',
    accent: '#ea5930',
    softBg: '#fff5f1',
  },
  {
    key: 'FEEL',
    num: '02',
    kicker: 'KIND HEARTS',
    title: 'FEEL',
    description:
      'Children learn to recognise emotions, develop empathy, communicate and build healthy relationships.',
    deepDive:
      'Everyday conversations, shared meals, and warm mentorship help learners express what they feel, listen with care, and grow in emotional security.',
    image: '/images/life-dining-mentor-conversation.jpg',
    imageAlt: 'Mentor and learners sharing an empathetic conversation together',
    accent: '#00b273',
    softBg: '#effaf5',
  },
  {
    key: 'MOVE',
    num: '03',
    kicker: 'ACTIVE BODIES',
    title: 'MOVE',
    description:
      'Physical challenges, sport and active discovery develop coordination, teamwork, confidence and wellbeing.',
    deepDive:
      'Daily movement, games, and outdoor exploration across our seven-acre campus strengthen physical literacy, collaboration, and joyful energy.',
    image: '/images/scene-08-centre-sports-hd.jpg',
    imageAlt: 'Learners building physical confidence and teamwork through sports',
    accent: '#ffc548',
    softBg: '#fff9eb',
  },
  {
    key: 'PAUSE',
    num: '04',
    kicker: 'REFLECTIVE SELVES',
    title: 'PAUSE',
    description:
      'Rest, reflection and self-regulation give children time to process experience and understand themselves.',
    deepDive:
      'Unhurried moments for quiet reading, nature walks, and reflection help children regain calm, notice their growth, and decide what to explore next.',
    image: '/images/scene-14-archives-nature-pavilion-hd.jpg',
    imageAlt: 'Shaded nature pavilion at GenBright for calm reflection and pause',
    accent: '#358da2',
    softBg: '#eff8fa',
  },
] as const

const GUIDING_LENSES: readonly GuidingLensItem[] = [
  {
    num: '01',
    title: 'Look Within',
    subtitle: 'Self-Awareness & Voice',
    description:
      'Children learn to notice their emotions, understand how they learn best, express what they need, and build quiet confidence from the inside out.',
    accent: '#ea5930',
  },
  {
    num: '02',
    title: 'Look Around',
    subtitle: 'Connection & Community',
    description:
      'Children engage thoughtfully with mentors, friends, nature, and hands-on materials — practising empathy, collaboration, and care for their surroundings.',
    accent: '#00b273',
  },
  {
    num: '03',
    title: 'Look Beyond',
    subtitle: 'Imagination & Purpose',
    description:
      'Children connect ideas across disciplines, reflect on what they experienced, and imagine how their curiosity can contribute to the wider world.',
    accent: '#358da2',
  },
] as const

function renderPillarIcon(pillarKey: PillarKey) {
  switch (pillarKey) {
    case 'THINK':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
        </svg>
      )
    case 'FEEL':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      )
    case 'MOVE':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13.5" cy="4" r="2" />
          <path d="M6 19l4-3.5 3 2 4.5-1.5" />
          <path d="M8 12.5l3.5-3 3 1.5 3-2" />
          <path d="M12.5 11l-1 5" />
          <path d="M6.5 11.5L4 14" />
        </svg>
      )
    case 'PAUSE':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="4" width="4" height="16" rx="2" />
          <rect x="14" y="4" width="4" height="16" rx="2" />
        </svg>
      )
  }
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

        {/* SECTION 1: FOUR DIMENSIONS OF LEARNING. ONE WHOLE CHILD. */}
        <section
          className="gb-phil-dimensions-section"
          id="four-pillars"
          aria-labelledby="gb-phil-dimensions-title"
        >
          <div className="gb-container">
            <div className="gb-scene04-stage">
              <div className="gb-scene04-top">
                <div className="gb-scene04-top__text">
                  <h2 id="gb-phil-dimensions-title" className="gb-phil-dimensions-title">
                    Four dimensions of learning. <br />
                    <span className="gb-phil-highlight">One whole child.</span>
                  </h2>

                  <p className="gb-lead-copy gb-scene04-lead">
                    These are not four disconnected programmes. They are complementary dimensions of the everyday learning experience.
                  </p>
                </div>

                <div className="gb-scene04-top__visual">
                  <div className="gb-scene04-photo-frame">
                    <img
                      src="/images/scene-04-whole-child-inquiry-hd.jpg"
                      alt="GenBright students engaged in whole-child inquiry and reading in the campus outdoor sandbox learning space"
                      className="gb-scene04-photo"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              {/* 4-COLUMN GLASSMORPHIC PILLAR GRID */}
              <div className="gb-scene04-glass-grid" aria-label="Four Pillars of Whole-Child Philosophy">
                {PHILOSOPHY_PILLARS.map((pillar, pIdx) => {
                  const isLastTwo = pIdx >= 2
                  const variantClass = isLastTwo
                    ? pIdx === 2
                      ? 'gb-glass-pillar-card--glass-white'
                      : 'gb-glass-pillar-card--glass-alabaster'
                    : pIdx === 0
                      ? 'gb-glass-pillar-card--white'
                      : 'gb-glass-pillar-card--alabaster'

                  return (
                    <div
                      key={pillar.key}
                      className={`gb-glass-pillar-card gb-glass-pillar-card--${pIdx + 1} ${isLastTwo ? 'gb-glass-pillar-card--over-image gb-glass-pillar-card--glass' : ''} ${variantClass}`}
                    >
                      <div className="gb-glass-pillar-card__head">
                        <div className="gb-glass-pillar-card__concept-icon" aria-hidden="true">
                          {renderPillarIcon(pillar.key)}
                        </div>
                      </div>
                      <div className="gb-glass-pillar-card__body">
                        <div className="gb-glass-pillar-card__kicker">{pillar.kicker}</div>
                        <h3 className="gb-glass-pillar-card__title">{pillar.title}</h3>
                        <p className="gb-glass-pillar-card__desc">{pillar.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: LOOK WITHIN. LOOK AROUND. LOOK BEYOND. */}
        <section className="gb-phil-lenses-section" aria-labelledby="gb-phil-lenses-title">
          <div className="gb-container">
            <div className="gb-phil-section-head">
              <h2 id="gb-phil-lenses-title" className="gb-phil-section-title">
                How our philosophy shapes <span>every stage</span>
              </h2>
              <p className="gb-phil-section-lead">
                Our motto — <strong>Look within. Look around. Look beyond.</strong> — guides how children understand themselves, connect with others, and imagine what comes next.
              </p>
            </div>

            <div className="gb-phil-lenses-grid" role="list">
              {GUIDING_LENSES.map((lens) => (
                <article
                  key={lens.num}
                  role="listitem"
                  className="gb-phil-lens-card"
                  style={{ '--lens-accent': lens.accent } as React.CSSProperties}
                >
                  <div className="gb-phil-lens-card__top">
                    <span className="gb-phil-lens-card__num">{lens.num}</span>
                    <span className="gb-phil-lens-card__sub">{lens.subtitle}</span>
                  </div>
                  <h3 className="gb-phil-lens-card__title">{lens.title}</h3>
                  <p className="gb-phil-lens-card__desc">{lens.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: LIVING THE FOUR PILLARS ACROSS CAMPUS */}
        <section className="gb-phil-showcase-section" aria-labelledby="gb-phil-showcase-title">
          <div className="gb-container">
            <div className="gb-phil-section-head">
              <h2 id="gb-phil-showcase-title" className="gb-phil-section-title">
                Living Think · Feel · Move · <span>Pause</span>
              </h2>
              <p className="gb-phil-section-lead">
                From Seed to Flourish, academic challenge sits alongside emotional awareness, physical vitality, and quiet reflection.
              </p>
            </div>

            <div className="gb-phil-showcase-grid" role="list">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <article
                  key={pillar.key}
                  role="listitem"
                  className="gb-phil-story-card"
                  style={
                    {
                      '--pillar-accent': pillar.accent,
                      '--pillar-soft': pillar.softBg,
                    } as React.CSSProperties
                  }
                >
                  <div className="gb-phil-story-card__body">
                    <div className="gb-phil-story-card__head">
                      <span className="gb-phil-story-card__badge">{pillar.num}</span>
                      <span className="gb-phil-story-card__icon" aria-hidden="true">
                        {renderPillarIcon(pillar.key)}
                      </span>
                    </div>
                    <div className="gb-phil-story-card__kicker">{pillar.kicker}</div>
                    <h3 className="gb-phil-story-card__title">{pillar.title}</h3>
                    <p className="gb-phil-story-card__lead">{pillar.description}</p>
                    <p className="gb-phil-story-card__copy">{pillar.deepDive}</p>
                  </div>

                  <div className="gb-phil-story-card__media">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: CLOSING CALLOUT */}
        <section className="gb-phil-closing-section" aria-label="Continue exploring GenBright learning">
          <div className="gb-container">
            <div className="gb-phil-closing-banner">
              <div className="gb-phil-closing-banner__copy">
                <h2>We care about what your child knows — and who they become.</h2>
                <p>
                  Explore how Think, Feel, Move, and Pause connect with Individual Learning Goals, our 13 Learning Centres, and GLIP.
                </p>
              </div>
              <div className="gb-phil-closing-banner__actions">
                <a href="/learning" className="gb-btn gb-btn--primary-gold">
                  Explore Learning
                </a>
                <a href="/glip" className="gb-btn gb-btn--primary-gold">
                  Explore GLIP
                </a>
              </div>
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
