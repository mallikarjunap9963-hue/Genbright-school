import { useEffect, useRef, useState } from 'react'
import { ACADEMIC_ROLES, NON_ACADEMIC_ROLES } from './CareersSection'
import {
  CommunityMemberModal,
  MentorsSection,
  ParentCircleSection,
  ParentsPartnershipSection,
  SupportiveTeamSection,
  type MentorMember,
} from './CommunitySections'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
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

const FEATURED_CAREERS = [
  ACADEMIC_ROLES[0],
  ACADEMIC_ROLES[1],
  ACADEMIC_ROLES[2],
  NON_ACADEMIC_ROLES[0],
]

function renderCareerIcon(idx: number) {
  switch (idx) {
    case 0:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </svg>
      )
    case 1:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
      )
    case 2:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      )
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      )
  }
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
  const [selectedMember, setSelectedMember] = useState<MentorMember | null>(null)

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [])

  useEffect(() => {
    if (!selectedMember) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedMember(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedMember])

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
            <HeroBreadcrumb currentLabel="Community" onBackHome={onBackHome} />
          </div>
        </section>

        {/* SECTION 01: PARENTS ARE PARTNERS, NOT SPECTATORS */}
        <ParentsPartnershipSection
          id="section-01"
          ctaHref="/parents"
          ctaLabel="Explore Parents"
        />

        {/* SECTION 02: THE PARENT CIRCLE */}
        <ParentCircleSection
          id="section-02"
          ctaHref="/parents#parent-circle"
          ctaLabel="Explore Parent Circle"
        />

        {/* SECTION 03: MENTORS */}
        <MentorsSection
          id="mentors"
          onSelectMember={setSelectedMember}
          ctaHref="/mentors"
          ctaLabel="Explore Mentors"
        />

        {/* SECTION 04: SUPPORTIVE TEAM */}
        <SupportiveTeamSection
          id="supportive-team"
          onSelectMember={setSelectedMember}
          ctaHref="/support-teams"
          ctaLabel="Explore Support Teams"
        />

        {/* ===================================================================
            SECTION 05: CAREERS AT GENBRIGHT (EXPLORE CURRENT OPPORTUNITIES)
            =================================================================== */}
        <section
          id="community-careers"
          className="gb-comm-section gb-comm-section--white gb-comm-careers-section"
          aria-labelledby="gb-comm-careers-heading"
        >
          <div className="gb-container">
            <div className="gb-comm-row-card">
              <div className="gb-comm-circle-header gb-comm-careers-header">
                <div className="gb-comm-pill-header">
                  <span className="gb-comm-pill gb-comm-pill--gold">Careers at GenBright</span>
                </div>
                <h2 id="gb-comm-careers-heading" className="gb-comm-circle-title">
                  <span className="gb-comm-title-dark">EXPLORE CURRENT </span>
                  <span className="gb-comm-title-accent">OPPORTUNITIES</span>
                </h2>
                <p className="gb-comm-text gb-comm-careers-subtitle">
                  Ready to take the next step in your education career? Browse our current openings and discover opportunities in teaching, school leadership and campus operations at GenBright World School.
                </p>
              </div>

              <div className="gb-comm-careers-layout">
                {/* Left Column: Horizontal Opportunity Rows */}
                <div className="gb-comm-careers-list">
                  {FEATURED_CAREERS.map((role, idx) => (
                    <article key={role.id} className="gb-comm-career-row">
                      <div className="gb-comm-career-row__left">
                        <div className="gb-comm-career-row__icon" aria-hidden="true">
                          {renderCareerIcon(idx)}
                        </div>
                        <div className="gb-comm-career-row__info">
                          <h3 className="gb-comm-career-row__title">{role.title}</h3>
                          <p className="gb-comm-career-row__meta">
                            {role.subtitle} · Mokila, Hyderabad
                          </p>
                        </div>
                      </div>

                      <a href="/careers" className="gb-comm-career-row__apply">
                        <span>Apply Now</span>
                        <span aria-hidden="true">›</span>
                      </a>
                    </article>
                  ))}
                </div>

                {/* Right Column: Careers Campus Image */}
                <div className="gb-comm-career-media">
                  <img
                    src="/images/scene-12-community-educators-hd.jpg"
                    alt="GenBright World School educators and community collaborating on campus"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="gb-comm-careers-actions">
                <a href="/careers" className="gb-comm-careers-explore-btn">
                  <span>Explore Careers</span>
                  <span className="gb-comm-careers-explore-circle" aria-hidden="true">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7 M7 7h10v10" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Mentor / Supportive Team Description Popup Modal */}
      <CommunityMemberModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />

      {/* Site-wide Footer */}
      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}

export default CommunityPage
