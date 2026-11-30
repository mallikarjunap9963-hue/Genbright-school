import { useState, useEffect, useRef, type ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import './AdmissionsPage.css'

interface AdmissionsPageProps {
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

interface FAQItem {
  question: string
  answer: string
}

const ADMISSION_FAQS: FAQItem[] = [
  {
    question: 'When are admissions open?',
    answer:
      'Admissions for Academic Year 2027–28 are currently open for Nursery to Grade 8. Families are encouraged to apply early as seats in each learning community are intentionally limited to maintain optimal mentor-to-learner ratios.',
  },
  {
    question: 'Can we visit together?',
    answer:
      'Yes, absolutely. We warmly encourage parents and children to visit the campus together, explore our learning environments, meet mentors, and experience our community firsthand.',
  },
  {
    question: 'Which curriculum is followed?',
    answer:
      'GenBright follows developmentally designed foundational programmes in the early stages (Seed & Sprout), transitioning seamlessly to the internationally recognized Cambridge Primary and Lower Secondary frameworks in later stages.',
  },
  {
    question: 'Can a child transfer from another curriculum?',
    answer:
      'Yes. Our admissions team and pastoral mentors provide personalized transition support to ensure children moving from CBSE, ICSE, or state boards settle smoothly and with confidence.',
  },
  {
    question: 'Are food and transport compulsory?',
    answer:
      'Wholesome, child-friendly nutrition and safe, GPS-tracked school transport with female bus attendants and CCTV are available across key city routes. Specific family requirements can be discussed during admission.',
  },
  {
    question: 'What records are required?',
    answer:
      'Basic verification records include the child’s birth certificate, recent photographs, immunization details, and previous academic reports (for Grade 1 upwards).',
  },
  {
    question: 'How are children supported in transition?',
    answer:
      'Our Transitions with Care framework includes mentor observations, warm buddy pairings, and gentle orientation schedules so every child feels emotionally secure and celebrated from day one.',
  },
]

interface AdmissionStep {
  number: string
  title: string
  desc: string
  colorClass: string
  icon: ReactNode
}

const ADMISSION_STEPS: AdmissionStep[] = [
  {
    number: '01',
    title: 'Begin with a conversation',
    desc: 'Tell us about your child, your preferred grade and your hopes for their education.',
    colorClass: 'gb-adm-step-card--gold',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Experience GenBright',
    desc: 'Arrange a family campus visit to see classrooms, the farm, sports spaces and Learning Centres.',
    colorClass: 'gb-adm-step-card--emerald',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m2 7 10-5 10 5-10 5z" />
        <path d="M12 22V12" />
        <path d="M22 17v-5" />
        <path d="M2 17v-5" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Meet and understand',
    desc: 'Discuss Cambridge learning, Individual Learning Goals, daily life and your child’s needs.',
    colorClass: 'gb-adm-step-card--navy',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Review admission details',
    desc: 'Understand eligibility, required records and the admission process.',
    colorClass: 'gb-adm-step-card--teal',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Complete enrolment',
    desc: 'Submit the application and supporting documents; await the school’s formal admission decision.',
    colorClass: 'gb-adm-step-card--amber',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    number: '06',
    title: 'Prepare for the first day',
    desc: 'Receive joining guidance, school routines and information to help your child settle in.',
    colorClass: 'gb-adm-step-card--forest',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
]

export function AdmissionsPage({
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
}: AdmissionsPageProps) {
  const mainRef = useRef<HTMLElement | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx)
  }

  useEffect(() => {
    document.title = 'Admissions at GenBright | GenBright World School'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  // Section entrance animations observer
  useEffect(() => {
    const root = mainRef.current
    if (!root) return
    const sections = root.querySelectorAll<HTMLElement>('.gb-admissions-hero, .gb-adm-section')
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
    <div className="gb-admissions-page">
      {/* Site-wide Header */}
      <Header
        activeScene="admissions"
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

      <main ref={mainRef} className="gb-admissions-main">
        {/* ===================================================================
            EXISTING HERO SECTION (MATCHING LEARNING & JOURNEY HERO THEME)
            =================================================================== */}
        <section className="gb-admissions-hero" aria-label="Admissions at GenBright Hero">
          <div className="gb-admissions-hero__banner">
            <div className="gb-container gb-admissions-hero__container">
              <div className="gb-admissions-hero__content">
                {/* Eyebrow Kicker Pill */}
                <div className="gb-admissions-hero__kicker-pill-wrap">
                  <span className="gb-admissions-hero__kicker-pill">
                    Admissions 2027–28
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="gb-admissions-hero__title">
                  <span className="gb-admissions-hero__title-line1">ADMISSIONS AT</span>
                  <span className="gb-admissions-hero__title-accent">GENBRIGHT.</span>
                </h1>

                {/* Subtitle Lead */}
                <div className="gb-admissions-hero__lead-wrap">
                  <p className="gb-admissions-hero__lead">
                    Every extraordinary journey begins with a small step.
                  </p>
                </div>

                {/* Academic Year Badge */}
                <div className="gb-admissions-hero__badge-wrap">
                  <span className="gb-admissions-hero__badge">
                    <span className="gb-admissions-hero__badge-icon" aria-hidden="true">🎓</span>
                    <span>ACADEMIC YEAR 2027–28 • NURSERY TO GRADE 8</span>
                  </span>
                </div>

                {/* Narrative Story Paragraph */}
                <div className="gb-admissions-hero__story">
                  <p className="gb-admissions-hero__text">
                    A publication-ready, parent-centred website narrative with a detachable student admission application and campus visit enquiry form.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 01: THE FIRST STEP (MATCHING 2ND IMAGE 2x2 GRID DESIGN)
            =================================================================== */}
        <section id="admission-first-step" className="gb-adm-section gb-adm-first-step-section" aria-label="The First Step">
          <div className="gb-container">
            <div className="gb-adm-first-step-layout">
              {/* Left Column: Pill, Big Two-Tone Title, Divider, Paragraphs & CTAs */}
              <div className="gb-adm-first-step__content">
                <span className="gb-adm-pill gb-adm-pill--gold">01 / The first step</span>

                <h2 className="gb-adm-first-step__title">
                  <span className="gb-adm-title-dark">YOU ARE NOT SIMPLY CHOOSING CLASSROOMS. </span>
                  <span className="gb-adm-title-accent">YOU ARE CHOOSING PEOPLE WHO WILL BECOME PART OF YOUR CHILD’S EVERYDAY LIFE.</span>
                </h2>

                <div className="gb-adm-first-step__divider" aria-hidden="true" />

                <p className="gb-adm-first-step__lead">
                  Perhaps you have been looking for a school where your child will be understood. A place where academic learning is meaningful, curiosity is encouraged and childhood is respected. Perhaps your child is entering school for the first time, or perhaps you are looking for an environment that better reflects the learner they are becoming.
                </p>

                <p className="gb-adm-first-step__text">
                  Whatever brings you here, we know choosing a school is a significant decision. At GenBright, we want your admissions journey to be thoughtful, welcoming and personal. Ask questions. Explore our learning spaces. Meet the people behind our philosophy. Tell us about your child.
                </p>

                <div className="gb-adm-cta-group">
                  <button
                    type="button"
                    className="gb-adm-btn gb-adm-btn--primary"
                    onClick={() => onOpenModal('admissions')}
                  >
                    <span>Begin Your Enquiry</span>
                    <span className="gb-adm-btn__arrow" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="gb-adm-btn gb-adm-btn--outline"
                    onClick={() => onOpenModal('admissions')}
                  >
                    <span>Book a Campus Visit</span>
                    <span className="gb-adm-btn__arrow" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </button>
                  {onOpenLearning && (
                    <button
                      type="button"
                      className="gb-adm-btn gb-adm-btn--outline"
                      onClick={onOpenLearning}
                    >
                      <span>Explore Our Philosophy</span>
                      <span className="gb-adm-btn__arrow" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="7" y1="17" x2="17" y2="7" />
                          <polyline points="7 7 17 7 17 17" />
                        </svg>
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: 2x2 Photo Grid matching the Reference Design */}
              <div className="gb-adm-first-step__gallery" role="region" aria-label="GenBright Learning Environments">
                {/* Grid Item 01 */}
                <div className="gb-adm-gallery-card">
                  <div className="gb-adm-gallery-card__media">
                    <img
                      src="/images/cambridge-student-reading-library.jpg"
                      alt="Thoughtful Classrooms at GenBright World School"
                      className="gb-adm-gallery-card__img"
                      loading="lazy"
                    />
                    <div className="gb-adm-gallery-card__overlay" />
                    <span className="gb-adm-gallery-card__num">01</span>
                    <div className="gb-adm-gallery-card__info">
                      <h3 className="gb-adm-gallery-card__title">Thoughtful Classrooms</h3>
                      <p className="gb-adm-gallery-card__sub">Meaningful Academic Discovery</p>
                    </div>
                  </div>
                </div>

                {/* Grid Item 02 */}
                <div className="gb-adm-gallery-card">
                  <div className="gb-adm-gallery-card__media">
                    <img
                      src="/images/community-mentors-collaboration.jpg"
                      alt="Nurturing Mentors at GenBright World School"
                      className="gb-adm-gallery-card__img"
                      loading="lazy"
                    />
                    <div className="gb-adm-gallery-card__overlay" />
                    <span className="gb-adm-gallery-card__num">02</span>
                    <div className="gb-adm-gallery-card__info">
                      <h3 className="gb-adm-gallery-card__title">Nurturing Mentors</h3>
                      <p className="gb-adm-gallery-card__sub">Everyday Guiding Relationships</p>
                    </div>
                  </div>
                </div>

                {/* Grid Item 03 */}
                <div className="gb-adm-gallery-card">
                  <div className="gb-adm-gallery-card__media">
                    <img
                      src="/images/handson-students-courtyard.jpg"
                      alt="Creative Spaces at GenBright World School"
                      className="gb-adm-gallery-card__img"
                      loading="lazy"
                    />
                    <div className="gb-adm-gallery-card__overlay" />
                    <span className="gb-adm-gallery-card__num">03</span>
                    <div className="gb-adm-gallery-card__info">
                      <h3 className="gb-adm-gallery-card__title">Creative Spaces</h3>
                      <p className="gb-adm-gallery-card__sub">Curiosity & Active Expression</p>
                    </div>
                  </div>
                </div>

                {/* Grid Item 04 */}
                <div className="gb-adm-gallery-card">
                  <div className="gb-adm-gallery-card__media">
                    <img
                      src="/images/growth-memories-pavilion.jpg"
                      alt="Campus Community at GenBright World School"
                      className="gb-adm-gallery-card__img"
                      loading="lazy"
                    />
                    <div className="gb-adm-gallery-card__overlay" />
                    <span className="gb-adm-gallery-card__num">04</span>
                    <div className="gb-adm-gallery-card__info">
                      <h3 className="gb-adm-gallery-card__title">Campus Community</h3>
                      <p className="gb-adm-gallery-card__sub">Where Learners Belong & Flourish</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 02: FIND YOUR CHILD'S LEARNING COMMUNITY (FULL BACKGROUND STAGE)
            =================================================================== */}
        <section id="admission-community" className="gb-adm-section gb-adm-community-section" aria-label="Learning Community Eligibility">
          <div className="gb-adm-community-stage">
            {/* Background Image: Students and Mentor on Campus */}
            <div className="gb-adm-community__bg" aria-hidden="true">
              <img
                src="/images/personal-progression-students.jpg"
                alt="GenBright students and mentor learning together"
                className="gb-adm-community__bg-img"
                loading="lazy"
                decoding="async"
              />
              <div className="gb-adm-community__gradient" />
            </div>

            <div className="gb-container gb-adm-community__inner">
              <div className="gb-adm-community-content">
                <span className="gb-adm-pill gb-adm-pill--gold">02 / Find your child’s learning community</span>
                <h3 className="gb-adm-community-title">
                  <span className="gb-adm-title-white">INTENTIONAL PATHWAYS FOR </span>
                  <span className="gb-adm-title-accent">EVERY AGE & STAGE.</span>
                </h3>
                <p className="gb-adm-community-text">
                  Our admissions team will help identify the appropriate learning community using the school’s age cut-off rules, previous schooling and individual learning needs. Age ranges are indicative, not a substitute for the published eligibility policy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 03: YOUR ADMISSIONS JOURNEY (OFFSET LAYERED CARDS)
            =================================================================== */}
        <section id="admission-process" className="gb-adm-section gb-adm-journey-section" aria-label="Your Admissions Journey">
          <div className="gb-container">
            <div className="gb-adm-journey-header">
              <span className="gb-adm-pill gb-adm-pill--gold">03 / Your admissions journey</span>
              <h2 className="gb-adm-journey-title">
                <span className="gb-adm-title-dark">A THOUGHTFUL, CLEAR </span>
                <span className="gb-adm-title-accent">PATHWAY FORWARD.</span>
              </h2>
            </div>

            <div className="gb-adm-journey-cards-grid">
              {ADMISSION_STEPS.map((step) => (
                <div key={step.number} className={`gb-adm-step-card ${step.colorClass}`}>
                  {/* Offset solid colored block (top-left) */}
                  <div className="gb-adm-step-card__backdrop" aria-hidden="true" />

                  {/* Offset outline wireframe block (bottom-right) */}
                  <div className="gb-adm-step-card__outline" aria-hidden="true" />

                  {/* Main white elevated card */}
                  <div className="gb-adm-step-card__body">
                    <div className="gb-adm-step-card__icon" aria-hidden="true">
                      {step.icon}
                    </div>
                    <h3 className="gb-adm-step-card__title">
                      {step.number} &nbsp;{step.title}
                    </h3>
                    <p className="gb-adm-step-card__desc">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 04: COME EXPERIENCE THE CAMPUS (ARCHITECTURAL PURPLE STAGE)
            =================================================================== */}
        <section id="admission-experience" className="gb-adm-section gb-adm-experience-section" aria-label="Come Experience the Campus">
          <div className="gb-container">
            <div className="gb-adm-experience-card">
              {/* Background Architectural Golden Ratio Lines & Ambient Glow */}
              <div className="gb-adm-exp__bg-glow" aria-hidden="true" />
              <svg className="gb-adm-exp__spiral" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M600 400C600 179.086 420.914 0 200 0C79.086 0 0 79.086 0 200C0 274.609 60.391 335 135 335C187.467 335 230 292.467 230 240C230 204.101 200.899 175 165 175C140.147 175 120 195.147 120 220C120 231.046 128.954 240 140 240" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
                <rect x="0" y="0" width="600" height="400" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <line x1="200" y1="0" x2="200" y2="400" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <line x1="200" y1="200" x2="600" y2="200" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              </svg>

              <div className="gb-adm-experience-inner">
                {/* Left: Notched / Chamfered Framed Photo with Overlapping Tour Clock Badge */}
                <div className="gb-adm-exp__media-wrap">
                  <div className="gb-adm-exp__photo-frame">
                    <img
                      src="/images/gbws-campus-building.jpg"
                      alt="GenBright World School campus grounds and modern learning architecture"
                      className="gb-adm-exp__photo-img"
                      loading="lazy"
                    />
                    <div className="gb-adm-exp__photo-tint" />
                  </div>

                  {/* Overlapping Floating Tour Clock Badge (Matching Reference Design) */}
                  <div className="gb-adm-exp__clock-badge" title="Book a Family Campus Tour">
                    <svg className="gb-adm-exp__clock-svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
                      <circle cx="30" cy="30" r="28" fill="#ffffff" stroke="#132C20" strokeWidth="2.5" />
                      <circle cx="30" cy="30" r="3" fill="#721bc7" />
                      <line x1="30" y1="30" x2="30" y2="14" stroke="#132C20" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="30" y1="30" x2="41" y2="25" stroke="#721bc7" strokeWidth="2.2" strokeLinecap="round" />
                      {/* Hour notch points */}
                      <circle cx="30" cy="7" r="1.5" fill="#132C20" />
                      <circle cx="53" cy="30" r="1.5" fill="#132C20" />
                      <circle cx="30" cy="53" r="1.5" fill="#132C20" />
                      <circle cx="7" cy="30" r="1.5" fill="#132C20" />
                    </svg>
                  </div>
                </div>

                {/* Right: Editorial Typography, Highlight Metrics & Motto */}
                <div className="gb-adm-exp__content">
                  <div className="gb-adm-exp__eyebrow-row">
                    <span className="gb-adm-exp__pill">04 / Come experience the campus</span>
                  </div>

                  <h2 className="gb-adm-exp__title">
                    Some things are best understood by being here.
                  </h2>

                  <p className="gb-adm-exp__desc">
                    Walk through the spaces, meet our team, ask the questions that matter to your family and bring your child to experience the environment. We want you to leave with a genuine sense of whether your child could belong here.
                  </p>

                  {/* Motto Tag (Matching Exact User Text) */}
                  <div className="gb-adm-exp__motto">
                    <span className="gb-adm-exp__motto-icon" aria-hidden="true">★</span>
                    <span className="gb-adm-exp__motto-text">
                      COME WITH YOUR QUESTIONS. LEAVE WITH A CLEARER PICTURE.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 06: PREPARING FOR THE FIRST DAY
            =================================================================== */}
        <section id="admission-prep" className="gb-adm-section gb-adm-prep-section" aria-label="Preparing for the First Day">
          <div className="gb-container">
            <div className="gb-adm-prep-header">
              <span className="gb-adm-pill gb-adm-pill--gold">06 / Preparing for the first day</span>
              <h2 className="gb-adm-prep-title">
                <span className="gb-adm-title-dark">A SMOOTH START </span>
                <span className="gb-adm-title-accent">FOR EVERY CHILD.</span>
              </h2>
              <p className="gb-adm-prep-lead">
                A new school brings new routines, people and experiences. Some children settle quickly; others need more time. We support families through relevant joining information, communication arrangements and age-appropriate guidance.
              </p>
            </div>

            {/* Checklist Grid */}
            <div className="gb-adm-checklist-grid">
              <div className="gb-adm-check-item">
                <span className="gb-adm-check-icon" aria-hidden="true">✓</span>
                <span>Confirm joining date and school calendar</span>
              </div>
              <div className="gb-adm-check-item">
                <span className="gb-adm-check-icon" aria-hidden="true">✓</span>
                <span>Confirm food and transport options</span>
              </div>
              <div className="gb-adm-check-item">
                <span className="gb-adm-check-icon" aria-hidden="true">✓</span>
                <span>Submit required records</span>
              </div>
              <div className="gb-adm-check-item">
                <span className="gb-adm-check-icon" aria-hidden="true">✓</span>
                <span>Review parent communication channels</span>
              </div>
              <div className="gb-adm-check-item">
                <span className="gb-adm-check-icon" aria-hidden="true">✓</span>
                <span>Review uniform and stationery arrangements</span>
              </div>
              <div className="gb-adm-check-item">
                <span className="gb-adm-check-icon" aria-hidden="true">✓</span>
                <span>Prepare your child through reassuring conversations</span>
              </div>
              <div className="gb-adm-check-item">
                <span className="gb-adm-check-icon" aria-hidden="true">✓</span>
                <span>Discuss health and dietary information</span>
              </div>
              <div className="gb-adm-check-item">
                <span className="gb-adm-check-icon" aria-hidden="true">✓</span>
                <span>Establish calm morning and evening routines early</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTIONS 07, 08, 09: A SCHOOL THAT LISTENS, PARENT QUESTIONS, INVITATION (NO CARD BOXES)
            =================================================================== */}
        <section id="admission-faqs-invitation" className="gb-adm-section gb-adm-trio-section" aria-label="Questions and Invitation">
          <div className="gb-container">
            <div className="gb-adm-trio-grid">
              {/* Column 07: A school that listens */}
              <div className="gb-adm-trio-col gb-adm-trio-col--listens">
                <span className="gb-adm-pill gb-adm-pill--gold">07 / A school that listens</span>
                <h3 className="gb-adm-trio-title">
                  <span className="gb-adm-title-dark">Understanding </span>
                  <span className="gb-adm-title-accent">the learner.</span>
                </h3>
                <p className="gb-adm-body-text">
                  What makes your child laugh? What do they love doing? What worries them? What are they proud of? What has their learning journey been like so far? These conversations matter. Admissions should help us understand the learner—not only collect information.
                </p>
                <div className="gb-adm-child-photo">
                  <img
                    src="/images/promise-girl-cropped.png"
                    alt="Young student smiling thoughtfully in conversation"
                    className="gb-adm-child-img"
                    loading="lazy"
                  />
                </div>
                <div className="gb-adm-motto-tag">
                  BEFORE WE CAN SUPPORT A CHILD’S GROWTH, WE MUST BEGIN BY GETTING TO KNOW THEM.
                </div>
              </div>

              {/* Column 08: Parent questions (Interactive Accordion) */}
              <div className="gb-adm-trio-col gb-adm-trio-col--faqs">
                <span className="gb-adm-pill gb-adm-pill--gold">08 / Parent questions</span>
                <h3 className="gb-adm-trio-title">
                  <span className="gb-adm-title-dark">Frequently </span>
                  <span className="gb-adm-title-accent">Asked Questions.</span>
                </h3>
                <div className="gb-adm-faqs-list" role="region" aria-label="Frequently Asked Questions">
                  {ADMISSION_FAQS.map((faq, idx) => (
                    <div
                      key={idx}
                      className={`gb-adm-faq-item ${openFaq === idx ? 'is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="gb-adm-faq-trigger"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={openFaq === idx}
                      >
                        <span className="gb-adm-faq-q">{faq.question}</span>
                        <span className="gb-adm-faq-toggle" aria-hidden="true">
                          {openFaq === idx ? '−' : '+'}
                        </span>
                      </button>
                      {openFaq === idx && (
                        <div className="gb-adm-faq-body">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 09: The invitation */}
              <div id="campus-visits" className="gb-adm-trio-col gb-adm-trio-col--invitation">
                <span className="gb-adm-pill gb-adm-pill--gold">09 / The invitation</span>
                <h3 className="gb-adm-trio-title">
                  <span className="gb-adm-title-dark">An Open </span>
                  <span className="gb-adm-title-accent">Door.</span>
                </h3>
                <p className="gb-adm-body-text">
                  You do not need to have made your decision before visiting us. You may still be exploring, comparing possibilities or wondering what your child needs next. We would love to hear about your child, show you our learning environment and help you understand what GenBright can offer.
                </p>
                <div className="gb-adm-invitation-actions">
                  <button
                    type="button"
                    className="gb-adm-btn gb-adm-btn--primary"
                    onClick={() => onOpenModal('admissions')}
                  >
                    <span>Visit GenBright</span>
                    <span className="gb-adm-btn__arrow" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </button>
                </div>
                <div className="gb-adm-brand-statement">
                  <strong>GENBRIGHT WORLD SCHOOL</strong> — WHERE A BEAUTIFUL JOURNEY OF LEARNING BEGINS.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 10: BOTTOM BANNER & APPLICATION FORM DOWNLOAD
            =================================================================== */}
        <section className="gb-adm-section gb-adm-footer-banner-section" aria-label="Student Admission Application Download">
          <div className="gb-container">
            <div className="gb-adm-bottom-banner">
              {/* Left Column: Campus View & Contact Details */}
              <div className="gb-adm-bottom-info">
                <div className="gb-adm-bottom-campus-thumb">
                  <img
                    src="/images/gbws-campus-building.jpg"
                    alt="GenBright World School Campus main facade"
                    className="gb-adm-bottom-campus-img"
                    loading="lazy"
                  />
                </div>
                <div className="gb-adm-bottom-tags">
                  <span>Book your campus visit</span>
                  <span className="gb-adm-bottom-dot" aria-hidden="true">•</span>
                  <span>Begin an admission enquiry</span>
                </div>
                <div className="gb-adm-bottom-contact">
                  <a href="mailto:admissions@genbright.in" className="gb-adm-bottom-contact-link">
                    admissions@genbright.in
                  </a>
                  <span className="gb-adm-bottom-dot" aria-hidden="true">•</span>
                  <a href="https://www.genbright.in" target="_blank" rel="noopener noreferrer" className="gb-adm-bottom-contact-link">
                    www.genbright.in
                  </a>
                </div>
              </div>

              {/* Right Column: Download Application Card */}
              <div className="gb-adm-download-card">
                <h3 className="gb-adm-download-title">Student Admission Application Form</h3>
                <p className="gb-adm-download-subtitle">Nursery to Grade 8 | Complete in block letters.</p>
                <button
                  type="button"
                  className="gb-adm-download-btn"
                  onClick={() => onOpenModal('admissions')}
                >
                  <span aria-hidden="true">📥</span>
                  <span>Download Form</span>
                </button>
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

export default AdmissionsPage
