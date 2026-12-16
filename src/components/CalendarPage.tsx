import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import { AcademicCalendarSection } from './AcademicCalendarSection'
import './CalendarPage.css'

interface CalendarPageProps {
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

export function CalendarPage({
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
}: CalendarPageProps) {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <div className="gb-calendar-page">
      <Header
        activeScene="calendar"
        onScrollTo={(target) => onBackHome(target)}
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

      <main className="gb-cal-main">
        {/* HERO SECTION */}
        <section className="gb-learn-hero gb-cal-hero-banner" aria-labelledby="gb-cal-hero-title">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                <div className="gb-learn-hero__kicker-pill-wrap">
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                  <span className="gb-learn-hero__kicker-pill">ACADEMIC YEAR 2026–27</span>
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                </div>

                <h1 id="gb-cal-hero-title" className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">Academic</span>
                  <span className="gb-learn-hero__title-accent">Calendar</span>
                </h1>

                <div className="gb-learn-hero__lead-wrap">
                  <p className="gb-learn-hero__lead">
                    Key term dates, school events, celebrations, and holiday schedules across the academic year.
                  </p>
                </div>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel="Academic Calendar"
              parentItem={{ label: 'Life', href: '/life' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        <AcademicCalendarSection headingLevel="h2" id="academic-calendar-2026-27" />
      </main>

      <Footer
        onScrollTo={(target) => onBackHome(target)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
