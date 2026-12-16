import { SchoolForm } from './SchoolForm'
import { BRAND_INFO } from '../data/storyScenes'
import './VisitEnquirySection.css'

interface VisitEnquirySectionProps {
  id?: string
  headingId?: string
  onOpenModal: (modalId: string) => void
}

/**
 * Shared two-column Plan Your Visit / Campus Contact section featuring the visit
 * enquiry form alongside the GenBright campus photograph, address, and actions.
 */
export function VisitEnquirySection({
  id = 'visit-enquiry',
  headingId = 'visit-title',
  onOpenModal,
}: VisitEnquirySectionProps) {
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BRAND_INFO.schoolName} ${BRAND_INFO.address}`)}`

  return (
    <section id={id} className="gb-visit-enquiry-section" aria-labelledby={headingId}>
      <div className="gb-container">
        <div className="gb-visit-enquiry__split">
        <address className="gb-contact-campus-card">
          <div className="gb-contact-campus-card__media">
            <img
              src="/images/about-us-hero-campus.jpg"
              alt="Street view of the GenBright campus entrance"
              loading="lazy"
            />
          </div>

          <div className="gb-contact-campus-card__details">
            <div className="gb-contact-campus-card__row">
              <span className="gb-contact-campus-card__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div className="gb-contact-campus-card__text">
                <strong className="gb-contact-campus-card__name">{BRAND_INFO.schoolName}</strong>
                <span className="gb-contact-campus-card__address">{BRAND_INFO.address}</span>
              </div>
            </div>

            <div className="gb-contact-campus-card__row">
              <span className="gb-contact-campus-card__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <a className="gb-contact-campus-card__info-link" href={`mailto:${BRAND_INFO.email}`}>
                {BRAND_INFO.email}
              </a>
            </div>

            <div className="gb-contact-campus-card__row">
              <span className="gb-contact-campus-card__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </span>
              <a
                className="gb-contact-campus-card__info-link"
                href="https://www.genbright.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.genbright.in
              </a>
            </div>
          </div>

          <hr className="gb-contact-campus-card__divider" />

          <div className="gb-contact-campus-card__actions">
            <button
              type="button"
              className="gb-contact-campus-card__btn gb-contact-campus-card__btn--primary"
              onClick={() => onOpenModal('admissions')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>Begin an Enquiry</span>
            </button>

            <a
              className="gb-contact-campus-card__btn gb-contact-campus-card__btn--outline"
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Get Directions</span>
            </a>
          </div>
        </address>

        <div className="gb-contact-form-card">
          <div className="gb-contact-form-card__header">
            <span className="gb-contact-form-card__header-icon" aria-hidden="true">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <circle cx="8" cy="14" r="1" fill="currentColor" />
                <circle cx="12" cy="14" r="1" fill="currentColor" />
                <circle cx="16" cy="14" r="1" fill="currentColor" />
                <circle cx="8" cy="18" r="1" fill="currentColor" />
                <circle cx="12" cy="18" r="1" fill="currentColor" />
              </svg>
            </span>
            <div className="gb-contact-form-card__header-text">
              <h2 id={headingId} className="gb-contact-form-card__title">
                <span className="gb-contact-form-card__title-base">PLAN YOUR</span>{' '}
                <span className="gb-contact-form-card__title-accent">VISIT</span>
              </h2>
              <p className="gb-contact-form-card__subtitle">
                Tell us a few details and our admissions team will guide you.
              </p>
            </div>
          </div>

          <SchoolForm route={{ kind: 'campus-visit' }} showHeading={false} />
        </div>
        </div>

        <div className="gb-visit-enquiry__actions">
          <a href="/enquiry" className="gb-btn">
            <span>Explore Enquiry</span>
          </a>
        </div>
      </div>
    </section>
  )
}
