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

  useEffect(() => {
    if (!modalId) return
    const previousFocus = document.activeElement
    closeButton.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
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

  const route = getSchoolForm(modalId)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setLoginAttempted(true)
  }

  const handleClose = () => {
    setLoginAttempted(false)
    onClose()
  }

  return (
    <div className="gb-modal-backdrop" onClick={handleClose} role="dialog" aria-modal="true" aria-label="GenBright information and forms">
      <div className={route ? `gb-modal-card gb-modal-card--school-form${modalId === 'campus-visit' ? ' gb-modal-card--campus-visit' : ''}` : 'gb-modal-card'} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="gb-modal-close"
          ref={closeButton}
          onClick={handleClose}
          aria-label="Close"
        >
          ✕
        </button>

        {route ? modalId === 'campus-visit' ? (
          <div className="gb-campus-visit-popup">
            <aside className="gb-campus-visit-popup__visual">
              <img className="gb-campus-visit-popup__visual-img" src="/images/gbws-campus-building.jpg" alt="GenBright World School campus building in Mokila, Hyderabad" />
              <div className="gb-campus-visit-popup__top-badge">
                <span aria-hidden="true" />
                <span>Admissions 2027–28 · Nursery to Grade 8</span>
              </div>
              <div className="gb-campus-visit-popup__school-name">
                <small>BOOK A GUIDED CAMPUS TOUR</small>
                <strong>{BRAND_INFO.schoolName}</strong>
                <span>Mokila, Hyderabad · {BRAND_INFO.phone}</span>
              </div>
            </aside>
            <div className="gb-campus-visit-popup__form">
              <span className="gb-campus-visit-popup__pill">Book a Campus Visit</span>
              <SchoolForm key={modalId} route={route} />
            </div>
          </div>
        ) : <SchoolForm key={modalId} route={route} /> : (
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

            {modalId === 'terms' && (
              <div className="gb-modal-editorial">
                <h3>Website Terms</h3>
                <p>The school’s website terms are currently unavailable.</p>
              </div>
            )}

            {!['parent-portal', 'student-portal', 'founder-letter', 'film-voiceover', 'bright-times', 'privacy', 'terms'].includes(modalId) && (
              <SchoolForm key={modalId} route={{ kind: 'community-enquiry' }} />
            )}
          </>
        )}
      </div>
    </div>
  )
}

