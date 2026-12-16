import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import { VisitEnquirySection } from './VisitEnquirySection'
import './ParentQuestionsPage.css'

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
          <VisitEnquirySection id="visit-enquiry" headingId="enquiry-visit-title" onOpenModal={onOpenModal} />
        </div>

        <section className="gb-admsub-more" aria-label="More in Admissions">
          <div className="gb-container">
            <div className="gb-admsub-more__card">
              <h2 className="gb-admsub-more__title">Explore Admissions</h2>
              <nav className="gb-admsub-more__nav" aria-label="Admissions pages">
                <a href="/admissions#admission-process" className="gb-admsub-more__pill">
                  Admission Journey
                </a>
                <a href="/admissions#admission-invitation" className="gb-admsub-more__pill">
                  Visit
                </a>
                <a href="/parent-questions" className="gb-admsub-more__pill">
                  Parent Questions
                </a>
              </nav>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
