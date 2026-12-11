import { useMemo, useState } from 'react'
import {
  ACADEMIC_CALENDAR_MONTHS,
  CALENDAR_LEGEND,
  CALENDAR_WEEKDAYS,
  type CalendarCategory,
  type CalendarDayEvent,
} from '../data/academicCalendar'
import './CalendarPage.css'

interface AcademicCalendarSectionProps {
  headingLevel?: 'h1' | 'h2'
  id?: string
}

/**
 * Shared interactive Academic Calendar (2026-27) section rendered on both
 * the standalone Calendar page and the Life page.
 */
export function AcademicCalendarSection({
  headingLevel = 'h2',
  id = 'academic-calendar-2026-27',
}: AcademicCalendarSectionProps) {
  const HeadingTag = headingLevel
  const [activeMonthIndex, setActiveMonthIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState<CalendarCategory | null>(null)

  const activeMonth = ACADEMIC_CALENDAR_MONTHS[activeMonthIndex]

  const eventsByDay = useMemo(() => {
    const map = new Map<number, CalendarDayEvent[]>()
    for (const ev of activeMonth.events) {
      const existing = map.get(ev.day)
      if (existing) {
        existing.push(ev)
      } else {
        map.set(ev.day, [ev])
      }
    }
    return map
  }, [activeMonth])

  const trailingEmptyCount = useMemo(() => {
    const total = activeMonth.startDayIndex + activeMonth.daysInMonth
    return (7 - (total % 7)) % 7
  }, [activeMonth])

  const filteredMobileEvents = useMemo(() => {
    if (!selectedCategory) return activeMonth.events
    return activeMonth.events.filter((ev) => ev.category === selectedCategory)
  }, [activeMonth, selectedCategory])

  const handleToggleCategory = (categoryId: CalendarCategory) => {
    setSelectedCategory((prev) => (prev === categoryId ? null : categoryId))
  }

  return (
    <section
      id={id}
      className="gb-cal-holidays-section gb-cal-sheet-section"
      aria-labelledby="gb-cal-calendar-title"
    >
      <div className="gb-cal-container">
        <header className="gb-cal-holidays__header">
          <HeadingTag id="gb-cal-calendar-title" className="gb-cal-holidays__title">
            <span className="gb-cal-holidays__title-navy">ACADEMIC </span>
            <span className="gb-cal-holidays__title-gold">CALENDAR</span>
          </HeadingTag>
          <p className="gb-cal-holidays__year">ACADEMIC YEAR 2026–27</p>
        </header>

        {/* 10-Month Selector Bar */}
        <div className="gb-cal-month-nav" role="tablist" aria-label="Academic calendar months">
          {ACADEMIC_CALENDAR_MONTHS.map((m, idx) => {
            const isActive = idx === activeMonthIndex
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`gb-cal-month-tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveMonthIndex(idx)}
              >
                <span className="gb-cal-month-tab__name">{m.shortMonth}</span>
                <span className="gb-cal-month-tab__year">{m.year}</span>
              </button>
            )
          })}
        </div>

        {/* Monthly Calendar Card */}
        <div className="gb-cal-card" role="tabpanel" aria-label={`${activeMonth.month} ${activeMonth.year}`}>
          <div className="gb-cal-card__header">
            <button
              type="button"
              className="gb-cal-arrow-btn"
              onClick={() => setActiveMonthIndex((i) => Math.max(0, i - 1))}
              disabled={activeMonthIndex === 0}
              aria-label="Previous month"
            >
              ‹
            </button>

            <div className="gb-cal-card__title-block">
              <p className="gb-cal-card__kicker">MONTHLY CALENDAR</p>
              <h3 className="gb-cal-card__month-heading">
                <span className="gb-cal-card__month-name">{activeMonth.month.toUpperCase()}</span>{' '}
                <span className="gb-cal-card__month-year">{activeMonth.year}</span>
              </h3>
              <div className="gb-cal-card__theme-row">
                <div className="gb-cal-card__theme-text">
                  <span className="gb-cal-card__theme-label">THEME OF THE MONTH</span>
                  <span className="gb-cal-card__theme-value">{activeMonth.theme}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="gb-cal-arrow-btn"
              onClick={() =>
                setActiveMonthIndex((i) => Math.min(ACADEMIC_CALENDAR_MONTHS.length - 1, i + 1))
              }
              disabled={activeMonthIndex === ACADEMIC_CALENDAR_MONTHS.length - 1}
              aria-label="Next month"
            >
              ›
            </button>
          </div>

          {activeMonth.bannerNote && (
            <div className="gb-cal-banner-note" role="note">
              {activeMonth.bannerNote}
            </div>
          )}

          {/* Desktop 7-Column Grid */}
          <div className="gb-cal-grid-wrap">
            <div className="gb-cal-weekdays">
              {CALENDAR_WEEKDAYS.map((weekday, idx) => (
                <div
                  key={weekday}
                  className={`gb-cal-weekday${idx === 6 ? ' gb-cal-weekday--sunday' : ''}`}
                >
                  {weekday}
                </div>
              ))}
            </div>

            <div className="gb-cal-grid">
              {Array.from({ length: activeMonth.startDayIndex }).map((_, emptyIdx) => (
                <div
                  key={`lead-${activeMonth.id}-${emptyIdx}`}
                  className="gb-cal-cell gb-cal-cell--empty"
                  aria-hidden="true"
                />
              ))}

              {Array.from({ length: activeMonth.daysInMonth }).map((_, dayOffset) => {
                const day = dayOffset + 1
                const dayEvents = eventsByDay.get(day) ?? []
                const matchingEvents = selectedCategory
                  ? dayEvents.filter((ev) => ev.category === selectedCategory)
                  : dayEvents
                const visibleEvents =
                  selectedCategory && matchingEvents.length > 0 ? matchingEvents : dayEvents
                const primaryCategory = (matchingEvents[0] ?? dayEvents[0])?.category
                const isSunday = (activeMonth.startDayIndex + dayOffset) % 7 === 6
                const isDimmed = selectedCategory !== null && matchingEvents.length === 0

                const cellClasses = [
                  'gb-cal-cell',
                  isSunday ? 'gb-cal-cell--sunday' : '',
                  primaryCategory ? `gb-cal-cell--${primaryCategory}` : '',
                  isDimmed ? 'is-dimmed' : '',
                ]
                  .filter(Boolean)
                  .join(' ')

                return (
                  <div key={`${activeMonth.id}-${day}`} className={cellClasses}>
                    <span className="gb-cal-cell__day">{day}</span>
                    {visibleEvents.length > 0 && (
                      <div className="gb-cal-cell__events">
                        {visibleEvents.map((ev, evIdx) => (
                          <div key={`${ev.day}-${ev.title}-${evIdx}`}>
                            <span className="gb-cal-cell__event-title">{ev.title}</span>
                            {ev.subtitle && (
                              <span className="gb-cal-cell__event-sub">{ev.subtitle}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}

              {Array.from({ length: trailingEmptyCount }).map((_, trailIdx) => (
                <div
                  key={`trail-${activeMonth.id}-${trailIdx}`}
                  className="gb-cal-cell gb-cal-cell--empty"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          {/* Mobile Agenda List */}
          <div className="gb-cal-mobile-list" aria-label={`${activeMonth.month} events`}>
            {filteredMobileEvents.length > 0 ? (
              filteredMobileEvents.map((ev, idx) => (
                <div
                  key={`mob-${ev.day}-${ev.title}-${idx}`}
                  className={`gb-cal-mobile-item gb-cal-cell--${ev.category}`}
                >
                  <div className="gb-cal-mobile-item__date">
                    <span>{ev.day}</span>
                    <small>{activeMonth.shortMonth}</small>
                  </div>
                  <div className="gb-cal-mobile-item__body">
                    <strong>{ev.title}</strong>
                    {ev.subtitle && <span>{ev.subtitle}</span>}
                  </div>
                </div>
              ))
            ) : (
              <p className="gb-cal-mobile-empty">
                No scheduled events in this category for {activeMonth.month} {activeMonth.year}.
              </p>
            )}
          </div>

          {/* Category Filter Legend */}
          <div className="gb-cal-legend">
            <div className="gb-cal-legend__header">
              <span className="gb-cal-legend__title">FILTER BY CATEGORY</span>
              {selectedCategory && (
                <button
                  type="button"
                  className="gb-cal-legend__reset"
                  onClick={() => setSelectedCategory(null)}
                >
                  Show all
                </button>
              )}
            </div>

            <div className="gb-cal-legend__items">
              {CALENDAR_LEGEND.map((item) => {
                const isSelected = selectedCategory === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    className={`gb-cal-legend-pill${isSelected ? ' is-selected' : ''}`}
                    onClick={() => handleToggleCategory(item.id)}
                    title={item.shortLabel ?? item.label}
                  >
                    <span className={`gb-cal-legend-dot gb-cal-dot--${item.id}`} aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Month Quote & PDF Download */}
          <div className="gb-cal-card__footer">
            <div className="gb-cal-card__quote-wrap">
              <p className="gb-cal-card__quote">“{activeMonth.quote}”</p>
            </div>
          </div>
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
    </section>
  )
}
