import { useEffect, type CSSProperties } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './IndividualLearningGoalsPage.css'

interface IlgTrackItem {
  id: 'mastery' | 'confidence' | 'passion'
  num: string
  titlePrefix: string
  titleMain: string
  image: string
  alt: string
  description: string
  example: string
  accentColor: string
  cardBorder: string
  exampleBg: string
  exampleBorder: string
  strongColor: string
}

const ILG_TRACKS: readonly IlgTrackItem[] = [
  {
    id: 'mastery',
    num: '01',
    titlePrefix: 'ILG –',
    titleMain: 'Learning Mastery',
    image: '/images/scene-03-learner-reading-hd.jpg',
    alt: 'ILG – Learning Mastery',
    description:
      'Strengthen a school skill, make sense of a tricky topic, or build a study habit that helps you learn. Your goal could be to explain your maths reasoning, understand what you read, or organise your ideas before writing.',
    example:
      'For the next three weeks, I’ll solve two maths word problems each week and explain why I chose each operation.',
    accentColor: '#e5a00d',
    cardBorder: 'rgba(229, 160, 13, 0.36)',
    exampleBg: '#fff8e8',
    exampleBorder: '#f2cf7c',
    strongColor: '#031e3c',
  },
  {
    id: 'confidence',
    num: '02',
    titlePrefix: 'ILG –',
    titleMain: 'Confident Growth',
    image: '/images/scene-03-learner-project-hd.jpg',
    alt: 'ILG – Confident Growth',
    description:
      'Practise the skills that help you express yourself and work with others. Your goal could be to speak up in a group, ask for help when you’re stuck, or listen closely to a teammate’s ideas.',
    example:
      'For the next four weeks, I’ll share one idea or ask one question in a group discussion each week.',
    accentColor: '#168f78',
    cardBorder: 'rgba(22, 143, 120, 0.32)',
    exampleBg: '#edf9f6',
    exampleBorder: '#a3e0d3',
    strongColor: '#031e3c',
  },
  {
    id: 'passion',
    num: '03',
    titlePrefix: 'ILG –',
    titleMain: 'Passion Projects',
    image: '/images/scene-03-learner-digital.webp',
    alt: 'ILG – Passion Projects',
    description:
      'Explore something you’re curious about and create something that shows what you’ve learned. You might try photography, grow a plant from seed, compose a piece of music, or build a simple game.',
    example:
      'Over four weeks, I’ll photograph the same subject in different lighting and choose five photos that show how light changes the image.',
    accentColor: '#004799',
    cardBorder: 'rgba(0, 71, 153, 0.28)',
    exampleBg: '#eef4ff',
    exampleBorder: '#b5cdf7',
    strongColor: '#031e3c',
  },
] as const

function ExampleGoalIcon({ trackId }: { trackId: IlgTrackItem['id'] }) {
  if (trackId === 'mastery') {
    /* Bullseye target with arrow matching Card 01 reference */
    return (
      <svg className="gb-ilgp-card__example-icon" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <circle cx="20" cy="24" r="15" fill="#f87171" stroke="#1e293b" strokeWidth="1.6" />
        <circle cx="20" cy="24" r="10.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
        <circle cx="20" cy="24" r="6.2" fill="#ef4444" stroke="#1e293b" strokeWidth="1.5" />
        <circle cx="20" cy="24" r="2.3" fill="#ffffff" />
        <path d="M20 24L35 9" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
        <polygon points="32,7 39,6 38,13" fill="#fbbf24" stroke="#1e293b" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    )
  }

  if (trackId === 'confidence') {
    /* Teamwork handshake with golden sparkle matching Card 02 reference */
    return (
      <svg className="gb-ilgp-card__example-icon" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M22 6l1.2 2.8L26 10l-2.8 1.2L22 14l-1.2-2.8L18 10l2.8-1.2L22 6Z" fill="#fbbf24" />
        <path d="M6 21l6-6 7 3 5-3 6 6-4 5-6-4-4 3-10-4Z" fill="#fdba74" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M13 24l8 8c2 1.8 5 1.8 7 0l5-5-8-7-5 3-7 1Z" fill="#fed7aa" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="3" y="18" width="7" height="11" rx="2" transform="rotate(-25 3 18)" fill="#2b9a89" stroke="#1e293b" strokeWidth="1.5" />
        <rect x="33" y="15" width="7" height="11" rx="2" transform="rotate(25 33 15)" fill="#003469" stroke="#1e293b" strokeWidth="1.5" />
      </svg>
    )
  }

  /* passion: Camera with golden sparkle matching Card 03 reference */
  return (
    <svg className="gb-ilgp-card__example-icon" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path d="M35 6l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3L35 6Z" fill="#fbbf24" />
      <rect x="5" y="15" width="32" height="22" rx="4.5" fill="#93c5fd" stroke="#1e293b" strokeWidth="1.6" />
      <path d="M14 15l2.2-4h9.6l2.2 4H14Z" fill="#60a5fa" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="21" cy="26" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth="1.6" />
      <circle cx="21" cy="26" r="4" fill="#1d5bbf" stroke="#1e293b" strokeWidth="1.4" />
      <circle cx="22.3" cy="24.7" r="1.2" fill="#ffffff" />
      <circle cx="31.5" cy="20" r="1.6" fill="#fbbf24" />
    </svg>
  )
}

interface IlgStepItem {
  id: 'step-01' | 'step-02' | 'step-03' | 'step-04'
  badge: string
  title: string
  description: string
  barGradient: string
  badgeBg: string
  badgeRing: string
}

const ILG_STEPS: readonly IlgStepItem[] = [
  {
    id: 'step-01',
    badge: '01',
    title: 'Choose what you want to work on.',
    description: 'Pick a skill or interest that matters to you.',
    barGradient: 'linear-gradient(90deg, #ea8426 0%, #fbbf24 100%)',
    badgeBg: 'linear-gradient(145deg, #fbbf24 0%, #ea8426 100%)',
    badgeRing: 'rgba(245, 158, 11, 0.24)',
  },
  {
    id: 'step-02',
    badge: '02',
    title: 'Make your goal specific.',
    description: 'Describe what you want to do and give yourself a timeframe.',
    barGradient: 'linear-gradient(90deg, #0f9b8e 0%, #2dd4bf 100%)',
    badgeBg: 'linear-gradient(145deg, #2dd4bf 0%, #0d9488 100%)',
    badgeRing: 'rgba(20, 184, 166, 0.24)',
  },
  {
    id: 'step-03',
    badge: '03',
    title: 'Take the first step.',
    description: 'Decide what you’ll practise this week and what support would help.',
    barGradient: 'linear-gradient(90deg, #2563eb 0%, #22a7f0 100%)',
    badgeBg: 'linear-gradient(145deg, #3b82f6 0%, #1d4ed8 100%)',
    badgeRing: 'rgba(59, 130, 246, 0.24)',
  },
  {
    id: 'step-04',
    badge: '04',
    title: 'Reflect on your progress.',
    description: 'Look back at your work, notice what’s changed, and decide what to try next.',
    barGradient: 'linear-gradient(90deg, #7c3aed 0%, #c084fc 100%)',
    badgeBg: 'linear-gradient(145deg, #a855f7 0%, #7c3aed 100%)',
    badgeRing: 'rgba(147, 51, 234, 0.24)',
  },
] as const

function StepIllustration({ stepId }: { stepId: IlgStepItem['id'] }) {
  if (stepId === 'step-01') {
    /* Compass + Lightbulb + Leaves + Checklist Clipboard */
    return (
      <svg className="gb-ilgp-step-art" viewBox="0 0 120 96" fill="none" aria-hidden="true">
        {/* Decorative sparkles */}
        <circle cx="30" cy="18" r="2" fill="#f59e0b" opacity="0.65" />
        <circle cx="96" cy="24" r="2" fill="#10b981" opacity="0.6" />
        <path d="M58 10v4M56 12h4" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
        {/* Mint & green leaves on left */}
        <path d="M35 62C22 58 18 44 20 34c11 2 21 10 21 24-2 2-4 3-6 4Z" fill="#6ee7b7" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M24 39c6 6 10 13 13 21" stroke="#047857" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M37 72c-11 0-18-7-20-15 9-2 18 2 22 11-1 2-1 3-2 4Z" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Lightbulb on top-right */}
        <path d="M84 18a9 9 0 0 1 5.2 16.3c-1.1.8-1.7 2-1.7 3.3V39h-7v-1.4c0-1.3-.6-2.5-1.7-3.3A9 9 0 0 1 84 18Z" fill="#fde047" stroke="#1e293b" strokeWidth="1.6" />
        <rect x="80.5" y="39" width="7" height="3.5" rx="1.2" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.4" />
        <path d="M84 12v2.5M94 20l-2 1.2M95 30l-2.2-.8" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
        {/* Golden Compass center */}
        <circle cx="56" cy="52" r="6" fill="#fef3c7" stroke="#1e293b" strokeWidth="1.6" />
        <circle cx="56" cy="25" r="4" stroke="#1e293b" strokeWidth="1.6" fill="#fde68a" />
        <circle cx="56" cy="52" r="22" fill="#fbbf24" stroke="#1e293b" strokeWidth="1.7" />
        <circle cx="56" cy="52" r="17" fill="#fffbeb" stroke="#1e293b" strokeWidth="1.5" />
        <path d="M56 38v3M56 63v3M42 52h3M67 52h3" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" />
        <polygon points="64,44 58.5,54.5 53.5,49.5" fill="#ef4444" stroke="#1e293b" strokeWidth="1.3" strokeLinejoin="round" />
        <polygon points="48,60 53.5,49.5 58.5,54.5" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx="56" cy="52" r="2.5" fill="#1e293b" />
        {/* Checklist Clipboard bottom-right */}
        <rect x="70" y="48" width="25" height="33" rx="3.5" fill="#fed7aa" stroke="#1e293b" strokeWidth="1.6" />
        <rect x="73" y="52" width="19" height="26" rx="2" fill="#ffffff" stroke="#1e293b" strokeWidth="1.3" />
        <rect x="77" y="45.5" width="11" height="5" rx="1.8" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.4" />
        <path d="M76 59l2 2 3.5-3.5M84 59h5M76 66l2 2 3.5-3.5M84 66h5M76 73l2 2 3.5-3.5M84 73h5" stroke="#0f766e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (stepId === 'step-02') {
    /* Gear + Bullseye Target with Arrow + Stopwatch + Calendar */
    return (
      <svg className="gb-ilgp-step-art" viewBox="0 0 120 96" fill="none" aria-hidden="true">
        {/* Top-left gear */}
        <circle cx="33" cy="30" r="9" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.6" />
        <circle cx="33" cy="30" r="4" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
        <path d="M33 18v3M33 39v3M21 30h3M42 30h3M24.5 21.5l2 2M39.5 36.5l2 2M41.5 21.5l-2 2M26.5 36.5l-2 2" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" />
        {/* Small orange flag on right */}
        <path d="M88 33v18" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M88 34h12l-2.5 4 2.5 4H88v-8Z" fill="#fb923c" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Bullseye Target center */}
        <circle cx="58" cy="46" r="22" fill="#f87171" stroke="#1e293b" strokeWidth="1.7" />
        <circle cx="58" cy="46" r="16" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
        <circle cx="58" cy="46" r="10.5" fill="#ef4444" stroke="#1e293b" strokeWidth="1.5" />
        <circle cx="58" cy="46" r="5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
        <circle cx="58" cy="46" r="2" fill="#ef4444" />
        {/* Arrow hitting bullseye */}
        <path d="M58 46L80 20" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
        <polygon points="78,16 84,15 83,21 79,22" fill="#2dd4bf" stroke="#1e293b" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M58 46l5-1.2-3.8-3.8L58 46Z" fill="#1e293b" />
        {/* Stopwatch bottom-left */}
        <rect x="29" y="48" width="6" height="3.5" rx="1" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.4" />
        <circle cx="32" cy="66" r="14" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.7" />
        <circle cx="32" cy="66" r="10.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.4" />
        <path d="M32 66V59.5M32 66l4.5 3" stroke="#0f766e" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="32" cy="66" r="1.6" fill="#1e293b" />
        {/* Calendar bottom-right */}
        <rect x="65" y="51" width="28" height="27" rx="3.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.6" />
        <path d="M65 54.5a3.5 3.5 0 0 1 3.5-3.5h21a3.5 3.5 0 0 1 3.5 3.5V59H65v-4.5Z" fill="#fb923c" stroke="#1e293b" strokeWidth="1.6" />
        <path d="M72 48.5v4M86 48.5v4" stroke="#1e293b" strokeWidth="1.7" strokeLinecap="round" />
        <rect x="70" y="63" width="4" height="3.5" rx="0.8" fill="#cbd5e1" />
        <rect x="77" y="63" width="4" height="3.5" rx="0.8" fill="#2dd4bf" />
        <rect x="84" y="63" width="4" height="3.5" rx="0.8" fill="#cbd5e1" />
        <rect x="70" y="69.5" width="4" height="3.5" rx="0.8" fill="#cbd5e1" />
        <rect x="77" y="69.5" width="4" height="3.5" rx="0.8" fill="#cbd5e1" />
        {/* Small yellow clock badge */}
        <circle cx="93" cy="75" r="6.5" fill="#fde047" stroke="#1e293b" strokeWidth="1.5" />
        <path d="M93 72v3.2l2.2 1.4" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    )
  }

  if (stepId === 'step-03') {
    /* Stepping onto Ascending Stairs + Rising Arrow + Supportive Hand */
    return (
      <svg className="gb-ilgp-step-art" viewBox="0 0 120 96" fill="none" aria-hidden="true">
        {/* Sparkles */}
        <path d="M30 30v4M28 32h4M92 52v3.5M90.25 53.75h3.5" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
        {/* Ascending stair blocks */}
        <path d="M24 80h56V46H64v11H48v11H32v12H24Z" fill="#e0f2fe" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="24" y="71" width="18" height="9" rx="1.2" fill="#bae6fd" stroke="#1e293b" strokeWidth="1.5" />
        <rect x="42" y="60" width="18" height="20" rx="1.2" fill="#93c5fd" stroke="#1e293b" strokeWidth="1.5" />
        <rect x="60" y="49" width="18" height="31" rx="1.2" fill="#60a5fa" stroke="#1e293b" strokeWidth="1.5" />
        {/* Upward rising arrow */}
        <path d="M58 40l10-10 6 6 15-16" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="83,18 93,17 92,27" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Stepping leg & sneaker taking the first step */}
        <path d="M46 16l-8 19 9 4 8-20-9-3Z" fill="#2563eb" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M35 36l13 5.5c4 1.8 7.5 5 8.5 8.5l-4.5 2.5-21-9.5c-2-.9-2.8-3.2-1.8-5.2L31 35l4 1Z" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M28.5 41.5L51 51.8" stroke="#fde047" strokeWidth="2.6" strokeLinecap="round" />
        {/* Supportive helping hand on bottom-right */}
        <path d="M77 75c2-6 7-9 12-12 3-2 6-6 8-5 2 .8 1 4.5-1.5 7.5L92 70c2.5-1.5 5.5-4 7-3 1.3.9-.5 4.5-3.5 7.2-2.8 2.6-6.5 4.8-11 5.8H77v-5Z" fill="#fdba74" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="74" y="75" width="11" height="5.5" rx="1.5" fill="#2563eb" stroke="#1e293b" strokeWidth="1.5" />
      </svg>
    )
  }

  /* step-04: Standing Mirror + Growing Plant Sprout + Progress Bar + Sparkles */
  return (
    <svg className="gb-ilgp-step-art" viewBox="0 0 120 96" fill="none" aria-hidden="true">
      {/* Golden sparkles */}
      <path d="M76 20l1.5 3.5L81 25l-3.5 1.5L76 30l-1.5-3.5L71 25l3.5-1.5L76 20Z" fill="#fbbf24" />
      <path d="M28 54l1.1 2.4 2.4 1.1-2.4 1.1L28 61l-1.1-2.4-2.4-1.1 2.4-1.1L28 54Z" fill="#fbbf24" />
      <circle cx="88" cy="24" r="1.8" fill="#c084fc" />
      {/* Standing Oval Mirror */}
      <ellipse cx="52" cy="40" rx="16" ry="22" fill="#a78bfa" stroke="#1e293b" strokeWidth="1.7" />
      <ellipse cx="52" cy="40" rx="12" ry="17.5" fill="#dbeafe" stroke="#1e293b" strokeWidth="1.4" />
      <path d="M46 28l-4 10M51 27l-7 17" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M33 41c0 12.5 8.5 23 19 23s19-10.5 19-23" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M52 64v8M43 72h18" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
      {/* Growing green sprout on right */}
      <path d="M86 72V44" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M86 58c-9 0-14-6-13-13 8 0 13 5 13 13Z" fill="#4ade80" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M86 51c9 0 14-6 13-13-8 0-13 5-13 13Z" fill="#22c55e" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M86 44c-5-4-5-10 0-14 5 4 5 10 0 14Z" fill="#86efac" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M77 72c2-3.5 5.5-5.5 9.5-5.5s7.5 2 9.5 5.5H77Z" fill="#b45309" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Progress bar base */}
      <rect x="26" y="72" width="72" height="10" rx="5" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.6" />
      <rect x="28" y="74" width="48" height="6" rx="3" fill="url(#ilgStep4Grad)" />
      <defs>
        <linearGradient id="ilgStep4Grad" x1="28" y1="77" x2="76" y2="77" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7c3aed" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
      </defs>
    </svg>
  )
}

interface IndividualLearningGoalsPageProps {
  onBackHome: (targetScene?: string) => void
  onOpenModal: (modalId: string) => void
  onOpenDiscover2: () => void
  onOpenDiscover3: () => void
  onOpenLearning: () => void
  onOpenLife: () => void
  onOpenDiscover: () => void
  onOpenJourney: () => void
  onOpenCommunity: () => void
  onOpenAdmissions: () => void
}

export function IndividualLearningGoalsPage({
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
}: IndividualLearningGoalsPageProps) {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <div className="gb-ilg-page">
      <Header
        activeScene="ilg"
        onScrollTo={onBackHome}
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

      <main className="gb-ilgp-main">
        {/* HERO SECTION */}
        <section className="gb-learn-hero gb-ilgp-hero" aria-labelledby="gb-ilgp-hero-title">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                <h1 id="gb-ilgp-hero-title" className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">Individual Learners Goals (ILG)</span>
                  <span className="gb-learn-hero__title-accent">at GenBright</span>
                </h1>

                <div className="gb-learn-hero__lead-wrap">
                  <p className="gb-learn-hero__lead">
                    Build a skill. Grow your confidence. Follow your curiosity.
                  </p>
                </div>

                <div className="gb-learn-hero__story">
                  <p className="gb-learn-hero__text">
                    Individual Learners Goals (ILG) help learners at GenBright choose something that matters to them and work towards it one step at a time. Each goal gives learners a clear next step and a way to see how far they’ve come.
                  </p>
                </div>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel="Individual Learners Goals"
              parentItem={{ label: 'Learning', href: '/learning' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        {/* SECTION 1: THREE ILG GOAL CARDS */}
        <section className="gb-ilgp-tracks-section" id="ilg-goals" aria-labelledby="gb-ilgp-tracks-heading">
          <div className="gb-container">
            <header className="gb-ilgp-tracks-header">
              <h2 id="gb-ilgp-tracks-heading" className="gb-ilgp-steps-heading gb-ilgp-tracks-heading">
                Three ways learners <span>grow with ILG</span>
              </h2>
              <p className="gb-ilgp-tracks-intro">
                Each Individual Learners Goal gives children room to strengthen key skills, practise confident collaboration, and explore genuine curiosity one step at a time.
              </p>
            </header>

            <div className="gb-ilgp-tracks-grid">
              {ILG_TRACKS.map((track, index) => (
                <article
                  key={track.id}
                  className="gb-ilgp-card"
                  style={
                    {
                      '--track-accent': track.accentColor,
                      '--track-card-border': track.cardBorder,
                      '--track-example-bg': track.exampleBg,
                      '--track-example-border': track.exampleBorder,
                      '--track-strong': track.strongColor,
                    } as CSSProperties
                  }
                >
                  <div className="gb-ilgp-card__media">
                    <img
                      className="gb-ilgp-card__img"
                      src={track.image}
                      alt={track.alt}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <span className="gb-ilgp-card__num-badge" aria-hidden="true">
                      <span>{track.num}</span>
                    </span>
                  </div>

                  <div className="gb-ilgp-card__body">
                    <h2 className="gb-ilgp-card__title">
                      <span className="gb-ilgp-card__title-prefix">{track.titlePrefix}</span>{' '}
                      <span className="gb-ilgp-card__title-main">{track.titleMain}</span>
                    </h2>

                    <p className="gb-ilgp-card__copy">{track.description}</p>

                    <div className="gb-ilgp-card__example">
                      <ExampleGoalIcon trackId={track.id} />
                      <div className="gb-ilgp-card__example-text">
                        <strong>Example goal:</strong> {track.example}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: HOW TO SET AN ILG — 4 CONNECTED ILLUSTRATED STEP CARDS */}
        <section className="gb-ilgp-steps-section" id="how-to-set-ilg" aria-labelledby="gb-ilgp-steps-heading">
          <div className="gb-container">
            <h2 id="gb-ilgp-steps-heading" className="gb-ilgp-steps-heading">
              How to set <span>an ILG</span>
            </h2>

            <div className="gb-ilgp-steps-flow" role="list">
              {ILG_STEPS.map((step) => (
                <article
                  key={step.id}
                  role="listitem"
                  className="gb-ilgp-step-card"
                  style={
                    {
                      '--step-bar': step.barGradient,
                      '--step-badge-bg': step.badgeBg,
                      '--step-badge-ring': step.badgeRing,
                    } as CSSProperties
                  }
                >
                  <span className="gb-ilgp-step-card__top-bar" aria-hidden="true" />

                  <span className="gb-ilgp-step-card__badge" aria-hidden="true">
                    <span>{step.badge}</span>
                  </span>

                  <div className="gb-ilgp-step-card__visual">
                    <StepIllustration stepId={step.id} />
                  </div>

                  <h3 className="gb-ilgp-step-card__title">{step.title}</h3>
                  <p className="gb-ilgp-step-card__copy">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer onScrollTo={onBackHome} onOpenModal={onOpenModal} />
    </div>
  )
}
