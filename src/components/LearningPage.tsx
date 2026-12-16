import { useEffect, useRef, useState } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { IlgShowcaseSection } from './IlgShowcaseSection'
import { GlipDimensionsSection } from './GlipDimensionsSection'
import { ADayAtGenbrightSection } from './ADayAtGenbrightSection'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import { LearningCentreIcon } from './LearningCentreIcon'
import { LEARNING_CENTRES_FULL_DATA } from '../data/learningCentres'
import './LearningPage.css'

interface LearningPillarItem {
  key: string
  kicker: string
  title: string
  description: string
}

const LEARNING_FOUR_PILLARS: LearningPillarItem[] = [
  {
    key: 'THINK',
    kicker: 'CURIOUS MINDS',
    title: 'THINK',
    description: 'Children question, investigate, reason and develop independent perspectives.',
  },
  {
    key: 'FEEL',
    kicker: 'KIND HEARTS',
    title: 'FEEL',
    description: 'Children learn to recognise emotions, develop empathy, communicate and build healthy relationships.',
  },
  {
    key: 'MOVE',
    kicker: 'ACTIVE BODIES',
    title: 'MOVE',
    description: 'Physical challenges, sport and active discovery develop coordination, teamwork, confidence and wellbeing.',
  },
  {
    key: 'PAUSE',
    kicker: 'REFLECTIVE SELVES',
    title: 'PAUSE',
    description: 'Rest, reflection and self-regulation give children time to process experience and understand themselves.',
  },
]

function renderConceptIcon(pillarKey: string) {
  if (pillarKey === 'THINK') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
      </svg>
    )
  }
  if (pillarKey === 'FEEL') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    )
  }
  if (pillarKey === 'MOVE') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="4" r="2" />
        <path d="M6 19l4-3.5 3 2 4.5-1.5" />
        <path d="M8 12.5l3.5-3 3 1.5 3-2" />
        <path d="M12.5 11l-1 5" />
        <path d="M6.5 11.5L4 14" />
      </svg>
    )
  }
  /* PAUSE */
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="4" width="4" height="16" rx="2" />
      <rect x="14" y="4" width="4" height="16" rx="2" />
    </svg>
  )
}

interface LearningPageProps {
  onBackHome: (targetScene?: string) => void
  onOpenModal: (modalId: string) => void
  onOpenDiscover2: () => void
  onOpenDiscover3: () => void
  onOpenLearning?: () => void
  onOpenLife?: () => void
  onOpenDiscover?: () => void
  onOpenJourney?: () => void
  onOpenCommunity?: () => void
  onOpenAdmissions?: () => void
}

export function LearningPage({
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
}: LearningPageProps) {
  const ecoCarouselRef = useRef<HTMLDivElement | null>(null)
  const mainRef = useRef<HTMLElement | null>(null)
  const [canScrollEcoLeft, setCanScrollEcoLeft] = useState(false)
  const [canScrollEcoRight, setCanScrollEcoRight] = useState(true)

  const updateEcoControls = () => {
    const el = ecoCarouselRef.current
    if (!el) return
    setCanScrollEcoLeft(el.scrollLeft > 6)
    setCanScrollEcoRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 6)
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  // Section entrance observer matching Index Page animation
  useEffect(() => {
    const root = mainRef.current
    if (!root) return
    const sections = root.querySelectorAll<HTMLElement>('.gb-learn-section, .gb-learn-hero')
    if (typeof IntersectionObserver === 'undefined') {
      sections.forEach((s) => s.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '80px 0px' }
    )
    sections.forEach((s, index) => {
      if (index === 0) s.classList.add('is-visible')
      observer.observe(s)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = ecoCarouselRef.current
    if (!el) return
    updateEcoControls()
    el.addEventListener('scroll', updateEcoControls, { passive: true })
    window.addEventListener('resize', updateEcoControls)
    return () => {
      el.removeEventListener('scroll', updateEcoControls)
      window.removeEventListener('resize', updateEcoControls)
    }
  }, [])

  const scrollEco = (direction: -1 | 1) => {
    const el = ecoCarouselRef.current
    if (!el) return
    const firstCard = el.querySelector<HTMLElement>('.gb-eco-card')
    const cardWidth = firstCard ? firstCard.offsetWidth : 280
    const gap = 18
    el.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: 'smooth',
    })
  }

  return (
    <div className="gb-learning-page">
      {/* Navigation Header */}
      <Header
        activeScene="learning"
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
        onOpenDiscover2={onOpenDiscover2}
        onOpenDiscover3={onOpenDiscover3}
        onOpenLearning={onOpenLearning}
        onOpenLife={onOpenLife}
        onOpenDiscover={onOpenDiscover}
        onOpenJourney={onOpenJourney}
        onOpenCommunity={onOpenCommunity}
        onOpenAdmissions={onOpenAdmissions}
      />

      <main ref={mainRef} className="gb-learning-main">
        {/* ===================================================================
            HERO SECTION: LEARNING AT GENBRIGHT (MATCHING USER REFERENCE DESIGN)
            =================================================================== */}
        <section className="gb-learn-hero" aria-label="Learning at GenBright Hero">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                {/* Kicker Pill */}
                <div className="gb-learn-hero__kicker-pill-wrap">
                  <span className="gb-learn-hero__kicker-pill">LEARNING AT GENBRIGHT</span>
                </div>

                {/* Main Headline */}
                <h1 className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">WHERE CURIOSITY,</span>
                  <span className="gb-learn-hero__title-accent">BECOMES UNDERSTANDING.</span>
                </h1>

                {/* Subtitle Lead */}
                <div className="gb-learn-hero__lead-wrap">
                  <p className="gb-learn-hero__lead">
                    Your child was born knowing how to learn.
                  </p>
                </div>

                {/* Narrative Paragraphs */}
                <div className="gb-learn-hero__story">
                  <p className="gb-learn-hero__text">
                    Before they could read, they observed. Before they could count, they compared. Before they could write, they imagined. They asked questions without worrying whether the questions were correct.
                  </p>
                  <p className="gb-learn-hero__text">
                    What if school could build on this extraordinary natural ability instead of replacing it? At GenBright, we bring together strong academic foundations and the ways children naturally learn. We help children understand concepts, apply knowledge, explore interests and grow in confidence.
                  </p>
                </div>
              </div>
            </div>
            <HeroBreadcrumb currentLabel="Learning" onBackHome={onBackHome} />
          </div>
        </section>

        {/* ===================================================================
            SECTION 1: FOUR DIMENSIONS OF LEARNING (WHOLE-CHILD PHILOSOPHY)
            Matches Scene 04 reference template from Homepage
            =================================================================== */}
        <section className="gb-learn-section gb-learn-section--white gb-learn-pillars-section" id="four-pillars">
          <div className="gb-container">
            <div className="gb-scene04-stage">
              {/* TOP SPLIT: TEXT ON LEFT, WIDE NATURE PHOTO ON RIGHT */}
              <div className="gb-scene04-top">
                <div className="gb-scene04-top__text">
                  <h2 className="gb-learn-section__title">
                    Four dimensions of learning. <br />
                    <span className="gb-learn-highlight">One whole child.</span>
                  </h2>

                  <p className="gb-lead-copy gb-scene04-lead">
                    These are not four disconnected programmes. They are complementary dimensions of the everyday learning experience.
                  </p>

                  <div className="gb-scene04-actions">
                    <a href="/philosophy" className="gb-btn gb-btn--primary-gold">
                      Explore Philosophy
                    </a>
                  </div>
                </div>

                <div className="gb-scene04-top__visual">
                  <div className="gb-scene04-photo-frame">
                    <img
                      src="/images/scene-04-whole-child-inquiry-hd.jpg"
                      alt="GenBright students engaged in whole-child inquiry and reading in the campus outdoor sandbox learning space"
                      className="gb-scene04-photo"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              {/* OVERLAPPING 4-COLUMN GLASSMORPHISM GRID */}
              <div className="gb-scene04-glass-grid" aria-label="Four Pillars of Whole-Child Philosophy">
                {LEARNING_FOUR_PILLARS.map((pillar, pIdx) => {
                  const isLastTwo = pIdx >= 2
                  const variantClass = isLastTwo
                    ? (pIdx === 2 ? 'gb-glass-pillar-card--glass-white' : 'gb-glass-pillar-card--glass-alabaster')
                    : (pIdx === 0 ? 'gb-glass-pillar-card--white' : 'gb-glass-pillar-card--alabaster')

                  return (
                    <div
                      key={pillar.key}
                      className={`gb-glass-pillar-card gb-glass-pillar-card--${pIdx + 1} ${isLastTwo ? 'gb-glass-pillar-card--over-image gb-glass-pillar-card--glass' : ''} ${variantClass}`}
                    >
                      <div className="gb-glass-pillar-card__head">
                        <div
                          className="gb-glass-pillar-card__concept-icon"
                          aria-hidden="true"
                        >
                          {renderConceptIcon(pillar.key)}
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

        {/* ===================================================================
            SECTION 2: INDIVIDUAL LEARNERS GOALS (ILG) AT GENBRIGHT
            =================================================================== */}
        <IlgShowcaseSection headingLevel="h2" onOpenModal={onOpenModal} />

        {/* ===================================================================
            SECTION 3: WHAT WILL MY CHILD'S DAY ACTUALLY FEEL LIKE?
            =================================================================== */}
        <section className="gb-learn-section gb-learn-section--white" id="daily-life">
          <div className="gb-container">
            <div className="gb-learn-section__header gb-learn-section__header--center gb-daily-header">
              <h2 className="gb-learn-section__title">
                What will my child’s day <br />
                <span className="gb-learn-highlight">actually feel like?</span>
              </h2>
              <div className="gb-daily-prose-wrap">
                <p className="gb-daily-prose">
                  A meaningful school day has time for focused academics and time for exploration; time for conversation and concentration; time for movement, friendship, creativity and rest.
                </p>
                <p className="gb-daily-prose">
                  Children begin with welcome and connection, engage in Cambridge academic sessions, explore Learning Centres, practise life skills, participate in physical activities and reflect on what they have learned.
                </p>
                <p className="gb-daily-prose">
                  We want your child to come home with more than completed work. We want them to come home with stories, questions and discoveries of their own.
                </p>
              </div>
            </div>

            {/* 6-Card Infographic Grid matching reference design media_1795524248824_9818caa8.png */}
            <div className="gb-day-infograph-grid">
              {/* Card 01: Arrival */}
              <article className="gb-info-card gb-info-card--navy">
                <div className="gb-info-card__ribbon-wrap" aria-hidden="true">
                  <div className="gb-info-card__ribbon-left" />
                  <div className="gb-info-card__ribbon-right" />
                  <div className="gb-info-card__badge">01</div>
                </div>
                <h3 className="gb-info-card__title">Arrival</h3>
                <p className="gb-info-card__copy">Welcome, belonging and connection</p>
                <div className="gb-info-card__bottom">
                  <div className="gb-info-card__icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="4" />
                      <line x1="12" y1="2" x2="12" y2="4" />
                      <line x1="12" y1="20" x2="12" y2="22" />
                      <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
                      <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
                      <line x1="2" y1="12" x2="4" y2="12" />
                      <line x1="20" y1="12" x2="22" y2="12" />
                      <line x1="6.34" y1="17.66" x2="4.93" y2="19.07" />
                      <line x1="19.07" y1="4.93" x2="17.66" y2="6.34" />
                    </svg>
                  </div>
                  <span className="gb-info-card__bar" aria-hidden="true" />
                </div>
              </article>

              {/* Card 02: Academics */}
              <article className="gb-info-card gb-info-card--teal">
                <div className="gb-info-card__ribbon-wrap" aria-hidden="true">
                  <div className="gb-info-card__ribbon-left" />
                  <div className="gb-info-card__ribbon-right" />
                  <div className="gb-info-card__badge">02</div>
                </div>
                <h3 className="gb-info-card__title">Academics</h3>
                <p className="gb-info-card__copy">Focused Cambridge learning</p>
                <div className="gb-info-card__bottom">
                  <div className="gb-info-card__icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </div>
                  <span className="gb-info-card__bar" aria-hidden="true" />
                </div>
              </article>

              {/* Card 03: Exploration */}
              <article className="gb-info-card gb-info-card--coral">
                <div className="gb-info-card__ribbon-wrap" aria-hidden="true">
                  <div className="gb-info-card__ribbon-left" />
                  <div className="gb-info-card__ribbon-right" />
                  <div className="gb-info-card__badge">03</div>
                </div>
                <h3 className="gb-info-card__title">Exploration</h3>
                <p className="gb-info-card__copy">Inquiry and Learning Centres</p>
                <div className="gb-info-card__bottom">
                  <div className="gb-info-card__icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                    </svg>
                  </div>
                  <span className="gb-info-card__bar" aria-hidden="true" />
                </div>
              </article>

              {/* Card 04: Wellbeing */}
              <article className="gb-info-card gb-info-card--amber">
                <div className="gb-info-card__ribbon-wrap" aria-hidden="true">
                  <div className="gb-info-card__ribbon-left" />
                  <div className="gb-info-card__ribbon-right" />
                  <div className="gb-info-card__badge">04</div>
                </div>
                <h3 className="gb-info-card__title">Wellbeing</h3>
                <p className="gb-info-card__copy">Meals, movement and friendship</p>
                <div className="gb-info-card__bottom">
                  <div className="gb-info-card__icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </div>
                  <span className="gb-info-card__bar" aria-hidden="true" />
                </div>
              </article>

              {/* Card 05: Growth */}
              <article className="gb-info-card gb-info-card--green">
                <div className="gb-info-card__ribbon-wrap" aria-hidden="true">
                  <div className="gb-info-card__ribbon-left" />
                  <div className="gb-info-card__ribbon-right" />
                  <div className="gb-info-card__badge">05</div>
                </div>
                <h3 className="gb-info-card__title">Growth</h3>
                <p className="gb-info-card__copy">Life skills and practical work</p>
                <div className="gb-info-card__bottom">
                  <div className="gb-info-card__icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22v-9" />
                      <path d="M12 13a5 5 0 0 1 5-5c0 3-2 5-5 5z" />
                      <path d="M12 13a5 5 0 0 0-5-5c0 3 2 5 5 5z" />
                    </svg>
                  </div>
                  <span className="gb-info-card__bar" aria-hidden="true" />
                </div>
              </article>

              {/* Card 06: Closure */}
              <article className="gb-info-card gb-info-card--purple">
                <div className="gb-info-card__ribbon-wrap" aria-hidden="true">
                  <div className="gb-info-card__ribbon-left" />
                  <div className="gb-info-card__ribbon-right" />
                  <div className="gb-info-card__badge">06</div>
                </div>
                <h3 className="gb-info-card__title">Closure</h3>
                <p className="gb-info-card__copy">Reflection and preparation for home</p>
                <div className="gb-info-card__bottom">
                  <div className="gb-info-card__icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                      <line x1="12" y1="3" x2="12" y2="5" />
                      <line x1="8" y1="7" x2="6" y2="7" />
                    </svg>
                  </div>
                  <span className="gb-info-card__bar" aria-hidden="true" />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 4: A DAY AT GENBRIGHT (STICKY LEFT + 3 SCHOOL CARDS)
            =================================================================== */}
        <ADayAtGenbrightSection onOpenModal={onOpenModal} />

        {/* ===================================================================
            SECTION 5: THE FIVE DIMENSIONS OF GLIP
            =================================================================== */}
        <GlipDimensionsSection onOpenModal={onOpenModal} />

        {/* ===================================================================
            SECTION 6: 13 LEARNING CENTRES (LEARNING ECOSYSTEM CAROUSEL)
            =================================================================== */}
        <section className="gb-learn-section gb-learn-ecosystem-section" id="learning-centres">
          <div className="gb-container">
            <div className="gb-learn-section__header gb-learn-section__header--center">
              <h2 className="gb-learn-section__title">
                Not thirteen separate subjects. <br />
                <span className="gb-learn-highlight">Thirteen ways to discover.</span>
              </h2>
              <p className="gb-learn-section__lead-center">
                Your child may discover a love for nature in one space, confidence in another and an unexpected ability somewhere entirely different. Our 13 interconnected Learning Centres bring academic knowledge into contact with creativity, community, technology, movement and the world beyond school.
              </p>
            </div>

            {/* Carousel Container */}
            <div className="gb-eco-carousel">
              <button
                type="button"
                className="gb-eco-carousel__arrow gb-eco-carousel__arrow--left"
                onClick={() => scrollEco(-1)}
                disabled={!canScrollEcoLeft}
                aria-label="Scroll to previous learning centres"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                type="button"
                className="gb-eco-carousel__arrow gb-eco-carousel__arrow--right"
                onClick={() => scrollEco(1)}
                disabled={!canScrollEcoRight}
                aria-label="Scroll to next learning centres"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <div
                ref={ecoCarouselRef}
                className="gb-centres-carousel__track gb-eco-carousel__track"
                role="region"
                aria-label="13 Learning Centres carousel"
                tabIndex={0}
              >
                {LEARNING_CENTRES_FULL_DATA.map((centre, index) => (
                  <article
                    key={centre.num}
                    className="gb-eco-card"
                    style={{
                      '--card-theme': centre.themeColor,
                      '--card-theme-bg': centre.themeBgLight,
                    } as React.CSSProperties}
                    role="listitem"
                    aria-label={`${centre.num} ${centre.code} ${centre.name}`}
                  >
                    <div className="gb-eco-card__media">
                      <img
                        className="gb-eco-card__img"
                        src={centre.imageUrl}
                        alt={`${centre.code} - ${centre.name}`}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                      <div
                        className="gb-eco-card__badge"
                        style={{ backgroundColor: centre.badgeColor }}
                        aria-hidden="true"
                      >
                        <LearningCentreIcon centreKey={centre.key} size={24} />
                      </div>
                    </div>

                    <div className="gb-eco-card__body">
                      <div className="gb-eco-card__meta">
                        <span
                          className="gb-eco-card__num"
                          style={{
                            backgroundColor: centre.themeBgLight,
                            color: centre.themeColor,
                          }}
                        >
                          {centre.num}
                        </span>
                        <span className="gb-eco-card__code">
                          {centre.code}
                        </span>
                      </div>

                      <div
                        className="gb-eco-card__category"
                        style={{ color: centre.themeColor }}
                      >
                        {centre.name}
                      </div>

                      <h3 className="gb-eco-card__heading">
                        {centre.tagline}
                      </h3>

                      <p className="gb-eco-card__desc">{centre.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="gb-eco-section-cta">
              <a href="/learning-centres" className="gb-btn gb-btn--primary-gold">
                Explore All 13 Learning Centres
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
