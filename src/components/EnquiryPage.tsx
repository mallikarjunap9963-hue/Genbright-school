import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import { SchoolForm } from './SchoolForm'
import { BRAND_INFO } from '../data/storyScenes'
import './VisitEnquirySection.css'
import './EnquiryPage.css'

interface EnquiryPageProps {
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
  onOpenStories?: () => void
}

export function EnquiryPage({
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
  onOpenStories,
}: EnquiryPageProps) {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BRAND_INFO.schoolName} ${BRAND_INFO.address}`)}`

  return (
    <div className="gb-enqp-page">
      <Header
        activeScene="enquiry"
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
        onOpenStories={onOpenStories}
      />

      <main className="gb-enqp-main">
        {/* HERO SECTION */}
        <section className="gb-learn-hero gb-enqp-hero" aria-labelledby="gb-enqp-hero-title">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                <div className="gb-learn-hero__kicker-pill-wrap">
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                  <span className="gb-learn-hero__kicker-pill">ADMISSIONS · ENQUIRY</span>
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                </div>

                <h1 id="gb-enqp-hero-title" className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">Admissions</span>
                  <span className="gb-learn-hero__title-accent">Enquiry</span>
                </h1>

                <div className="gb-learn-hero__lead-wrap">
                  <p className="gb-learn-hero__lead">
                    Begin a conversation with our admissions team or arrange a campus visit in Mokila, Hyderabad.
                  </p>
                </div>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel="Enquiry"
              parentItem={{ label: 'Admissions', href: '/admissions' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        <div className="gb-enqp-body">
          <section className="gb-enqp-contact-section" aria-label="School Contact Details and Plan Your Visit Form">
            <div className="gb-container">
              {/* THREE ELEVATED CONTACT INFO CARDS */}
              <div className="gb-enqp-cards-grid">
                <article className="gb-enqp-info-card gb-enqp-info-card--phone">
                  <div className="gb-enqp-info-card__icon" aria-hidden="true">
                    <span className="gb-enqp-info-card__icon-inner">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                  </div>
                  <h2 className="gb-enqp-info-card__title">Phone</h2>
                  <div className="gb-enqp-info-card__lines">
                    <a
                      href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                      className="gb-enqp-info-card__link"
                    >
                      {BRAND_INFO.phone}
                    </a>
                    <span className="gb-enqp-info-card__sub">Admissions &amp; Campus Desk</span>
                  </div>
                </article>

                <article className="gb-enqp-info-card gb-enqp-info-card--email">
                  <div className="gb-enqp-info-card__icon" aria-hidden="true">
                    <span className="gb-enqp-info-card__icon-inner">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                  </div>
                  <h2 className="gb-enqp-info-card__title">Email</h2>
                  <div className="gb-enqp-info-card__lines">
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="gb-enqp-info-card__link"
                    >
                      {BRAND_INFO.email}
                    </a>
                    <a
                      href="https://www.genbright.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gb-enqp-info-card__sub gb-enqp-info-card__link"
                    >
                      {BRAND_INFO.website}
                    </a>
                  </div>
                </article>

                <article className="gb-enqp-info-card gb-enqp-info-card--address">
                  <div className="gb-enqp-info-card__icon" aria-hidden="true">
                    <span className="gb-enqp-info-card__icon-inner">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                  </div>
                  <h2 className="gb-enqp-info-card__title">Address</h2>
                  <div className="gb-enqp-info-card__lines">
                    <a
                      href={directionsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gb-enqp-info-card__link"
                    >
                      {BRAND_INFO.schoolName}
                    </a>
                    <span className="gb-enqp-info-card__sub">{BRAND_INFO.address}</span>
                  </div>
                </article>
              </div>

              {/* PLAN YOUR VISIT FORM CARD */}
              <div className="gb-enqp-visit-card">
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
                      <h2 id="enquiry-visit-title" className="gb-contact-form-card__title">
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
            </div>
          </section>
        </div>
      </main>

      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
