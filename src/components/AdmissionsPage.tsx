import { useState, useEffect, useRef } from 'react'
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
            SECTION 01: THE FIRST STEP (EXACT MOCKUP DESIGN)
            =================================================================== */}
        <section id="admission-first-step" className="gb-adm-section gb-adm-first-step-section" aria-label="The First Step">
          <div className="gb-container">
            <div className="gb-adm-first-step-card">
              <div className="gb-adm-first-step-grid">
                {/* Left Column: Pill, Big Headline & CTAs */}
                <div className="gb-adm-first-step__left">
                  <span className="gb-adm-pill gb-adm-pill--gold">01 / The first step</span>
                  <h2 className="gb-adm-first-step__title">
                    You are not simply choosing classrooms. You are choosing people who will become part of your child’s everyday life.
                  </h2>
                  <div className="gb-adm-cta-group">
                    <button
                      type="button"
                      className="gb-adm-btn gb-adm-btn--primary"
                      onClick={() => onOpenModal('admissions')}
                    >
                      <span>Begin Your Enquiry</span>
                      <span aria-hidden="true">→</span>
                    </button>
                    <button
                      type="button"
                      className="gb-adm-btn gb-adm-btn--outline"
                      onClick={() => onOpenModal('admissions')}
                    >
                      <span className="gb-adm-btn__icon" aria-hidden="true">📅</span>
                      <span>Book a Campus Visit</span>
                    </button>
                    {onOpenLearning && (
                      <button
                        type="button"
                        className="gb-adm-btn gb-adm-btn--outline"
                        onClick={onOpenLearning}
                      >
                        <span className="gb-adm-btn__icon" aria-hidden="true">📖</span>
                        <span>Explore Our Learning Philosophy</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Middle Column: Editorial Copy */}
                <div className="gb-adm-first-step__middle">
                  <p className="gb-adm-body-text">
                    Perhaps you have been looking for a school where your child will be understood. A place where academic learning is meaningful, curiosity is encouraged and childhood is respected. Perhaps your child is entering school for the first time, or perhaps you are looking for an environment that better reflects the learner they are becoming.
                  </p>
                  <p className="gb-adm-body-text">
                    Whatever brings you here, we know choosing a school is a significant decision. At GenBright, we want your admissions journey to be thoughtful, welcoming and personal. Ask questions. Explore our learning spaces. Meet the people behind our philosophy. Tell us about your child.
                  </p>
                  <p className="gb-adm-body-text gb-adm-body-text--emphasis">
                    Before you decide whether GenBright is right for your family, we want you to experience what makes it different.
                  </p>
                </div>

                {/* Right Column: Arched Library Photo with Mentor & Students */}
                <div className="gb-adm-first-step__right">
                  <div className="gb-adm-photo-frame">
                    <div className="gb-adm-sun-doodle" aria-hidden="true">
                      <svg width="42" height="38" viewBox="0 0 42 38" fill="none">
                        <path d="M8 28 L 2 18 M20 18 L 18 4 M34 26 L 40 16" stroke="#FFC548" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <img
                      src="/images/cambridge-student-reading-library.jpg"
                      alt="GenBright educator and students reading and exploring books in the school library"
                      className="gb-adm-arch-img"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 02: FIND YOUR CHILD'S LEARNING COMMUNITY
            =================================================================== */}
        <section id="admission-community" className="gb-adm-section gb-adm-community-section" aria-label="Learning Community Eligibility">
          <div className="gb-container">
            <div className="gb-adm-community-card">
              <div className="gb-adm-community-grid">
                {/* Left Photo of Students */}
                <div className="gb-adm-community-media">
                  <img
                    src="/images/personal-progression-students.jpg"
                    alt="GenBright students together on campus"
                    className="gb-adm-community-img"
                    loading="lazy"
                  />
                </div>

                {/* Right Copy with Tree Silhouette watermark */}
                <div className="gb-adm-community-content">
                  <span className="gb-adm-pill gb-adm-pill--gold">02 / Find your child’s learning community</span>
                  <p className="gb-adm-community-text">
                    Our admissions team will help identify the appropriate learning community using the school’s age cut-off rules, previous schooling and individual learning needs. Age ranges are indicative, not a substitute for the published eligibility policy.
                  </p>
                </div>

                {/* Tree Watermark */}
                <div className="gb-adm-tree-watermark" aria-hidden="true">
                  <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#286043" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22v-7" />
                    <path d="M9 18a4 4 0 0 1-4-4c0-2 1.5-3.5 3.5-3.5a4 4 0 0 1 7 0c2 0 3.5 1.5 3.5 3.5a4 4 0 0 1-4 4" />
                    <path d="m14 15 2.5 2.5" />
                    <path d="m10 15-2.5 2.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 03: YOUR ADMISSIONS JOURNEY (PROCESS FLOW)
            =================================================================== */}
        <section id="admission-process" className="gb-adm-section gb-adm-journey-section" aria-label="Your Admissions Journey">
          <div className="gb-container">
            <div className="gb-adm-journey-card">
              <div className="gb-adm-journey-header">
                <span className="gb-adm-pill gb-adm-pill--gold">03 / Your admissions journey</span>
              </div>

              <div className="gb-adm-steps-track">
                {/* Step 01 */}
                <div className="gb-adm-step-item">
                  <div className="gb-adm-step-badge gb-adm-step-badge--yellow">01</div>
                  <div className="gb-adm-step-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <span className="gb-adm-step-title">Begin with a conversation</span>
                </div>

                <div className="gb-adm-step-arrow" aria-hidden="true">→</div>

                {/* Step 02 */}
                <div className="gb-adm-step-item">
                  <div className="gb-adm-step-badge gb-adm-step-badge--teal">02</div>
                  <div className="gb-adm-step-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m2 7 10-5 10 5-10 5z" />
                      <path d="M12 22V12" />
                      <path d="M22 17v-5" />
                      <path d="M2 17v-5" />
                    </svg>
                  </div>
                  <span className="gb-adm-step-title">Experience GenBright</span>
                </div>

                <div className="gb-adm-step-arrow" aria-hidden="true">→</div>

                {/* Step 03 */}
                <div className="gb-adm-step-item">
                  <div className="gb-adm-step-badge gb-adm-step-badge--gold">03</div>
                  <div className="gb-adm-step-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <span className="gb-adm-step-title">Meet and understand</span>
                </div>

                <div className="gb-adm-step-arrow" aria-hidden="true">→</div>

                {/* Step 04 */}
                <div className="gb-adm-step-item">
                  <div className="gb-adm-step-badge gb-adm-step-badge--blue">04</div>
                  <div className="gb-adm-step-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                  </div>
                  <span className="gb-adm-step-title">Review admission details</span>
                </div>

                <div className="gb-adm-step-arrow" aria-hidden="true">→</div>

                {/* Step 05 */}
                <div className="gb-adm-step-item">
                  <div className="gb-adm-step-badge gb-adm-step-badge--teal">05</div>
                  <div className="gb-adm-step-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <span className="gb-adm-step-title">Complete enrolment</span>
                </div>

                <div className="gb-adm-step-arrow" aria-hidden="true">→</div>

                {/* Step 06 */}
                <div className="gb-adm-step-item">
                  <div className="gb-adm-step-badge gb-adm-step-badge--gold">06</div>
                  <div className="gb-adm-step-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <span className="gb-adm-step-title">Prepare for the first day</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTIONS 04 & 06: COME EXPERIENCE & PREPARING FOR THE FIRST DAY
            =================================================================== */}
        <section id="admission-experience-prep" className="gb-adm-section gb-adm-split-section" aria-label="Campus Experience and Preparation">
          <div className="gb-container">
            <div className="gb-adm-duo-grid">
              {/* Card 04: Come experience the campus */}
              <div className="gb-adm-duo-card">
                <span className="gb-adm-pill gb-adm-pill--gold">04 / Come experience the campus</span>
                <p className="gb-adm-body-text">
                  Some things are best understood by being here. Walk through the spaces, meet our team, ask the questions that matter to your family and bring your child to experience the environment. We want you to leave with a genuine sense of whether your child could belong here.
                </p>
                <div className="gb-adm-photo-container">
                  <img
                    src="/images/gbws-campus-building.jpg"
                    alt="GenBright World School campus grounds and modern learning architecture"
                    className="gb-adm-duo-img"
                    loading="lazy"
                  />
                </div>
                <div className="gb-adm-motto-tag">
                  COME WITH YOUR QUESTIONS. LEAVE WITH A CLEARER PICTURE.
                </div>
              </div>

              {/* Card 06: Preparing for the first day */}
              <div className="gb-adm-duo-card">
                <span className="gb-adm-pill gb-adm-pill--gold">06 / Preparing for the first day</span>
                <p className="gb-adm-body-text">
                  A new school brings new routines, people and experiences. Some children settle quickly; others need more time. We support families through relevant joining information, communication arrangements and age-appropriate guidance.
                </p>

                {/* 2-Column Checklist */}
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
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTIONS 07, 08, 09: A SCHOOL THAT LISTENS, PARENT QUESTIONS, INVITATION
            =================================================================== */}
        <section id="admission-faqs-invitation" className="gb-adm-section gb-adm-trio-section" aria-label="Questions and Invitation">
          <div className="gb-container">
            <div className="gb-adm-trio-grid">
              {/* Column 07: A school that listens */}
              <div className="gb-adm-trio-card gb-adm-trio-card--listens">
                <span className="gb-adm-pill gb-adm-pill--gold">07 / A school that listens</span>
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
              <div className="gb-adm-trio-card gb-adm-trio-card--faqs">
                <span className="gb-adm-pill gb-adm-pill--gold">08 / Parent questions</span>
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
              <div id="campus-visits" className="gb-adm-trio-card gb-adm-trio-card--invitation">
                <div className="gb-adm-plane-doodle" aria-hidden="true">
                  <svg width="48" height="34" viewBox="0 0 24 24" fill="none" stroke="#286043" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </div>
                <span className="gb-adm-pill gb-adm-pill--gold">09 / The invitation</span>
                <p className="gb-adm-body-text">
                  You do not need to have made your decision before visiting us. You may still be exploring, comparing possibilities or wondering what your child needs next. We would love to hear about your child, show you our learning environment and help you understand what GenBright can offer.
                </p>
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
