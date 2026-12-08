import { useEffect, useRef, type ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import './DiscoverPage.css'

interface DiscoverPageProps {
  onBackHome: (targetSceneId?: string) => void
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

interface PillarItem {
  key: string
  title: string
  variantClass: string
  icon: ReactNode
}

const FOUR_PILLARS_DATA: PillarItem[] = [
  {
    key: 'THINK',
    title: 'Think',
    variantClass: 'gb-glass-pillar-card--1 gb-glass-pillar-card--white',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
      </svg>
    ),
  },
  {
    key: 'FEEL',
    title: 'Feel',
    variantClass: 'gb-glass-pillar-card--2 gb-glass-pillar-card--alabaster',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    key: 'MOVE',
    title: 'Move',
    variantClass: 'gb-glass-pillar-card--3 gb-glass-pillar-card--glass gb-glass-pillar-card--glass-white',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="4" r="2" />
        <path d="M6 19l4-3.5 3 2 4.5-1.5" />
        <path d="M8 12.5l3.5-3 3 1.5 3-2" />
        <path d="M12.5 11l-1 5" />
        <path d="M6.5 11.5L4 14" />
      </svg>
    ),
  },
  {
    key: 'PAUSE',
    title: 'Pause',
    variantClass: 'gb-glass-pillar-card--4 gb-glass-pillar-card--glass gb-glass-pillar-card--glass-alabaster',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="4" width="4" height="16" rx="2" />
        <rect x="14" y="4" width="4" height="16" rx="2" />
      </svg>
    ),
  },
]

export function DiscoverPage({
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
}: DiscoverPageProps) {
  const mainRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  // Section entrance observer matching site-wide editorial animation
  useEffect(() => {
    const root = mainRef.current
    if (!root) return
    const sections = root.querySelectorAll<HTMLElement>('.gb-disc-section, .gb-disc-hero')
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

  return (
    <div className="gb-discover-page">
      {/* Site-wide Header */}
      <Header
        activeScene="discover"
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

      <main ref={mainRef} className="gb-discover-main">
        {/* ===================================================================
            HERO SECTION: MATCHING LEARNING PAGE HERO SECTION IMAGE DESIGN & COLOR THEME
            =================================================================== */}
        <section className="gb-disc-hero" aria-label="Discover GenBright Hero">
          <div className="gb-disc-hero__banner">
            <div className="gb-container gb-disc-hero__container">
              <div className="gb-disc-hero__content">
                {/* Kicker Pill */}
                <div className="gb-disc-hero__kicker-pill-wrap">
                  <span className="gb-disc-hero__kicker-pill">DISCOVER GENBRIGHT</span>
                </div>

                {/* Main Headline */}
                <h1 className="gb-disc-hero__title">
                  <span className="gb-disc-hero__title-line1">WHAT KIND OF SCHOOL</span>
                  <span className="gb-disc-hero__title-accent">AM I CHOOSING?</span>
                </h1>

                {/* Subtitle Lead */}
                <div className="gb-disc-hero__lead-wrap">
                  <p className="gb-disc-hero__lead">
                    You are choosing more than classrooms, subjects or a timetable.
                  </p>
                </div>

                {/* Narrative Paragraph */}
                <div className="gb-disc-hero__story">
                  <p className="gb-disc-hero__text">
                    You are choosing the people who will know your child, the experiences that will shape their confidence, and the values they will carry beyond school.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 1: OUR STORY (DESIGN IMAGE)
            =================================================================== */}
        <section className="gb-disc-section gb-disc-story-section" id="our-story" aria-label="Our Story">
          <div className="gb-container">
            <div className="gb-disc-story-layout">
              {/* Left Column: Design Image */}
              <div className="gb-disc-story__media-wrap">
                <div className="gb-disc-story-art-card">
                  <img
                    src="/images/discover-our-story-classroom.png"
                    alt="GenBright students learning together in a classroom"
                    className="gb-disc-story-art-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Right Column: User Content Matching Reference Design */}
              <div className="gb-disc-story__content">
                <h2 className="gb-disc-story__title">
                  OUR <span className="gb-disc-story__title-accent">STORY</span>
                </h2>
                <p className="gb-disc-story__text">
                  GenBright draws on 35 years of educational experience across five schools in Chennai. We bring this educational legacy into a school that respects childhood while preparing children for a changing world.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 2: OUR PROMISE TO YOUR CHILD (CENTERED COPY + 3-PHOTO ROW)
            =================================================================== */}
        <section className="gb-disc-section gb-disc-promise-section" id="promise" aria-label="Our Promise to Your Child">
          <div className="gb-container">
            {/* Centered Section Header & Aligned Paragraphs */}
            <div className="gb-disc-promise__header">
              <h2 className="gb-disc-promise__title">
                Our promise to <span className="gb-disc-promise__title-accent">your child</span>
              </h2>
              <div className="gb-disc-promise__copy">
                <p className="gb-disc-promise__text">
                  We want your child to be recognised as an individual: curious, capable, emotional, active, reflective and always growing.
                </p>
                <p className="gb-disc-promise__text gb-disc-promise__text--sub">
                  Strong academics matter. So do kindness, imagination, independence, responsibility and joy.
                </p>
              </div>
            </div>

            {/* 4-Column Staggered Glassmorphic Photo Cards */}
            <div className="gb-disc-promise__grid">
              <article className="gb-disc-promise-card gb-disc-promise-card--photo">
                <img
                  src="/images/academically-prepared-students-hd.jpg"
                  alt="GenBright students actively engaged in academic learning and reading"
                  loading="lazy"
                  decoding="async"
                  className="gb-disc-promise-card__full-img"
                />
                <div className="gb-disc-promise-card__glass">
                  <span className="gb-disc-promise-card__icon gb-disc-promise-card__icon--gold" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </span>
                  <h3 className="gb-disc-promise-card__title">Curious</h3>
                </div>
              </article>

              <article className="gb-disc-promise-card gb-disc-promise-card--photo gb-disc-promise-card--elevated">
                <img
                  src="/images/scene-02-happy-craft-hd.jpg"
                  alt="GenBright students imagining and crafting together in the classroom"
                  loading="lazy"
                  decoding="async"
                  className="gb-disc-promise-card__full-img"
                />
                <div className="gb-disc-promise-card__glass">
                  <span className="gb-disc-promise-card__icon gb-disc-promise-card__icon--coral" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z" />
                    </svg>
                  </span>
                  <h3 className="gb-disc-promise-card__title">Imaginative</h3>
                </div>
              </article>

              <article className="gb-disc-promise-card gb-disc-promise-card--photo gb-disc-promise-card--elevated">
                <img
                  src="/images/scene-08-centre-community-hd.jpg"
                  alt="GenBright learners collaborating joyfully with curiosity and kindness"
                  loading="lazy"
                  decoding="async"
                  className="gb-disc-promise-card__full-img"
                />
                <div className="gb-disc-promise-card__glass">
                  <span className="gb-disc-promise-card__icon gb-disc-promise-card__icon--mint" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </span>
                  <h3 className="gb-disc-promise-card__title">Kindness</h3>
                </div>
              </article>

              <article className="gb-disc-promise-card gb-disc-promise-card--photo">
                <img
                  src="/images/scene-03-learner-pickleball-hd.jpg"
                  alt="GenBright student playing outdoors with energy and independence"
                  loading="lazy"
                  decoding="async"
                  className="gb-disc-promise-card__full-img"
                />
                <div className="gb-disc-promise-card__glass">
                  <span className="gb-disc-promise-card__icon gb-disc-promise-card__icon--sky" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  </span>
                  <h3 className="gb-disc-promise-card__title">Independent</h3>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 3: THINK · FEEL · MOVE · PAUSE (WHOLE-CHILD FOUR PILLARS)
            Applies the reference split stage with nature play photo & 4-pillar cards
            =================================================================== */}
        <section className="gb-disc-section gb-disc-pillars-section" id="four-pillars">
          <div className="gb-container">
            <div className="gb-scene04-stage">
              {/* TOP SPLIT: TEXT ON LEFT, NATURE PLAY / SANDBOX PHOTO ON RIGHT */}
              <div className="gb-scene04-top">
                <div className="gb-scene04-top__text">
                  <h2 className="gb-scene04-title" aria-label="Think · Feel · Move · Pause">
                    <span className="gb-scene04-title__dark">Think · Feel</span>
                    <span className="gb-scene04-title__grey">Move · Pause</span>
                  </h2>

                  <p className="gb-lead-copy gb-scene04-lead">
                    Our four pillars create room for intellectual growth, emotional connection, physical development and quiet reflection. They are not competing goals: they work together throughout your child’s day.
                  </p>
                </div>

                <div className="gb-scene04-top__visual">
                  <div className="gb-scene04-photo-frame">
                    <img
                      src="/images/scene-04-whole-child-inquiry-hd.jpg"
                      alt="GenBright students engaged in whole-child inquiry and play in the campus outdoor sandbox learning space"
                      className="gb-scene04-photo"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              {/* OVERLAPPING 4-COLUMN GLASSMORPHISM GRID */}
              <div className="gb-scene04-glass-grid" aria-label="Four Pillars: Think, Feel, Move, Pause">
                {FOUR_PILLARS_DATA.map((pillar) => (
                  <div
                    key={pillar.key}
                    className={`gb-glass-pillar-card ${pillar.variantClass}`}
                  >
                    <div className="gb-glass-pillar-card__head">
                      <div className="gb-glass-pillar-card__concept-icon" aria-hidden="true">
                        {pillar.icon}
                      </div>
                    </div>
                    <div className="gb-glass-pillar-card__body">
                      <h3 className="gb-glass-pillar-card__title">{pillar.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 4: OUR PEOPLE (CLOSING BANNER WITH BUSES BG & BLUE GRADIENT)
            =================================================================== */}
        <section className="gb-disc-section gb-disc-closing-section" id="our-people" aria-label="Our People">
          <div className="gb-disc-closing-stage">
            {/* Background Image: School Buses & Campus Grounds */}
            <div className="gb-disc-closing__bg" aria-hidden="true">
              <img
                src="/images/scene-15-next-chapter-buses-hd.jpg"
                alt="GenBright World School buses and campus grounds beneath open sky"
                className="gb-disc-closing__bg-img"
                loading="lazy"
                decoding="async"
              />
              <div className="gb-disc-closing__gradient" />
            </div>

            <div className="gb-disc-closing__inner">
              <div className="gb-disc-closing__content">
                <h2 className="gb-disc-closing__title">
                  <span className="gb-disc-closing__line1">OUR</span>
                  <span className="gb-disc-closing__line2">PEOPLE.</span>
                </h2>

                <p className="gb-disc-closing__copy">
                  A school is shaped by the people who welcome, mentor, guide and care for its children. We invite you to meet our team, ask questions and see how relationships influence everyday learning.
                </p>

                {/* Explore Bar */}
                <div className="gb-disc-closing__explore-bar">
                  <span className="gb-disc-closing__explore-kicker">EXPLORE</span>
                  <span className="gb-disc-closing__explore-divider">/</span>
                  <span>Meet Our Founders</span>
                  <span className="gb-disc-closing__dot">•</span>
                  <span>Explore Our Philosophy</span>
                  <span className="gb-disc-closing__dot">•</span>
                  <span>Visit GenBright</span>
                </div>

                {/* Interactive Action Buttons matching the reference design */}
                <div className="gb-disc-closing__ctas">
                  <button
                    type="button"
                    className="gb-disc-closing-btn gb-disc-closing-btn--gold"
                    onClick={() => onBackHome('scene-07')}
                  >
                    <span>Meet Our Founders</span>
                    <span className="gb-disc-closing-btn__arrow" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </button>

                  <button
                    type="button"
                    className="gb-disc-closing-btn gb-disc-closing-btn--white"
                    onClick={() => {
                      const el = document.getElementById('four-pillars')
                      if (el) el.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    <span>Explore Our Philosophy</span>
                    <span className="gb-disc-closing-btn__arrow" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </button>

                  <button
                    type="button"
                    className="gb-disc-closing-btn gb-disc-closing-btn--white"
                    onClick={() => onOpenModal('campus-visit')}
                  >
                    <span>Visit GenBright</span>
                    <span className="gb-disc-closing-btn__arrow" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="gb-disc-section" id="our-advisors" aria-labelledby="our-advisors-heading">
          <div className="gb-container">
            <h2 id="our-advisors-heading">Our Advisors</h2>
            <p>For information about GenBright’s advisors, <a href="/contact">contact the school</a>.</p>
          </div>
        </section>
      </main>

      {/* Site-wide Footer */}
      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
export default DiscoverPage
