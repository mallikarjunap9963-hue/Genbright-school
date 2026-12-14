import { useEffect, useRef, useState } from 'react'
import AOS from 'aos'
import { Header } from './Header'
import { Footer } from './Footer'
import { AcademicCalendarSection } from './AcademicCalendarSection'
import { SportsEducationSection } from './SportsEducationSection'
import { ExperiencesSection } from './ExperiencesSection'
import { WeekendClubSection } from './WeekendClubSection'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './LifePage.css'

interface LifePageProps {
  onBackHome: (targetScene?: string) => void
  onOpenModal: (modalId: string) => void
  onOpenDiscover2?: () => void
  onOpenDiscover3?: () => void
  onOpenLearning?: () => void
  onOpenLife?: () => void
  onOpenDiscover?: () => void
  onOpenJourney?: () => void
  onOpenCommunity?: () => void
  onOpenAdmissions?: () => void
}

interface SceneItem {
  id: string
  number: string
  kicker: string
  title: string
  paragraphs: string[]
  imageUrl: string
  imageAlt: string
  badgeTheme: 'honey' | 'green' | 'coral' | 'blue' | 'botanical' | 'amber' | 'navy' | 'purple' | 'teal' | 'white'
  timeOfDay: string
}

const LIFE_SCENES: SceneItem[] = [
  {
    id: 'life-scene-01',
    number: '01',
    kicker: 'CAMPUS LIFE',
    title: 'Seven acres of possibility',
    paragraphs: [
      'At GenBright World School in Mokila, Hyderabad, our seven-acre campus brings together Cambridge academic foundations, nature, creativity, movement and real-world experiences.',
      'Across our Farm Eco-Habitat, Makers Space, learning studios, sports courts and shaded reading pavilions, children have room to question, build, get muddy and discover how ideas connect to life.',
      'Every space is thoughtfully designed for safety, belonging and joy — giving every learner room to think, feel, move and pause throughout the school day.',
    ],
    imageUrl: '/images/learning-hero-campus-building.jpg',
    imageAlt: 'GenBright World School seven-acre campus building in Mokila, Hyderabad',
    badgeTheme: 'honey',
    timeOfDay: 'Seven-Acre Campus · Mokila, Hyderabad',
  },
  {
    id: 'life-scene-02',
    number: '02',
    kicker: 'EMOTIONAL ARRIVAL',
    title: 'Every child deserves to be noticed',
    paragraphs: [
      'Some children run towards their friends. Others need a little time. Our mentors seek to recognise how children are settling in, help them feel included and support their transition into learning.',
      'A warm greeting, a familiar routine, a quiet conversation or an invitation to join an activity can make a meaningful difference.',
      'Every feeling deserves understanding. Every child deserves respect.',
    ],
    imageUrl: '/images/scene-02-happy-craft-hd.jpg',
    imageAlt: 'Mentor offering gentle reassurance and creative welcome to student',
    badgeTheme: 'green',
    timeOfDay: 'Gentle Transition · 8:30 AM',
  },
  {
    id: 'life-scene-03',
    number: '03',
    kicker: 'ACADEMIC LEARNING',
    title: 'A classroom that feels alive',
    paragraphs: [
      'Will my child enjoy learning? We believe a classroom should welcome questions, celebrate curiosity and treat mistakes as part of understanding.',
      'Cambridge International foundations meet inquiry, conversation, experimentation and meaningful practice. Children read, write, calculate, investigate, discuss and reflect.',
      'The best learning does not end when the lesson ends. It continues in the questions children carry home.',
    ],
    imageUrl: '/images/cambridge-boy-reading-book.jpg',
    imageAlt: 'GenBright students engaged in active reading and Cambridge academic inquiry',
    badgeTheme: 'blue',
    timeOfDay: 'Inquiry & Concept Study · 9:15 AM',
  },
  {
    id: 'life-scene-04',
    number: '04',
    kicker: 'EXPERIENTIAL DISCOVERY',
    title: 'The world beyond the classroom',
    paragraphs: [
      'Imagine your child learning about nature with soil on their hands, understanding measurement while building something or discovering teamwork on a sports field.',
      'Our 13 Learning Centres connect classroom knowledge with practical experiences, creativity, nature, technology, relationships and real-world discovery.',
      'The world becomes more interesting when children are encouraged to explore it.',
    ],
    imageUrl: '/images/handson-students-courtyard.jpg',
    imageAlt: 'Students exploring outdoor discovery and hands-on bridge building in campus courtyard',
    badgeTheme: 'coral',
    timeOfDay: '13 Learning Centres · 10:45 AM',
  },
  {
    id: 'life-scene-05',
    number: '05',
    kicker: 'MEALTIMES',
    title: 'Food, nourishment and independence',
    paragraphs: [
      'Did my child eat well today? It is a simple question that can stay with you all afternoon.',
      'Mealtimes also offer opportunities for routines, conversation, self-care and growing independence. Children practise handwashing, managing belongings and communicating their needs.',
      'Families should communicate dietary needs so the school can respond within its verified food and care arrangements.',
    ],
    imageUrl: '/images/life-dining-rainbow.jpg',
    imageAlt: 'GenBright learners sharing meals in the dining hall beneath the Eat the Rainbow nutrition wall chart',
    badgeTheme: 'honey',
    timeOfDay: 'Midday Meal & Friendship · 12:15 PM',
  },
]

const renderTwoToneTitle = (title: string) => {
  const words = title.trim().split(' ')
  if (words.length <= 1) {
    return <span className="gb-life-title-accent">{title.toUpperCase()}</span>
  }
  const accentCount = words.length > 4 ? 2 : 1
  const splitIdx = words.length - accentCount
  const blackPart = words.slice(0, splitIdx).join(' ').toUpperCase()
  const yellowPart = words.slice(splitIdx).join(' ').toUpperCase()
  return (
    <>
      <span className="gb-life-title-dark">{blackPart}</span>{' '}
      <span className="gb-life-title-accent">{yellowPart}</span>
    </>
  )
}

const SCENE09_SLIDES = [
  {
    id: 's09-1',
    imageUrl: '/images/scene-15-next-chapter-buses-hd.jpg',
    alt: 'Attentive campus supervision and secure transport routines at GenBright World School',
  },
  {
    id: 's09-2',
    imageUrl: '/images/scene-06-campus-building-hd.jpg',
    alt: 'Secure campus perimeter and architectural entrance ensuring safety',
  },
]

export function LifePage({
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
}: LifePageProps) {
  const [scene09SlideIndex, setScene09SlideIndex] = useState(0)
  const mainRef = useRef<HTMLElement | null>(null)

  const handlePrevScene09Slide = () => {
    setScene09SlideIndex((prev) => (prev - 1 + SCENE09_SLIDES.length) % SCENE09_SLIDES.length)
  }

  const handleNextScene09Slide = () => {
    setScene09SlideIndex((prev) => (prev + 1) % SCENE09_SLIDES.length)
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  // Text animations matching Discover 1 (StoryScenesList) smooth slide behavior
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const textSelectors = [
        '.gb-life-hero__title',
        '.gb-life-hero__lead',
        '.gb-life-hero__text',
        '.gb-life-page h2',
        '.gb-life-page h3',
        '.gb-life-page p',
        '.gb-life-page span[class*="kicker"]',
      ]

      document.querySelectorAll(textSelectors.join(',')).forEach((element) => {
        const htmlElement = element as HTMLElement
        const section = htmlElement.closest('section')
        const sectionId = section?.id

        const isRightColumn =
          Boolean(htmlElement.closest('.gb-scene02-content')) ||
          Boolean(htmlElement.closest('.gb-scene04-col--right')) ||
          Boolean(htmlElement.closest('.gb-scene11-col-right')) ||
          Boolean(htmlElement.closest('.gb-scene15-content')) ||
          Boolean(htmlElement.closest('.gb-life-scene--reversed .gb-life-scene__content-col'))

        const isCenterHeader =
          sectionId === 'life-scene-03' ||
          Boolean(htmlElement.closest('.gb-scene12-center-content')) ||
          Boolean(htmlElement.closest('.gb-life-hero__content'))

        htmlElement.setAttribute(
          'data-aos',
          isCenterHeader
            ? 'fade-down'
            : isRightColumn
              ? 'fade-left'
              : 'fade-right'
        )
        htmlElement.setAttribute('data-aos-duration', '1400')
        htmlElement.setAttribute('data-aos-offset', '70')
      })

      AOS.refreshHard()
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [])

  // Section entrance observer matching Index & Learning Page
  useEffect(() => {
    const root = mainRef.current
    if (!root) return
    const sections = root.querySelectorAll<HTMLElement>('.gb-life-hero, .gb-scene01-mosaic-section, section')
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
    <div className="gb-life-page">
      {/* Site Header */}
      <Header
        activeScene="life"
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
        onOpenDiscover2={onOpenDiscover2 || (() => { })}
        onOpenDiscover3={onOpenDiscover3 || (() => { })}
        onOpenLearning={onOpenLearning}
        onOpenLife={onOpenLife}
        onOpenDiscover={onOpenDiscover}
        onOpenJourney={onOpenJourney}
        onOpenCommunity={onOpenCommunity}
        onOpenAdmissions={onOpenAdmissions}
      />

      <main ref={mainRef} id="main-content" tabIndex={-1}>
        {/* ===================================================================
            HERO SECTION: LIFE AT GENBRIGHT
            =================================================================== */}
        <section className="gb-life-hero" aria-label="Life at GenBright Hero">
          <div className="gb-life-hero__banner">
            <div className="gb-container gb-life-hero__container">
              <div className="gb-life-hero__content">
                {/* Kicker Pill */}
                <div className="gb-life-hero__kicker-pill-wrap">
                  <span className="gb-life-hero__kicker-pill">LIFE AT GENBRIGHT</span>
                </div>

                {/* Main Headline */}
                <h1 className="gb-life-hero__title">
                  <span className="gb-life-hero__title-line1">The little moments that make a school</span>{' '}
                  <span className="gb-life-hero__title-accent">feel like a second home.</span>
                </h1>

                {/* Narrative Paragraph */}
                <div className="gb-life-hero__story">
                  <p className="gb-life-hero__text">
                    What happens to my child from the moment I say goodbye until the moment we meet again? This destination follows a child through a day of belonging, learning, play, care, connection and discovery.
                  </p>
                </div>
              </div>
            </div>
            <HeroBreadcrumb currentLabel="Life" onBackHome={onBackHome} />
          </div>
        </section>

        {/* ===================================================================
            SCENE 01: CAMPUS LIFE (SCHOOL DESCRIPTION & SCHOOL CAMPUS PHOTO)
            =================================================================== */}
        <section className="gb-scene01-section" id="life-scene-01" aria-label="Campus Life at GenBright World School">
          <div className="gb-container gb-scene01-container">
            <div className="gb-scene01-grid">
              {/* Left Column: Campus Life & School Description */}
              <div className="gb-scene01-content">
                <span className="gb-scene01-kicker">CAMPUS LIFE</span>
                <h2 className="gb-scene01-title">
                  {renderTwoToneTitle('Seven acres of possibility')}
                </h2>

                <p className="gb-scene01-paragraph">
                  At GenBright World School in Mokila, Hyderabad, our seven-acre campus brings together Cambridge academic foundations, nature, creativity, movement and real-world experiences.
                </p>

                <p className="gb-scene01-paragraph">
                  Across our Farm Eco-Habitat, Makers Space, learning studios, sports courts and shaded reading pavilions, children have room to question, build, get muddy and discover how ideas connect to life.
                </p>

                <p className="gb-scene01-paragraph">
                  Every space is thoughtfully designed for safety, belonging and joy — giving every learner room to think, feel, move and pause throughout the school day.
                </p>
              </div>

              {/* Right Column: School Campus Building Photo */}
              <div className="gb-scene01-visual-cluster gb-scene01-visual-cluster--single">
                <div className="gb-scene01-single-img-box">
                  <img
                    src="/images/learning-hero-campus-building.jpg"
                    alt="GenBright World School seven-acre campus building in Mokila, Hyderabad"
                    className="gb-scene01-single-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SCENE 02: ACADEMIC CALENDAR & SCHOOL HOLIDAYS (2026-27)
            =================================================================== */}
        <AcademicCalendarSection headingLevel="h2" id="life-scene-02" />

        {/* ===================================================================
            SCENE 05: MEALTIMES (BENTO EDITORIAL CARDS USING EXISTING CONTENT)
            =================================================================== */}
        <section className="gb-scene05-editorial-section" id="life-scene-05" aria-label="Mealtimes">
          <div className="gb-container gb-scene05-bento">
            {/* Row 1: Editorial Intro (Left) + Featured Horizontal Card (Right) */}
            <div className="gb-scene05-bento__top">
              <div className="gb-scene05-cell gb-scene05-cell--header">
                <h2 className="gb-scene05-editorial-title">
                  <span className="gb-scene05-title-dark">FOOD, NOURISHMENT AND</span>{' '}
                  <span className="gb-scene05-title-gold">INDEPENDENCE</span>
                </h2>

                <p className="gb-scene05-editorial-lead">
                  Did my child eat well today? It is a simple question that can stay with you all afternoon.
                </p>
              </div>

              <article className="gb-scene05-card">
                <div className="gb-scene05-card__media">
                  <img
                    src="/images/life-dining-rainbow.jpg"
                    alt="GenBright students dining around a round table with the Eat the Rainbow nutrition mural and serving station behind them"
                    className="gb-scene05-editorial-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="gb-scene05-card__panel">
                  <div className="gb-scene05-card__badge" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                      <path d="M7 2v20" />
                      <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                    </svg>
                  </div>
                  <p className="gb-scene05-card__copy">
                    Families should communicate dietary needs so the school can respond within its verified food and care arrangements.
                  </p>
                  <span className="gb-scene05-card__rule" aria-hidden="true" />
                </div>
              </article>
            </div>

            {/* Row 2: Two Equal Horizontal Bento Cards */}
            <div className="gb-scene05-bento__bottom">
              <article className="gb-scene05-card">
                <div className="gb-scene05-card__media">
                  <img
                    src="/images/life-dining-mentor-conversation.jpg"
                    alt="GenBright mentor sitting at the dining table sharing a meal and conversation with students"
                    className="gb-scene05-editorial-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="gb-scene05-card__panel">
                  <div className="gb-scene05-card__badge" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="3.5" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a3.5 3.5 0 0 1 0 6.75" />
                    </svg>
                  </div>
                  <p className="gb-scene05-card__copy">
                    Mealtimes also offer opportunities for routines, conversation, self-care and growing independence.
                  </p>
                  <span className="gb-scene05-card__rule" aria-hidden="true" />
                </div>
              </article>

              <article className="gb-scene05-card">
                <div className="gb-scene05-card__media">
                  <img
                    src="/images/life-dining-independence.jpg"
                    alt="Students smiling and eating independently from steel meal trays with water bottles"
                    className="gb-scene05-editorial-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="gb-scene05-card__panel">
                  <div className="gb-scene05-card__badge" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                  </div>
                  <p className="gb-scene05-card__copy">
                    Children practise handwashing, managing belongings and communicating their needs.
                  </p>
                  <span className="gb-scene05-card__rule" aria-hidden="true" />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===================================================================
            REMAINING SCENES: CHRONOLOGICAL DAY JOURNEY
            =================================================================== */}
        <div className="gb-life-scenes-container">
          {LIFE_SCENES.slice(5).map((scene, idx) => {
            if (scene.id === 'life-scene-09') {
              return (
                <section
                  key={scene.id}
                  id={scene.id}
                  className="gb-scene09-arch-section"
                  aria-label="Safety &amp; Environment - Peace of mind begins with care"
                >
                  <div className="gb-container gb-scene09-container">
                    <div className="gb-scene09-layout">
                      {/* Left Column: Two-tone Title, Copy & CTAs */}
                      <div className="gb-scene09-content">
                        <span className="gb-scene09-kicker">{scene.kicker}</span>
                        <h2 className="gb-scene09-title">
                          <span className="gb-scene09-title__dark">PEACE OF MIND </span>
                          <span className="gb-scene09-title__gold">BEGINS WITH CARE</span>
                        </h2>

                        <div className="gb-scene09-copy">
                          {scene.paragraphs.map((p, pIdx) => (
                            <p key={pIdx} className="gb-scene09-paragraph">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* Right Column: Architectural Arch Carousel Frame matching reference */}
                      <div className="gb-scene09-media">
                        <div
                          className="gb-scene09-arch-frame"
                          role="region"
                          aria-label="Campus safety and environment carousel"
                        >
                          <div
                            className="gb-scene09-slider-track"
                            style={{ transform: `translateX(-${scene09SlideIndex * 100}%)` }}
                          >
                            {SCENE09_SLIDES.map((slide, idx) => (
                              <div key={slide.id} className="gb-scene09-slider-slide">
                                <img
                                  src={slide.imageUrl}
                                  alt={slide.alt}
                                  className="gb-scene09-arch-img"
                                  loading={idx === 0 ? 'eager' : 'lazy'}
                                  decoding="async"
                                  style={slide.id === 's09-2' ? { objectPosition: '8% center' } : undefined}
                                />
                              </div>
                            ))}
                          </div>

                          {/* Slider Navigation Arrows */}
                          <button
                            type="button"
                            className="gb-scene09-arrow gb-scene09-arrow--prev"
                            onClick={handlePrevScene09Slide}
                            aria-label="Previous safety photo"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="15 18 9 12 15 6" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            className="gb-scene09-arrow gb-scene09-arrow--next"
                            onClick={handleNextScene09Slide}
                            aria-label="Next safety photo"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="9 18 15 12 9 6" />
                            </svg>
                          </button>

                          {/* Slider Dots Indicator Capsule */}
                          <div className="gb-scene09-dots" aria-label="Slide indicators">
                            {SCENE09_SLIDES.map((_, dotIdx) => (
                              <button
                                key={dotIdx}
                                type="button"
                                className={`gb-scene09-dot ${dotIdx === scene09SlideIndex ? 'is-active' : ''}`}
                                onClick={() => setScene09SlideIndex(dotIdx)}
                                aria-label={`Go to slide ${dotIdx + 1}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )
            }

            if (scene.id === 'life-scene-10') {
              return (
                <section
                  key={scene.id}
                  id={scene.id}
                  className="gb-scene10-campus-section"
                  aria-label="Campus Life - Seven acres of possibility"
                >
                  <div className="gb-container gb-scene10-container">
                    <div className="gb-scene10-ref-stage">
                      {/* Overlapping Rich Green Content Card (Left) matching reference media_1795766003165_74e85f06.jpg */}
                      <div className="gb-scene10-ref__card">
                        <span className="gb-scene10-ref__kicker">{scene.kicker}</span>
                        <h2 className="gb-scene10-ref__title">
                          <span className="gb-scene10-ref__title-white">SEVEN ACRES OF</span><br />
                          <span className="gb-scene10-ref__title-gold">POSSIBILITY.</span>
                        </h2>

                        <div className="gb-scene10-ref__body">
                          {scene.paragraphs.map((p, pIdx) => (
                            <p key={pIdx} className="gb-scene10-ref__copy">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* Main Photo Outer Container with Underlapping Wireframe Box & Dual Campus Imagery */}
                      <div className="gb-scene10-ref__media-outer">
                        {/* Decorative Wireframe Box tucked directly behind photo bottom-left corner */}
                        <div className="gb-scene10-ref__wireframe" aria-hidden="true" />

                        {/* Primary Featured Photo (Right) */}
                        <div className="gb-scene10-ref__media-wrap">
                          <img
                            src="/images/scene-12-community-partners-hd.jpg"
                            alt="Seven-acre vibrant campus environment and active outdoor community at GenBright World School"
                            className="gb-scene10-ref__img"
                            style={{ objectPosition: 'center 26%' }}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>

                        {/* Secondary Featured Campus Image (Overlapping Frame) */}
                        <div className="gb-scene10-ref__secondary-card">
                          <img
                            src="/images/growth-memories-pavilion.jpg"
                            alt="Lush greenery, open pavilion and seven-acre sanctuary at GenBright World School"
                            className="gb-scene10-ref__secondary-img"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )
            }

            if (scene.id === 'life-scene-11') {
              return (
                <section
                  key={scene.id}
                  id={scene.id}
                  className="gb-scene11-field-section"
                  aria-label="Field Experiences - The classroom without walls"
                >
                  <div className="gb-container gb-scene11-container">
                    {/* Left Column: Top text + Taller portrait image at bottom */}
                    <div className="gb-scene11-col-left">
                      <div className="gb-scene11-left-top">
                        <span className="gb-scene11-kicker">{scene.kicker}</span>
                        <p className="gb-scene11-left-text">
                          {scene.paragraphs[0]}
                        </p>
                      </div>

                      <div className="gb-scene11-left-img-box">
                        <img
                          src="/images/gallery-motion-nature.jpg"
                          alt="Students exploring farms and nature beyond classroom walls"
                          className="gb-scene11-img"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>

                    {/* Right Column: Prominent headline & copy + 2 side-by-side landscape images at bottom */}
                    <div className="gb-scene11-col-right">
                      <div className="gb-scene11-right-top">
                        <h2 className="gb-scene11-title">
                          <span className="gb-scene11-title-white">THE CLASSROOM<br /></span>
                          <span className="gb-scene11-title-gold">WITHOUT WALLS</span>
                        </h2>

                        <div className="gb-scene11-right-paragraphs">
                          <p className="gb-scene11-right-text">
                            {scene.paragraphs[1]}
                          </p>
                          <p className="gb-scene11-right-text">
                            {scene.paragraphs[2]}
                          </p>
                        </div>
                      </div>

                      <div className="gb-scene11-dual-grid">
                        <div className="gb-scene11-sub-img-box">
                          <img
                            src="/images/scene-11-paper-globe-craft-hd.jpg"
                            alt="Students exploring geography, maps and real-world models"
                            className="gb-scene11-img"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="gb-scene11-sub-img-box">
                          <img
                            src="/images/scene-06-circle-assembly-hd.jpg"
                            alt="Outdoor gathering and experiential reflection under open skies"
                            className="gb-scene11-img"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )
            }

            if (scene.id === 'life-scene-12') {
              return (
                <section
                  key={scene.id}
                  id={scene.id}
                  className="gb-scene12-community-section"
                  aria-label="Our Community - The people behind the moments"
                >
                  <div className="gb-container gb-scene12-container">
                    <div className="gb-scene12-triptych-grid">
                      {/* Left Column: Side Photo (No white borders) */}
                      <div className="gb-scene12-side-media gb-scene12-side-media--left">
                        <div className="gb-scene12-img-box">
                          <img
                            src="/images/scene-12-community-educators-hd.jpg"
                            alt="GenBright founder, educators and students collaborating on creative learning projects"
                            loading="lazy"
                            decoding="async"
                            className="gb-scene12-img gb-scene12-img--left"
                          />
                        </div>
                      </div>

                      {/* Center Column: Section Content */}
                      <div className="gb-scene12-center-content">
                        <span className="gb-scene12-kicker">{scene.kicker}</span>
                        <h2 className="gb-scene12-title">
                          <span className="gb-scene12-title-main">THE PEOPLE </span>
                          <span className="gb-scene12-title-accent">BEHIND </span>
                          <span className="gb-scene12-title-gold">THE MOMENTS</span>
                        </h2>

                        <h3 className="gb-scene12-subheading">Dedicated to Every Learner</h3>
                        <div className="gb-scene12-body">
                          {scene.paragraphs.map((p, pIdx) => (
                            <p key={pIdx} className="gb-scene12-paragraph">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* Right Column: Side Photo (No white borders) */}
                      <div className="gb-scene12-side-media gb-scene12-side-media--right">
                        <div className="gb-scene12-img-box">
                          <img
                            src="/images/assessment-flip-mentor-students.jpg"
                            alt="GenBright educators, mentors, staff and students gathering on campus walkway"
                            loading="lazy"
                            decoding="async"
                            className="gb-scene12-img gb-scene12-img--right"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )
            }

            if (scene.id === 'life-scene-14') {
              return (
                <section
                  key={scene.id}
                  id={scene.id}
                  className="gb-scene14-weekend-section"
                  aria-label="Weekend Club - Childhood Continues on Weekends"
                >
                  <div className="gb-container">
                    <div className="gb-scene14-weekend-card">
                      {/* Left Column: Content */}
                      <div className="gb-scene14-weekend-content">
                        <span className="gb-scene14-kicker">WEEKEND CLUB</span>
                        <h2 className="gb-scene14-title">
                          {renderTwoToneTitle(scene.title)}
                        </h2>
                        <div className="gb-scene14-body">
                          {scene.paragraphs.map((p, pIdx) => (
                            <p key={pIdx} className="gb-scene14-paragraph">
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>

                      {/* Right Column: Visual Frame with Accent Frame & Glass Badges */}
                      <div className="gb-scene14-weekend-visual">
                        <div className="gb-scene14-visual-wrapper">
                          {/* Vibrant Accent L-Frame behind image */}
                          <div className="gb-scene14-accent-frame" aria-hidden="true" />

                          {/* Image Box */}
                          <div className="gb-scene14-img-box">
                            <img
                              src={scene.imageUrl}
                              alt={scene.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="gb-scene14-img"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )
            }

            if (scene.id === 'life-scene-15') {
              return (
                <section
                  key={scene.id}
                  id={scene.id}
                  className="gb-scene15-journey-section"
                  aria-label="And then, the journey home"
                >
                  <div className="gb-container gb-scene15-container">
                    <div className="gb-scene15-grid">
                      {/* Left: Overlapping Photo Composition matching reference media_1795763360339_95e52d8f.png */}
                      <div className="gb-scene15-visual-wrapper">
                        {/* Back Photo: Campus bus fleet */}
                        <div className="gb-scene15-photo-back">
                          <img
                            src="/images/scene-15-next-chapter-buses-hd.jpg"
                            alt="GenBright afternoon journey home school bus fleet"
                            className="gb-scene15-img gb-scene15-img--back"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>

                        {/* Front Overlapping Photo with Large Rounded Corners */}
                        <div className="gb-scene15-photo-front">
                          <img
                            src="/images/handson-students-courtyard.jpg"
                            alt="Happy GenBright students running and walking together in the afternoon"
                            className="gb-scene15-img gb-scene15-img--front"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>

                      {/* Right: Left-Aligned Editorial Content */}
                      <div className="gb-scene15-content">
                        <span className="gb-scene15-kicker">{scene.kicker}</span>
                        <h2 className="gb-scene15-title">
                          <span className="gb-scene15-title-dark">AND THEN,<br /></span>
                          <span className="gb-scene15-title-gold">THE JOURNEY HOME</span>
                        </h2>

                        {/* Golden accent line matching user reference */}
                        <div className="gb-scene15-divider" aria-hidden="true" />

                        <div className="gb-scene15-body">
                          {scene.paragraphs.map((p, pIdx) => (
                            <p
                              key={pIdx}
                              className={`gb-scene15-paragraph ${pIdx === scene.paragraphs.length - 1 ? 'gb-scene15-paragraph--closing' : ''}`}
                            >
                              {p}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )
            }

            const isReversed = idx % 2 === 1
            const isMilestone = idx === 2 || idx === 7
            return (
              <section
                key={scene.id}
                id={scene.id}
                className={`gb-life-scene gb-life-scene--theme-${scene.badgeTheme} ${isReversed ? 'gb-life-scene--reversed' : ''} ${isMilestone ? 'gb-life-scene--milestone' : ''}`}
                aria-label={scene.title}
              >
                <div className="gb-container gb-life-scene__container">
                  {/* Media Column */}
                  <div className="gb-life-scene__media-col">
                    <div className="gb-life-scene__img-frame">
                      <img
                        src={scene.imageUrl}
                        alt={scene.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="gb-life-scene__img"
                      />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="gb-life-scene__content-col">
                    <div className="gb-life-scene__card">
                      <div className="gb-life-scene__header">
                        <span className="gb-life-scene__kicker">
                          {scene.kicker}
                        </span>
                        <h2 className="gb-life-scene__title">
                          {renderTwoToneTitle(scene.title)}
                        </h2>
                      </div>

                      <div className="gb-life-scene__body">
                        {scene.paragraphs.map((p, pIdx) => (
                          <p key={pIdx} className="gb-life-scene__paragraph">
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )
          })}
        </div>

        <SportsEducationSection />

        {/* ===================================================================
            SECTION: EXPERIENCES & EXPERIMENTS
            =================================================================== */}
        <ExperiencesSection />

        {/* ===================================================================
            SECTION: WEEKEND CLUB OVERVIEW
            =================================================================== */}
        <WeekendClubSection />

      </main>

      {/* Site Footer */}
      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
