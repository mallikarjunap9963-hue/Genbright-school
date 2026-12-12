import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ACADEMIC_ROLES, NON_ACADEMIC_ROLES } from './CareersSection'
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

interface MentorMember {
  id: string
  name: string
  role: string
  sectionTag: string
  image: string
  objectPosition: string
  description: string
  focusAreas: string[]
}

const COMMUNITY_MENTORS: MentorMember[] = [
  {
    id: 'mentor-saritha',
    name: 'SARITHA NARMETHA',
    role: 'HOA (HEAD OF ADMINISTRATION)',
    sectionTag: 'Our Mentors',
    image: '/images/scene-07-leader-04-hd.jpg',
    objectPosition: '50% 18%',
    description:
      'Oversees school administration, daily campus coordination, and parent-school communication at GenBright World School so families and mentors experience warm, seamless support every day.',
    focusAreas: [
      'School Administration & Campus Systems',
      'Parent Communication & Family Support',
      'Daily Operational Coordination',
    ],
  },
  {
    id: 'mentor-abinaya',
    name: 'ABINAYA P',
    role: 'LEAD MENTOR',
    sectionTag: 'Our Mentors',
    image: '/images/mentor-abinaya.png',
    objectPosition: '50% 15%',
    description:
      'Guides mentoring practices across learning spaces, supporting educators and learners in cultivating curiosity, whole-child growth, and thoughtful inquiry at GenBright World School.',
    focusAreas: [
      'Curriculum & Inquiry Mentoring',
      'Educator Guidance & Classroom Culture',
      'Whole-Child Progress & Reflection',
    ],
  },
  {
    id: 'mentor-neelima',
    name: 'Neelima Goel',
    role: 'Downtime Lead | AI Learning Lead',
    sectionTag: 'Our Mentors',
    image: '/images/mentor-neelima.png',
    objectPosition: '50% 15%',
    description:
      'Leads mindful downtime experiences and AI Learning initiatives at GenBright, balancing restorative reflection with responsible, future-ready exploration across learning stages.',
    focusAreas: [
      'Mindful Downtime & Student Wellbeing',
      'AI Learning Integration & Exploration',
      'Reflective Habits & Responsible Tech',
    ],
  },
]

const SUPPORTIVE_TEAM: MentorMember[] = [
  {
    id: 'support-operations',
    name: 'Campus & Safety Operations',
    role: 'Operations & Facility Support',
    sectionTag: 'Supportive Team',
    image: '/images/scene-07-leader-02-hd.jpg',
    objectPosition: '50% 18%',
    description:
      'Maintains safe, clean, and welcoming learning spaces across classrooms, outdoor play zones, and our seven-acre campus so learners thrive comfortably every day.',
    focusAreas: [
      'Campus Safety & Daily Readiness',
      'Classroom & Outdoor Facility Care',
      'Healthy Learning Environment Standards',
    ],
  },
  {
    id: 'support-classroom',
    name: 'Classroom & Learning Companion',
    role: 'Mentor Assistant & Student Care',
    sectionTag: 'Supportive Team',
    image: '/images/scene-07-leader-03-hd.jpg',
    objectPosition: '50% 15%',
    description:
      'Provides a steady, caring presence beside learners during everyday classroom routines, collaborative projects, and transitions across stages.',
    focusAreas: [
      'Daily Classroom Assistance',
      'Small-Group & Project Support',
      'Warm Transition & Routine Care',
    ],
  },
  {
    id: 'support-admin',
    name: 'Admissions & Parent Coordination',
    role: 'Administration & Family Care',
    sectionTag: 'Supportive Team',
    image: '/images/scene-07-leader-05-hd.jpg',
    objectPosition: '50% 18%',
    description:
      'Supports families through campus visits, admissions conversations, records coordination, and everyday school-home communication with clarity and warmth.',
    focusAreas: [
      'Family Enquiries & Campus Tours',
      'Admissions Records & Onboarding',
      'Parent Desk Coordination',
    ],
  },
  {
    id: 'support-wellbeing',
    name: 'Child Care & Activity Support',
    role: 'Daily Wellbeing & Guidance',
    sectionTag: 'Supportive Team',
    image: '/images/scene-13-educator-guidance-hd.jpg',
    objectPosition: '28% 20%',
    description:
      'Nurtures children during hands-on studio blocks, outdoor activity time, and shared campus routines with attentive care and encouragement.',
    focusAreas: [
      'Daily Child Wellbeing & Comfort',
      'Hands-On Activity Supervision',
      'Supportive Campus Routines',
    ],
  },
]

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
    window.scrollTo({ top: 0, behavior: 'instant' })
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

        {/* ===================================================================
            SECTION 03: MENTORS
            =================================================================== */}
        <section
          id="mentors"
          className="gb-comm-section gb-comm-section--white gb-comm-mentors-section"
          aria-labelledby="gb-comm-mentors-heading"
        >
          <div className="gb-container">
            <div className="gb-comm-row-card">
              <div className="gb-comm-circle-header gb-comm-mentors-header">
                <div className="gb-comm-pill-header">
                  <span className="gb-comm-pill gb-comm-pill--gold">Mentorship &amp; Guidance</span>
                </div>
                <h2 id="gb-comm-mentors-heading" className="gb-comm-circle-title">
                  <span className="gb-comm-title-dark">OUR </span>
                  <span className="gb-comm-title-accent">MENTORS</span>
                </h2>
              </div>

              <div className="gb-comm-mentors-grid">
                {COMMUNITY_MENTORS.map((mentor) => (
                  <button
                    key={mentor.id}
                    type="button"
                    className="gb-comm-mentor-card"
                    onClick={() => setSelectedMember(mentor)}
                    aria-label={`View profile and description of ${mentor.name}, ${mentor.role}`}
                  >
                    <div className="gb-comm-mentor-photo-wrap">
                      <img
                        src={mentor.image}
                        alt={`${mentor.name} — ${mentor.role}`}
                        className="gb-comm-mentor-photo"
                        style={{ objectPosition: mentor.objectPosition }}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <h3 className="gb-comm-mentor-name">{mentor.name}</h3>
                    <p className="gb-comm-mentor-role">{mentor.role}</p>
                    <span className="gb-comm-mentor-hint">View Profile →</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 04: SUPPORTIVE TEAM (4-CARD GRID)
            =================================================================== */}
        <section
          id="supportive-team"
          className="gb-comm-section gb-comm-section--cream gb-comm-support-section"
          aria-labelledby="gb-comm-support-heading"
        >
          <div className="gb-container">
            <div className="gb-comm-row-card">
              <div className="gb-comm-circle-header gb-comm-mentors-header">
                <div className="gb-comm-pill-header">
                  <span className="gb-comm-pill gb-comm-pill--gold">Everyday Campus Care</span>
                </div>
                <h2 id="gb-comm-support-heading" className="gb-comm-circle-title">
                  <span className="gb-comm-title-dark">SUPPORTIVE </span>
                  <span className="gb-comm-title-accent">TEAM</span>
                </h2>
              </div>

              <div className="gb-comm-support-grid">
                {SUPPORTIVE_TEAM.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    className="gb-comm-mentor-card"
                    onClick={() => setSelectedMember(member)}
                    aria-label={`View role and description of ${member.name}, ${member.role}`}
                  >
                    <div className="gb-comm-mentor-photo-wrap">
                      <img
                        src={member.image}
                        alt={`${member.name} — ${member.role}`}
                        className="gb-comm-mentor-photo"
                        style={{ objectPosition: member.objectPosition }}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <h3 className="gb-comm-mentor-name">{member.name}</h3>
                    <p className="gb-comm-mentor-role">{member.role}</p>
                    <span className="gb-comm-mentor-hint">View Details →</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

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

                  <div className="gb-comm-careers-explore-wrap">
                    <a href="/careers" className="gb-comm-careers-explore-btn">
                      <span>Explore More</span>
                      <span className="gb-comm-careers-explore-btn__arrow" aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>

                {/* Right Column: Spotlight Card */}
                <aside className="gb-comm-career-spotlight" aria-label="General career enquiries">
                  <div className="gb-comm-career-spotlight__icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>

                  <h3 className="gb-comm-career-spotlight__title">
                    Don&rsquo;t See the Right Role?
                  </h3>

                  <span className="gb-comm-career-spotlight__diamond" aria-hidden="true">◇</span>

                  <p className="gb-comm-career-spotlight__copy">
                    We&rsquo;re always looking for passionate educators, mentors and campus operations professionals. Submit your resume and we&rsquo;ll keep you in mind for future roles at GenBright.
                  </p>

                  <a href="/careers" className="gb-comm-career-spotlight__btn">
                    <span>Submit Your Resume</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </aside>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Mentor / Supportive Team Description Popup Modal */}
      {selectedMember &&
        createPortal(
          <div
            className="gb-comm-member-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gb-comm-member-modal-title"
            onClick={() => setSelectedMember(null)}
          >
            <div
              className="gb-comm-member-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="gb-comm-member-modal__close"
                onClick={() => setSelectedMember(null)}
                aria-label="Close member description"
              >
                ×
              </button>

              <div className="gb-comm-member-modal__header">
                <div className="gb-comm-member-modal__avatar">
                  <img
                    src={selectedMember.image}
                    alt={`${selectedMember.name} — ${selectedMember.role}`}
                    style={{ objectPosition: selectedMember.objectPosition }}
                  />
                </div>
                <div className="gb-comm-member-modal__heading">
                  <span className="gb-comm-member-modal__badge">
                    {selectedMember.sectionTag}
                  </span>
                  <h3 id="gb-comm-member-modal-title" className="gb-comm-member-modal__name">
                    {selectedMember.name}
                  </h3>
                  <p className="gb-comm-member-modal__role">{selectedMember.role}</p>
                </div>
              </div>

              <div className="gb-comm-member-modal__body">
                <p className="gb-comm-member-modal__desc">{selectedMember.description}</p>
                <div className="gb-comm-member-modal__focus">
                  <span className="gb-comm-member-modal__focus-label">Key Responsibilities</span>
                  <ul className="gb-comm-member-modal__list">
                    {selectedMember.focusAreas.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {/* Site-wide Footer */}
      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}

export default CommunityPage
