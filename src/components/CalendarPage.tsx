import { Header } from './Header'
import { Footer } from './Footer'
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
        <nav className="gb-cal-container gb-cal-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={(event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            onBackHome()
          }}>Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Calendar</span>
        </nav>
        <AcademicCalendarSection headingLevel="h1" id="academic-calendar-2026-27" />
      </main>

      <Footer
        onScrollTo={(target) => onBackHome(target)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
