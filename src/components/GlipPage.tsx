import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './GlipPage.css'

type DimensionId = 'assessments' | 'adaptive' | 'ilg' | 'experiential' | 'mentorship'
type MySpaceFeatureId =
  | 'learning'
  | 'assessments'
  | 'goals'
  | 'progress'
  | 'interests'
  | 'portfolio'
  | 'reflections'
  | 'achievements'
type PillarId = 'think' | 'feel' | 'move' | 'pause'

interface GlipDimensionCard {
  num: string
  id: DimensionId
  title: string
  lead: string
  body: string
}

interface MySpaceFeatureItem {
  id: MySpaceFeatureId
  title: string
  description: string
}

interface PillarSummaryItem {
  id: PillarId
  label: string
  description: string
}

const UNDERSTAND_LEARNER_POINTS = [
  'What a child already knows.',
  'How a child learns best.',
  'When learning gaps exist.',
  'Where a child demonstrates advanced abilities.',
  'What inspires curiosity and motivation.',
  'What the next meaningful learning opportunity could be.',
] as const

const FIVE_GLIP_DIMENSIONS: readonly GlipDimensionCard[] = [
  {
    num: '01',
    id: 'assessments',
    title: 'Intelligent Assessments',
    lead: 'Understand before we teach.',
    body: 'Diagnostic, formative, adaptive and experiential assessments help us identify individual strengths, misconceptions and learning readiness across subjects.',
  },
  {
    num: '02',
    id: 'adaptive',
    title: 'Adaptive Learning',
    lead: 'The learning adapts to the child.',
    body: 'Personalised learning pathways allow children to revisit foundational concepts, strengthen their understanding or explore advanced concepts without being restricted by their grade level.',
  },
  {
    num: '03',
    id: 'ilg',
    title: 'Individual Learning Goals (ILG)',
    lead: 'A roadmap unique to every learner.',
    body: 'Every child works towards meaningful individual goals that evolve through continuous observation, assessment and reflection.',
  },
  {
    num: '04',
    id: 'experiential',
    title: 'Experiential & Experimental Learning',
    lead: 'From knowing to doing.',
    body: 'Knowledge moves beyond the screen and textbook into laboratories, farms, studios, sporting arenas, maker spaces, real-world projects and community experiences.',
  },
  {
    num: '05',
    id: 'mentorship',
    title: 'Human Mentorship',
    lead: 'Technology informs. Mentors understand.',
    body: 'Learning intelligence supports our mentors in making informed educational decisions while preserving the human connection at the heart of education.',
  },
] as const

const MYSPACE_FEATURES: readonly MySpaceFeatureItem[] = [
  {
    id: 'learning',
    title: 'My Learning',
    description:
      'Explore subject-wise learning pathways across mathematics, science, languages, humanities, computing, AI and beyond.',
  },
  {
    id: 'assessments',
    title: 'My Assessments',
    description:
      'Understand learning readiness, concept mastery, areas for improvement and opportunities for advanced learning.',
  },
  {
    id: 'goals',
    title: 'My Goals',
    description:
      'Set, monitor and reflect on Individual Learning Goals with the guidance of mentors.',
  },
  {
    id: 'progress',
    title: 'My Progress',
    description:
      'Visualise personal growth over time, celebrating progress against one’s own learning journey rather than comparisons with others.',
  },
  {
    id: 'interests',
    title: 'My Interests',
    description:
      'Discover passions and pursue individual interests through personalised projects, challenges and enrichment opportunities.',
  },
  {
    id: 'portfolio',
    title: 'My Portfolio',
    description:
      'Document experiments, artwork, inventions, research, sporting achievements, entrepreneurial experiences and real-world learning.',
  },
  {
    id: 'reflections',
    title: 'My Reflections',
    description:
      'Develop self-awareness through learning journals, personal reflections and meaningful conversations with mentors.',
  },
  {
    id: 'achievements',
    title: 'My Achievements',
    description:
      'Celebrate milestones that recognise effort, perseverance, creativity, skill development and personal growth.',
  },
] as const

const FOUR_PILLARS: readonly PillarSummaryItem[] = [
  {
    id: 'think',
    label: 'Think',
    description: 'Develop knowledge, curiosity, critical thinking and creativity.',
  },
  {
    id: 'feel',
    label: 'Feel',
    description: 'Build empathy, emotional intelligence and meaningful relationships.',
  },
  {
    id: 'move',
    label: 'Move',
    description: 'Strengthen physical literacy, sporting abilities and active living.',
  },
  {
    id: 'pause',
    label: 'Pause',
    description: 'Cultivate reflection, mindfulness and self-awareness.',
  },
] as const

const DASHBOARD_STATS = [
  { id: 'learning', label: 'My Learning', value: '8 Subjects' },
  { id: 'assessments', label: 'My Assessments', value: '92%' },
  { id: 'goals', label: 'My Goals', value: '3 Active' },
  { id: 'achievements', label: 'My Achievements', value: '12 Badges' },
] as const

const DASHBOARD_PROJECTS = [
  { src: '/images/scene-09-motion-paper-globe-hd.jpg', alt: 'Sample student earth inquiry project' },
  { src: '/images/scene-08-centre-ai-hd.jpg', alt: 'Sample student robotics and AI exploration' },
  { src: '/images/scene-08-centre-art-hd.jpg', alt: 'Sample student creative art portfolio work' },
] as const

const CEILINGS_LINES = [
  'Not every child needs the same lesson.',
  'Not every child needs the same amount of time.',
  'Not every child needs the same measure of success.',
  'But every child deserves an education that recognises their individuality.',
] as const

function DimensionIcon({ id }: { id: DimensionId }) {
  switch (id) {
    case 'assessments':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="2.5" />
          <path d="M9 3.5h6" />
          <path d="m9 11 2 2 4-4" />
          <path d="M9 16h6" />
        </svg>
      )
    case 'adaptive':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M2 20h20" />
          <path d="M9 10h6" />
          <path d="m12 7 3 3-3 3" />
        </svg>
      )
    case 'ilg':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <path d="M16 8 21 3" />
        </svg>
      )
    case 'experiential':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 2v6.5L5 17a3 3 0 0 0 2.6 4.5h8.8A3 3 0 0 0 19 17l-5-8.5V2" />
          <path d="M8.5 2h7" />
          <path d="M7.5 15h9" />
        </svg>
      )
    case 'mentorship':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9" cy="8" r="3.2" />
          <circle cx="16.5" cy="9.5" r="2.5" />
          <path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
          <path d="M14.5 19.5c0-2.1 1.6-3.6 3.8-3.6 1.5 0 2.7.7 3.2 1.8" />
        </svg>
      )
  }
}

function MySpaceFeatureIcon({ id }: { id: MySpaceFeatureId }) {
  switch (id) {
    case 'learning':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z" />
          <path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z" />
        </svg>
      )
    case 'assessments':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="m9 11 2 2 4-4" />
          <path d="M9 16h6" />
        </svg>
      )
    case 'goals':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4.5" />
          <path d="m14.5 9.5 6-6" />
        </svg>
      )
    case 'progress':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 20V14" />
          <path d="M10 20V10" />
          <path d="M16 20V6" />
          <path d="M21 20H3" />
        </svg>
      )
    case 'interests':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2.5 14.9 8.4 21.5 9.3 16.7 13.9 17.9 20.5 12 17.3 6.1 20.5 7.3 13.9 2.5 9.3 9.1 8.4 12 2.5" />
        </svg>
      )
    case 'portfolio':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="7" width="18" height="13" rx="2.5" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 13h18" />
        </svg>
      )
    case 'reflections':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
        </svg>
      )
    case 'achievements':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 4h12v5a6 6 0 0 1-12 0V4Z" />
          <path d="M6 6H3.5a1.5 1.5 0 0 0 0 3H6" />
          <path d="M18 6h2.5a1.5 1.5 0 0 1 0 3H18" />
          <path d="M12 15v5" />
          <path d="M8 20h8" />
        </svg>
      )
  }
}

function PillarIcon({ id }: { id: PillarId }) {
  switch (id) {
    case 'think':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18h6" />
          <path d="M10 21h4" />
          <path d="M12 3a6.5 6.5 0 0 0-4.2 11.4c.7.6 1.2 1.5 1.2 2.6h6c0-1.1.5-2 1.2-2.6A6.5 6.5 0 0 0 12 3Z" />
        </svg>
      )
    case 'feel':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 21s-7.2-4.6-9.4-8.8C.9 8.9 2.7 4.8 6.7 4.3c2.2-.3 4.1.9 5.3 2.7 1.2-1.8 3.1-3 5.3-2.7 4 .5 5.8 4.6 4.1 7.9C19.2 16.4 12 21 12 21Z" />
        </svg>
      )
    case 'move':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="14" cy="4.5" r="2" />
          <path d="m7 19 4-4 3.5 2L19 15" />
          <path d="m8.5 12 3.5-3 3 2 3.5-2" />
          <path d="m12 11-1 5" />
        </svg>
      )
    case 'pause':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 4c2.1 2.9 3.1 5.6 3.1 8.1 0 2.7-1.4 5-3.1 6.4-1.7-1.4-3.1-3.7-3.1-6.4C8.9 9.6 9.9 6.9 12 4Z" />
          <path d="M5.2 9.5c2.9 1.2 4.8 3.1 5.5 5.4.6 1.9 0 3.7-.9 4.7-2.6-.3-4.9-2-5.7-4.5-.6-1.9-.2-3.9 1.1-5.6Z" opacity="0.82" />
          <path d="M18.8 9.5c-2.9 1.2-4.8 3.1-5.5 5.4-.6 1.9 0 3.7.9 4.7 2.6-.3 4.9-2 5.7-4.5.6-1.9.2-3.9-1.1-5.6Z" opacity="0.82" />
        </svg>
      )
  }
}

function renderTwoToneTitle(title: string) {
  const periodIdx = title.indexOf('. ')
  if (periodIdx !== -1 && periodIdx + 2 < title.length) {
    return (
      <>
        <span className="gb-glipp-title-black">{title.slice(0, periodIdx + 1)}</span>{' '}
        <span className="gb-glipp-title-yellow">{title.slice(periodIdx + 2)}</span>
      </>
    )
  }

  const words = title.trim().split(/\s+/)
  if (words.length <= 1) {
    return <span className="gb-glipp-title-black">{title}</span>
  }
  const splitIdx = Math.ceil(words.length / 2)
  return (
    <>
      <span className="gb-glipp-title-black">{words.slice(0, splitIdx).join(' ')}</span>{' '}
      <span className="gb-glipp-title-yellow">{words.slice(splitIdx).join(' ')}</span>
    </>
  )
}

interface GlipPageProps {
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

export function GlipPage({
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
}: GlipPageProps) {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <div className="gb-glip-page">
      <Header
        activeScene="glip"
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

      <main className="gb-glip-main">
        {/* HERO SECTION */}
        <section className="gb-learn-hero gb-glipp-banner-hero" aria-labelledby="gb-glipp-hero-title">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                <div className="gb-learn-hero__kicker-pill-wrap">
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                  <span className="gb-learn-hero__kicker-pill">01 / OUR APPROACH · GLIP</span>
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                </div>

                <h1 id="gb-glipp-hero-title" className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">GenBright Learning</span>
                  <span className="gb-learn-hero__title-accent">Intelligence Programme</span>
                </h1>

                <div className="gb-learn-hero__lead-wrap">
                  <p className="gb-learn-hero__lead">
                    Beyond grade levels. Beyond conventional classrooms. Beyond one-size-fits-all learning.
                  </p>
                </div>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel="GLIP"
              parentItem={{ label: 'Learning', href: '/learning' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        {/* 01 / OUR APPROACH — GLIP OVERVIEW */}
        <section className="gb-glipp-hero" aria-labelledby="gb-glipp-overview-title">
          <div className="gb-container">
            <div className="gb-glipp-hero__grid">
              <div className="gb-glipp-hero__copy">
                <h2 id="gb-glipp-overview-title" className="gb-glipp-hero__title">
                  {renderTwoToneTitle('GenBright Learning Intelligence Programme')}
                </h2>

                <p className="gb-glipp-hero__lead">
                  Beyond grade levels. Beyond conventional classrooms. Beyond one-size-fits-all learning.
                </p>

                <div className="gb-glipp-hero__paragraphs">
                  <p>
                    Every child learns differently. Their pace, curiosity, strengths, interests and aspirations
                    are uniquely their own. Why should their learning journey be any different?
                  </p>
                  <p>
                    The GenBright Learning Intelligence Programme (GLIP) is our approach to personalised education,
                    bringing together adaptive learning, intelligent assessments, experiential learning and human
                    mentorship to create an individual learning pathway for every child.
                  </p>
                  <p>
                    At GenBright, we do not expect every child to arrive at the same destination at the same time.
                    We believe in understanding where each child is, recognising their potential and creating
                    opportunities for them to move forward with confidence.
                  </p>
                </div>
              </div>

              {/* Branching Learning-Path Visual */}
              <div className="gb-glipp-hero__visual">
                <svg className="gb-glipp-hero__branch-svg" viewBox="0 0 540 460" fill="none" aria-hidden="true">
                  {/* Primary hand-drawn looping dashed path */}
                  <path
                    d="M95 395 C42 335, 36 270, 52 222 C66 178, 92 142, 118 118 C156 84, 198 62, 268 38 C326 18, 360 72, 405 58 C446 46, 476 34, 502 28"
                    stroke="#264653"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeDasharray="6 6"
                  />
                  {/* Secondary woven dashed wave across the top arc */}
                  <path
                    d="M112 128 C162 152, 208 110, 268 78 C322 50, 355 24, 405 56 C446 82, 476 74, 500 54"
                    stroke="#358da2"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeDasharray="5 6"
                    opacity="0.82"
                  />
                </svg>

                {/* Collaboration / Hands-on Circle */}
                <span className="gb-glipp-node gb-glipp-node--collab" aria-hidden="true">
                  <svg viewBox="0 0 40 40" fill="none">
                    <path d="M9 27c2.5-5.5 19.5-5.5 22 0" fill="#a7f3d0" />
                    <circle cx="20" cy="13.5" r="4.2" fill="#fde68a" stroke="#0d2b45" strokeWidth="2.2" />
                    <circle cx="11.5" cy="18.5" r="3" fill="#ffffff" stroke="#0d2b45" strokeWidth="2" />
                    <circle cx="28.5" cy="18.5" r="3" fill="#ffffff" stroke="#0d2b45" strokeWidth="2" />
                    <path d="M13 26.5c0-3.6 3.1-5.8 7-5.8s7 2.2 7 5.8" fill="#ffffff" stroke="#0d2b45" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M8 29h24" stroke="#0d2b45" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M12 29l2 4h12l2-4" fill="#34d399" stroke="#0d2b45" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                </span>

                {/* Open Book Circle */}
                <span className="gb-glipp-node gb-glipp-node--book" aria-hidden="true">
                  <svg viewBox="0 0 40 40" fill="none">
                    <rect x="6.5" y="10" width="27" height="20" rx="2.5" fill="#ffc548" stroke="#0d2b45" strokeWidth="2.2" />
                    <path d="M8.5 11.5h8.5c1.7 0 3 1.3 3 3v14c0-1.1-1-2-2.2-2H8.5v-15Z" fill="#ffffff" stroke="#0d2b45" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M31.5 11.5H23c-1.7 0-3 1.3-3 3v14c0-1.1 1-2 2.2-2h9.3v-15Z" fill="#fffbeb" stroke="#0d2b45" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M11.5 16h5M11.5 19.5h5M11.5 23h4M23.5 16h5M23.5 19.5h5M23.5 23h4" stroke="#0d2b45" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>

                {/* Science Flask Circle */}
                <span className="gb-glipp-node gb-glipp-node--lab" aria-hidden="true">
                  <svg viewBox="0 0 40 40" fill="none">
                    <path d="M16 7.5h8" stroke="#0d2b45" strokeWidth="2.4" strokeLinecap="round" />
                    <path
                      d="M17 8v7.5l-7.2 12.2a2.6 2.6 0 0 0 2.25 3.9h15.9a2.6 2.6 0 0 0 2.25-3.9L23 15.5V8"
                      fill="#ffffff"
                      stroke="#0d2b45"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12.2 23.5h15.6l2.4 4.1a1.9 1.9 0 0 1-1.65 2.85H11.45a1.9 1.9 0 0 1-1.65-2.85l2.4-4.1Z"
                      fill="#0ea5e9"
                      stroke="#0d2b45"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <circle cx="17.5" cy="26.8" r="1.3" fill="#bae6fd" />
                    <circle cx="22.5" cy="25.5" r="1" fill="#bae6fd" />
                    <circle cx="20" cy="20.2" r="1.2" fill="#38bdf8" />
                  </svg>
                </span>

                {/* Colourful Flying Rocket (Free-floating on top-right curve) */}
                <span className="gb-glipp-node gb-glipp-node--rocket" aria-hidden="true">
                  <svg viewBox="0 0 48 48" fill="none">
                    {/* Exhaust flame */}
                    <path
                      d="M15.5 32.5c-4.5 1.2-7.5 4.2-8.5 8.5 4.3-1 7.3-4 8.5-8.5Z"
                      fill="#ffc548"
                      stroke="#0d2b45"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14.5 33.5c-2.5.8-4.2 2.4-4.8 4.8 2.4-.6 4-2.3 4.8-4.8Z"
                      fill="#f97316"
                    />
                    {/* Side fins */}
                    <path d="M18 22l-6.5 1.5 4.2 5.8" fill="#64748b" stroke="#0d2b45" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M26 30l-1.5 6.5-5.8-4.2" fill="#64748b" stroke="#0d2b45" strokeWidth="2" strokeLinejoin="round" />
                    {/* Rocket body */}
                    <path
                      d="M17.5 30.5c-1.8-4.2.5-11 6.5-17 4.5-4.5 10.5-6.8 16.5-6 0 6-2.3 12-6.8 16.5-6 6-12.8 8.3-16.2 6.5Z"
                      fill="#e76f51"
                      stroke="#0d2b45"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    {/* Nose & stripe */}
                    <path d="M29.5 10.2c3.5-2.1 7.2-3.1 11-2.7-.4 3.8-1.4 7.5-3.5 11-2.5-3.2-4.3-5.8-7.5-8.3Z" fill="#f4a261" stroke="#0d2b45" strokeWidth="2" strokeLinejoin="round" />
                    {/* Porthole window */}
                    <circle cx="27.5" cy="20.5" r="3.8" fill="#93c5fd" stroke="#0d2b45" strokeWidth="2.1" />
                  </svg>
                </span>

                {/* Soccer / Sports Ball Circle */}
                <span className="gb-glipp-node gb-glipp-node--sport" aria-hidden="true">
                  <svg viewBox="0 0 40 40" fill="none">
                    <circle cx="20" cy="20" r="12.5" fill="#ffffff" stroke="#0d2b45" strokeWidth="2.2" />
                    <polygon points="20,14.2 25.4,18.2 23.3,24.6 16.7,24.6 14.6,18.2" fill="#0d2b45" />
                    <path d="M20 14.2V7.8M25.4 18.2l6.1-2M23.3 24.6l3.8 5.2M16.7 24.6l-3.8 5.2M14.6 18.2l-6.1-2" stroke="#0d2b45" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M16.5 8.2L20 10l3.5-1.8M31.5 14l-1.2 3 2.1 2.2M8.5 14l1.2 3-2.1 2.2" stroke="#0d2b45" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>

                {/* Golden Trophy Circle */}
                <span className="gb-glipp-node gb-glipp-node--trophy" aria-hidden="true">
                  <svg viewBox="0 0 40 40" fill="none">
                    <path
                      d="M12.5 11.5H8.8a2.2 2.2 0 0 0-2.2 2.2c0 3.3 2.1 5.6 5.9 6.1"
                      stroke="#0d2b45"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                    <path
                      d="M27.5 11.5h3.7a2.2 2.2 0 0 1 2.2 2.2c0 3.3-2.1 5.6-5.9 6.1"
                      stroke="#0d2b45"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12.5 9.5h15v7.5a7.5 7.5 0 0 1-15 0V9.5Z"
                      fill="#ffc548"
                      stroke="#0d2b45"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                    <path d="M20 24.5v5.2" stroke="#0d2b45" strokeWidth="2.4" strokeLinecap="round" />
                    <rect x="14" y="29.5" width="12" height="3.2" rx="1.2" fill="#e5a00d" stroke="#0d2b45" strokeWidth="2" />
                    <path d="M16.5 13.5v4.5" stroke="#fffbeb" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>

                <div className="gb-glipp-hero__photo-wrap">
                  <img
                    className="gb-glipp-hero__photo"
                    src="/images/scene-03-learner-reading-hd.jpg"
                    alt="GenBright learner exploring an individualised learning pathway"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTELLIGENCE THAT UNDERSTANDS THE LEARNER */}
        <section id="intelligence-learner" className="gb-glipp-understand" aria-labelledby="gb-glipp-understand-title">
          <div className="gb-container">
            <div className="gb-glipp-understand__grid">
              <div className="gb-glipp-understand__media">
                <img
                  className="gb-glipp-understand__img"
                  src="/images/scene-13-educator-guidance-hd.jpg"
                  alt="GenBright mentor guiding a student with thoughtful observation"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="gb-glipp-understand__body">
                <h2 id="gb-glipp-understand-title" className="gb-glipp-section-heading">
                  {renderTwoToneTitle('Intelligence that understands the learner')}
                </h2>
                <p className="gb-glipp-understand__intro">
                  GLIP is designed to look beyond marks and grades to understand:
                </p>

                <ul className="gb-glipp-understand__list">
                  {UNDERSTAND_LEARNER_POINTS.map((point) => (
                    <li key={point}>
                      <span className="gb-glipp-understand__check" aria-hidden="true">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="gb-glipp-understand__aside">
                <p>
                  By combining technology with thoughtful human observation, we aim to make learning more
                  intentional, responsive and meaningful.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* THE FIVE DIMENSIONS OF GLIP */}
        <section id="glip-five-dimensions" className="gb-glipp-dimensions" aria-labelledby="gb-glipp-dimensions-title">
          <div className="gb-container">
            <div className="gb-glipp-divider-heading">
              <h2 id="gb-glipp-dimensions-title">{renderTwoToneTitle('The five dimensions of GLIP')}</h2>
            </div>

            <div className="gb-glipp-dimensions__grid" role="list">
              {FIVE_GLIP_DIMENSIONS.map((dim) => (
                <article
                  key={dim.id}
                  role="listitem"
                  className={`gb-glipp-dim-card gb-glipp-dim-card--${dim.id}`}
                >
                  <div className="gb-glipp-dim-card__top">
                    <span className="gb-glipp-dim-card__num">{dim.num}</span>
                    <span className="gb-glipp-dim-card__icon">
                      <DimensionIcon id={dim.id} />
                    </span>
                  </div>

                  <h3 className="gb-glipp-dim-card__title">{dim.title}</h3>
                  <p className="gb-glipp-dim-card__lead">{dim.lead}</p>
                  <p className="gb-glipp-dim-card__body">{dim.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / STUDENT EXPERIENCE — GENBRIGHT MYSPACE */}
        <section className="gb-glipp-myspace" aria-labelledby="gb-glipp-myspace-title">
          <div className="gb-container">
            <div className="gb-glipp-myspace__grid">
              <div className="gb-glipp-myspace__copy">
                <span className="gb-glipp-stage-pill">02 / STUDENT EXPERIENCE</span>
                <h2 id="gb-glipp-myspace-title" className="gb-glipp-myspace__title">
                  {renderTwoToneTitle('GenBright MySpace')}
                </h2>
                <p className="gb-glipp-myspace__tagline">My Learning. My Pace. My Potential.</p>

                <div className="gb-glipp-myspace__paragraphs">
                  <p>
                    Imagine a space where a child can see their learning journey unfold, discover their
                    strengths, understand their progress, set meaningful goals and take ownership of their
                    education.
                  </p>
                  <p>
                    GenBright MySpace is our personalised digital learning ecosystem, designed to bring the
                    child’s academic, creative, physical, emotional and experiential development together in one
                    meaningful space.
                  </p>
                  <p>
                    It is more than a student dashboard. It is a living record of who the child is, what they
                    are discovering and who they are becoming.
                  </p>
                </div>
              </div>

              {/* Illustrative Student Dashboard Mockup */}
              <div className="gb-glipp-dashboard" aria-label="Illustrative GenBright MySpace student dashboard">
                <div className="gb-glipp-dashboard__chrome">
                  <div className="gb-glipp-dashboard__dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="gb-glipp-dashboard__note">Illustrative view — sample data only</span>
                </div>

                <div className="gb-glipp-dashboard__brand">
                  <span className="gb-glipp-dashboard__brand-main">Gen</span>
                  <span className="gb-glipp-dashboard__brand-accent">Bright</span>
                </div>

                <div className="gb-glipp-dashboard__student-row">
                  <div className="gb-glipp-dashboard__profile">
                    <img
                      className="gb-glipp-dashboard__avatar"
                      src="/images/sample-parents/ananya.jpg"
                      alt="Illustrative student profile"
                      loading="lazy"
                      decoding="async"
                    />
                    <div>
                      <strong className="gb-glipp-dashboard__greeting">Hi, Aanya!</strong>
                      <span className="gb-glipp-dashboard__sub">Dream. Learn. Achieve.</span>
                    </div>
                  </div>

                  <div className="gb-glipp-dashboard__progress-box">
                    <div className="gb-glipp-dashboard__progress-head">
                      <span>My Learning Journey</span>
                      <strong>78%</strong>
                    </div>
                    <div className="gb-glipp-dashboard__progress-track">
                      <span style={{ width: '78%' }} />
                    </div>
                  </div>
                </div>

                <div className="gb-glipp-dashboard__stats">
                  {DASHBOARD_STATS.map((stat) => (
                    <div key={stat.id} className={`gb-glipp-stat-tile gb-glipp-stat-tile--${stat.id}`}>
                      <span className="gb-glipp-stat-tile__label">{stat.label}</span>
                      <strong className="gb-glipp-stat-tile__value">{stat.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="gb-glipp-dashboard__bottom">
                  <div className="gb-glipp-dashboard__panel">
                    <span className="gb-glipp-dashboard__panel-title">Four Pillars</span>
                    <div className="gb-glipp-dashboard__pillars">
                      {FOUR_PILLARS.map((pillar) => (
                        <div key={pillar.id} className="gb-glipp-dashboard__pillar">
                          <span className={`gb-glipp-dashboard__pillar-dot gb-glipp-dashboard__pillar-dot--${pillar.id}`}>
                            <PillarIcon id={pillar.id} />
                          </span>
                          <span>{pillar.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="gb-glipp-dashboard__panel">
                    <div className="gb-glipp-dashboard__panel-head">
                      <span className="gb-glipp-dashboard__panel-title">My Projects</span>
                      <span className="gb-glipp-dashboard__panel-link">Illustrative</span>
                    </div>
                    <div className="gb-glipp-dashboard__thumbs">
                      {DASHBOARD_PROJECTS.map((project) => (
                        <img
                          key={project.src}
                          src={project.src}
                          alt={project.alt}
                          loading="lazy"
                          decoding="async"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EVERYTHING ABOUT MY LEARNING. IN ONE SPACE. */}
        <section className="gb-glipp-one-space" aria-labelledby="gb-glipp-one-space-title">
          <div className="gb-container">
            <div className="gb-glipp-one-space__box">
              <div className="gb-glipp-divider-heading">
                <h2 id="gb-glipp-one-space-title">
                  {renderTwoToneTitle('Everything about my learning. In one space.')}
                </h2>
              </div>

              <div className="gb-glipp-one-space__grid" role="list">
                {MYSPACE_FEATURES.map((item) => (
                  <article key={item.id} role="listitem" className={`gb-glipp-feature gb-glipp-feature--${item.id}`}>
                    <span className="gb-glipp-feature__icon">
                      <MySpaceFeatureIcon id={item.id} />
                    </span>
                    <div>
                      <h3 className="gb-glipp-feature__title">{item.title}</h3>
                      <p className="gb-glipp-feature__desc">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ONE LEARNER. MULTIPLE LEARNING PATHWAYS. + FOUR PILLARS */}
        <section className="gb-glipp-pathways" aria-labelledby="gb-glipp-pathways-title">
          <div className="gb-container">
            <div className="gb-glipp-pathways__grid">
              <div className="gb-glipp-pathways__left">
                <div className="gb-glipp-pathways__media">
                  <img
                    src="/images/cambridge-boy-reading-book.jpg"
                    alt="GenBright student learning across multiple pathways"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="gb-glipp-pathways__content">
                  <h2 id="gb-glipp-pathways-title" className="gb-glipp-section-heading">
                    {renderTwoToneTitle('One learner. Multiple learning pathways.')}
                  </h2>
                  <p>
                    A child may be exploring advanced mathematics, strengthening foundational language skills,
                    developing an interest in coding and excelling in sports — all at the same time. GenBright
                    MySpace is designed to recognise this individuality.
                  </p>
                  <div className="gb-glipp-gold-note">
                    A child’s grade level provides a starting point, not a ceiling to their potential.
                  </div>
                </div>
              </div>

              <div className="gb-glipp-pillars-card">
                <h3 className="gb-glipp-pillars-card__title">
                  {renderTwoToneTitle('Learning through four pillars')}
                </h3>

                <div className="gb-glipp-pillars-card__grid">
                  {FOUR_PILLARS.map((pillar) => (
                    <div key={pillar.id} className="gb-glipp-pillar-item">
                      <span className={`gb-glipp-pillar-item__circle gb-glipp-pillar-item__circle--${pillar.id}`}>
                        <PillarIcon id={pillar.id} />
                      </span>
                      <h4 className="gb-glipp-pillar-item__name">{pillar.label.toUpperCase()}</h4>
                      <p className="gb-glipp-pillar-item__desc">{pillar.description}</p>
                    </div>
                  ))}
                </div>

                <p className="gb-glipp-pillars-card__footer">
                  Together, these create a more complete understanding of the learner — one that extends far
                  beyond academic performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM 3-COLUMN CLOSING STATEMENTS */}
        <section className="gb-glipp-closing" aria-label="GenBright learning vision">
          <div className="gb-container">
            <div className="gb-glipp-closing__grid">
              {/* Column 1: Connected learning. Limitless possibilities. */}
              <article className="gb-glipp-closing-card gb-glipp-closing-card--dark">
                <h3>{renderTwoToneTitle('Connected learning. Limitless possibilities.')}</h3>
                <p>
                  GenBright MySpace is being developed to bring together intelligent assessment tools, adaptive
                  learning resources, digital portfolios, Cambridge learning outcomes and mentor observations
                  within a unified learning ecosystem.
                </p>
                <p>
                  Our vision is to combine educational technology with the richness of real-world learning,
                  creating an education that is both deeply personal and genuinely human.
                </p>

                <div className="gb-glipp-closing-card__art" aria-hidden="true">
                  <img
                    className="gb-glipp-closing-card__img"
                    src="/images/glip-globe-open-book-cutout.png"
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>

              {/* Column 2: Education without unnecessary ceilings. */}
              <article className="gb-glipp-closing-card gb-glipp-closing-card--warm">
                <h3>{renderTwoToneTitle('Education without unnecessary ceilings.')}</h3>
                <div className="gb-glipp-closing-card__lines">
                  {CEILINGS_LINES.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <div className="gb-glipp-gold-note gb-glipp-gold-note--wide">
                  At GenBright, we don’t personalise the child to fit education. We personalise education to fit
                  the child.
                </div>
              </article>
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
