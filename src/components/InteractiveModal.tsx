import { useEffect, useRef, useState, type FormEvent } from 'react'
import { SchoolForm } from './SchoolForm'
import { getSchoolForm } from '../data/schoolForms'
import { BRAND_FILM_VOICEOVER, BRAND_INFO } from '../data/storyScenes'

interface InteractiveModalProps {
  modalId: string | null
  onClose: () => void
}

export function InteractiveModal({ modalId, onClose }: InteractiveModalProps) {
  const [loginAttempted, setLoginAttempted] = useState(false)
  const closeButton = useRef<HTMLButtonElement>(null)
  const continueButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!modalId) return
    const previousFocus = document.activeElement
    closeButton.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (modalId === 'campus-welcome' && event.key === 'Tab') {
        const first = closeButton.current
        const last = continueButton.current
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
      if (event.key === 'Escape') {
        setLoginAttempted(false)
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus()
    }
  }, [modalId, onClose])

  if (!modalId) return null

  const isCampusWelcome = modalId === 'campus-welcome'
  const route = getSchoolForm(isCampusWelcome ? 'campus-visit' : modalId)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setLoginAttempted(true)
  }

  const handleClose = () => {
    setLoginAttempted(false)
    onClose()
  }

  return (
    <div
      className="gb-modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={isCampusWelcome ? 'gb-campus-welcome-title' : undefined}
      aria-label={isCampusWelcome ? undefined : 'GenBright information and forms'}
    >
      <div className={isCampusWelcome ? 'gb-modal-card gb-campus-welcome' : route ? 'gb-modal-card gb-modal-card--school-form' : 'gb-modal-card'} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="gb-modal-close"
          ref={closeButton}
          onClick={handleClose}
          aria-label="Close"
        >
          ✕
        </button>

        {isCampusWelcome && route ? (
          <>
            <div className="gb-campus-welcome__photo">
              <img className="gb-campus-welcome__image" src="/images/gbws-campus-building.jpg" alt="GenBright World School campus in Mokila, Hyderabad" />
              <div className="gb-campus-welcome__brand">
                <img src="/genbright-logo.png" alt="GenBright World School" />
              </div>
            </div>
            <div className="gb-campus-welcome__content">
              <p className="gb-campus-welcome__admissions">Admissions 2027–28 · Nursery to Grade 8</p>
              <h2 id="gb-campus-welcome-title">Plan your campus visit</h2>
              <p>Meet our team and explore the school on a guided family visit.</p>
              <SchoolForm key={modalId} route={route} showHeading={false} showVisitMessage={false} />
              <button className="gb-campus-welcome__continue" type="button" ref={continueButton} onClick={handleClose}>
                Continue to website
              </button>
            </div>
          </>
        ) : route ? <SchoolForm key={modalId} route={route} /> : (
          <>
            {loginAttempted && <p role="alert">Online portal sign-in is unavailable. Please contact the school for access.</p>}
            {modalId === 'parent-portal' && (
              <form className="gb-modal-form" onSubmit={handleSubmit}>
                <span className="gb-eyebrow">PARENT PORTAL · SECURE SIGN IN</span>
                <h3>Welcome Back, Parents</h3>
                <p>
                  Access your child’s Individual Learning Goal (ILG) updates, attendance,
                  calendar, school messages, and parent-mentor communications.
                </p>
                <div className="gb-form-stack">
                  <label>
                    <span>Registered Email or Mobile<span className="gb-required-mark" aria-hidden="true"> *</span></span>
                    <input type="text" required placeholder="parent@genbright.in" />
                  </label>
                  <label>
                    <span>Password<span className="gb-required-mark" aria-hidden="true"> *</span></span>
                    <input type="password" required placeholder="••••••••" />
                  </label>
                </div>
                <button type="submit" className="gb-btn gb-btn--primary-forest">
                  Secure Sign In
                </button>
              </form>
            )}

            {modalId === 'student-portal' && (
              <form className="gb-modal-form" onSubmit={handleSubmit}>
                <span className="gb-eyebrow">STUDENT PORTAL · LEARNER WORKSPACE</span>
                <h3>Hello, Learner!</h3>
                <p>
                  Explore My Learning, My Projects, My Portfolio, My ILG Goals, and
                  Announcements in a safe, child-protected space.
                </p>
                <div className="gb-form-stack">
                  <label>
                    <span>Learner ID<span className="gb-required-mark" aria-hidden="true"> *</span></span>
                    <input type="text" required placeholder="GB-2027-001" />
                  </label>
                  <label>
                    <span>Passcode<span className="gb-required-mark" aria-hidden="true"> *</span></span>
                    <input type="password" required placeholder="••••••" />
                  </label>
                </div>
                <button type="submit" className="gb-btn gb-btn--primary-forest">
                  Student Sign In
                </button>
              </form>
            )}

            {modalId === 'founder-letter' && (
              <div className="gb-modal-editorial">
                <span className="gb-eyebrow">SCENE 07 · FOUNDER’S LETTER</span>
                <h3>Experience Should Translate Into Everyday Care</h3>
                <p>
                  “For 35 years across five schools in Chennai, and through 15 years of
                  personally mentoring learners and educators, one truth has remained constant:
                  children flourish when they are deeply known and unhurriedly cared for.”
                </p>
                <p>
                  “At GenBright World School in Mokila, we designed every courtyard, our 13
                  Learning Centres, and our Think · Feel · Move · Pause philosophy around a
                  single promise—to protect the wonder of childhood while preparing your child
                  for the world ahead.”
                </p>
                <p className="gb-signature">
                  — <strong>Dhanyabharathi Kannan</strong>, Founder, GenBright World School
                </p>
              </div>
            )}

            {(modalId === 'film-voiceover' || modalId === 'bright-times') && (
              <div className="gb-modal-editorial">
                <span className="gb-eyebrow">
                  {modalId === 'film-voiceover'
                    ? '09 | FINAL BRAND FILM VOICEOVER'
                    : 'BRIGHT TIMES · EDITORIAL FEATURE'}
                </span>
                <h3>Rooted in Childhood. Ready for the World.</h3>
                {BRAND_FILM_VOICEOVER.map((paragraph, i) => (
                  <p key={i}>“{paragraph}”</p>
                ))}
              </div>
            )}

            {modalId === 'privacy' && (
              <div className="gb-modal-editorial">
                <h3>Privacy and School Policies</h3>
                {import.meta.env.VITE_SCHOOL_PRIVACY_NOTICE_URL ? (
                  <a href={import.meta.env.VITE_SCHOOL_PRIVACY_NOTICE_URL} target="_blank" rel="noopener noreferrer">Read the school’s privacy notice</a>
                ) : <p>The school’s online privacy notice is currently unavailable.</p>}
              </div>
            )}

            {(modalId === 'safeguarding' || modalId === 'accessibility') && (
              <div className="gb-modal-editorial">
                <h3>{modalId === 'safeguarding' ? 'Child Safeguarding' : 'Accessibility and Website Policies'}</h3>
                <p>Please contact the school to request this policy.</p>
                <a href={`mailto:${BRAND_INFO.email}`}>Email the school</a>
              </div>
            )}

            {modalId === 'terms' && (
              <div className="gb-modal-editorial">
                <h3>Website Terms</h3>
                <p>The school’s website terms are currently unavailable.</p>
              </div>
            )}

            {!['parent-portal', 'student-portal', 'founder-letter', 'film-voiceover', 'bright-times', 'privacy', 'safeguarding', 'accessibility', 'terms'].includes(modalId) && (
              <SchoolForm key={modalId} route={{ kind: 'community-enquiry' }} />
            )}
          </>
        )}
      </div>
    </div>
  )
}

