import { useEffect, useRef, useState } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './JourneyPage.css'

interface JourneyPageProps {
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

export interface StageCommunity {
  id: string
  num: string
  name: string
  ageGroup: string
  educationStage: string
  kicker: string
  tagline: string
  parentQuestion: string
  description: string
  nurtureTags: string[]
  practicalExamples: string[]
  progressIndicators: string[]
  imageUrl: string
  secondaryImageUrl: string
  imageAlt: string
  reverseLayout: boolean
}

export const STAGE_COMMUNITIES: StageCommunity[] = [
  {
    id: 'stage-seed',
    num: '01',
    name: 'SEED',
    ageGroup: '2 to 3 yrs',
    educationStage: 'Early Years',
    kicker: 'A gentle start to wonder and belonging',
    tagline: 'A little hand. A whole new world.',
    parentQuestion: '“Will someone comfort my child when I am not there?”',
    description: 'In the Seed stage, learning begins with feeling safe. Our youngest learners are welcomed into a warm, nurturing environment where familiar routines, caring relationships, and gentle encouragement help them develop belonging. We recognise that settling into school is a process, not a race. Sensory play, movement, stories, music, art, nature, and everyday interactions support communication, coordination, curiosity, and early independence. A shared toy becomes an early lesson in friendship, and a simple routine a step towards confidence.',
    nurtureTags: [
      'Belonging & Trust',
      'Communication & Expression',
      'Sensory Discovery',
      'Early Independence',
      'Movement & Coordination',
      'First Friendships',
    ],
    practicalExamples: [
      'Explore a basket of natural textures, then choose a favourite object to show a mentor.',
      'Join a familiar song with a gesture, sound, or repeated word.',
      'Practise a simple classroom routine, such as choosing a story and returning it to its place.',
    ],
    progressIndicators: [
      'Settles into familiar routines with growing comfort.',
      'Uses gestures, sounds, or words to communicate needs and interests.',
      'Returns to activities that invite curiosity and sensory exploration.',
      'Begins to share space, materials, and moments of play with others.',
    ],
    imageUrl: '/images/scene-02-happy-blocks-hd.jpg',
    secondaryImageUrl: '/images/scene-02-happy-craft-hd.jpg',
    imageAlt: 'GenBright Seed stage early learners exploring sensory building blocks and early discovery',
    reverseLayout: true,
  },
  {
    id: 'stage-sprout',
    num: '02',
    name: 'SPROUT',
    ageGroup: '4 to 5 yrs',
    educationStage: 'Pre-Primary',
    kicker: 'Curiosity takes shape',
    tagline: 'Look! I did it myself!',
    parentQuestion: '“Will my child be ready for primary school?”',
    description: 'In the Sprout stage, children grow rapidly—physically, emotionally, and imaginatively. Their questions multiply, friendships deepen, and play becomes richer and more symbolic. Learning gently blends imagination with structure. Early literacy, numeracy, and inquiry emerge through stories, movement, hands-on materials, and shared experiences. Emotional expression and social awareness are nurtured as children learn to collaborate, communicate, and explore together.',
    nurtureTags: [
      'Imaginative & Symbolic Play',
      'Early Literacy & Numeracy',
      'Social Awareness & Friendship',
      'Collaborative Inquiry',
      'Personal Routines & Choices',
    ],
    practicalExamples: [
      'Retell a familiar story using pictures, props, or a sequence of events.',
      'Count and sort objects while building or pretending in a play setting.',
      'Plan a shared make-believe game and agree on roles with classmates.',
    ],
    progressIndicators: [
      'Communicates ideas and feelings with increasing confidence.',
      'Follows familiar multi-step routines with growing independence.',
      'Joins collaborative play and begins to negotiate simple choices.',
      'Explores early literacy and numeracy through meaningful activities.',
    ],
    imageUrl: '/images/sprout-child-exploring-clay.png',
    secondaryImageUrl: '/images/scene-06-outdoor-craft-hd.jpg',
    imageAlt: 'A GenBright learner in the Sprout age group proudly sharing a clay creation during an outdoor activity',
    reverseLayout: false,
  },
  {
    id: 'stage-sapling',
    num: '03',
    name: 'SAPLING',
    ageGroup: '6 to 8 yrs',
    educationStage: 'Primary · Grades 1–3',
    kicker: 'Strengthening roots and structure',
    tagline: 'But why?',
    parentQuestion: '“What if my child is ahead in one subject and needs help in another?”',
    description: 'The Sapling stage is marked by steady growth. Children begin to develop learning stamina, confidence, and a sense of capability. Their thinking becomes more logical, and they start to see themselves as active participants in their learning journey. At this stage, learning experiences deepen while remaining flexible and meaningful. Children are encouraged to ask questions, make connections, experiment, and reflect. Mistakes are seen as part of growth, and curiosity is welcomed.',
    nurtureTags: [
      'Reading, Writing & Communication',
      'Mathematical Reasoning',
      'Scientific Investigation',
      'Guided Inquiry & Making',
      'Collaboration & Empathy',
      'Organisation & Persistence',
    ],
    practicalExamples: [
      'Read a short text, identify a key idea, and explain it in their own words.',
      'Solve a maths problem in more than one way and describe the reasoning.',
      'Investigate a question about plants or water, record observations, and share a conclusion.',
    ],
    progressIndicators: [
      'Sustains attention through increasingly complex learning tasks.',
      'Explains thinking, makes connections, and asks relevant follow-up questions.',
      'Organises materials and begins work with less prompting.',
      'Uses reflection and feedback to choose a next step.',
    ],
    imageUrl: '/images/scene-03-learner-reading-hd.jpg',
    secondaryImageUrl: '/images/scene-03-learner-hands-on-hd.jpg',
    imageAlt: 'GenBright Sapling stage primary student engaged in Cambridge Primary reading and inquiry',
    reverseLayout: true,
  },
  {
    id: 'stage-bloom',
    num: '04',
    name: 'BLOOM',
    ageGroup: '9 to 11 yrs',
    educationStage: 'Primary · Grades 4–5',
    kicker: 'Expression, voice, and identity',
    tagline: 'I have an idea. Can we try it?',
    parentQuestion: '“How will my child be ready for more demanding academics?”',
    description: 'Bloom is a stage of articulation and emerging independence. Children refine their thinking, express ideas with clarity, and begin to understand themselves more deeply. Learning is enriched through discussion, inquiry, collaboration, and real-world relevance. Children are supported to take responsibility for their learning, develop empathy and leadership, and communicate their ideas confidently—preparing them for the transition into adolescence.',
    nurtureTags: [
      'Deeper Reasoning & Subject Understanding',
      'Research & Evidence',
      'Communication & Presentation',
      'Creative Problem-Solving',
      'Self-Management & Leadership',
      'Positive Peer Relationships',
    ],
    practicalExamples: [
      'Research a question using books and trusted digital sources, then present the evidence.',
      'Work with peers to design, test, and improve a solution to a practical challenge.',
      'Set a short learning goal, check progress, and share what changed along the way.',
    ],
    progressIndicators: [
      'Communicates ideas clearly in discussion, writing, and presentations.',
      'Uses evidence to explain a conclusion and consider other viewpoints.',
      'Manages more of the planning and completion of a learning task.',
      'Shows empathy, responsibility, and initiative in group work.',
    ],
    imageUrl: '/images/scene-09-motion-paper-globe-hd.jpg',
    secondaryImageUrl: '/images/scene-09-motion-science-inquiry-hd.jpg',
    imageAlt: 'GenBright Bloom stage students collaborating on hands-on interdisciplinary projects',
    reverseLayout: false,
  },
  {
    id: 'stage-flourish',
    num: '05',
    name: 'FLOURISH',
    ageGroup: '11 to 13 yrs',
    educationStage: 'Middle School · Grades 6–8',
    kicker: 'Purpose, independence, and leadership',
    tagline: 'I want to find my own way.',
    parentQuestion: '“How will you support my child through early adolescence?”',
    description: 'Flourish is a stage of purposeful inquiry, emerging identity, and leadership. Students build on strong academic foundations through increasingly complex concepts, structured reasoning, research, collaboration, and responsible technology use. Through Forge, Fly, Form, and Feed, learners connect classroom knowledge with industry, higher education, and community—developing confident voices and ethical global responsibility.',
    nurtureTags: [
      'Academic Analysis & Application',
      'Research & Critical Thinking',
      'Confident Communication',
      'Leadership & Initiative',
      'Digital Literacy & Responsible AI',
      'Identity, Resilience & Community',
    ],
    practicalExamples: [
      'Frame a research question, compare sources, and present a reasoned response.',
      'Connect an academic idea to a practical project through Forge, Fly, Form, or Feed.',
      'Plan a team task, share responsibilities, and reflect on the outcome.',
    ],
    progressIndicators: [
      'Applies knowledge and structured reasoning to unfamiliar problems.',
      'Plans multi-step work and takes responsibility for agreed actions.',
      'Uses technology thoughtfully and can explain choices about sources or tools.',
      'Communicates with confidence while listening to and learning from others.',
    ],
    imageUrl: '/images/academically-prepared-students-hd.jpg',
    secondaryImageUrl: '/images/scene-08-centre-industry-hd.jpg',
    imageAlt: 'GenBright Flourish stage middle school students demonstrating leadership and academic readiness',
    reverseLayout: true,
  },
]

interface PromisePathStage {
  id: string
  name: string
  age: string
  imageUrl: string
  imageAlt: string
  iconType: 'seed' | 'sprout' | 'sapling' | 'bloom' | 'flourish'
}

const PROMISE_PATH_STAGES: PromisePathStage[] = [
  {
    id: 'stage-seed',
    name: 'Seed',
    age: '2–3 years',
    imageUrl: '/images/scene-11-students-boardgame-hd.jpg',
    imageAlt: 'Seed stage early years students exploring counting and collaborative play',
    iconType: 'seed',
  },
  {
    id: 'stage-sprout',
    name: 'Sprout',
    age: '4–5 years',
    imageUrl: '/images/scene-02-happy-craft-hd.jpg',
    imageAlt: 'Sprout stage school girls collaborating on creative crafts',
    iconType: 'sprout',
  },
  {
    id: 'stage-sapling',
    name: 'Sapling',
    age: '6–8 years',
    imageUrl: '/images/scene-03-learner-reading-hd.jpg',
    imageAlt: 'Sapling stage school girl reading in library with GenBright lanyard',
    iconType: 'sapling',
  },
  {
    id: 'stage-bloom',
    name: 'Bloom',
    age: '9–10 years',
    imageUrl: '/images/scene-09-motion-paper-globe-hd.jpg',
    imageAlt: 'Bloom stage school girls collaborating on paper globe science inquiry',
    iconType: 'bloom',
  },
  {
    id: 'stage-flourish',
    name: 'Flourish',
    age: '11–13 years',
    imageUrl: '/images/cambridge-student-reading-library.jpg',
    imageAlt: 'Flourish stage students in school library reading and researching',
    iconType: 'flourish',
  },
]

function PromiseStageIcon({ type }: { type: 'seed' | 'sprout' | 'sapling' | 'bloom' | 'flourish' }) {
  if (type === 'seed') {
    return (
      <svg width="32" height="32" viewBox="0 0 28 28" fill="none" className="gb-promise-stage-icon">
        <path d="M14 24V14M14 14C14 10 10 6 5 7C5 12 9 14 14 14ZM14 14C14 10 18 6 23 7C23 12 19 14 14 14Z" stroke="#D49520" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#FFC548" fillOpacity="0.35" />
      </svg>
    )
  }
  if (type === 'sprout') {
    return (
      <svg width="32" height="32" viewBox="0 0 28 28" fill="none" className="gb-promise-stage-icon">
        <path d="M14 24V12M14 12C14 7 10 4 6 5C6 10 10 12 14 12ZM14 12C14 7 18 4 22 5C22 10 18 12 14 12ZM14 12V4" stroke="#D49520" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#FFC548" fillOpacity="0.35" />
      </svg>
    )
  }
  if (type === 'sapling') {
    return (
      <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="gb-promise-stage-icon">
        <path d="M16 28V6M16 18C13 18 9 14 10 10C14 10 16 14 16 18ZM16 14C19 14 23 10 22 6C18 6 16 10 16 14Z" stroke="#D49520" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#FFC548" fillOpacity="0.35" />
      </svg>
    )
  }
  if (type === 'bloom') {
    return (
      <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="gb-promise-stage-icon">
        <circle cx="16" cy="16" r="3.5" fill="#FFC548" stroke="#D49520" strokeWidth="2" />
        <path d="M16 4C17.5 7 17.5 9 16 10C14.5 9 14.5 7 16 4ZM16 28C17.5 25 17.5 23 16 22C14.5 23 14.5 25 16 28ZM4 16C7 17.5 9 17.5 10 16C9 14.5 7 14.5 4 16ZM28 16C25 17.5 23 17.5 22 16C23 14.5 25 14.5 28 16ZM7.5 7.5C10 9 11 11 10.5 12C9.5 11 7.5 10 7.5 7.5ZM24.5 24.5C22 23 21 21 21.5 20C22.5 21 24.5 22 24.5 24.5ZM7.5 24.5C10 23 11 21 10.5 20C9.5 21 7.5 22 7.5 24.5ZM24.5 7.5C22 9 21 11 21.5 12C22.5 11 24.5 10 24.5 7.5Z" fill="#FFC548" stroke="#D49520" strokeWidth="1.5" />
      </svg>
    )
  }
  return (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" className="gb-promise-stage-icon">
      <path d="M16 2L19.8 11.2L29.6 11.9L22.1 18.2L24.4 27.8L16 22.6L7.6 27.8L9.9 18.2L2.4 11.9L12.2 11.2L16 2Z" fill="#FFC548" stroke="#D49520" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

interface JourneyFaq {
  question: string
  answer: string
}

const PARENT_QUESTIONS: JourneyFaq[] = [
  {
    question: 'Which community is right for my child?',
    answer:
      'Age and grade provide the starting point; final placement follows admission policy and individual needs.',
  },
  {
    question: 'What if my child develops differently?',
    answer:
      'Children develop at different rates. We encourage careful observation, early family conversations and appropriate support.',
  },
  {
    question: 'Will younger children have formal academics?',
    answer:
      'Seed and Sprout focus on developmentally appropriate foundations through play, language, stories, numeracy and exploration.',
  },
  {
    question: 'How does Cambridge fit?',
    answer:
      'Cambridge Primary supports relevant primary years; earlier learning is developmentally designed.',
  },
  {
    question: 'Will children experience all 13 Learning Centres?',
    answer:
      'Centres are a school-wide ecosystem; participation varies by age, programme and timetable.',
  },
  {
    question: 'How will I know my child is happy and progressing?',
    answer:
      'Mentor observations, learning evidence, feedback and family communication complement appropriate academic assessment.',
  },
  {
    question: 'Can I visit before applying?',
    answer:
      'Families are encouraged to explore the campus and discuss their child’s needs with admissions.',
  },
]

function getFaqIcon(index: number) {
  switch (index) {
    case 0:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      )
    case 1:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      )
    case 2:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="9" height="9" rx="2" />
          <rect x="13" y="7" width="9" height="9" rx="2" />
          <rect x="7" y="13" width="9" height="9" rx="2" />
        </svg>
      )
    case 3:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      )
    case 4:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
      )
    case 5:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" />
          <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3" />
        </svg>
      )
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      )
  }
}

export function JourneyPage({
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
}: JourneyPageProps) {
  const mainRef = useRef<HTMLElement | null>(null)
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  // Section entrance animations observer
  useEffect(() => {
    const root = mainRef.current
    if (!root) return
    const sections = root.querySelectorAll<HTMLElement>('.gb-journey-hero, .gb-journey-section')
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
    // Safety fallback: ensure all sections are visible
    const timer = window.setTimeout(() => {
      sections.forEach((s) => s.classList.add('is-visible'))
    }, 600)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="gb-journey-page">
      {/* Site-wide Header */}
      <Header
        activeScene="journey"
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

      <main ref={mainRef} className="gb-journey-main">
        {/* ===================================================================
            HERO SECTION: MATCHING LEARNING PAGE HERO DESIGN & COLOR THEME
            =================================================================== */}
        <section className="gb-journey-hero" aria-label="Your Child's Journey Hero">
          <div className="gb-journey-hero__banner">
            <div className="gb-container gb-journey-hero__container">
              <div className="gb-journey-hero__content">
                {/* Kicker Pill */}
                <div className="gb-journey-hero__kicker-pill-wrap">
                  <span className="gb-journey-hero__kicker-pill">
                    YOUR CHILD’S JOURNEY
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="gb-journey-hero__title">
                  THE STORY OF{' '}
                  <span className="gb-journey-hero__title-accent">GROWING UP</span>
                </h1>

                {/* Subtitle Lead */}
                <div className="gb-journey-hero__lead-wrap">
                  <p className="gb-journey-hero__lead">
                    They grow a little every day. And somehow, all at once.
                  </p>
                </div>

                {/* Narrative Paragraphs */}
                <div className="gb-journey-hero__story">
                  <p className="gb-journey-hero__text">
                    Yesterday, they needed your hand to take their first step. Today, they want to do everything themselves. Tomorrow, they may ask questions you never imagined they would ask. There will be first friendships, first disagreements, first discoveries, first moments of independence—and days when they will still need the reassurance of being little.
                  </p>
                  <p className="gb-journey-hero__text">
                    As a parent, you know that growing up is not a straight line. Neither should learning be.
                  </p>
                  <p className="gb-journey-hero__text">
                    At GenBright, five learning communities recognise changing needs while protecting the curiosity, confidence and joy that make childhood extraordinary.
                  </p>
                </div>
              </div>
            </div>
            <HeroBreadcrumb currentLabel="Program" onBackHome={onBackHome} />
          </div>
        </section>

        {/* ===================================================================
            SECTION: FIVE COMMUNITIES. ONE CONTINUOUS JOURNEY (EXACT MOCKUP DESIGN)
            =================================================================== */}
        <section className="gb-journey-section gb-journey-stage-gallery-section" id="find-your-stage" aria-label="Find Your Child's Stage">
          <div className="gb-container">
            {/* Header */}
            <div className="gb-stage-gallery__header">
              <h2 className="gb-journey-section-title">
                <span className="gb-journey-title-dark">Find Your </span>
                <span className="gb-journey-title-accent">Child’s Stage</span>
              </h2>
              <p className="gb-stage-gallery__disclaimer">
                Age ranges are indicative; placement follows the published admission cut-off and individual needs.
              </p>
            </div>

            {/* Alternating Zig-Zag Rows matching user reference mockup */}
            <div className="gb-stage-rows-list">
              {STAGE_COMMUNITIES.map((stage) => (
                <article
                  key={stage.id}
                  id={stage.id}
                  className={`gb-stage-row ${stage.reverseLayout ? 'gb-stage-row--reversed' : ''}`}
                >
                  {/* Content Column */}
                  <div className="gb-stage-row__content">
                    {/* Leaf Icon + Kicker in Teal */}
                    <div className="gb-stage-row__kicker">
                      <span className="gb-stage-row__kicker-icon" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                        </svg>
                      </span>
                      <span className="gb-stage-row__kicker-text">{stage.kicker}</span>
                    </div>

                    <div className="gb-stage-row__heading">
                      <h3 className={`gb-stage-row__title gb-stage-row__title--${stage.id}`}>
                        {stage.name}
                      </h3>
                      <span className="gb-stage-row__age">({stage.ageGroup})</span>
                    </div>

                    {/* Description Paragraph */}
                    <p className="gb-stage-row__desc">
                      {stage.description}
                    </p>

                    {/* Horizontal Wrapping Tags with Circular Checkmarks */}
                    <div className="gb-stage-row__tags">
                      {stage.nurtureTags.map((tag, tIdx) => (
                        <span key={tIdx} className="gb-stage-row__tag-pill">
                          <span className="gb-stage-row__tag-check" aria-hidden="true">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            </svg>
                          </span>
                          <span className="gb-stage-row__tag-label">{tag}</span>
                        </span>
                      ))}
                    </div>

                    <a
                      className="gb-stage-row__explore"
                      href={`/program/${stage.id.replace('stage-', '')}`}
                      aria-label={`Explore more about ${stage.name.toLowerCase()}`}
                    >
                      <span>Explore More</span>
                      <span className="gb-stage-row__explore-arrow" aria-hidden="true">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                      </span>
                    </a>
                  </div>

                  {/* Image Column */}
                  <div className="gb-stage-row__media">
                    <div className="gb-stage-row__img-frame">
                      <img
                        src={stage.imageUrl}
                        alt={stage.imageAlt}
                        className="gb-stage-row__img"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION: 09 | ONE PROMISE, FIVE DIFFERENT PATHS (DESIGNED COMPONENT)
            =================================================================== */}
        <section className="gb-journey-section gb-promise-section" id="one-promise" aria-label="One Promise, Five Different Paths">
          <div className="gb-container">
            <div className="gb-promise-container">
              {/* Top Hero Split: Editorial Copy on Left + Featured School Girl on Right */}
              <div className="gb-promise-hero-grid">
                {/* Left Column: Heading, Copy & CTA */}
                <div className="gb-promise-content">
                  <h2 className="gb-promise-heading">
                    <span className="gb-promise-heading--dark">One Promise, </span>
                    <span className="gb-promise-heading--gold">Five Different Paths.</span>
                  </h2>

                  <p className="gb-promise-desc">
                    We will not assume that every child in the same age group learns in the same way. Through Individual Learning Goals, mentors seek to understand strengths, needs and progress. As children move between communities, goals evolve, but the principle remains: understand where your child is today and support their next meaningful step.
                  </p>

                </div>

                {/* Right Column: Featured GenBright School Girl Portrait with Artistic Doodles */}
                <div className="gb-promise-media">
                  <div className="gb-promise-media-card">
                    {/* Authentic School Learner Image Frame */}
                    <div className="gb-promise-portrait-wrap">
                      <img
                        src="/images/scene-03-learner-guitar-hd.jpg"
                        alt="GenBright student exploring individual strengths and creative passions in school uniform"
                        className="gb-promise-portrait-img"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom: Ascending Organic Pathway with 5 Learning Stage Nodes */}
              <div className="gb-promise-pathway-area">
                {/* Dotted Golden Trajectory Line Guide (Clean, No background colors or colored waves) */}
                <div className="gb-promise-pathway-bg" aria-hidden="true">
                  <svg className="gb-promise-pathway-svg" viewBox="0 0 1200 220" fill="none" preserveAspectRatio="none">
                    {/* Dotted Golden Trajectory Line */}
                    <path
                      d="M60 128 C 240 148, 440 98, 660 78 C 880 58, 1060 90, 1140 38"
                      fill="none"
                      stroke="#E5A93C"
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                    />
                  </svg>
                </div>

                {/* 5 Ascending Stage Nodes with Authentic School Girl & Student Images */}
                <div className="gb-promise-stages-track">
                  {PROMISE_PATH_STAGES.map((stage, idx) => (
                    <button
                      key={stage.id}
                      type="button"
                      className={`gb-promise-stage-node gb-promise-stage-node--${stage.iconType} gb-promise-stage-node--step-${idx + 1}`}
                      onClick={() => {
                        const el = document.getElementById(stage.id)
                        if (el) el.scrollIntoView({ behavior: 'smooth' })
                      }}
                      aria-label={`${stage.name} (${stage.age}) — Explore community`}
                      title={`${stage.name} (${stage.age})`}
                    >
                      {/* Doodle Icon on Top */}
                      <div className="gb-promise-stage-node__icon" aria-hidden="true">
                        <PromiseStageIcon type={stage.iconType} />
                      </div>

                      {/* Circular Student Photo with Gold Ring */}
                      <div className="gb-promise-stage-node__avatar">
                        <img
                          src={stage.imageUrl}
                          alt={stage.imageAlt}
                          className="gb-promise-stage-node__img"
                          loading="lazy"
                        />
                      </div>

                      {/* Dark Green Capsule Pill Badge */}
                      <div className="gb-promise-stage-node__pill">
                        <span className="gb-promise-stage-node__title">{stage.name}</span>
                        <span className="gb-promise-stage-node__age">({stage.age})</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION: PARENT QUESTIONS (FAQS ACCORDION DESIGN)
            =================================================================== */}
        <section className="gb-journey-section gb-journey-faq-section" id="parent-questions" aria-label="Parent Questions">
          <div className="gb-container">
            <div className="gb-journey-faq-container">
              {/* Header */}
              <div className="gb-journey-faq-header">
                <h2 className="gb-journey-faq-title">
                  Parent <span className="gb-journey-faq-title--gold">Questions</span>
                </h2>
              </div>

              {/* Accordion Questions List */}
              <div className="gb-journey-faq-list">
                {PARENT_QUESTIONS.map((item, qIdx) => {
                  const isActive = activeQuestion === qIdx
                  return (
                    <article
                      key={qIdx}
                      className={`gb-journey-faq-item ${isActive ? 'is-active' : ''} ${item.question === 'Can I visit before applying?' ? 'gb-journey-faq-item--centered' : ''}`}
                      onClick={() => setActiveQuestion(isActive ? null : qIdx)}
                    >
                      <div className="gb-journey-faq-item__header">
                        <div className="gb-journey-faq-item__icon-box" aria-hidden="true">
                          {getFaqIcon(qIdx)}
                        </div>
                        <h3 className="gb-journey-faq-item__q">
                          {item.question}
                        </h3>
                        <span className="gb-journey-faq-item__chevron" aria-hidden="true">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </span>
                      </div>

                      {isActive && (
                        <div className="gb-journey-faq-item__body">
                          <p className="gb-journey-faq-item__a">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer onScrollTo={(id) => onBackHome(id)} onOpenModal={onOpenModal} />
    </div>
  )
}

export default JourneyPage
