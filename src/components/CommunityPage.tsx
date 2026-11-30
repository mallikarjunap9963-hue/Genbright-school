import { useState, useEffect, useRef, type FormEvent } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import './CommunityPage.css'

interface CommunityPageProps {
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

export function CommunityPage({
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
}: CommunityPageProps) {
  const mainRef = useRef<HTMLElement | null>(null)

  // Enquiry Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enquiryType: 'Parent Enquiry',
    message: '',
  })
  const [formSubmitted, setFormSubmitted] = useState(false)

  // Section 05: Celebrations Gallery State
  const celebrationPhotos = [
    {
      src: '/images/scene-08-centre-art-hd.jpg',
      alt: 'Children performing in colourful stage costumes at GenBright celebration',
      caption: 'Stage Performance & Living Traditions',
    },
    {
      src: '/images/scene-06-circle-assembly-hd.jpg',
      alt: 'Whole school circle assembly and family gathering',
      caption: 'Circle Assembly & Shared Joy',
    },
    {
      src: '/images/scene-06-outdoor-craft-hd.jpg',
      alt: 'Creative arts and festival celebration',
      caption: 'Creative Arts & Festival Moments',
    },
  ]
  const [activeCelebrationIdx, setActiveCelebrationIdx] = useState(0)

  const handlePrevCelebration = () => {
    setActiveCelebrationIdx((prev) => (prev === 0 ? celebrationPhotos.length - 1 : prev - 1))
  }

  const handleNextCelebration = () => {
    setActiveCelebrationIdx((prev) => (prev === celebrationPhotos.length - 1 ? 0 : prev + 1))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email) return
    setFormSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', enquiryType: 'Parent Enquiry', message: '' })
      setFormSubmitted(false)
    }, 5000)
  }

  useEffect(() => {
    document.title = 'The GenBright Community | GenBright World School'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  // Section entrance animations observer
  useEffect(() => {
    const root = mainRef.current
    if (!root) return
    const sections = root.querySelectorAll<HTMLElement>('.gb-community-hero, .gb-comm-section')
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
    const timer = window.setTimeout(() => {
      sections.forEach((s) => s.classList.add('is-visible'))
    }, 600)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="gb-community-page">
      {/* Site-wide Header */}
      <Header
        activeScene="community"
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

      <main ref={mainRef} className="gb-community-main">
        {/* ===================================================================
            EXISTING HERO SECTION (MATCHING LEARNING & JOURNEY PAGE THEME)
            =================================================================== */}
        <section className="gb-community-hero" aria-label="The GenBright Community Hero">
          <div className="gb-community-hero__banner">
            <div className="gb-container gb-community-hero__container">
              <div className="gb-community-hero__content">
                {/* Eyebrow Kicker Pill */}
                <div className="gb-community-hero__kicker-pill-wrap">
                  <span className="gb-community-hero__kicker-pill">
                    The GenBright Community
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="gb-community-hero__title">
                  <span className="gb-community-hero__title-line1">THE GENBRIGHT</span>
                  <span className="gb-community-hero__title-accent">COMMUNITY.</span>
                </h1>

                {/* Subtitle Lead */}
                <div className="gb-community-hero__lead-wrap">
                  <p className="gb-community-hero__lead">
                    More than a school. A world we build together.
                  </p>
                </div>

                {/* Chapter Eyebrow Tag */}
                <div className="gb-community-hero__chapter">
                  <span className="gb-community-hero__chapter-tag">The Story of Belonging</span>
                </div>

                {/* Narrative Story Paragraphs */}
                <div className="gb-community-hero__story">
                  <p className="gb-community-hero__text">
                    There is something beautiful about watching your child find their place in the world: a first friend, a mentor who understands them, another parent who becomes familiar, and a celebration that turns into a cherished memory.
                  </p>
                  <p className="gb-community-hero__text">
                    At GenBright, education is strengthened when children, families, mentors and the wider community learn from one another. We want parents to feel welcomed, heard and involved; children to experience belonging beyond the classroom; and meaningful relationships to grow over time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 01: PARENTS ARE PARTNERS, NOT SPECTATORS (REF IMAGE DESIGN)
            =================================================================== */}
        <section id="section-01" className="gb-comm-section gb-comm-section--white gb-comm-row-section gb-comm-collage-section" aria-label="Parents are Partners">
          <div className="gb-container">
            <div className="gb-comm-row-card gb-comm-row-card--01">
              <div className="gb-comm-collage-layout">
                {/* Left Column: Overlapping Photographic Collage with circular contour */}
                <div className="gb-comm-collage-media-wrap">
                  <div className="gb-comm-collage-media">
                    <div className="gb-comm-collage-circle-doodle" aria-hidden="true" />
                    <div className="gb-comm-collage-img-box gb-comm-collage-img-box--secondary">
                      <img
                        src="/images/handson-classroom-desks.jpg"
                        alt="Creative materials and hands-on discovery activities at GenBright"
                        className="gb-comm-collage-img"
                        loading="lazy"
                      />
                    </div>
                    <div className="gb-comm-collage-img-box gb-comm-collage-img-box--primary">
                      <img
                        src="/images/community-mentors-collaboration.jpg"
                        alt="GenBright parents and mentors in thoughtful, collaborative dialogue"
                        className="gb-comm-collage-img"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column: Editorial Copy & 4 Pillars with Website Theme Colors */}
                <div className="gb-comm-collage-content">
                  {/* Top Editorial Block */}
                  <div className="gb-comm-collage-intro">
                    <div className="gb-comm-pill-header">
                      <span className="gb-comm-pill gb-comm-pill--green">01 / Parents are partners, not spectators</span>
                    </div>
                    <h2 className="gb-comm-collage-title">
                      Nobody knows your child quite like you do.
                    </h2>
                    <p className="gb-comm-text gb-comm-collage-lead">
                      You know the stories behind their smiles, the questions they ask at bedtime, their small victories, worries and emerging dreams.
                    </p>
                    <p className="gb-comm-text">
                      Through our Fix Parent Partnership Centre, GenBright seeks to build meaningful relationships between families and educators. We value conversations that help us understand each child more fully, celebrate progress, discuss challenges and work together when children need support.
                    </p>
                  </div>

                  {/* Four Pillars Flow with Website Theme Colors (No Card Box, Distinct Colors) */}
                  <div className="gb-comm-pillars-wrapper">
                    <h3 className="gb-comm-pillars-title">
                      Four pillars of parent partnership
                    </h3>

                    <div className="gb-comm-collage-pillars">
                      {/* 1. Connect - Teal */}
                      <div className="gb-comm-collage-pillar-step">
                        <div className="gb-comm-pillar-badge gb-comm-pillar-badge--teal" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                          </svg>
                        </div>
                        <span className="gb-comm-pillar-name">Connect</span>
                      </div>

                      <div className="gb-comm-pillar-arrow" aria-hidden="true">→</div>

                      {/* 2. Collaborate - Yellow / Gold */}
                      <div className="gb-comm-collage-pillar-step">
                        <div className="gb-comm-pillar-badge gb-comm-pillar-badge--yellow" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                          </svg>
                        </div>
                        <span className="gb-comm-pillar-name">Collaborate</span>
                      </div>

                      <div className="gb-comm-pillar-arrow" aria-hidden="true">→</div>

                      {/* 3. Celebrate - Blue */}
                      <div className="gb-comm-collage-pillar-step">
                        <div className="gb-comm-pillar-badge gb-comm-pillar-badge--blue" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                        </div>
                        <span className="gb-comm-pillar-name">Celebrate</span>
                      </div>

                      <div className="gb-comm-pillar-arrow" aria-hidden="true">→</div>

                      {/* 4. Support - Amber / Coral */}
                      <div className="gb-comm-collage-pillar-step">
                        <div className="gb-comm-pillar-badge gb-comm-pillar-badge--coral" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                          </svg>
                        </div>
                        <span className="gb-comm-pillar-name">Support</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 02: THE PARENT CIRCLE (REF IMAGE DEEP OLIVE GALLERY DESIGN)
            =================================================================== */}
        <section id="section-02" className="gb-comm-section gb-comm-section--cream gb-comm-row-section gb-comm-parent-circle-section" aria-label="The Parent Circle">
          <div className="gb-container">
            <div className="gb-comm-row-card gb-comm-row-card--02">
              {/* Centered Editorial Header (Services We Offer style) */}
              <div className="gb-comm-circle-header">
                <div className="gb-comm-pill-header">
                  <span className="gb-comm-pill gb-comm-pill--gold">02 / The Parent Circle</span>
                </div>
                <h2 className="gb-comm-circle-title">
                  What if a parent meeting felt more like a discovery?
                </h2>
                <p className="gb-comm-circle-subtitle">
                  Imagine entering your child’s learning world through experiences rather than a report card: a science activity, a mathematical challenge, a creative task, or a moment of movement and reflection.
                </p>
                <p className="gb-comm-circle-lead">
                  The GenBright Parent Circle is conceived as a space for connection, conversation and shared discovery. Through interactive experiences and dialogue, families gain a deeper understanding of what happens at school.
                </p>
                <div className="gb-comm-circle-stations-tag">
                  <span>Experience stations</span>
                </div>
              </div>

              {/* 4-Column Stations Gallery Grid (Reference Image Design) */}
              <div className="gb-comm-circle-gallery">
                {/* Station 1: Science */}
                <div className="gb-comm-circle-card">
                  <div className="gb-comm-circle-photo-wrap">
                    <img
                      src="/images/scene-09-motion-science-inquiry-hd.jpg"
                      alt="Hands-on science inquiry and discovery station"
                      className="gb-comm-circle-photo"
                      loading="lazy"
                    />
                    <div className="gb-comm-circle-badge gb-comm-circle-badge--teal" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 2v7.31L4.1 19.1A2 2 0 0 0 5.8 22h12.4a2 2 0 0 0 1.7-2.9L14 9.31V2" />
                        <line x1="8.5" y1="2" x2="15.5" y2="2" />
                      </svg>
                    </div>
                  </div>
                  <div className="gb-comm-circle-card-meta">
                    <span className="gb-comm-circle-station-name">Science</span>
                    <div className="gb-comm-circle-outline-btn">
                      Science Activity
                    </div>
                  </div>
                </div>

                {/* Station 2: Math */}
                <div className="gb-comm-circle-card">
                  <div className="gb-comm-circle-photo-wrap">
                    <img
                      src="/images/scene-06-classroom-puzzle-hd.jpg"
                      alt="Mathematical puzzles and hands-on reasoning station"
                      className="gb-comm-circle-photo"
                      loading="lazy"
                    />
                    <div className="gb-comm-circle-badge gb-comm-circle-badge--blue" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="2" width="16" height="20" rx="2" />
                        <line x1="8" y1="6" x2="16" y2="6" />
                        <line x1="16" y1="14" x2="16" y2="18" />
                        <path d="M16 10h.01" />
                        <path d="M12 10h.01" />
                        <path d="M8 10h.01" />
                        <path d="M12 14h.01" />
                        <path d="M8 14h.01" />
                        <path d="M12 18h.01" />
                        <path d="M8 18h.01" />
                      </svg>
                    </div>
                  </div>
                  <div className="gb-comm-circle-card-meta">
                    <span className="gb-comm-circle-station-name">Math</span>
                    <div className="gb-comm-circle-outline-btn">
                      Mathematical Challenge
                    </div>
                  </div>
                </div>

                {/* Station 3: Creative */}
                <div className="gb-comm-circle-card">
                  <div className="gb-comm-circle-photo-wrap">
                    <img
                      src="/images/scene-08-centre-art-hd.jpg"
                      alt="Creative art studio and hands-on design station"
                      className="gb-comm-circle-photo"
                      loading="lazy"
                    />
                    <div className="gb-comm-circle-badge gb-comm-circle-badge--gold" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C21.996 6.5 17.5 2 12 2Z" />
                      </svg>
                    </div>
                  </div>
                  <div className="gb-comm-circle-card-meta">
                    <span className="gb-comm-circle-station-name">Creative</span>
                    <div className="gb-comm-circle-outline-btn">
                      Creative Task
                    </div>
                  </div>
                </div>

                {/* Station 4: Movement */}
                <div className="gb-comm-circle-card">
                  <div className="gb-comm-circle-photo-wrap">
                    <img
                      src="/images/scene-06-campus-sports-hd.jpg"
                      alt="Outdoor movement, sport agility and reflection station"
                      className="gb-comm-circle-photo"
                      loading="lazy"
                    />
                    <div className="gb-comm-circle-badge gb-comm-circle-badge--green" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m13 4 3 6-3 6" />
                        <path d="M18 12H4" />
                      </svg>
                    </div>
                  </div>
                  <div className="gb-comm-circle-card-meta">
                    <span className="gb-comm-circle-station-name">Movement</span>
                    <div className="gb-comm-circle-outline-btn">
                      Movement & Reflection
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 03: GENBRIGHT LITTLE CIRCLE
            =================================================================== */}
        <section id="section-03" className="gb-comm-section gb-comm-section--white gb-comm-row-section gb-comm-little-circle-section" aria-label="GenBright Little Circle">
          <div className="gb-container">
            <div className="gb-comm-row-card gb-comm-row-card--03">
              {/* Centered Top Header */}
              <div className="gb-comm-center-header">
                <div className="gb-comm-pill-header">
                  <span className="gb-comm-pill gb-comm-pill--gold">03 / GenBright Little Circle</span>
                </div>
                <h2 className="gb-comm-center-title">
                  Little beginnings deserve big possibilities.
                </h2>
                <p className="gb-comm-center-lead">
                  Every child’s journey begins with curiosity, language, movement, relationships and the confidence to try something independently.
                </p>
              </div>

              {/* 3-Column Layout: Left Copy - Center Portrait Image - Right Framework */}
              <div className="gb-comm-triptych-grid">
                {/* Left Column: Early Childhood Foundations */}
                <div className="gb-comm-triptych-col gb-comm-triptych-col--left">
                  <h3 className="gb-comm-triptych-tag">Early Childhood Foundation</h3>
                  <p className="gb-comm-text">
                    GenBright Little Circle is our partnership initiative connecting preschools and early learning communities.
                  </p>
                  <p className="gb-comm-text">
                    Through collaboration, shared experiences and educator and family engagement, we aim to create thoughtful transitions into later stages of learning.
                  </p>
                </div>

                {/* Center Column: Aesthetic Botanical Art Frame (Ref Image media_1796014859577_6a221b5c) */}
                <div className="gb-comm-triptych-media">
                  <div className="gb-comm-botanical-card">
                    {/* Sage Green Offset Backdrop Block */}
                    <div className="gb-comm-botanical-accent-block" aria-hidden="true" />

                    {/* School Photograph Box */}
                    <div className="gb-comm-botanical-photo-box">
                      <img
                        src="/images/scene-02-happy-blocks-hd.jpg"
                        alt="Early childhood learner building with colorful blocks in GenBright Little Circle"
                        className="gb-comm-botanical-img"
                        loading="lazy"
                      />
                    </div>

                    {/* White Botanical Line Art Leaf Overlay */}
                    <svg
                      className="gb-comm-botanical-leaves"
                      viewBox="0 0 140 180"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      {/* Main Stem */}
                      <path
                        d="M125 175 C105 135, 88 85, 52 18"
                        stroke="#ffffff"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      {/* Top Tip Leaf */}
                      <path
                        d="M52 18 C48 10, 53 3, 56 0 C61 5, 60 13, 52 18 Z"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      <path d="M52 18 L55 5" stroke="#ffffff" strokeWidth="1" />
                      {/* Left Leaf 1 */}
                      <path
                        d="M56 34 C44 26, 32 30, 28 38 C35 44, 48 42, 56 34 Z"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      <path d="M56 34 C46 32, 36 34, 30 37" stroke="#ffffff" strokeWidth="1" />
                      {/* Right Leaf 1 */}
                      <path
                        d="M60 26 C72 17, 85 20, 89 26 C83 33, 70 34, 60 26 Z"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      <path d="M60 26 C70 23, 80 23, 86 26" stroke="#ffffff" strokeWidth="1" />
                      {/* Left Leaf 2 */}
                      <path
                        d="M65 62 C50 51, 36 58, 31 67 C41 74, 57 72, 65 62 Z"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      <path d="M65 62 C52 59, 41 62, 34 66" stroke="#ffffff" strokeWidth="1" />
                      {/* Right Leaf 2 */}
                      <path
                        d="M70 54 C86 44, 100 49, 105 57 C98 65, 82 64, 70 54 Z"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      <path d="M70 54 C82 51, 94 52, 102 56" stroke="#ffffff" strokeWidth="1" />
                      {/* Left Leaf 3 */}
                      <path
                        d="M78 94 C60 80, 43 89, 38 100 C50 109, 68 106, 78 94 Z"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      <path d="M78 94 C63 90, 50 94, 42 99" stroke="#ffffff" strokeWidth="1" />
                      {/* Right Leaf 3 */}
                      <path
                        d="M84 84 C102 73, 118 79, 124 88 C115 98, 97 96, 84 84 Z"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      <path d="M84 84 C98 81, 112 82, 120 87" stroke="#ffffff" strokeWidth="1" />
                      {/* Left Leaf 4 */}
                      <path
                        d="M92 128 C72 112, 53 123, 47 135 C61 145, 81 142, 92 128 Z"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      <path d="M92 128 C75 123, 60 128, 51 134" stroke="#ffffff" strokeWidth="1" />
                      {/* Right Leaf 4 */}
                      <path
                        d="M98 116 C118 104, 134 111, 140 121 C130 132, 112 130, 98 116 Z"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        fill="none"
                      />
                      <path d="M98 116 C114 113, 128 115, 137 120" stroke="#ffffff" strokeWidth="1" />
                    </svg>
                  </div>
                </div>

                {/* Right Column: Partnership Framework */}
                <div className="gb-comm-triptych-col gb-comm-triptych-col--right">
                  <h3 className="gb-comm-triptych-tag">Partnership framework</h3>
                  <p className="gb-comm-text">
                    A collaborative bridge connecting preschool educators, families and primary school learning environments for seamless progress.
                  </p>

                  <div className="gb-comm-framework-flow gb-comm-framework-flow--triptych">
                    <div className="gb-comm-flow-step">
                      <div className="gb-comm-step-icon gb-comm-step-icon--teal" aria-hidden="true">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m11 17 2 2a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4l-2-2" />
                          <path d="m18 10 1.6-1.6a1 1 0 0 0 0-1.4l-2-2a1 1 0 0 0-1.4 0L14 7" />
                          <path d="m7 15 2 2" />
                          <path d="m3 19 2 2" />
                        </svg>
                      </div>
                      <span className="gb-comm-step-label">Preschools</span>
                    </div>

                    <div className="gb-comm-flow-arrow" aria-hidden="true">→</div>

                    <div className="gb-comm-flow-step">
                      <div className="gb-comm-step-icon gb-comm-step-icon--yellow" aria-hidden="true">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 10v10" />
                          <path d="M12 10a5 5 0 0 1 5-5h2v2a5 5 0 0 1-5 5h-2Z" />
                          <path d="M12 14a5 5 0 0 0-5-5H5v2a5 5 0 0 0 5 5h2Z" />
                        </svg>
                      </div>
                      <span className="gb-comm-step-label">Early Learning</span>
                    </div>

                    <div className="gb-comm-flow-arrow" aria-hidden="true">→</div>

                    <div className="gb-comm-flow-step">
                      <div className="gb-comm-step-icon gb-comm-step-icon--blue" aria-hidden="true">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      </div>
                      <span className="gb-comm-step-label">Smooth Transition</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 04: THE WEEKEND CLUB
            =================================================================== */}
        <section id="section-04" className="gb-comm-section gb-comm-section--cream gb-comm-weekend-section" aria-label="The Weekend Club">
          <div className="gb-container">
            <div className="gb-comm-weekend-card">
              <div className="gb-comm-weekend-grid">
                {/* Left: 2x2 Photo Collage with Center Logo Badge */}
                <div className="gb-comm-weekend-collage">
                  <div className="gb-comm-weekend-photo-grid">
                    <div className="gb-comm-weekend-photo-wrap">
                      <img
                        src="/images/handson-students-courtyard.jpg"
                        alt="GenBright students outdoor movement on courtyard ramp"
                        className="gb-comm-weekend-photo"
                        loading="lazy"
                      />
                    </div>
                    <div className="gb-comm-weekend-photo-wrap">
                      <img
                        src="/images/scene-03-learner-globe-craft-hd.jpg"
                        alt="GenBright learners collaborating on globe inquiry"
                        className="gb-comm-weekend-photo"
                        loading="lazy"
                      />
                    </div>
                    <div className="gb-comm-weekend-photo-wrap">
                      <img
                        src="/images/handson-classroom-desks.jpg"
                        alt="Children engaged in hands-on classroom activities"
                        className="gb-comm-weekend-photo"
                        loading="lazy"
                      />
                    </div>
                    <div className="gb-comm-weekend-photo-wrap">
                      <img
                        src="/images/handson-sports-court.jpg"
                        alt="Students playing on outdoor sports court"
                        className="gb-comm-weekend-photo"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Center Emblem Badge */}
                  <div className="gb-comm-weekend-center-badge" aria-hidden="true">
                    <img
                      src="/images/genbright-badge-clear.png"
                      alt="GenBright World School"
                      className="gb-comm-weekend-badge-img"
                    />
                  </div>
                </div>

                {/* Right: Content Column */}
                <div className="gb-comm-weekend-content">
                  <div className="gb-comm-weekend-pill">
                    04 / The Weekend Club
                  </div>

                  <h2 className="gb-comm-weekend-display-title">
                    SOME LESSONS ARE TOO<br />
                    IMPORTANT<br />
                    <span className="gb-comm-weekend-title-highlight">TO REMAIN ON A PAGE.</span>
                  </h2>

                  <p className="gb-comm-weekend-lead">
                    Some friendships begin with a shared passion: a football field, a pottery wheel, a dance floor, a robotics challenge, or a new skill that starts with “Can I try?”
                  </p>

                  <p className="gb-comm-weekend-desc">
                    The GenBright Weekend Club welcomes children aged 3–15 to explore interests beyond the regular school day. It offers opportunities to practise perseverance, build confidence and connect with others through shared enthusiasm.
                  </p>

                  {/* Activities across four worlds */}
                  <div className="gb-comm-weekend-worlds">
                    <h3 className="gb-comm-weekend-worlds-heading">Activities across four worlds</h3>
                    <div className="gb-comm-weekend-worlds-pills">
                      <div className="gb-comm-weekend-world-item">
                        <div className="gb-comm-weekend-world-icon gb-comm-weekend-world-icon--sports" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <path d="m4.93 4.93 4.24 4.24" />
                            <path d="m14.83 9.17 4.24-4.24" />
                            <path d="m14.83 14.83 4.24 4.24" />
                            <path d="m9.17 14.83-4.24 4.24" />
                            <circle cx="12" cy="12" r="4" />
                          </svg>
                        </div>
                        <span className="gb-comm-weekend-world-label">Sports</span>
                      </div>

                      <div className="gb-comm-weekend-world-item">
                        <div className="gb-comm-weekend-world-icon gb-comm-weekend-world-icon--arts" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C21.996 6.5 17.5 2 12 2Z" />
                          </svg>
                        </div>
                        <span className="gb-comm-weekend-world-label">Arts</span>
                      </div>

                      <div className="gb-comm-weekend-world-item">
                        <div className="gb-comm-weekend-world-icon gb-comm-weekend-world-icon--robotics" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="10" rx="2" />
                            <circle cx="12" cy="5" r="2" />
                            <path d="M12 7v4" />
                            <line x1="8" y1="16" x2="8" y2="16" />
                            <line x1="16" y1="16" x2="16" y2="16" />
                          </svg>
                        </div>
                        <span className="gb-comm-weekend-world-label">Robotics</span>
                      </div>

                      <div className="gb-comm-weekend-world-item">
                        <div className="gb-comm-weekend-world-icon gb-comm-weekend-world-icon--lifeskills" aria-hidden="true">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                          </svg>
                        </div>
                        <span className="gb-comm-weekend-world-label">Life Skills</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 05: A COMMUNITY THAT CELEBRATES TOGETHER (PORTFOLIO GALLERY)
            =================================================================== */}
        <section id="section-05" className="gb-comm-section gb-comm-section--white gb-comm-portfolio-section" aria-label="A community that celebrates together">
          <div className="gb-container">
            <div className="gb-comm-portfolio-card">
              <div className="gb-comm-portfolio-grid">
                {/* Left Column: Header, Copy, Thumbnails, Action */}
                <div className="gb-comm-portfolio-content">
                  <div className="gb-comm-pill-header">
                    <span className="gb-comm-pill gb-comm-pill--gold">05 / A community that celebrates together</span>
                  </div>

                  <h2 className="gb-comm-portfolio-title">
                    A community that celebrates together
                  </h2>

                  <p className="gb-comm-text">
                    The memories children carry are often made together: a festival filled with colour, a performance rehearsed with friends, a school gathering where grandparents smile proudly, or a tradition shared with classmates.
                  </p>

                  <p className="gb-comm-text">
                    Celebrations and shared experiences can strengthen belonging and cultural understanding. We want children to participate with confidence, respect different traditions and discover that a community grows richer when people share their stories.
                  </p>

                  {/* Thumbnail Row */}
                  <div className="gb-comm-portfolio-thumbs">
                    {celebrationPhotos.map((photo, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveCelebrationIdx(idx)}
                        className={`gb-comm-portfolio-thumb ${activeCelebrationIdx === idx ? 'is-active' : ''}`}
                        aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="gb-comm-portfolio-thumb-img"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div className="gb-comm-portfolio-action">
                    <button
                      type="button"
                      className="gb-comm-action-btn gb-comm-action-btn--portfolio"
                      onClick={() => onOpenModal('admissions')}
                    >
                      <span>A living community gallery</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>

                {/* Right Column: Featured Image with Gallery Navigation Arrows */}
                <div className="gb-comm-portfolio-media-col">
                  <div className="gb-comm-portfolio-main-frame">
                    <img
                      src={celebrationPhotos[activeCelebrationIdx].src}
                      alt={celebrationPhotos[activeCelebrationIdx].alt}
                      className="gb-comm-portfolio-main-img"
                      loading="lazy"
                    />

                    {/* Nav arrows overlay */}
                    <div className="gb-comm-portfolio-nav-arrows">
                      <button
                        type="button"
                        onClick={handlePrevCelebration}
                        className="gb-comm-portfolio-nav-btn"
                        aria-label="Previous celebration photograph"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={handleNextCelebration}
                        className="gb-comm-portfolio-nav-btn"
                        aria-label="Next celebration photograph"
                      >
                        ›
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 06: LEARNING TO CARE FOR THE WIDER WORLD
            =================================================================== */}
        <section id="section-06" className="gb-comm-section gb-comm-section--cream gb-comm-wider-world-section" aria-label="Learning to care for the wider world">
          <div className="gb-container">
            <div className="gb-comm-wider-world-card">
              <div className="gb-comm-wider-world-grid">
                {/* Left: Content Column */}
                <div className="gb-comm-wider-world-content">
                  <div className="gb-comm-wider-world-pill">
                    06 / Learning to care for the wider world
                  </div>

                  <h2 className="gb-comm-wider-world-title">
                    Learning to care for the wider world
                  </h2>

                  <p className="gb-comm-wider-world-text">
                    A child shares something with another, helps a younger learner, plants a tree, notices someone needs support, or asks a question about the world around them. These moments help children understand that their actions matter.
                  </p>

                  <p className="gb-comm-wider-world-text">
                    Through our Feed Community Initiative Centre, we seek to encourage empathy, participation and social responsibility. Meaningful service begins with awareness and respect, not grand gestures, but small, thoughtful actions children can understand and own.
                  </p>

                  <div className="gb-comm-wider-world-action">
                    <button
                      type="button"
                      className="gb-comm-wider-world-btn"
                      onClick={() => onOpenModal('admissions')}
                    >
                      <span>Feed Community Initiative</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>

                {/* Right: Portrait Image Frame */}
                <div className="gb-comm-wider-world-media">
                  <div className="gb-comm-wider-world-frame">
                    <img
                      src="/images/scene-08-centre-community-hd.jpg"
                      alt="Students and mentors participating in community gardening at GenBright"
                      className="gb-comm-wider-world-img"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 07: LEARNING ACROSS AGES AND GENERATIONS (STAGGERED DIAGONAL)
            =================================================================== */}
        <section id="section-07" className="gb-comm-section gb-comm-section--white gb-comm-mixed-age-section" aria-label="Learning across ages and generations">
          <div className="gb-container">
            <div className="gb-comm-mixed-age-card">
              <div className="gb-comm-stagger-grid">
                {/* Left Column: Top Photo + Bottom Copy */}
                <div className="gb-comm-stagger-col gb-comm-stagger-col--left">
                  <div className="gb-comm-stagger-frame">
                    <img
                      src="/images/handson-students-courtyard.jpg"
                      alt="Students and mentors collaborating across age groups on campus courtyard"
                      className="gb-comm-stagger-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="gb-comm-stagger-copy gb-comm-stagger-copy--bottom">
                    <p className="gb-comm-stagger-text">
                      An older child discovers the patience required to explain an idea. A younger child finds courage in asking for help.
                    </p>
                  </div>
                </div>

                {/* Right Column: Top Quote/Content + Bottom Photo */}
                <div className="gb-comm-stagger-col gb-comm-stagger-col--right">
                  <div className="gb-comm-stagger-copy gb-comm-stagger-copy--top">
                    <div className="gb-comm-pill-header">
                      <span className="gb-comm-pill gb-comm-pill--green">07 / Learning across ages and generations</span>
                    </div>

                    <h2 className="gb-comm-stagger-quote">
                      “The world becomes more interesting when children are encouraged to explore it together.”
                    </h2>

                    <p className="gb-comm-stagger-lead">
                      Through Fellow Mixed-Age Learning, thoughtful collaboration across ages can encourage communication, empathy and responsibility.
                    </p>
                  </div>

                  <div className="gb-comm-stagger-frame">
                    <img
                      src="/images/scene-08-centre-mixed-age-hd.jpg"
                      alt="Mixed-age learning and peer mentoring in action at GenBright"
                      className="gb-comm-stagger-img"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 08: THE WIDER LEARNING COMMUNITY (ARCHITECTURAL ARCH)
            =================================================================== */}
        <section id="section-08" className="gb-comm-section gb-comm-section--cream gb-comm-wider-comm-section" aria-label="The wider learning community">
          <div className="gb-container">
            <div className="gb-comm-wider-comm-card">
              <div className="gb-comm-wider-comm-grid">
                {/* Left Column: Content, Info Block, Action */}
                <div className="gb-comm-wider-comm-content">
                  <div className="gb-comm-pill-header">
                    <span className="gb-comm-pill gb-comm-pill--gold">08 / The wider learning community</span>
                  </div>

                  <h2 className="gb-comm-wider-comm-title">
                    Connecting learning with the wider world
                  </h2>

                  <p className="gb-comm-wider-comm-text">
                    An artist, engineer, scientist, farmer or professional can help children see how knowledge works beyond the classroom. Our Forge Industry Connect and Fly College Connect Centres are designed to build meaningful connections between learning and the wider world.
                  </p>

                  <p className="gb-comm-wider-comm-text">
                    We want children to discover how ideas become products, how disciplines work together and how interests today may open possibilities tomorrow.
                  </p>

                  {/* Connect Highlights Block */}
                  <div className="gb-comm-wider-comm-contact">
                    <div className="gb-comm-wider-comm-icon-box" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                      </svg>
                    </div>
                    <div className="gb-comm-wider-comm-contact-meta">
                      <span className="gb-comm-wider-comm-contact-title">Forge & Fly Connect Centres</span>
                      <span className="gb-comm-wider-comm-contact-subtitle">Industry & College Pathways</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="gb-comm-wider-comm-action">
                    <button
                      type="button"
                      className="gb-comm-wider-comm-btn"
                      onClick={() => onOpenModal('admissions')}
                    >
                      <span>From curiosity to possibility</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>

                {/* Right Column: Signature Architectural Arch Frame */}
                <div className="gb-comm-wider-comm-media">
                  <div className="gb-comm-wider-comm-arch-frame">
                    <img
                      src="/images/scene-08-centre-industry-hd.jpg"
                      alt="Industry connect and hands-on professional learning experiences in the wider community"
                      className="gb-comm-wider-comm-img"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTIONS 09 & 10: PEOPLE & COMMUNITY GROWS WITH EVERY FAMILY
            =================================================================== */}
        {/* ===================================================================
            SECTION 09: THE PEOPLE WHO MAKE THE COMMUNITY
            =================================================================== */}
        <section id="section-09" className="gb-comm-section gb-comm-section--white gb-comm-row-section gb-comm-people-section" aria-label="The people who make the community">
          <div className="gb-container">
            <div className="gb-comm-row-card gb-comm-row-card--09">
              <div className="gb-comm-people-card">
                <div className="gb-comm-people-card__content">
                  <div className="gb-comm-pill-header">
                    <span className="gb-comm-pill gb-comm-pill--green">09 / The people who make the community</span>
                  </div>
                  <h3 className="gb-comm-portfolio-subheading">The people who make the community</h3>
                  <p className="gb-comm-text">
                    A school’s culture lives in its people: a mentor who remembers a favourite story, an administrator who helps a family, a coach who encourages a child, a support team member who prepares a space, or a parent who volunteers an idea.
                  </p>
                  <p className="gb-comm-text">
                    At GenBright, we value the contributions of educators, families, staff and partners who shape our learning environment. Respect, kindness and collaboration should be visible in everyday interactions.
                  </p>
                  <div className="gb-comm-badge-motto">Find your place at GenBright</div>
                </div>
                <div className="gb-comm-people-card__media">
                  <img
                    src="/images/scene-13-educator-community.jpg"
                    alt="The inspiring educators and mentors of the GenBright community"
                    className="gb-comm-duo-img"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 10: THE COMMUNITY GROWS WITH EVERY FAMILY (TRIPTYCH FLANKED)
            =================================================================== */}
        <section id="section-10" className="gb-comm-section gb-comm-section--cream gb-comm-family-section" aria-label="The community grows with every family">
          <div className="gb-container">
            <div className="gb-comm-family-wrap">
              {/* Left Flanking Photo Frame */}
              <div className="gb-comm-family-flank gb-comm-family-flank--left">
                <img
                  src="/images/community-mentors-collaboration.jpg"
                  alt="Educators, mentors and families connecting together in GenBright community"
                  className="gb-comm-family-flank-img"
                  loading="lazy"
                />
              </div>

              {/* Center Editorial Card */}
              <div className="gb-comm-family-center-card">
                <div className="gb-comm-pill-header">
                  <span className="gb-comm-pill gb-comm-pill--gold">10 / The community grows with every family</span>
                </div>

                <h2 className="gb-comm-family-title">
                  A place that once felt new begins to feel like part of your family’s story.
                </h2>

                <div className="gb-comm-family-divider" aria-hidden="true" />

                <p className="gb-comm-family-kicker">
                  One day, the faces become familiar.
                </p>

                <p className="gb-comm-family-text">
                  You know the parent waiting beside you at pickup. Your child knows where to find their favourite mentor. The school garden has grown. The children have grown. The friendships have deepened.
                </p>

                <p className="gb-comm-family-text">
                  We hope the GenBright Community becomes more than a collection of people who share a school: a community connected by curiosity, care and the belief that every child has something wonderful to contribute.
                </p>

                <div className="gb-comm-family-brand-motto">
                  <strong>GENBRIGHT WORLD SCHOOL</strong> — Growing brighter, together.
                </div>
              </div>

              {/* Right Flanking Photo Frame */}
              <div className="gb-comm-family-flank gb-comm-family-flank--right">
                <img
                  src="/images/growth-memories-pavilion.jpg"
                  alt="GenBright campus courtyard and open learning pavilion where community gathers"
                  className="gb-comm-family-flank-img"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION: COMMUNITY CONNECTION / GET IN TOUCH (ENQUIRY FORM)
            =================================================================== */}
        <section className="gb-comm-section gb-comm-section--white gb-comm-touch-section" aria-label="Community Connection and Enquiry">
          <div className="gb-container">
            <div className="gb-comm-touch-wrap">
              {/* Left Column: Campus View & Contact Details */}
              <div className="gb-comm-touch-info">
                <div className="gb-comm-touch-pill">Community Connection</div>
                <h2 className="gb-comm-touch-title">Get in Touch</h2>
                <p className="gb-comm-touch-subtitle">
                  For partnerships, enquiries or to learn more about the GenBright community.
                </p>

                <div className="gb-comm-touch-links">
                  <a href="mailto:admissions@genbright.in" className="gb-comm-touch-link">
                    <span className="gb-comm-touch-link__icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <span>admissions@genbright.in</span>
                  </a>

                  <a href="https://www.genbright.in" target="_blank" rel="noopener noreferrer" className="gb-comm-touch-link">
                    <span className="gb-comm-touch-link__icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </span>
                    <span>www.genbright.in</span>
                  </a>
                </div>

                <div className="gb-comm-touch-campus-photo">
                  <img
                    src="/images/gbws-campus-building.jpg"
                    alt="GenBright World School Campus main building"
                    className="gb-comm-campus-img"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Right Column: Enquiry Form Card */}
              <div className="gb-comm-touch-form-card">
                <form className="gb-comm-enquiry-form" onSubmit={handleSubmit}>
                  {formSubmitted ? (
                    <div className="gb-comm-form-success">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#286043" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      <h3>Thank you for reaching out!</h3>
                      <p>Our team has received your enquiry and will connect with you shortly.</p>
                    </div>
                  ) : (
                    <>
                      <div className="gb-comm-form-row">
                        <div className="gb-comm-form-group">
                          <label htmlFor="comm-name">Your Name *</label>
                          <input
                            type="text"
                            id="comm-name"
                            required
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>

                        <div className="gb-comm-form-group">
                          <label htmlFor="comm-email">Your Email *</label>
                          <input
                            type="email"
                            id="comm-email"
                            required
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="gb-comm-form-group">
                        <label htmlFor="comm-type">Select Enquiry Type *</label>
                        <select
                          id="comm-type"
                          value={formData.enquiryType}
                          onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        >
                          <option value="Parent Enquiry">Parent Enquiry</option>
                          <option value="The Parent Circle">The Parent Circle Enquiry</option>
                          <option value="Little Circle Preschool Partner">GenBright Little Circle (Preschools)</option>
                          <option value="Weekend Club Registration">The Weekend Club Enquiry</option>
                          <option value="Community Partnership">General Community Partnership</option>
                        </select>
                      </div>

                      <div className="gb-comm-form-group">
                        <label htmlFor="comm-msg">Message</label>
                        <textarea
                          id="comm-msg"
                          rows={3}
                          placeholder="Tell us about your child or partnership interest..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>

                      <button type="submit" className="gb-comm-form-submit">
                        <span>Submit Enquiry</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </>
                  )}
                </form>
              </div>
            </div>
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

export default CommunityPage
