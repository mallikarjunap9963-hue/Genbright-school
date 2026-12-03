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

  const useTwoColGrid = paginatedEvents.length === 4 || paginatedEvents.length === 2
  const useWideLead = !useTwoColGrid && paginatedEvents.length >= 5 && paginatedEvents.length % 3 === 2

  const renderEventCard = (event: EventNewsItem, idx: number) => {
    const isWideFeature = idx === 0 && useWideLead
    return (
      <article
        key={event.slug}
        className={`gb-en-card${isWideFeature ? ' gb-en-card--wide' : ''}`}
      >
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
            {event.category && (
              <span className="gb-en-card__cat-badge">{event.category}</span>
            )}
          </div>

          <div className="gb-en-card__body">
            {event.date && (
              <time className="gb-en-card__date">{event.date}</time>
            )}
            <h3 className="gb-en-card__title">{event.title}</h3>
            <p className="gb-en-card__preview">
              {getEventPreview(event.description, isWideFeature ? 185 : 132)}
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
            Events &amp; <span className="gb-en-hero__title-accent">News</span>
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
                  <span className="gb-en-featured-card__ribbon">Featured Event</span>
                </div>

                <div className="gb-en-featured-card__content">
                  <div className="gb-en-featured-card__meta">
                    {featuredEvent.category && (
                      <span className="gb-en-featured-card__category">
                        {featuredEvent.category}
                      </span>
                    )}
                    {featuredEvent.date && (
                      <time className="gb-en-featured-card__date">
                        {featuredEvent.date}
                      </time>
                    )}
                  </div>

                  <h2 id="gb-en-featured-heading" className="gb-en-featured-card__title">
                    {featuredEvent.title}
                  </h2>

                  <p className="gb-en-featured-card__desc">
                    {featuredEvent.description}
                  </p>

                  <span className="gb-en-featured-card__cta">
                    <span>Read More</span>
                    <span className="gb-en-featured-card__cta-circle" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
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
              {selectedCategory === 'All' ? 'More Events & Highlights' : selectedCategory}
            </h2>
            <p className="gb-en-grid-header__meta">
              Showing {paginatedEvents.length} of {gridEvents.length}{' '}
              {gridEvents.length === 1 ? 'event' : 'events'}
              {showFeaturedSection ? ' (plus Featured Event above)' : ''}
            </p>
          </div>

          <div className={`gb-en-grid${useTwoColGrid ? ' gb-en-grid--two-col' : ''}`}>
            {paginatedEvents.map((event, idx) => renderEventCard(event, idx))}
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
