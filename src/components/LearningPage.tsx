import { useEffect, useRef, useState } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { IlgShowcaseSection } from './IlgShowcaseSection'
import { GlipDimensionsSection } from './GlipDimensionsSection'
import { ADayAtGenbrightSection } from './ADayAtGenbrightSection'
import { HeroBreadcrumb } from './HeroBreadcrumb'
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

interface LearningCentreItem {
  num: string
  code: string
  name: string
  tagline: string
  description: string
  imageUrl: string
  badgeColor: string
  themeColor: string
  themeBgLight: string
  key: string
}

const LEARNING_CENTRES_FULL_DATA: LearningCentreItem[] = [
  {
    num: '01',
    code: 'FARM',
    name: 'Eco-Habitat',
    tagline: 'Where the earth becomes a teacher.',
    description: 'Observe ecosystems, grow plants and practise environmental responsibility.',
    imageUrl: '/images/gallery-motion-nature.jpg',
    badgeColor: '#1b4332',
    themeColor: '#1b4332',
    themeBgLight: '#e8f5e9',
    key: 'ecology',
  },
  {
    num: '02',
    code: 'FRAME',
    name: 'Makers Space',
    tagline: 'Where an idea becomes something you can hold.',
    description: 'Design, construct, test and improve while building persistence.',
    imageUrl: '/images/scene-08-centre-making-hd.jpg',
    badgeColor: '#e5a93c',
    themeColor: '#b45309',
    themeBgLight: '#fef3c7',
    key: 'making',
  },
  {
    num: '03',
    code: 'FLOW',
    name: 'Art Skills',
    tagline: 'Where imagination finds its own language.',
    description: 'Explore artistic expression, creativity and fine motor development.',
    imageUrl: '/images/scene-08-centre-art-hd.jpg',
    badgeColor: '#e05338',
    themeColor: '#c2410c',
    themeBgLight: '#ffedd5',
    key: 'art',
  },
  {
    num: '04',
    code: 'FORM',
    name: 'AI in Learning',
    tagline: 'Where children question technology, not merely use it.',
    description: 'Develop digital literacy, computational thinking and responsible technology habits.',
    imageUrl: '/images/scene-08-centre-ai-hd.jpg',
    badgeColor: '#0f2d59',
    themeColor: '#0f2d59',
    themeBgLight: '#eff6ff',
    key: 'ai',
  },
  {
    num: '05',
    code: 'FEED',
    name: 'Community Initiative',
    tagline: 'Where compassion becomes action.',
    description: 'Practise empathy, sharing, service and social responsibility.',
    imageUrl: '/images/scene-08-centre-community-hd.jpg',
    badgeColor: '#1e3a2f',
    themeColor: '#1e3a2f',
    themeBgLight: '#e6f4ea',
    key: 'community',
  },
  {
    num: '06',
    code: 'FELLOW',
    name: 'Mixed-Age Learning',
    tagline: 'Where every child can learn and teach.',
    description: 'Build peer mentoring, cooperation, leadership and respect.',
    imageUrl: '/images/scene-08-centre-mixed-age-hd.jpg',
    badgeColor: '#f1b844',
    themeColor: '#b45309',
    themeBgLight: '#fef3c7',
    key: 'mixed-age',
  },
  {
    num: '07',
    code: 'FLIP',
    name: 'Assessment',
    tagline: 'Where progress is a journey, not a label.',
    description: 'Use observations, evidence and feedback to understand next steps.',
    imageUrl: '/images/scene-08-centre-assessment-hd.jpg',
    badgeColor: '#d9532f',
    themeColor: '#c2410c',
    themeBgLight: '#ffedd5',
    key: 'assessment',
  },
  {
    num: '08',
    code: 'FORGE',
    name: 'Industry Connect',
    tagline: 'Where learning meets the world of work.',
    description: 'Explore professions, practical applications and real-world processes.',
    imageUrl: '/images/scene-08-centre-industry-hd.jpg',
    badgeColor: '#6a1b9a',
    themeColor: '#6a1b9a',
    themeBgLight: '#f3e8ff',
    key: 'industry',
  },
  {
    num: '09',
    code: 'FLY',
    name: 'College Connect',
    tagline: 'Where curiosity meets future possibilities.',
    description: 'Discover research, higher education and different fields of study.',
    imageUrl: '/images/academically-prepared-students-hd.jpg',
    badgeColor: '#1565c0',
    themeColor: '#1565c0',
    themeBgLight: '#e0f2fe',
    key: 'higher-education',
  },
  {
    num: '10',
    code: 'FIT',
    name: 'Sports',
    tagline: 'Where movement builds more than strength.',
    description: 'Develop coordination, resilience, teamwork and physical confidence.',
    imageUrl: '/images/scene-08-centre-sports-hd.jpg',
    badgeColor: '#2e7d32',
    themeColor: '#2e7d32',
    themeBgLight: '#e8f5e9',
    key: 'sports',
  },
  {
    num: '11',
    code: 'FOCUS',
    name: 'Teacher Development',
    tagline: 'Where educators never stop learning.',
    description: 'Strengthen mentoring through reflection and professional learning.',
    imageUrl: '/images/scene-13-educator-mentoring-hd.jpg',
    badgeColor: '#d97706',
    themeColor: '#b45309',
    themeBgLight: '#fef3c7',
    key: 'teacher',
  },
  {
    num: '12',
    code: 'FOSTER',
    name: 'Emotional Intelligence',
    tagline: 'Where every feeling deserves understanding.',
    description: 'Recognise emotions, practise empathy and learn self-regulation.',
    imageUrl: '/images/scene-08-centre-wellbeing-hd.jpg',
    badgeColor: '#be185d',
    themeColor: '#be185d',
    themeBgLight: '#fce7f3',
    key: 'wellbeing',
  },
  {
    num: '13',
    code: 'FIX',
    name: 'Parent Partnership',
    tagline: 'Where home and school grow together.',
    description: 'Encourage communication, participation and collaborative support.',
    imageUrl: '/images/scene-06-circle-assembly-hd.jpg',
    badgeColor: '#132c20',
    themeColor: '#132c20',
    themeBgLight: '#e6f4ea',
    key: 'partnership',
  },
]

function renderCentreIcon(key: string) {
  const k = key.toLowerCase().trim()
  if (k === 'art' || k === 'flow') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.992 6.5 17.5 2 12 2z" />
      </svg>
    )
  }
  if (k === 'making' || k === 'frame') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    )
  }
  if (k === 'ecology' || k === 'farm') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    )
  }
  if (k === 'ai' || k === 'form') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z" />
      </svg>
    )
  }
  if (k === 'community' || k === 'feed') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    )
  }
  if (k.includes('mixed-age') || k === 'fellow') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  }
  if (k === 'assessment' || k === 'flip') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    )
  }
  if (k === 'industry' || k === 'forge') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    )
  }
  if (k.includes('higher-education') || k.includes('college') || k === 'fly') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    )
  }
  if (k === 'sports' || k === 'fit') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    )
  }
  if (k.includes('teacher') || k === 'focus') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    )
  }
  if (k.includes('wellbeing') || k.includes('emotional') || k === 'foster') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    )
  }
  /* partnership / fix */
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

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
        activeScene="scene-03"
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
                        {renderCentreIcon(centre.key)}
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
