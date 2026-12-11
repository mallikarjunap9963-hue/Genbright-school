import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import './CareersSection.css'

export type CareerTrack = 'Academic' | 'Non-Academic' | 'Internship'

export interface CareerRole {
  id: string
  track: 'Academic' | 'Non-Academic'
  title: string
  subtitle: string
  description: string
  experience: string
  skills: string[]
  tone: 'navy' | 'blue' | 'teal' | 'amber' | 'coral' | 'purple'
  badge?: string
}

export const ACADEMIC_ROLES: CareerRole[] = [
  {
    id: 'head-of-school',
    track: 'Academic',
    title: 'Head of School',
    subtitle: 'Academic Strategy, Culture & Leadership',
    description:
      'Lead curriculum vision across Cambridge and Montessori foundations, mentor school leaders, and steward whole-child learning.',
    experience: '8–10+ yrs in education',
    skills: ['School Leadership', 'Cambridge Framework', 'Educator Mentoring'],
    tone: 'navy',
    badge: 'Leadership',
  },
  {
    id: 'middle-school-mentor',
    track: 'Academic',
    title: 'Middle School Mentor',
    subtitle: 'Flourish · Grades 6–8 Subject & Project Guide',
    description:
      'Guide Middle School learners across adaptive GLIP blocks, real-time concept mentoring, research investigations, and pitches.',
    experience: '3+ yrs Middle Years',
    skills: ['Cambridge Lower Secondary', 'Inquiry & GLIP', 'Project Mentorship'],
    tone: 'blue',
    badge: 'Grades 6–8',
  },
  {
    id: 'ed-mentor',
    track: 'Academic',
    title: 'Ed-Mentor',
    subtitle: 'Learning & Inquiry Guide',
    description: 'Design curiosity-driven learning experiences across Early and Primary stages.',
    experience: '2+ years in education',
    skills: ['Creative Thinking', 'Child Psychology', 'Project Design'],
    tone: 'teal',
  },
  {
    id: 'holistic-mentor',
    track: 'Academic',
    title: 'Holistic Mentor',
    subtitle: 'Emotional & Whole-Child Support',
    description: 'Support emotional wellbeing, social awareness, and trusting classroom relationships.',
    experience: '3+ years in child care',
    skills: ['Emotional Intelligence', 'Counseling', 'Child Development'],
    tone: 'amber',
  },
  {
    id: 'subject-mentors',
    track: 'Academic',
    title: 'Subject Mentors',
    subtitle: 'Arts, Movement, Making, Farm & Tech',
    description: 'Deliver specialized hands-on learning across GenBright’s 13 Learning Centres.',
    experience: 'Specialized skills required',
    skills: ['Subject Expertise', 'Creative Methods', 'Hands-on Learning'],
    tone: 'coral',
  },
  {
    id: 'mentor-assistant',
    track: 'Academic',
    title: 'Mentor Assistant',
    subtitle: 'Everyday Classroom Companion',
    description: 'Provide a steady, caring presence in daily routines and learner observations.',
    experience: 'Fresh graduates welcome',
    skills: ['Patience', 'Observation', 'Team Collaboration'],
    tone: 'purple',
  },
]

export const NON_ACADEMIC_ROLES: CareerRole[] = [
  {
    id: 'school-administrator',
    track: 'Non-Academic',
    title: 'School Administrator',
    subtitle: 'Coordination & Communication',
    description: 'Admissions coordination, daily schedules, and warm parent family support.',
    experience: 'Full-Time · Campus',
    skills: ['Organization', 'Communication', 'Systems Management'],
    tone: 'navy',
  },
  {
    id: 'operations-coordinator',
    track: 'Non-Academic',
    title: 'Operations Coordinator',
    subtitle: 'Campus & Safety Management',
    description: 'Maintain clean, safe, welcoming learning spaces across our seven-acre campus.',
    experience: 'Full-Time · Campus',
    skills: ['Facility Management', 'Safety Protocols', 'Maintenance'],
    tone: 'teal',
  },
  {
    id: 'food-wellbeing-support',
    track: 'Non-Academic',
    title: 'Food & Wellbeing Support',
    subtitle: 'Nourishment & Daily Care',
    description: 'Oversee healthy meal routines, food safety standards, and daily child care.',
    experience: 'Full-Time · Campus',
    skills: ['Nutrition', 'Food Safety', 'Child Care'],
    tone: 'amber',
  },
  {
    id: 'community-coordinator',
    track: 'Non-Academic',
    title: 'Community Coordinator',
    subtitle: 'Beyond-Classroom Programs',
    description: 'Coordinate Weekend Club, community partnerships, and parent engagement events.',
    experience: 'Full-Time · Campus',
    skills: ['Event Planning', 'Community Building', 'Program Design'],
    tone: 'blue',
  },
  {
    id: 'accounts-systems',
    track: 'Non-Academic',
    title: 'Accounts & Systems',
    subtitle: 'Records & Compliance',
    description: 'Ensure financial transparency, billing systems, and institutional documentation.',
    experience: 'Full-Time · Campus',
    skills: ['Accounting', 'Compliance', 'Data Management'],
    tone: 'purple',
  },
  {
    id: 'hr-people-care',
    track: 'Non-Academic',
    title: 'HR & People Care',
    subtitle: 'Team Growth & Wellbeing',
    description: 'Lead talent recruitment, onboarding, professional growth, and team wellbeing.',
    experience: 'Full-Time · Campus',
    skills: ['People Management', 'Recruitment', 'Empathy'],
    tone: 'coral',
  },
]

const ALL_POSITIONS = [
  ...ACADEMIC_ROLES.map((r) => r.title),
  ...NON_ACADEMIC_ROLES.map((r) => r.title),
  'Internship / Teaching Fellow',
  'Other',
]

const MAX_CV_BYTES = 5 * 1024 * 1024

interface CareersSectionProps {
  selectedRole: string
  selectedTrack: CareerTrack
  onSelectRole: (roleTitle: string, track: CareerTrack) => void
}

export function CareersSection({
  selectedRole,
  selectedTrack,
  onSelectRole,
}: CareersSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Academic' | 'Non-Academic'>('All')
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [cvFileName, setCvFileName] = useState<string>('')
  const [cvError, setCvError] = useState<string>('')
  const [submittedApplicant, setSubmittedApplicant] = useState<{
    name: string
    position: string
  } | null>(null)
  const applicationDialog = useRef<HTMLDialogElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isModalOpen) return undefined
    const dialog = applicationDialog.current
    dialog?.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = previousOverflow
    }
  }, [isModalOpen])

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleApplyForRole = (role: CareerRole) => {
    setSubmittedApplicant(null)
    setCvError('')
    setCvFileName('')
    onSelectRole(role.title, role.track)
    setIsModalOpen(true)
  }

  const handleResumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0]
    if (!file) {
      setCvFileName('')
      setCvError('')
      return
    }
    if (file.size > MAX_CV_BYTES) {
      event.currentTarget.value = ''
      setCvFileName('')
      setCvError('Please upload a Resume / CV smaller than 5 MB.')
      return
    }
    setCvError('')
    setCvFileName(`${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('fullName') ?? '').trim() || 'Applicant'
    const position = String(formData.get('position') ?? '').trim() || selectedRole || 'Open Role'
    setSubmittedApplicant({ name, position })
  }

  const showAcademic = activeFilter === 'All' || activeFilter === 'Academic'
  const showNonAcademic = activeFilter === 'All' || activeFilter === 'Non-Academic'

  return (
    <div className="gb-car-wrap">
      {/* ===================================================================
          1. CURRENT OPENINGS: ACADEMIC ROLES & NON-ACADEMIC ROLES
          =================================================================== */}
      <section id="careers-openings" className="gb-car-openings" aria-labelledby="gb-car-openings-title">
        <div className="gb-container">
          <div className="gb-car-banner">
            <div className="gb-car-intro">
              <span className="gb-car-kicker">Careers at GenBright</span>
              <h2 id="gb-car-openings-title">Find your place <em>at GenBright.</em></h2>
              <p>Explore opportunities in teaching, school leadership and campus operations.</p>
            </div>
            <img src="/images/scene-13-educator-mentorship-hd.jpg" alt="" loading="lazy" />
          </div>
          <div className="gb-car-toolbar">
            <h3>Current openings</h3>
            {/* Filter Tabs */}
            <div className="gb-car-tabs" role="group" aria-label="Filter open roles by category">
              {(
                [
                  { id: 'All', label: `All Roles (${ACADEMIC_ROLES.length + NON_ACADEMIC_ROLES.length})` },
                  { id: 'Academic', label: `Academic Roles (${ACADEMIC_ROLES.length})` },
                  { id: 'Non-Academic', label: `Non-Academic Roles (${NON_ACADEMIC_ROLES.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  
                  aria-pressed={activeFilter === tab.id}
                  className={`gb-car-tab${activeFilter === tab.id ? ' is-active' : ''}`}
                  onClick={() => setActiveFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {showAcademic && (
            <div className="gb-car-group" id="careers-academic-roles">
              <div className="gb-car-group__head">
                <div>
                  <span className="gb-car-group__eyebrow">ACADEMIC TEAM</span>
                  <h3 className="gb-car-group__title">Teaching &amp; leadership</h3>
                </div>
                <span className="gb-car-group__count">{ACADEMIC_ROLES.length} Open Positions</span>
              </div>

              <div className="gb-car-roles-grid">
                {ACADEMIC_ROLES.map((role) => (
                  <article key={role.id} className="gb-car-role-card">
                    <div className="gb-car-role-card__top">
                      <span className={`gb-car-role-card__track gb-car-tone--${role.tone}`}>
                        {role.badge ?? 'Academic Role'}
                      </span>
                      <span className="gb-car-role-card__exp">{role.experience}</span>
                    </div>

                    <div className="gb-car-role-card__main">
                      <h4 className="gb-car-role-card__title">{role.title}</h4>
                      <p className="gb-car-role-card__subtitle">{role.subtitle}</p>
                      <p className="gb-car-role-card__desc">{role.description}</p>
                    </div>

                    <ul className="gb-car-role-card__skills" aria-label={`${role.title} key skills`}>
                      {role.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>

                    <div className="gb-car-role-card__footer">
                      <button
                        type="button"
                        className="gb-car-apply-btn"
                        onClick={() => handleApplyForRole(role)}
                      >
                        <span>Apply Now</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {showNonAcademic && (
            <div className="gb-car-group" id="careers-non-academic-roles">
              <div className="gb-car-group__head">
                <div>
                  <span className="gb-car-group__eyebrow">SUPPORT &amp; OPERATIONS TEAM</span>
                  <h3 className="gb-car-group__title">Campus &amp; operations</h3>
                </div>
                <span className="gb-car-group__count">{NON_ACADEMIC_ROLES.length} Open Positions</span>
              </div>

              <div className="gb-car-roles-grid">
                {NON_ACADEMIC_ROLES.map((role) => (
                  <article key={role.id} className="gb-car-role-card">
                    <div className="gb-car-role-card__top">
                      <span className={`gb-car-role-card__track gb-car-tone--${role.tone}`}>
                        Non-Academic Role
                      </span>
                      <span className="gb-car-role-card__exp">{role.experience}</span>
                    </div>

                    <div className="gb-car-role-card__main">
                      <h4 className="gb-car-role-card__title">{role.title}</h4>
                      <p className="gb-car-role-card__subtitle">{role.subtitle}</p>
                      <p className="gb-car-role-card__desc">{role.description}</p>
                    </div>

                    <ul className="gb-car-role-card__skills" aria-label={`${role.title} key skills`}>
                      {role.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>

                    <div className="gb-car-role-card__footer">
                      <button
                        type="button"
                        className="gb-car-apply-btn"
                        onClick={() => handleApplyForRole(role)}
                      >
                        <span>Apply Now</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================
          2. APPLY NOW POPUP MODAL (ONLY SHOWN WHEN CLICKING APPLY NOW)
          =================================================================== */}
      {isModalOpen && createPortal(
        <dialog
          ref={applicationDialog}
          id="careers-apply-form"
          className="gb-car-wrap gb-car-modal-card"
          aria-labelledby="gb-car-apply-title"
          onCancel={handleCloseModal}
          onClick={event => {
            if (event.target !== event.currentTarget) return
            const rect = event.currentTarget.getBoundingClientRect()
            if (event.clientX < rect.left || event.clientX > rect.right ||
                event.clientY < rect.top || event.clientY > rect.bottom) handleCloseModal()
          }}
        >
            <button
              type="button"
              className="gb-car-modal-close"
              onClick={handleCloseModal}
              aria-label="Close application form"
            >
              ×
            </button>

            <div className="gb-car-modal-head">
              <span className="gb-car-modal-pill">Career application · {selectedTrack}</span>
              <h2 id="gb-car-apply-title" className="gb-car-modal-title">
                {selectedRole || 'Open role'}
              </h2>
              <p className="gb-car-modal-sub">
                Fields marked with * are required.
              </p>
            </div>

            {submittedApplicant ? (
              <div className="gb-car-form-thanks" role="status">
                <span className="gb-car-form-thanks__badge" aria-hidden="true">✓</span>
                <h3>Application Submitted</h3>
                <p>
                  Thank you, <strong>{submittedApplicant.name}</strong>. Your application for{' '}
                  <strong>{submittedApplicant.position}</strong> has been received by the GenBright World School People Care team.
                </p>
                <div className="gb-car-form-thanks__actions">
                  <button
                    type="button"
                    className="gb-car-submit-btn"
                    onClick={() => {
                      setSubmittedApplicant(null)
                      setCvFileName('')
                    }}
                  >
                    <span>Submit Another Application</span>
                  </button>
                  <button
                    type="button"
                    className="gb-car-modal-close-text"
                    onClick={handleCloseModal}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form className="gb-car-form" onSubmit={handleSubmit}>
                {/* Role Track Toggle */}
                <div className="gb-car-form__tracks" role="group" aria-label="Role category">
                    {(['Academic', 'Non-Academic', 'Internship'] as const).map((track) => (
                      <button
                        key={track}
                        type="button"
                        aria-pressed={selectedTrack === track}
                        className={`gb-car-track-btn${selectedTrack === track ? ' is-selected' : ''}`}
                        onClick={() => {
                          if (track === 'Internship') {
                            onSelectRole('Internship / Teaching Fellow', 'Internship')
                          } else if (track === 'Academic') {
                            onSelectRole(ACADEMIC_ROLES[0].title, 'Academic')
                          } else {
                            onSelectRole(NON_ACADEMIC_ROLES[0].title, 'Non-Academic')
                          }
                        }}
                      >
                        {track === 'Internship' ? 'Internship' : `${track} Role`}
                      </button>
                    ))}
                  </div>

                  <div className="gb-car-form__fields">
                    <label className="gb-car-field">
                      <span>Full Name *</span>
                      <input type="text" name="fullName" placeholder="Enter your full name" required />
                    </label>

                    <label className="gb-car-field">
                      <span>Email *</span>
                      <input type="email" name="email" placeholder="name@example.com" required />
                    </label>

                    <label className="gb-car-field">
                      <span>Phone / Mobile *</span>
                      <input type="tel" name="phone" placeholder="+91 98XXX XXXXX" required />
                    </label>

                    <label className="gb-car-field">
                      <span>Position Applied For *</span>
                      <select
                        name="position"
                        required
                        value={selectedRole}
                        onChange={(e) => {
                          const nextTitle = e.target.value
                          const isAcademic = ACADEMIC_ROLES.some((r) => r.title === nextTitle)
                          const isNonAcad = NON_ACADEMIC_ROLES.some((r) => r.title === nextTitle)
                          const nextTrack: CareerTrack =
                            nextTitle === 'Internship / Teaching Fellow'
                              ? 'Internship'
                              : isNonAcad
                                ? 'Non-Academic'
                                : isAcademic
                                  ? 'Academic'
                                  : selectedTrack
                          onSelectRole(nextTitle, nextTrack)
                        }}
                      >
                        <option value="" disabled>
                          – Select Position –
                        </option>
                        <optgroup label="Academic Roles">
                          {ACADEMIC_ROLES.map((r) => (
                            <option key={r.id} value={r.title}>
                              {r.title}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Non-Academic Roles">
                          {NON_ACADEMIC_ROLES.map((r) => (
                            <option key={r.id} value={r.title}>
                              {r.title}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Other Opportunities">
                          {ALL_POSITIONS.slice(-2).map((title) => (
                            <option key={title} value={title}>
                              {title}
                            </option>
                          ))}
                        </optgroup>
                      </select>
                    </label>

                    <label className="gb-car-field">
                      <span>Years of Experience</span>
                      <input type="text" name="experience" placeholder="e.g. 5 years" />
                    </label>

                    <label className="gb-car-field">
                      <span>Resume / CV (PDF, DOC, DOCX · max 5 MB)</span>
                      <div className="gb-car-upload-box">
                        <input
                          ref={fileInputRef}
                          type="file"
                          name="resume"
                          accept=".pdf,.doc,.docx"
                          onChange={handleResumeChange}
                        />
                        <span className="gb-car-upload-box__text">
                          {cvFileName || 'Choose Resume / CV file'}
                        </span>
                      </div>
                      {cvError && <small className="gb-car-field__error">{cvError}</small>}
                    </label>

                    <label className="gb-car-field gb-car-field--wide">
                      <span>Why GenBright? / Qualifications Summary</span>
                      <textarea
                        name="whyGenbright"
                        rows={3}
                        placeholder="Share your teaching philosophy, leadership highlights, or operational experience..."
                      />
                    </label>
                  </div>

                  <label className="gb-car-consent">
                    <input type="checkbox" name="consent" required />
                    <span>
                      I confirm my details are accurate and agree to be contacted by GenBright World School regarding this application. *
                    </span>
                  </label>

                  <button type="submit" className="gb-car-submit-btn">
                    <span>Submit Application</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
              </form>
            )}
        </dialog>, document.body
      )}
    </div>
  )
}
