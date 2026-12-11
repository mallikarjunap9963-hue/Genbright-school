import { useEffect, useRef } from 'react'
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

  useEffect(() => {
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

                <h1 className="gb-community-hero__title">
                  THE STORY OF{' '}
                  <span className="gb-community-hero__title-accent">BELONGING</span>
                </h1>

                {/* Subtitle Lead */}
                <div className="gb-community-hero__lead-wrap">
                  <p className="gb-community-hero__lead">
                    More than a school. A world we build together.
                  </p>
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
                        src="/images/news-events/classroom-gathering.webp"
                        alt="Families and educators gathered together in a GenBright classroom"
                        className="gb-comm-collage-img"
                        loading="lazy"
                      />
                    </div>
                    <div className="gb-comm-collage-img-box gb-comm-collage-img-box--primary">
                      <img
                        src="/images/scene-13-educator-mentoring-hd.jpg"
                        alt="GenBright parents and educators in collaborative partnership"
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
                      <span className="gb-comm-pill gb-comm-pill--green">The community at a glance</span>
                    </div>
                    <h2 className="gb-comm-collage-title">
                      <span className="gb-comm-title-dark">Parents are partners, </span>
                      <span className="gb-comm-title-accent">not spectators</span>
                    </h2>
                    <p className="gb-comm-text gb-comm-collage-lead">
                      Nobody knows your child quite like you do. You know the stories behind their smiles, the questions they ask at bedtime, their small victories, worries and emerging dreams.
                    </p>
                    <p className="gb-comm-text">
                      Through our Fix Parent Partnership Centre, GenBright seeks to build meaningful relationships between families and educators. We value conversations that help us understand each child more fully, celebrate progress, discuss challenges and work together when children need support.
                    </p>
                  </div>

                  {/* Content-Related Partnership Icons */}
                  <div className="gb-comm-pillars-wrapper">
                    <div className="gb-comm-collage-pillars">
                      {/* 1. Understand - Teal */}
                      <div className="gb-comm-collage-pillar-step">
                        <div className="gb-comm-pillar-badge gb-comm-pillar-badge--teal" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                          </svg>
                        </div>
                        <span className="gb-comm-pillar-name">Understand</span>
                      </div>

                      <div className="gb-comm-pillar-arrow" aria-hidden="true">
                        <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 6h20M16 1.5l5 4.5-5 4.5" />
                        </svg>
                      </div>

                      {/* 2. Celebrate Progress - Yellow / Gold */}
                      <div className="gb-comm-collage-pillar-step">
                        <div className="gb-comm-pillar-badge gb-comm-pillar-badge--yellow" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                        </div>
                        <span className="gb-comm-pillar-name">Celebrate</span>
                      </div>

                      <div className="gb-comm-pillar-arrow" aria-hidden="true">
                        <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 6h20M16 1.5l5 4.5-5 4.5" />
                        </svg>
                      </div>

                      {/* 3. Discuss Challenges - Blue */}
                      <div className="gb-comm-collage-pillar-step">
                        <div className="gb-comm-pillar-badge gb-comm-pillar-badge--blue" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          </svg>
                        </div>
                        <span className="gb-comm-pillar-name">Discuss</span>
                      </div>

                      <div className="gb-comm-pillar-arrow" aria-hidden="true">
                        <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 6h20M16 1.5l5 4.5-5 4.5" />
                        </svg>
                      </div>

                      {/* 4. Work Together - Coral */}
                      <div className="gb-comm-collage-pillar-step">
                        <div className="gb-comm-pillar-badge gb-comm-pillar-badge--coral" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                        </div>
                        <span className="gb-comm-pillar-name">Work Together</span>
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
        <section id="section-02" className="gb-comm-section gb-comm-row-section gb-comm-parent-circle-section" aria-label="The Parent Circle">
          <div className="gb-container">
            <div className="gb-comm-row-card gb-comm-row-card--02">
              {/* Centered Editorial Header (Services We Offer style) */}
              <div className="gb-comm-circle-header">
                <div className="gb-comm-pill-header">
                  <span className="gb-comm-pill gb-comm-pill--gold">Four pillars of parent partnership</span>
                </div>
                <h2 className="gb-comm-circle-title">
                  <span className="gb-comm-title-dark">The </span>
                  <span className="gb-comm-title-accent">Parent Circle</span>
                </h2>
                <p className="gb-comm-circle-subtitle">
                  What if a parent meeting felt more like a discovery? Imagine entering your child’s learning world through experiences rather than a report card: a science activity, a mathematical challenge, a creative task, or a moment of movement and reflection.
                </p>
                <p className="gb-comm-circle-lead">
                  The GenBright Parent Circle is conceived as a space for connection, conversation and shared discovery. Through interactive experiences and dialogue, families gain a deeper understanding of what happens at school.
                </p>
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
                  </div>
                  <div className="gb-comm-circle-card-meta">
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
                  </div>
                  <div className="gb-comm-circle-card-meta">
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
                  </div>
                  <div className="gb-comm-circle-card-meta">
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
                  </div>
                  <div className="gb-comm-circle-card-meta">
                    <div className="gb-comm-circle-outline-btn">
                      Movement & Reflection
                    </div>
                  </div>
                </div>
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
