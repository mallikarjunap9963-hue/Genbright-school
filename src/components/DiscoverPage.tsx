import { useEffect, useRef, useState } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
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

interface FounderProfile {
  id: string
  name: string
  designation: string
  imageUrl: string
  objectPosition: string
  imageAlt: string
  shortDesc?: string
  bio: string
  highlights: string[]
}

const MAIN_FOUNDERS: FounderProfile[] = [
  {
    id: 'founder-1',
    name: 'Dhanya Bharathi Kannan',
    designation: 'Founder',
    imageUrl: '/images/scene-07-leader-01-hd.jpg',
    objectPosition: '50% 18%',
    imageAlt: 'Dhanya Bharathi Kannan, Founder of GenBright World School',
    bio: 'With over 35 years of educational legacy across five schools, Dhanya Bharathi Kannan brings 15 years as a practising educationist — mentoring learners and educators and engaging in international education and entrepreneurship forums. Her vision for GenBright World School is rooted in the belief that every child deserves to feel seen, joyful, curious, and supported as they grow.',
    highlights: [
      '35+ years of institutional legacy across five schools',
      '15+ years as a practising educationist & mentor',
      'Champion of whole-child Cambridge-aligned learning (Think · Feel · Move · Pause)',
    ],
  },
  {
    id: 'founder-2',
    name: 'Trikanth Chalasani',
    designation: 'Co-Founder',
    imageUrl: '/images/scene-07-leader-05-hd.jpg',
    objectPosition: '50% 20%',
    imageAlt: 'Trikanth Chalasani, Co-Founder of GenBright World School',
    bio: 'As Co-Founder of GenBright World School, Trikanth Chalasani leads campus vision, institutional strategy, and operational excellence across our seven-acre learning sanctuary in Mokila, Hyderabad. He is dedicated to creating safe, inspiring, nature-connected spaces where students thrive academically, creatively, and personally.',
    highlights: [
      'Architect of GenBright’s seven-acre campus vision in Mokila, Hyderabad',
      'Leads institutional governance, safety, and operational excellence',
      'Dedicated to building sustainable, future-ready learning environments',
    ],
  },
]

const ADVISORY_COUNCIL: FounderProfile[] = [
  {
    id: 'advisor-1',
    name: 'Mr. Kannan Alagarsamy',
    designation: 'Advisory Council Member',
    imageUrl: '/images/advisor-kannan.jpg',
    objectPosition: '50% 25%',
    imageAlt: 'Mr. Kannan Alagarsamy, Advisory Council Member at GenBright World School',
    shortDesc: 'Institutional mentor guiding values, community trust, and long-term educational stewardship.',
    bio: 'Mr. Kannan Alagarsamy brings decades of institutional wisdom and community leadership to GenBright World School. As an Advisory Council Member, he guides the school’s long-term vision, ethical foundations, and enduring commitment to families and educators.',
    highlights: [
      'Decades of educational institution stewardship and mentorship',
      'Guides GenBright’s foundational values and family-first culture',
      'Supports sustainable school governance and community partnerships',
    ],
  },
  {
    id: 'advisor-2',
    name: 'Mrs. Umakannan',
    designation: 'Advisory Council Member',
    imageUrl: '/images/advisor-umakannan.jpg',
    objectPosition: '50% 22%',
    imageAlt: 'Mrs. Umakannan, Advisory Council Member at GenBright World School',
    shortDesc: 'Dedicated educationist nurturing warmth, character, and joyful childhood foundations.',
    bio: 'Mrs. Umakannan is a respected educationist whose decades of experience shaping young minds form the heart of GenBright’s caring ethos. She advises on child-centred culture, educator mentorship, and maintaining warmth at every stage of school life.',
    highlights: [
      'Deep legacy in nurturing compassionate, child-first school environments',
      'Mentors educators on empathy, care, and character formation',
      'Advocates for joyful, unhurried childhood learning',
    ],
  },
  {
    id: 'advisor-3',
    name: 'Mr. Prabhakar Reddy, IAS',
    designation: 'Public Service & Governance',
    imageUrl: '/images/advisor-prabhakar.jpg',
    objectPosition: '50% 22%',
    imageAlt: 'Mr. Prabhakar Reddy, IAS, Advisory Council Member at GenBright World School',
    shortDesc: 'Distinguished civil servant advising on governance, civic responsibility, and institutional standards.',
    bio: 'Mr. Prabhakar Reddy, IAS, brings distinguished leadership in public service and administration to GenBright’s Advisory Council. He advises the school on institutional governance, transparency, civic values, and preparing thoughtful future citizens.',
    highlights: [
      'Distinguished career in Indian Administrative Service (IAS) & governance',
      'Advises on institutional standards, accountability, and policy',
      'Inspires civic leadership and service-oriented values among learners',
    ],
  },
  {
    id: 'advisor-4',
    name: 'Mrs. Padmaja Reddy',
    designation: 'Arts & Cultural Heritage',
    imageUrl: '/images/advisor-padmaja.jpg',
    objectPosition: '50% 22%',
    imageAlt: 'Mrs. Padmaja Reddy, Arts & Cultural Heritage Advisor at GenBright World School',
    shortDesc: 'Renowned cultural exponent enriching creative expression, classical arts, and heritage.',
    bio: 'Mrs. Padmaja Reddy brings celebrated mastery in Indian classical arts and cultural heritage to GenBright World School. She advises on integrating artistic expression, cultural rootedness, and creative confidence into every child’s learning journey.',
    highlights: [
      'Acclaimed exponent of Indian classical arts and cultural preservation',
      'Guides GenBright’s performing arts, rhythm, and creative expression programmes',
      'Fosters cultural pride alongside global curiosity in young learners',
    ],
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
  const [selectedFounder, setSelectedFounder] = useState<FounderProfile | null>(null)

  useEffect(() => {
    if (!selectedFounder) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedFounder(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedFounder])

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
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
                {/* Main Headline */}
                <div className="gb-disc-hero__kicker-pill-wrap">
                  <span className="gb-disc-hero__kicker-pill">ABOUT US</span>
                </div>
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

            <HeroBreadcrumb currentLabel="About Us" onBackHome={onBackHome} />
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
            SECTION 3: OUR FOUNDERS & LEADERSHIP
            =================================================================== */}
        <section
          className="gb-disc-section gb-disc-founders-section"
          id="our-founders"
          aria-labelledby="gb-disc-founders-heading"
        >
          <div className="gb-container">
            <header className="gb-disc-founders__header">
              <p className="gb-disc-founders__eyebrow">35 YEARS OF EDUCATIONAL LEGACY</p>
              <h2 id="gb-disc-founders-heading" className="gb-disc-founders__title">
                <span className="gb-disc-founders__title-navy">OUR </span>
                <span className="gb-disc-founders__title-gold">FOUNDERS</span>
              </h2>
              <p className="gb-disc-founders__lead">
                GenBright World School is guided by educators and leaders who have spent decades nurturing young minds with warmth, academic depth, and quiet purpose.
              </p>
            </header>

            {/* 2 MAIN FOUNDERS GRID (CIRCULAR GOLD-RINGED PORTRAITS) */}
            <div className="gb-disc-founders-grid gb-disc-founders-grid--two">
              {MAIN_FOUNDERS.map((founder) => (
                <article key={founder.id} className="gb-disc-founder-profile">
                  <button
                    type="button"
                    className="gb-disc-founder-profile__photo-btn"
                    onClick={() => setSelectedFounder(founder)}
                    aria-label={`View biography of ${founder.name}, ${founder.designation}`}
                  >
                    <span className="gb-disc-founder-profile__photo-wrap">
                      <img
                        src={founder.imageUrl}
                        alt={founder.imageAlt}
                        className="gb-disc-founder-profile__img"
                        style={{ objectPosition: founder.objectPosition }}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  </button>
                  <h3 className="gb-disc-founder-profile__name">{founder.name}</h3>
                  <div className="gb-disc-founder-profile__meta">
                    <span className="gb-disc-founder-profile__role">{founder.designation}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 4: OUR ADVISORS (CIRCULAR PORTRAIT GRID + POPUP BIO)
            =================================================================== */}
        <section
          className="gb-disc-section gb-disc-advisors-section"
          id="our-advisors"
          aria-labelledby="gb-disc-advisors-heading"
        >
          <div className="gb-container">
            <header className="gb-disc-founders__header">
              <p className="gb-disc-founders__eyebrow">ADVISORY COUNCIL</p>
              <h2 id="gb-disc-advisors-heading" className="gb-disc-founders__title">
                <span className="gb-disc-founders__title-navy">OUR </span>
                <span className="gb-disc-founders__title-gold">ADVISORS</span>
              </h2>
              <p className="gb-disc-founders__lead">“Wisdom that steadies the path.”</p>
            </header>

            <div className="gb-disc-advisors-grid">
              {ADVISORY_COUNCIL.map((advisor) => (
                <article key={advisor.id} className="gb-disc-founder-profile gb-disc-advisor-profile">
                  <button
                    type="button"
                    className="gb-disc-founder-profile__photo-btn gb-disc-advisor-profile__photo-btn"
                    onClick={() => setSelectedFounder(advisor)}
                    aria-label={`View biography of ${advisor.name}, ${advisor.designation}`}
                  >
                    <span className="gb-disc-founder-profile__photo-wrap">
                      <img
                        src={advisor.imageUrl}
                        alt={advisor.imageAlt}
                        className="gb-disc-founder-profile__img"
                        style={{ objectPosition: advisor.objectPosition }}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  </button>
                  <h3 className="gb-disc-founder-profile__name gb-disc-advisor-profile__name">
                    {advisor.name}
                  </h3>
                  <span className="gb-disc-founder-profile__role gb-disc-advisor-profile__role">
                    {advisor.designation}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FOUNDER BIO POPUP MODAL */}
        {selectedFounder && (
          <div
            className="gb-founder-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gb-founder-modal-title"
            onClick={() => setSelectedFounder(null)}
          >
            <div
              className="gb-founder-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="gb-founder-modal__close"
                onClick={() => setSelectedFounder(null)}
                aria-label="Close founder details"
              >
                ×
              </button>

              <div className="gb-founder-modal__header">
                <div className="gb-founder-modal__avatar-ring">
                  <img
                    src={selectedFounder.imageUrl}
                    alt={selectedFounder.imageAlt}
                    style={{ objectPosition: selectedFounder.objectPosition }}
                  />
                </div>
                <div className="gb-founder-modal__heading">
                  <span className="gb-founder-modal__role-badge">
                    {selectedFounder.designation}
                  </span>
                  <h3 id="gb-founder-modal-title" className="gb-founder-modal__name">
                    {selectedFounder.name}
                  </h3>
                  <p className="gb-founder-modal__school">GenBright World School · Mokila, Hyderabad</p>
                </div>
              </div>

              <div className="gb-founder-modal__body">
                <p className="gb-founder-modal__bio">{selectedFounder.bio}</p>
                <ul className="gb-founder-modal__highlights">
                  {selectedFounder.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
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
