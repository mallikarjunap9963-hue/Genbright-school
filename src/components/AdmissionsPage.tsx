import { useState, useEffect, useRef, type FormEvent, type ReactNode } from 'react'
import { BRAND_INFO } from '../data/storyScenes'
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
  icon: ReactNode
}

const ADMISSION_FAQS: FAQItem[] = [
  {
    question: 'When are admissions open?',
    answer:
      'Enquiries are invited for AY 2027–28, Nursery to Grade 8; confirm seats and dates with admissions.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    question: 'Can we visit together?',
    answer:
      'Yes. Families are encouraged to arrange a campus visit.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    question: 'Which curriculum is followed?',
    answer:
      'Cambridge International learning is integrated with ILGs, experiential learning, life skills and Think–Feel–Move–Pause, as applicable to each stage.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    question: 'Can a child transfer from another curriculum?',
    answer:
      'Discuss previous schooling and eligibility with the admissions team.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 3 21 3 21 8" />
        <line x1="4" y1="20" x2="21" y2="3" />
        <polyline points="21 16 21 21 16 21" />
        <line x1="15" y1="15" x2="21" y2="21" />
        <line x1="4" y1="4" x2="9" y2="9" />
      </svg>
    ),
  },
  {
    question: 'Are food and transport compulsory?',
    answer:
      'Food is proposed as optional; transport depends on route availability and policy.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    question: 'What records are required?',
    answer:
      'See the checklist in the admission form; final requirements are set by the school.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    question: 'How are children supported in transition?',
    answer:
      'The team discusses age-appropriate settling-in, learning needs and communication with families.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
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
  const [enquirySubmitted, setEnquirySubmitted] = useState<{
    parentName: string
    grade: string
  } | null>(null)

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx)
  }

  const handleEnquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const parentName = String(formData.get('parentName') ?? '').trim() || 'Parent'
    const grade = String(formData.get('grade') ?? '').trim() || 'your selected grade'
    setEnquirySubmitted({ parentName, grade })
  }

  useEffect(() => {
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
                    ADMISSIONS AT GENBRIGHT
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="gb-admissions-hero__title">
                  EVERY EXTRAORDINARY JOURNEY{' '}
                  <span className="gb-admissions-hero__title-accent">BEGINS WITH A SMALL STEP.</span>
                </h1>

                {/* Academic Year Subtitle */}
                <div className="gb-admissions-hero__badge-wrap">
                  <span className="gb-admissions-hero__badge">
                    <span>ACADEMIC YEAR 2027–28 • NURSERY TO GRADE 8</span>
                  </span>
                </div>

                {/* Narrative Story Paragraph */}
                <div className="gb-admissions-hero__story">
                  <p className="gb-admissions-hero__text">
                    A publication-ready, parent-centred website narrative with a detachable student admission application and campus visit enquiry form.
                  </p>
                </div>

                {/* Campus Location & Website Line */}
                <p className="gb-admissions-hero__meta">
                  GenBright World School <span aria-hidden="true">|</span> Donthanpalle, Mokila, Hyderabad <span aria-hidden="true">|</span> www.genbright.in
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            YOUR ADMISSIONS JOURNEY (OFFSET LAYERED CARDS)
            =================================================================== */}
        <section id="admission-process" className="gb-adm-section gb-adm-journey-section" aria-label="Your Admissions Journey">
          <div className="gb-container">
            <div className="gb-adm-journey-header">
              <h2 className="gb-adm-journey-title">
                <span className="gb-adm-title-dark">YOUR </span>
                <span className="gb-adm-title-accent">ADMISSIONS JOURNEY</span>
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
            PARENT QUESTIONS (FULL FAQS ACCORDION SECTION)
            =================================================================== */}
        <section id="admission-faqs" className="gb-adm-section gb-adm-faqs-section" aria-label="Frequently Asked Questions">
          <div className="gb-container">
            {/* Header */}
            <div className="gb-adm-faqs-header">
              <h2 className="gb-ref-title gb-adm-faqs-title">
                <span className="gb-adm-title-dark">PARENT </span>
                <span className="gb-adm-title-accent">QUESTIONS</span>
              </h2>
              <p className="gb-lead-copy gb-adm-faqs-lead">
                Practical, transparent answers to help you navigate your child’s admissions, curriculum pathways, and everyday campus routines at GenBright World School.
              </p>
            </div>

            {/* Full Accordion List with SVG Icons */}
            <div className="gb-adm-faqs-accordion" role="region" aria-label="Frequently Asked Questions">
              {ADMISSION_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={idx}
                    className={`gb-adm-faq-card ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="gb-adm-faq-card__trigger"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <div className="gb-adm-faq-card__icon-box" aria-hidden="true">
                        {faq.icon}
                      </div>
                      <span className="gb-adm-faq-card__question">{faq.question}</span>
                      <span className="gb-adm-faq-card__toggle-badge" aria-hidden="true">
                        <svg
                          className={`gb-adm-faq-card__chevron ${isOpen ? 'is-rotated' : ''}`}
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
                    </button>
                    {isOpen && (
                      <div className="gb-adm-faq-card__body">
                        <p className="gb-body-copy gb-adm-faq-card__answer">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            ADMISSION ENQUIRY SECTION (THEME EDITORIAL 2-COLUMN ENQUIRY)
            =================================================================== */}
        <section
          id="admission-enquiry"
          className="gb-adm-section gb-adm-enquiry-section"
          aria-labelledby="gb-adm-enquiry-heading"
        >
          <div className="gb-container">
            <div className="gb-adm-enquiry-grid">
              {/* Left Column: Forest Green Info Panel */}
              <div className="gb-adm-enq-info">
                <div className="gb-adm-enq-pill-wrap">
                  <span className="gb-adm-enq-pill">Admissions 2027–28</span>
                </div>

                <h2 id="gb-adm-enquiry-heading" className="gb-adm-enq-title">
                  <span className="gb-adm-title-white">ADMISSION </span>
                  <span className="gb-adm-title-accent">ENQUIRY</span>
                </h2>

                <p className="gb-adm-enq-lead">
                  Begin a conversation with our admissions team. Share your child&rsquo;s details and preferred grade from Nursery to Grade 8, and we will guide you through campus visits and next steps.
                </p>

                <ul className="gb-adm-enq-highlights">
                  <li className="gb-adm-enq-highlight">
                    <span className="gb-adm-enq-highlight__icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                      </svg>
                    </span>
                    <div>
                      <strong>Programmes Open</strong>
                      <span>Nursery, LKG, UKG &amp; Grades 1 to 8</span>
                    </div>
                  </li>
                  <li className="gb-adm-enq-highlight">
                    <span className="gb-adm-enq-highlight__icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <div>
                      <strong>Family Campus Visits</strong>
                      <span>Guided tours at Donthanpalle, Mokila, Hyderabad</span>
                    </div>
                  </li>
                  <li className="gb-adm-enq-highlight">
                    <span className="gb-adm-enq-highlight__icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <div>
                      <strong>Direct Admissions Desk</strong>
                      <span>{BRAND_INFO.phone} · {BRAND_INFO.email}</span>
                    </div>
                  </li>
                </ul>

                <div className="gb-adm-enq-info__footer">
                  <button
                    type="button"
                    className="gb-adm-enq-app-link"
                    onClick={() => onOpenModal('student-application')}
                  >
                    <span>Open Full Application Form</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive White Enquiry Card */}
              <div className="gb-adm-enq-card">
                {enquirySubmitted ? (
                  <div className="gb-adm-enq-thanks" role="status">
                    <div className="gb-adm-enq-thanks__badge" aria-hidden="true">✓</div>
                    <h3>Thank you, {enquirySubmitted.parentName}</h3>
                    <p>
                      Your admission enquiry for <strong>{enquirySubmitted.grade}</strong> has been received. Our admissions team will reach out shortly to coordinate your conversation and campus visit.
                    </p>
                    <button
                      type="button"
                      className="gb-adm-enq-submit"
                      onClick={() => setEnquirySubmitted(null)}
                    >
                      <span>Submit Another Enquiry</span>
                      <span className="gb-adm-enq-submit__arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                ) : (
                  <form className="gb-adm-enq-form" onSubmit={handleEnquirySubmit}>
                    <div className="gb-adm-enq-form__head">
                      <h3>Start Your Child&rsquo;s Enquiry</h3>
                      <p>Fields marked with * are required.</p>
                    </div>

                    <div className="gb-adm-enq-fields">
                      <label className="gb-adm-enq-field">
                        <span>Parent / Guardian Name *</span>
                        <input
                          type="text"
                          name="parentName"
                          placeholder="Enter full name"
                          autoComplete="name"
                          required
                        />
                      </label>

                      <label className="gb-adm-enq-field">
                        <span>Child&rsquo;s Name *</span>
                        <input
                          type="text"
                          name="childName"
                          placeholder="Enter child’s name"
                          required
                        />
                      </label>

                      <label className="gb-adm-enq-field">
                        <span>Grade Applying For *</span>
                        <select name="grade" defaultValue="" required>
                          <option value="" disabled>Select grade</option>
                          <option value="Nursery">Nursery</option>
                          <option value="LKG">LKG</option>
                          <option value="UKG">UKG</option>
                          {Array.from({ length: 8 }, (_, idx) => (
                            <option key={`grade-${idx + 1}`} value={`Grade ${idx + 1}`}>
                              Grade {idx + 1}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="gb-adm-enq-field">
                        <span>Preferred Campus Visit Date</span>
                        <input type="date" name="visitDate" />
                      </label>

                      <label className="gb-adm-enq-field">
                        <span>Phone Number *</span>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+91 98XXX XXXXX"
                          autoComplete="tel"
                          required
                        />
                      </label>

                      <label className="gb-adm-enq-field">
                        <span>Email Address *</span>
                        <input
                          type="email"
                          name="email"
                          placeholder="name@example.com"
                          autoComplete="email"
                          required
                        />
                      </label>

                      <label className="gb-adm-enq-field gb-adm-enq-field--wide">
                        <span>Questions or Learning Notes</span>
                        <textarea
                          name="notes"
                          rows={3}
                          placeholder="Tell us about your child’s interests or any questions for our team..."
                        />
                      </label>
                    </div>

                    <button type="submit" className="gb-adm-enq-submit">
                      <span>Send Admission Enquiry</span>
                      <span className="gb-adm-enq-submit__arrow" aria-hidden="true">→</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 09: THE INVITATION (CONTAINERIZED STAGE CARD WITH GAP TO SECTION 10)
            =================================================================== */}
        <section id="admission-invitation" className="gb-adm-invitation-section" aria-label="The Campus Invitation">
          <div className="gb-container">
            <div className="gb-adm-invitation-stage">
              {/* Background Image: Campus Entrance / Open Door */}
              <div className="gb-adm-invitation__bg" aria-hidden="true">
                <img
                  src="/images/scene-10-campus-entrance-hd.jpg"
                  alt="GenBright World School open campus entrance and welcoming grounds"
                  className="gb-adm-invitation__bg-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gb-adm-invitation__gradient" />
              </div>

              <div className="gb-adm-invitation__inner">
                <div className="gb-adm-invitation-content">
                  <h2 className="gb-adm-invitation-title">
                    <span className="gb-adm-title-white">THE </span>
                    <span className="gb-adm-title-accent">INVITATION</span>
                  </h2>
                  <p className="gb-adm-invitation-text">
                    An open door. You do not need to have made your decision before visiting us. You may still be exploring, comparing possibilities or wondering what your child needs next. We would love to hear about your child, show you our learning environment and help you understand what GenBright can offer.
                  </p>
                  <div className="gb-adm-invitation-actions">
                    <button
                      type="button"
                      className="gb-adm-btn gb-adm-btn--gold"
                      onClick={() => onOpenModal('campus-visit')}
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
                    <strong>GENBRIGHT WORLD SCHOOL</strong> — WHERE A{' '}
                    <span className="gb-adm-brand-statement__mint">BEAUTIFUL JOURNEY</span> OF{' '}
                    <span className="gb-adm-brand-statement__sky">LEARNING BEGINS.</span>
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
        showContactSection={false}
      />
    </div>
  )
}

export default AdmissionsPage
