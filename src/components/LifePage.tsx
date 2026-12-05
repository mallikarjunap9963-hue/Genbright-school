import { useEffect, useRef, useState } from 'react'
import AOS from 'aos'
import { Header } from './Header'
import { Footer } from './Footer'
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
    kicker: 'WELCOME & BELONGING',
    title: 'The morning goodbye',
    paragraphs: [
      'Every morning, you entrust us with a little part of your world. A child who may have woken up excited, or one who finds it difficult to say goodbye today.',
      'At GenBright, we want every child to begin their day feeling welcomed, recognised and ready to belong. Before learning begins, a child must feel that this is a place for them.',
      'We understand that no two mornings are alike, and no two children arrive carrying quite the same feelings.',
    ],
    imageUrl: '/images/scene-06-circle-assembly-hd.jpg',
    imageAlt: 'Morning welcome, circle gathering and belonging at GenBright World School',
    badgeTheme: 'honey',
    timeOfDay: 'Morning Arrival · 8:15 AM',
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
    imageUrl: '/images/scene-09-motion-dining-lunch-hd.jpg',
    imageAlt: 'Healthy mealtimes, fellowship and self-care routines in GenBright dining pavilion',
    badgeTheme: 'honey',
    timeOfDay: 'Midday Meal & Friendship · 12:15 PM',
  },
  {
    id: 'life-scene-06',
    number: '06',
    kicker: 'MOVEMENT & SPORTS',
    title: 'A childhood should have room to run',
    paragraphs: [
      'Children need to stretch, climb, balance, run and discover what their bodies can do.',
      'Through physical education, sports, outdoor play and active learning, children develop coordination, confidence, teamwork and persistence.',
      'Movement is not only about competition; it is also about health, enjoyment, friendship and trying again.',
    ],
    imageUrl: '/images/handson-sports-court.jpg',
    imageAlt: 'Children playing basketball and running on GenBright outdoor sports court',
    badgeTheme: 'coral',
    timeOfDay: 'Physical Movement & Play · 1:15 PM',
  },
  {
    id: 'life-scene-07',
    number: '07',
    kicker: 'FRIENDSHIP & EMOTIONS',
    title: 'Will my child find friends?',
    paragraphs: [
      'Friendship is one of the most beautiful and sometimes difficult parts of growing up.',
      'Through daily interactions and Foster Emotional Intelligence, mentors encourage empathy, communication, self-awareness and constructive relationships.',
      'Learning how to be with others is also learning how to be yourself.',
    ],
    imageUrl: '/images/personal-progression-students.jpg',
    imageAlt: 'Mentor and student collaborating with empathy and mutual respect on paper globe',
    badgeTheme: 'teal',
    timeOfDay: 'Foster Emotional Wellbeing · 2:00 PM',
  },
  {
    id: 'life-scene-08',
    number: '08',
    kicker: 'REASSURANCE & SUPPORT',
    title: 'Not every day will be easy',
    paragraphs: [
      'Some days a child feels overwhelmed, an activity feels difficult or a friendship changes. Children deserve dignity and sensitivity in these moments.',
      'Our mentors seek to understand what is happening, respond appropriately and work with families when additional support is needed.',
      'Your child should never have to be perfect to deserve care.',
    ],
    imageUrl: '/images/scene-13-educator-mentoring-hd.jpg',
    imageAlt: 'Educator listening patiently and offering emotional reassurance to learner',
    badgeTheme: 'purple',
    timeOfDay: 'Mentoring & Individual Care · Ongoing',
  },
  {
    id: 'life-scene-09',
    number: '09',
    kicker: 'SAFETY & ENVIRONMENT',
    title: 'Peace of mind begins with care',
    paragraphs: [
      'Choosing a school means considering its environment, routines, supervision, communication and approach to wellbeing.',
      'Care and safety require consistent attention. Families should have clear information about verified school procedures, boundaries and whom children can approach for help.',
      'Trust grows through transparency, consistency and everyday responsibility.',
    ],
    imageUrl: '/images/scene-15-next-chapter-buses-hd.jpg',
    imageAlt: 'Campus transport, secure school perimeter and attentive pastoral supervision',
    badgeTheme: 'green',
    timeOfDay: 'Campus Safety & Safeguarding · Always',
  },
  {
    id: 'life-scene-10',
    number: '10',
    kicker: 'CAMPUS LIFE',
    title: 'Seven acres of possibility',
    paragraphs: [
      'A campus should do more than accommodate classrooms; it should invite discovery.',
      'Our seven-acre campus in Mokila brings together spaces for academics, creativity, nature, sports, making and community experiences.',
      'A beautiful learning environment is not simply something children look at. It is something they experience.',
    ],
    imageUrl: '/images/growth-memories-pavilion.jpg',
    imageAlt: 'Lush greenery, open pavilion and seven-acre sanctuary at GenBright World School',
    badgeTheme: 'botanical',
    timeOfDay: 'Seven-Acre Sanctuary · All Day',
  },
  {
    id: 'life-scene-11',
    number: '11',
    kicker: 'FIELD EXPERIENCES',
    title: 'The classroom without walls',
    paragraphs: [
      'A museum can make history real. A farm can reveal how food grows. A workshop can show how an idea becomes a product.',
      'Age-appropriate visits and field experiences connect classroom learning with the wider world. Preparation and reflection help transform outings into learning.',
      'We want children to return with new questions and deeper understanding.',
    ],
    imageUrl: '/images/scene-09-motion-montessori-map-hd.jpg',
    imageAlt: 'Students exploring real-world geography and interactive maps beyond walls',
    badgeTheme: 'navy',
    timeOfDay: 'Wider World Exploration · Term Experiences',
  },
  {
    id: 'life-scene-12',
    number: '12',
    kicker: 'OUR COMMUNITY',
    title: 'The people behind the moments',
    paragraphs: [
      'Behind every meaningful school day are mentors, educators, administrative colleagues, transport, housekeeping and maintenance teams.',
      'We recognise that the culture of a school is shaped by everyone who contributes to it.',
      'A school is not simply a collection of spaces. It is a community of people who care about what happens within them.',
    ],
    imageUrl: '/images/assessment-flip-mentor-students.jpg',
    imageAlt: 'GenBright educators, mentors and campus community gathering on courtyard steps',
    badgeTheme: 'botanical',
    timeOfDay: 'Mentors & Pastoral Care · Everyday',
  },
  {
    id: 'life-scene-13',
    number: '13',
    kicker: 'PARENT CONNECTION',
    title: 'What did you do at school today?',
    paragraphs: [
      'Sometimes the answer is simply: Nothing. But there was a whole day between goodbye and hello.',
      'Through mentor observations, learning documentation, feedback and communication, we aim to help families understand their child’s progress and experiences.',
      'Fix Parent Partnership encourages collaboration between home and school. Your observations matter as much as ours.',
    ],
    imageUrl: '/images/different-ways-learning-guitar.jpg',
    imageAlt: 'Child developing musical confidence and sharing stories of daily learning',
    badgeTheme: 'white',
    timeOfDay: 'Parent Partnership & Fix · Home-School Dialogue',
  },
  {
    id: 'life-scene-14',
    number: '14',
    kicker: 'WEEKEND CLUB',
    title: 'Childhood continues on weekends',
    paragraphs: [
      'Some children discover their interests through music. Others through sport, art, movement, making or technology.',
      'The GenBright Weekend Club offers opportunities to explore sports, creative arts, technology and practical experiences beyond the regular academic programme.',
      'Every child deserves opportunities to find something they love doing.',
    ],
    imageUrl: '/images/handson-classroom-desks.jpg',
    imageAlt: 'Weekend makers, arts, robotics and sports discovery in campus studios',
    badgeTheme: 'coral',
    timeOfDay: 'Saturday & Sunday Discovery · Ages 3–15',
  },
  {
    id: 'life-scene-15',
    number: '15',
    kicker: 'CINEMATIC CLOSING',
    title: 'And then, the journey home',
    paragraphs: [
      'You see them coming towards you. Perhaps they run. Perhaps they walk slowly, still thinking about something that happened.',
      'You notice paint on their fingers, mud on their shoes, confidence in their voice or a new skill they proudly want to share.',
      'Some days growth is easy to see. On others, it happens quietly—in a friendship, a question, a small act of independence or the courage to try again.',
      'GenBright World School. Where every day is part of their story.',
    ],
    imageUrl: '/images/learning-hero-campus-building.jpg',
    imageAlt: 'The golden afternoon journey home at GenBright World School',
    badgeTheme: 'amber',
    timeOfDay: 'Homecoming & Reflection · 3:30 PM',
  },
]

interface ParentQuestion {
  question: string
  answer: string
  theme: string
}

const PARENT_QUESTIONS: ParentQuestion[] = [
  {
    question: 'Will my child feel happy and comfortable?',
    answer: 'Belonging, settling in, mentor relationships and emotional wellbeing.',
    theme: 'honey',
  },
  {
    question: 'What will my child learn every day?',
    answer: 'Cambridge, experiential learning, life skills, movement and reflection.',
    theme: 'blue',
  },
  {
    question: 'How do you manage safety and care?',
    answer: 'Verified supervision, health, safeguarding, transport and communication policies.',
    theme: 'green',
  },
  {
    question: 'Will my child make friends?',
    answer: 'Social learning, emotional awareness and mixed-age experiences.',
    theme: 'teal',
  },
  {
    question: 'How will I know my child is progressing?',
    answer: 'Mentor observations, Individual Learning Goals, assessment and parent communication.',
    theme: 'purple',
  },
  {
    question: 'Can I see the school?',
    answer: 'Campus visit, school team introductions and learning spaces.',
    theme: 'coral',
  },
]

const getFaqIcon = (index: number) => {
  switch (index) {
    case 0:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      )
    case 1:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      )
    case 2:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      )
    case 3:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 4:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      )
    case 5:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      )
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      )
  }
}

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
  {
    id: 's09-3',
    imageUrl: '/images/scene-13-educator-guidance-hd.jpg',
    alt: 'Educators and mentors offering continuous personal attention and care',
  },
  {
    id: 's09-4',
    imageUrl: '/images/growth-memories-pavilion.jpg',
    alt: 'Protected natural campus grounds and safe outdoor environment',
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
  const [activeQuestion, setActiveQuestion] = useState<number | null>(0)
  const [scene09SlideIndex, setScene09SlideIndex] = useState(0)
  const mainRef = useRef<HTMLElement | null>(null)

  const handlePrevScene09Slide = () => {
    setScene09SlideIndex((prev) => (prev - 1 + SCENE09_SLIDES.length) % SCENE09_SLIDES.length)
  }

  const handleNextScene09Slide = () => {
    setScene09SlideIndex((prev) => (prev + 1) % SCENE09_SLIDES.length)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setScene09SlideIndex((prev) => (prev + 1) % SCENE09_SLIDES.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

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
        '.gb-life-page .gb-life-faq-item',
      ]

      document.querySelectorAll(textSelectors.join(',')).forEach((element) => {
        const htmlElement = element as HTMLElement
        const section = htmlElement.closest('section')
        const sectionId = section?.id

        const isRightColumn =
          Boolean(htmlElement.closest('.gb-scene02-content')) ||
          Boolean(htmlElement.closest('.gb-scene04-col--right')) ||
          Boolean(htmlElement.closest('.gb-scene08-editorial-content')) ||
          Boolean(htmlElement.closest('.gb-scene11-col-right')) ||
          Boolean(htmlElement.closest('.gb-scene15-content')) ||
          Boolean(htmlElement.closest('.gb-life-scene--reversed .gb-life-scene__content-col'))

        const isCenterHeader =
          sectionId === 'life-scene-03' ||
          sectionId === 'life-scene-07' ||
          Boolean(htmlElement.closest('.gb-scene12-center-content')) ||
          Boolean(htmlElement.closest('.gb-life-matters__header')) ||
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
        activeScene="scene-02"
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
          </div>
        </section>

        {/* ===================================================================
            SCENE 01: WELCOME & BELONGING (3-IMAGE COLLAGE WITH CIRCULAR ACCENTS)
            Matching reference media_1795758436900_fbfab09f.jpg
            =================================================================== */}
        <section className="gb-scene01-section" id="life-scene-01" aria-label="Welcome and Belonging">
          <div className="gb-container gb-scene01-container">
            <div className="gb-scene01-grid">
              {/* Left Column: Editorial Content matching Reference */}
              <div className="gb-scene01-content">
                <span className="gb-scene01-kicker">WELCOME &amp; BELONGING</span>
                <h2 className="gb-scene01-title">
                  {renderTwoToneTitle('The morning goodbye')}
                </h2>

                <p className="gb-scene01-paragraph">
                  Every morning, you entrust us with a little part of your world. A child who may have woken up excited, or one who finds it difficult to say goodbye today.
                </p>

                <p className="gb-scene01-paragraph">
                  At GenBright, we want every child to begin their day feeling welcomed, recognised and ready to belong. Before learning begins, a child must feel that this is a place for them.
                </p>

                <p className="gb-scene01-paragraph">
                  We understand that no two mornings are alike, and no two children arrive carrying quite the same feelings.
                </p>
              </div>

              {/* Right Column: Single Featured Image (Equal Height to Content) */}
              <div className="gb-scene01-visual-cluster gb-scene01-visual-cluster--single">
                <div className="gb-scene01-single-img-box">
                  <img
                    src="/images/learning-hero-campus-building.jpg"
                    alt="GenBright World School campus building and welcoming entrance"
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
            SCENE 02: EMOTIONAL ARRIVAL (FULL-BLEED 50/50 SPLIT MATCHING 2ND REFERENCE IMAGE)
            =================================================================== */}
        <section className="gb-scene02-section" id="life-scene-02" aria-label="Emotional Arrival">
          <div className="gb-scene02-grid">
            {/* Left Column: Full-Bleed Edge-to-Edge Image (50% width) */}
            <div className="gb-scene02-visual-wrapper">
              <img
                src="/images/scene-02-happy-craft-hd.jpg"
                alt="Mentor offering gentle reassurance and creative welcome to student"
                className="gb-scene02-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Right Column: 50% Editorial Content */}
            <div className="gb-scene02-content">
              <div className="gb-scene02-inner">
                <span className="gb-scene02-kicker">EMOTIONAL ARRIVAL</span>
                <h2 className="gb-scene02-title">
                  <span className="gb-life-title-dark">EVERY CHILD DESERVES<br />TO </span>
                  <span className="gb-life-title-accent">BE NOTICED</span>
                </h2>
                <div className="gb-scene02-body">
                  <p className="gb-scene02-paragraph">
                    Some children run towards their friends. Others need a little time. Our mentors seek to recognise how children are settling in, help them feel included and support their transition into learning.
                  </p>
                  <p className="gb-scene02-paragraph">
                    A warm greeting, a familiar routine, a quiet conversation or an invitation to join an activity can make a meaningful difference.
                  </p>
                  <p className="gb-scene02-paragraph">
                    Every feeling deserves understanding. Every child deserves respect.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SCENE 03: ACADEMIC LEARNING (3-PHOTO EDITORIAL GALLERY)
            Matching reference media_1795758372137_3761d46b.png
            - Centered title & description
            - 3 tall rounded-corner photos side by side
            =================================================================== */}
        <section className="gb-scene03-section" id="life-scene-03" aria-label="Academic Learning">
          <div className="gb-container gb-scene03-container">
            {/* Centered Header */}
            <div className="gb-scene03-header">
              <span className="gb-scene03-kicker">ACADEMIC LEARNING</span>
              <h2 className="gb-scene03-title">
                {renderTwoToneTitle('A classroom that feels alive')}
              </h2>
              <div className="gb-scene03-lead-wrap">
                <p className="gb-scene03-lead-desc">
                  Will my child enjoy learning? We believe a classroom should welcome questions, celebrate curiosity and treat mistakes as part of understanding. Cambridge International foundations meet inquiry, conversation, experimentation and meaningful practice.
                </p>
                <p className="gb-scene03-sub-desc">
                  The best learning does not end when the lesson ends. It continues in the questions children carry home.
                </p>
              </div>
            </div>

            {/* 4-Column Photo Gallery */}
            <div className="gb-scene03-gallery-grid">
              <div className="gb-scene03-gallery-item">
                <img
                  src="/images/cambridge-boy-reading-book.jpg"
                  alt="Student engaged in active reading and Cambridge academic inquiry"
                  loading="lazy"
                  decoding="async"
                  className="gb-scene03-gallery-img"
                />
              </div>

              <div className="gb-scene03-gallery-item">
                <img
                  src="/images/handson-classroom-desks.jpg"
                  alt="Students collaborating and investigating in dynamic learning environment"
                  loading="lazy"
                  decoding="async"
                  className="gb-scene03-gallery-img"
                />
              </div>

              <div className="gb-scene03-gallery-item">
                <img
                  src="/images/scene-03-learner-reading-hd.jpg"
                  alt="Independent study, questions, and thoughtful reflection"
                  loading="lazy"
                  decoding="async"
                  className="gb-scene03-gallery-img"
                />
              </div>

              <div className="gb-scene03-gallery-item">
                <img
                  src="/images/scene-09-motion-science-inquiry-hd.jpg"
                  alt="Active classroom science inquiry, curiosity and discovery"
                  loading="lazy"
                  decoding="async"
                  className="gb-scene03-gallery-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SCENE 04: EXPERIENTIAL DISCOVERY
            Matching reference media_1795757880195_f61b436b.png
            - White background, accent block beside title
            - 2-Column staggered layout:
              Left: Image 1 (top) + Text 1 (bottom)
              Right: Script Quote + Text 2 (top) + Image 2 (bottom)
            - No buttons, only specified text
            =================================================================== */}
        <section className="gb-scene04-editorial-section" id="life-scene-04" aria-label="Experiential Discovery">
          <div className="gb-container gb-scene04-editorial-container">
            {/* Top Header */}
            <div className="gb-scene04-header">
              <span className="gb-scene04-kicker">EXPERIENTIAL DISCOVERY</span>
              <h2 className="gb-scene04-title">
                {renderTwoToneTitle('The world beyond the classroom')}
              </h2>
            </div>

            {/* 2-Column Staggered Grid */}
            <div className="gb-scene04-staggered-grid">
              {/* Left Column: Top Image 1 + Bottom Text 1 */}
              <div className="gb-scene04-col gb-scene04-col--left">
                <div className="gb-scene04-img-frame">
                  <img
                    src="/images/handson-students-courtyard.jpg"
                    alt="Students exploring outdoor discovery and hands-on bridge building in campus courtyard"
                    className="gb-scene04-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="gb-scene04-text-block">
                  <p className="gb-scene04-paragraph">
                    Imagine your child learning about nature with soil on their hands, understanding measurement while building something or discovering teamwork on a sports field.
                  </p>
                </div>
              </div>

              {/* Right Column: Top Quote & Text 2 + Bottom Image 2 */}
              <div className="gb-scene04-col gb-scene04-col--right">
                <div className="gb-scene04-text-block gb-scene04-text-block--top">
                  <p className="gb-scene04-script-quote">
                    &ldquo;The world becomes more interesting when children are encouraged to explore it.&rdquo;
                  </p>
                  <p className="gb-scene04-paragraph">
                    Our 13 Learning Centres connect classroom knowledge with practical experiences, creativity, nature, technology, relationships and real-world discovery.
                  </p>
                </div>
                <div className="gb-scene04-img-frame">
                  <img
                    src="/images/scene-08-centre-making-hd.jpg"
                    alt="Hands-on making, creative problem-solving and mentor collaboration"
                    className="gb-scene04-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SCENE 05: MEALTIMES (EDITORIAL 3-COLUMN / 2-ROW GRID)
            Matching reference media_1795758907464_f94fa721.png
            - Yellow pill badge kicker
            - Stacked bold title: "FOOD, NOURISHMENT AND INDEPENDENCE"
            - Exact user content without extra tags or buttons
            =================================================================== */}
        <section className="gb-scene05-editorial-section" id="life-scene-05" aria-label="Mealtimes">
          <div className="gb-container gb-scene05-editorial-grid">
            {/* Row 1, Col 1: Header */}
            <div className="gb-scene05-cell gb-scene05-cell--header">
              <span className="gb-scene05-editorial-kicker">MEALTIMES</span>
              <h2 className="gb-scene05-editorial-title">
                <span className="gb-scene05-title-dark">FOOD, NOURISHMENT AND</span>{' '}
                <span className="gb-scene05-title-gold">INDEPENDENCE</span>
              </h2>
              <p className="gb-scene05-editorial-lead">
                Did my child eat well today? It is a simple question that can stay with you all afternoon.
              </p>
            </div>

            {/* Row 1, Col 2: Top Center Photo */}
            <div className="gb-scene05-cell gb-scene05-cell--top-img">
              <div className="gb-scene05-img-frame">
                <img
                  src="/images/growth-memories-pavilion.jpg"
                  alt="Spacious dining pavilion with natural light and orderly dining routines"
                  className="gb-scene05-editorial-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Row 1, Col 3: Top Right Text */}
            <div className="gb-scene05-cell gb-scene05-cell--top-text">
              <div className="gb-scene05-right-content">
                <div className="gb-scene05-accent-bar" aria-hidden="true" />
                <p className="gb-scene05-right-copy">
                  Families should communicate dietary needs so the school can respond within its verified food and care arrangements.
                </p>
              </div>
            </div>

            {/* Row 2, Col 1: Bottom Left Photo */}
            <div className="gb-scene05-cell gb-scene05-cell--bottom-left-img">
              <div className="gb-scene05-img-frame">
                <img
                  src="/images/scene-09-motion-dining-lunch-hd.jpg"
                  alt="Healthy mealtimes, fellowship and self-care routines in GenBright dining pavilion"
                  className="gb-scene05-editorial-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Row 2, Col 2: Bottom Center Text */}
            <div className="gb-scene05-cell gb-scene05-cell--bottom-center-text">
              <div className="gb-scene05-center-content">
                <p className="gb-scene05-paragraph-body">
                  Mealtimes also offer opportunities for routines, conversation, self-care and growing independence. Children practise handwashing, managing belongings and communicating their needs.
                </p>
              </div>
            </div>

            {/* Row 2, Col 3: Bottom Right Photo */}
            <div className="gb-scene05-cell gb-scene05-cell--bottom-right-img">
              <div className="gb-scene05-img-frame">
                <img
                  src="/images/scene-13-educator-mentoring-hd.jpg"
                  alt="Attentive pastoral mentors supporting student care and wellbeing"
                  className="gb-scene05-editorial-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SCENE 06: MOVEMENT & SPORTS (EDITORIAL EMERALD SECTION)
            =================================================================== */}
        <section className="gb-scene06-sports-section" id="life-scene-06" aria-label="Movement and Sports">
          <div className="gb-container gb-scene06-sports-grid">
            {/* Left Column: Heading + Paragraphs (exact content only, no extra text or buttons) */}
            <div className="gb-scene06-content">
              <span className="gb-scene06-kicker">MOVEMENT &amp; SPORTS</span>
              <h2 className="gb-scene06-title">
                {renderTwoToneTitle('A childhood should have room to run')}
              </h2>

              <div className="gb-scene06-body">
                <p className="gb-scene06-paragraph">
                  Children need to stretch, climb, balance, run and discover what their bodies can do.
                </p>
                <p className="gb-scene06-paragraph">
                  Through physical education, sports, outdoor play and active learning, children develop coordination, confidence, teamwork and persistence.
                </p>
                <p className="gb-scene06-paragraph">
                  Movement is not only about competition; it is also about health, enjoyment, friendship and trying again.
                </p>
              </div>
            </div>

            {/* Right Column: Hero Sports Photo Matching Reference */}
            <div className="gb-scene06-visual-col">
              <div className="gb-scene06-photo-frame">
                <img
                  src="/images/handson-sports-court.jpg"
                  alt="Children playing basketball and active sports on GenBright outdoor court"
                  className="gb-scene06-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SCENE 07: FRIENDSHIP & EMOTIONS (DIAGONAL STEPPED PROGRESSION DESIGN)
            Matching reference media_1795599837623_e93ff868.png with clean white background
            =================================================================== */}
        <section className="gb-scene07-stepped-section" id="life-scene-07" aria-label="Friendship and Emotions">
          <div className="gb-container gb-scene07-stepped-grid">
            {/* Left Content Column */}
            <div className="gb-scene07-stepped-left">
              <span className="gb-scene07-stepped-kicker">FRIENDSHIP & EMOTIONS</span>
              <h2 className="gb-scene07-stepped-title">
                {renderTwoToneTitle('Will my child find friends?')}
              </h2>
            </div>

            {/* Right Stepped Timeline Column (3 Styled Pill Cards Matching Reference) */}
            <div className="gb-scene07-stepped-right">
              {/* Step 1: Teal / Heart Pill Card */}
              <div className="gb-scene07-step-item gb-scene07-step-item--teal">
                <div className="gb-scene07-step-circle gb-scene07-step-circle--teal" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </div>
                <div className="gb-scene07-step-content">
                  <p className="gb-scene07-step-paragraph">
                    Friendship is one of the most beautiful and sometimes difficult parts of growing up.
                  </p>
                </div>
              </div>

              {/* Step 2: Amber / Users Pill Card */}
              <div className="gb-scene07-step-item gb-scene07-step-item--amber">
                <div className="gb-scene07-step-circle gb-scene07-step-circle--amber" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div className="gb-scene07-step-content">
                  <p className="gb-scene07-step-paragraph">
                    Through daily interactions and Foster Emotional Intelligence, mentors encourage empathy, communication, self-awareness and constructive relationships.
                  </p>
                </div>
              </div>

              {/* Step 3: Green / Star Pill Card */}
              <div className="gb-scene07-step-item gb-scene07-step-item--green">
                <div className="gb-scene07-step-circle gb-scene07-step-circle--green" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </div>
                <div className="gb-scene07-step-content">
                  <p className="gb-scene07-step-paragraph">
                    Learning how to be with others is also learning how to be yourself.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            REMAINING SCENES (08 TO 15): CHRONOLOGICAL DAY JOURNEY
            =================================================================== */}
        <div className="gb-life-scenes-container">
          {LIFE_SCENES.slice(7).map((scene, idx) => {
            if (scene.id === 'life-scene-08') {
              return (
                <section
                  key={scene.id}
                  id={scene.id}
                  className="gb-scene08-section"
                  aria-label="Reassurance &amp; Support - Not every day will be easy"
                >
                  <div className="gb-container gb-scene08-container">
                    <div className="gb-scene08-grid">
                      {/* Left: 2 Staggered Portrait Photos (matching reference layout) */}
                      <div className="gb-scene08-staggered-visual">
                        <div className="gb-scene08-photo-box gb-scene08-photo-box--left">
                          <img
                            src="/images/scene-13-educator-mentoring-hd.jpg"
                            alt="Mentor and student sharing a comforting, reassuring conversation"
                            loading="lazy"
                            decoding="async"
                            className="gb-scene08-staggered-img"
                          />
                        </div>
                        <div className="gb-scene08-photo-box gb-scene08-photo-box--right">
                          <img
                            src="/images/scene-13-educator-guidance-hd.jpg"
                            alt="Mentor patiently listening and supporting student growth"
                            loading="lazy"
                            decoding="async"
                            className="gb-scene08-staggered-img"
                          />
                        </div>
                      </div>

                      {/* Right: Editorial Content */}
                      <div className="gb-scene08-editorial-content">
                        <span className="gb-scene08-kicker">{scene.kicker}</span>
                        <h2 className="gb-scene08-title">
                          &ldquo;<span className="gb-life-title-dark">NOT EVERY DAY WILL </span><span className="gb-life-title-accent">BE EASY.</span>&rdquo;
                        </h2>

                        <div className="gb-scene08-body">
                          <p className="gb-scene08-paragraph">
                            Some days a child feels overwhelmed, an activity feels difficult or a friendship changes. Children deserve dignity and sensitivity in these moments.
                          </p>
                          <p className="gb-scene08-paragraph">
                            Our mentors seek to understand what is happening, respond appropriately and work with families when additional support is needed.
                          </p>
                          <p className="gb-scene08-paragraph">
                            Your child should never have to be perfect to deserve care.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )
            }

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

        {/* ===================================================================
            SECTION: WHAT MATTERS MOST TO YOU? (PARENT-FIRST INTERACTIVE EXP)
            =================================================================== */}
        <section className="gb-life-matters-section" id="what-matters-most">
          <div className="gb-container gb-life-matters__container">
            <div className="gb-life-matters__card">
              <div className="gb-life-matters__header">
                <span className="gb-life-kicker gb-life-kicker--gold">
                  EXPLORE WHAT MATTERS
                </span>
                <h2 className="gb-life-matters__title">
                  {renderTwoToneTitle('What matters most to you?')}
                </h2>
                <p className="gb-life-matters__lead">
                  A parent-first interactive navigation experience: let families enter through the question closest to their heart.
                </p>
              </div>

              <div className="gb-life-matters__accordion">
                {[0, 1].map((colIdx) => (
                  <div key={colIdx} className="gb-life-matters__col">
                    {PARENT_QUESTIONS.map((item, qIdx) => {
                      if (qIdx % 2 !== colIdx) return null
                      const isActive = activeQuestion === qIdx
                      return (
                        <article
                          key={qIdx}
                          className={`gb-life-faq-item ${isActive ? 'is-active' : ''}`}
                          onClick={() => setActiveQuestion(isActive ? null : qIdx)}
                        >
                          <div className="gb-life-faq-item__header">
                            <div className="gb-life-faq-item__icon-box" aria-hidden="true">
                              {getFaqIcon(qIdx)}
                            </div>
                            <h3 className="gb-life-faq-item__q">
                              {item.question}
                            </h3>
                            <span className="gb-life-faq-item__chevron" aria-hidden="true">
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
                            <div className="gb-life-faq-item__body">
                              <p className="gb-life-faq-item__a">
                                {item.answer}
                              </p>
                            </div>
                          )}
                        </article>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            CLOSING CTA (FULL-WIDTH EDGE-TO-EDGE WITH BUSES BG & BLUE GRADIENT DESIGN)
            =================================================================== */}
        <section className="gb-life-closing-cta" id="admissions-cta" aria-label="Come see the world your child could call their own">
          <div className="gb-life-closing-cta__container">
            <div className="gb-life-closing-cta__stage">
              {/* Background Image: School Buses & Campus Tree */}
              <div className="gb-life-closing-cta__bg" aria-hidden="true">
                <img
                  src="/images/scene-15-next-chapter-buses-hd.jpg"
                  alt="GenBright World School buses and campus grounds beneath open sky"
                  className="gb-life-closing-cta__bg-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gb-life-closing-cta__gradient" />
              </div>

              <div className="gb-life-closing-cta__inner">
                <div className="gb-life-closing-cta__content">
                  <span className="gb-life-closing-cta__kicker">
                    VISIT GENBRIGHT WORLD SCHOOL
                  </span>

                  <h2 className="gb-life-closing-cta__title">
                    <span className="gb-life-closing-cta__line1">COME SEE THE WORLD YOUR CHILD</span>
                    <span className="gb-life-closing-cta__line2">COULD CALL THEIR OWN.</span>
                  </h2>

                  <div className="gb-life-closing-cta__ctas">
                    <button
                      type="button"
                      className="gb-life-closing-btn gb-life-closing-btn--gold"
                      onClick={() => onOpenModal('campus-visit')}
                    >
                      <span>Book a Campus Visit</span>
                      <span className="gb-life-closing-btn__arrow" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7" />
                          <polyline points="7 7 17 7 17 17" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Site Footer */}
      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
