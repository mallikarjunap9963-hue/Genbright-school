import { useMemo, useState, type MouseEvent } from 'react'
import {
  EVENT_CATEGORIES,
  EVENTS_NEWS_ITEMS,
  getEventPreview,
  type EventCategoryFilter,
  type EventNewsItem,
} from '../data/eventsNews'
import './EventsNewsPage.css'

interface EventsNewsPageProps {
  onSelectEvent: (slug: string) => void
}

const ITEMS_PER_PAGE = 8

function renderCategoryIcon(category: EventCategoryFilter) {
  if (category === 'All') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    )
  }
  if (category === 'Learning & Exploration') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    )
  }
  if (category === 'Celebrations & Special Events') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

export function EventsNewsPage({ onSelectEvent }: EventsNewsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategoryFilter>('All')
  const [currentPage, setCurrentPage] = useState(1)

  const featuredEvent = useMemo(
    () => EVENTS_NEWS_ITEMS.find((item) => item.featured) ?? EVENTS_NEWS_ITEMS[0],
    []
  )

  const categoryCounts = useMemo(() => {
    const counts: Record<EventCategoryFilter, number> = {
      All: EVENTS_NEWS_ITEMS.length,
      'Learning & Exploration': 0,
      'Celebrations & Special Events': 0,
      'Community & Connections': 0,
    }
    EVENTS_NEWS_ITEMS.forEach((item) => {
      if (item.category) {
        counts[item.category] += 1
      }
    })
    return counts
  }, [])

  const showFeaturedSection =
    selectedCategory === 'All' || featuredEvent.category === selectedCategory

  const gridEvents = useMemo(() => {
    const matching =
      selectedCategory === 'All'
        ? EVENTS_NEWS_ITEMS
        : EVENTS_NEWS_ITEMS.filter((item) => item.category === selectedCategory)

    if (showFeaturedSection) {
      return matching.filter((item) => item.slug !== featuredEvent.slug)
    }
    return matching
  }, [selectedCategory, showFeaturedSection, featuredEvent.slug])

  const totalPages = Math.max(1, Math.ceil(gridEvents.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedEvents = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE
    return gridEvents.slice(start, start + ITEMS_PER_PAGE)
  }, [gridEvents, safePage])

  const handleCategoryChange = (category: EventCategoryFilter) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleCardNavigation = (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onSelectEvent(slug)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    const gridEl = document.getElementById('events-grid-top')
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const renderEventCard = (event: EventNewsItem) => {
    return (
      <article key={event.slug} className="gb-en-card">
        <a
          href={`/events/${event.slug}`}
          className="gb-en-card__link"
          onClick={(e) => handleCardNavigation(e, event.slug)}
          aria-label={`Read more about ${event.title}`}
        >
          <div className="gb-en-card__media">
            <img
              src={event.image.src}
              alt={event.image.alt}
              loading="lazy"
              decoding="async"
              className="gb-en-card__img"
            />
          </div>

          <div className="gb-en-card__body">
            {event.date && (
              <time className="gb-en-card__date">{event.date}</time>
            )}
            <h3 className="gb-en-card__title">{event.title}</h3>
            <p className="gb-en-card__preview">
              {getEventPreview(event.description, 128)}
            </p>
            <span className="gb-en-card__cta">
              <span>Read More</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </div>
        </a>
      </article>
    )
  }

  return (
    <main className="gb-en-page">
      {/* Editorial Hero Section */}
      <section className="gb-en-hero" aria-labelledby="gb-en-hero-title">
        <div className="gb-container gb-en-hero__inner">
          <span className="gb-en-hero__kicker">GENBRIGHT WORLD SCHOOL</span>
          <h1 id="gb-en-hero-title" className="gb-en-hero__title">
            <span>Events &amp;</span>{' '}
            <span className="gb-en-hero__title-accent">News</span>
          </h1>
          <p className="gb-en-hero__subtitle">
            Stay updated with the latest happenings, celebrations and milestones at GenBright.
          </p>
        </div>
      </section>

      {/* Category Filters Bar */}
      <section className="gb-en-filters-section" aria-label="Filter events by category">
        <div className="gb-container">
          <div className="gb-en-filters" role="tablist" aria-label="Event categories">
            {EVENT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`gb-en-filter-btn${isActive ? ' is-active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  <span className="gb-en-filter-btn__icon">
                    {renderCategoryIcon(category)}
                  </span>
                  <span>{category}</span>
                  <span className="gb-en-filter-btn__count">{categoryCounts[category]}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Event Section */}
      {showFeaturedSection && (
        <section className="gb-en-featured-section" aria-labelledby="gb-en-featured-heading">
          <div className="gb-container">
            <article className="gb-en-featured-card">
              <a
                href={`/events/${featuredEvent.slug}`}
                className="gb-en-featured-card__link"
                onClick={(e) => handleCardNavigation(e, featuredEvent.slug)}
                aria-label={`Read more about ${featuredEvent.title}`}
              >
                <div className="gb-en-featured-card__media">
                  <img
                    src={featuredEvent.image.src}
                    alt={featuredEvent.image.alt}
                    className="gb-en-featured-card__img"
                  />
                </div>

                <div className="gb-en-featured-card__content">
                  <span className="gb-en-featured-card__ribbon">Featured Event</span>

                  {featuredEvent.date && (
                    <time className="gb-en-featured-card__date">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      <span>{featuredEvent.date}</span>
                    </time>
                  )}

                  <h2 id="gb-en-featured-heading" className="gb-en-featured-card__title">
                    {featuredEvent.title}
                  </h2>

                  <p className="gb-en-featured-card__desc">
                    {featuredEvent.description}
                  </p>

                  <span className="gb-en-featured-card__cta">
                    <span>Read More</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </a>
            </article>
          </div>
        </section>
      )}

      {/* Editorial Event Cards Grid + Pagination */}
      <section className="gb-en-grid-section" id="events-grid-top" aria-label="All events and news">
        <div className="gb-container">
          <div className="gb-en-grid-header">
            <h2 className="gb-en-grid-header__title">
              <span className="gb-en-grid-header__icon" aria-hidden="true">
                {renderCategoryIcon(selectedCategory)}
              </span>
              <span>
                {selectedCategory === 'All' ? 'All Events & News' : selectedCategory}
              </span>
            </h2>
            <p className="gb-en-grid-header__meta">
              Showing {paginatedEvents.length} of {gridEvents.length}{' '}
              {gridEvents.length === 1 ? 'event' : 'events'}
            </p>
          </div>

          <div className="gb-en-grid">
            {paginatedEvents.map((event) => renderEventCard(event))}
          </div>

          {totalPages > 1 && (
            <nav className="gb-en-pagination" aria-label="Events pagination">
              <button
                type="button"
                className="gb-en-page-btn gb-en-page-btn--nav"
                disabled={safePage <= 1}
                onClick={() => handlePageChange(safePage - 1)}
              >
                Previous
              </button>

              <div className="gb-en-page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    className={`gb-en-page-btn${pageNum === safePage ? ' is-current' : ''}`}
                    aria-current={pageNum === safePage ? 'page' : undefined}
                    onClick={() => handlePageChange(pageNum)}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="gb-en-page-btn gb-en-page-btn--nav"
                disabled={safePage >= totalPages}
                onClick={() => handlePageChange(safePage + 1)}
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </section>
    </main>
  )
}
