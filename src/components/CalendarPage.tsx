import { Header } from './Header'
import { Footer } from './Footer'
import {
  HOLIDAYS_PARENT_NOTE,
  SCHOOL_HOLIDAYS_2026_27,
} from '../data/academicCalendar'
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
        {/* SCHOOL HOLIDAYS 2026-27 SECTION */}
        <section id="school-holidays-2026-27" className="gb-cal-holidays-section">
          <div className="gb-cal-container">
            <div className="gb-cal-holidays-card">
              <header className="gb-cal-holidays__header">
                <h1 className="gb-cal-holidays__title">
                  <span className="gb-cal-holidays__title-navy">SCHOOL </span>
                  <span className="gb-cal-holidays__title-gold">HOLIDAYS</span>
                </h1>
                <p className="gb-cal-holidays__year">ACADEMIC YEAR 2026–27</p>
                <p className="gb-cal-holidays__subtitle">
                  Moments to celebrate. Memories to cherish.
                </p>
              </header>

              <div className="gb-cal-holidays-table-wrap">
                <table className="gb-cal-holidays-table">
                  <thead>
                    <tr>
                      <th scope="col">DATE</th>
                      <th scope="col">DAY</th>
                      <th scope="col">HOLIDAY</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SCHOOL_HOLIDAYS_2026_27.map((item) => (
                      <tr
                        key={`${item.date}-${item.holiday}`}
                        className={
                          item.highlight === 'warm'
                            ? 'gb-cal-holiday-row--warm'
                            : item.highlight === 'cool'
                              ? 'gb-cal-holiday-row--cool'
                              : undefined
                        }
                      >
                        <td className="gb-cal-holidays__date">{item.date}</td>
                        <td className="gb-cal-holidays__day">{item.day}</td>
                        <td className="gb-cal-holidays__name">
                          <strong>{item.holiday}</strong>
                          {item.note && <span className="gb-cal-holidays__note"> ({item.note})</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="gb-cal-parent-note">
                <p className="gb-cal-parent-note__label">NOTE TO PARENTS</p>
                <p className="gb-cal-parent-note__copy">{HOLIDAYS_PARENT_NOTE}</p>
              </div>

              <div className="gb-cal-download-wrap">
                <a
                  href="/GenBright-Academic-Calendar-2026-27.pdf"
                  download="GenBright-Academic-Calendar-2026-27.pdf"
                  className="gb-cal-btn gb-cal-btn--primary gb-cal-download-btn"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download Full Academic Calendar (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onScrollTo={(target) => onBackHome(target)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
