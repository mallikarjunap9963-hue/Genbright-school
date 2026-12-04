import { useEffect, useState, type MouseEvent } from 'react'
import {
  EVENTS_NEWS_ITEMS,
  getEventBySlug,
  type EventImage,
} from '../data/eventsNews'
import './EventsNewsPage.css'

interface EventDetailPageProps {
  slug: string
  onBackHome: () => void
  onBackToEvents: () => void
  onSelectEvent: (slug: string) => void
}

export function EventDetailPage({
  slug,
  onBackHome,
  onBackToEvents,
  onSelectEvent,
}: EventDetailPageProps) {
  const [lightboxImage, setLightboxImage] = useState<EventImage | null>(null)

  useEffect(() => {
    if (!lightboxImage) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxImage])

  const currentIndex = EVENTS_NEWS_ITEMS.findIndex((item) => item.slug === slug)
  const event = getEventBySlug(slug)

  if (!event) {
    return (
      <main className="gb-en-detail-page">
        <div className="gb-container gb-en-not-found">
          <h1 className="gb-en-not-found__title">Event not found</h1>
          <p className="gb-en-not-found__copy">
            The event you are looking for could not be found.
          </p>
          <button
            type="button"
            className="gb-en-back-btn"
            onClick={onBackToEvents}
          >
            ← Back to Events &amp; News
          </button>
        </div>
      </main>
    )
  }

  const prevEvent = currentIndex > 0 ? EVENTS_NEWS_ITEMS[currentIndex - 1] : null
  const nextEvent =
    currentIndex >= 0 && currentIndex < EVENTS_NEWS_ITEMS.length - 1
      ? EVENTS_NEWS_ITEMS[currentIndex + 1]
      : null
  const titleParts = event.title.match(/^(.+?)\s+[–—]\s+(.+)$/)

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, action: () => void) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    action()
  }

  return (
    <main className="gb-en-detail-page">
      {/* Top Navy Editorial Header Band */}
      <section className="gb-en-detail-hero" aria-labelledby="gb-en-detail-title">
        <div className="gb-container gb-en-detail-hero__inner">
          {/* 1. Breadcrumb Navigation */}
          <nav className="gb-en-breadcrumbs" aria-label="Breadcrumb">
            <ol className="gb-en-breadcrumbs__list">
              <li>
                <a
                  href="/"
                  className="gb-en-breadcrumbs__link"
                  onClick={(e) => handleLinkClick(e, onBackHome)}
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="gb-en-breadcrumbs__sep">
                &gt;
              </li>
              <li>
                <a
                  href="/events"
                  className="gb-en-breadcrumbs__link"
                  onClick={(e) => handleLinkClick(e, onBackToEvents)}
                >
                  Events &amp; News
                </a>
              </li>
              <li aria-hidden="true" className="gb-en-breadcrumbs__sep">
                &gt;
              </li>
              <li aria-current="page" className="gb-en-breadcrumbs__current">
                {event.title}
              </li>
            </ol>
          </nav>

          {event.category && (
            <span className="gb-en-detail-meta__category">{event.category}</span>
          )}

          <h1 id="gb-en-detail-title" className="gb-en-detail-title" aria-label={titleParts ? event.title : undefined}>
            {titleParts ? (
              <>
                <span>{titleParts[1]}</span>{' '}
                <span className="gb-en-detail-title__accent">{titleParts[2]}</span>
              </>
            ) : event.title}
          </h1>

          {event.date && <time className="gb-en-detail-meta__date">{event.date}</time>}
        </div>
      </section>

      {/* Main Article Body */}
      <article className="gb-en-detail-article">
        <div className="gb-container gb-en-detail-article__inner">
          {/* 5 & 6. 50/50 Split: Featured Photograph Left + Complete PDF Description Right */}
          <div className="gb-en-detail-split">
            <figure className="gb-en-detail-feature-media">
              <img
                src={event.image.src}
                alt={event.image.alt}
                className="gb-en-detail-feature-media__img"
              />
            </figure>

            <div className="gb-en-detail-prose">
              <p className="gb-en-detail-prose__text">{event.description}</p>
            </div>
          </div>

          {/* 7. Event Image Gallery */}
          {event.gallery.length > 0 && (
            <section className="gb-en-detail-gallery" aria-label="Event photo gallery">
              <div className="gb-en-detail-gallery__header">
                <h2 className="gb-en-detail-gallery__title">Event Gallery</h2>
              </div>
              <div className="gb-en-detail-gallery__grid">
                {event.gallery.map((photo, idx) => (
                  <button
                    key={`${event.slug}-gal-${idx}`}
                    type="button"
                    className="gb-en-detail-gallery__item"
                    onClick={() => setLightboxImage(photo)}
                    aria-label={`View larger image: ${photo.alt}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="gb-en-detail-gallery__img"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 8 & 9. Previous Event & Next Event Navigation */}
          <nav className="gb-en-detail-nav" aria-label="Adjacent events navigation">
            {prevEvent ? (
              <a
                href={`/events/${prevEvent.slug}`}
                className="gb-en-detail-nav__card gb-en-detail-nav__card--prev"
                onClick={(e) =>
                  handleLinkClick(e, () => onSelectEvent(prevEvent.slug))
                }
              >
                <span className="gb-en-detail-nav__label">← Previous Event</span>
                <strong className="gb-en-detail-nav__title">{prevEvent.title}</strong>
              </a>
            ) : (
              <div className="gb-en-detail-nav__spacer" aria-hidden="true" />
            )}

            {nextEvent ? (
              <a
                href={`/events/${nextEvent.slug}`}
                className="gb-en-detail-nav__card gb-en-detail-nav__card--next"
                onClick={(e) =>
                  handleLinkClick(e, () => onSelectEvent(nextEvent.slug))
                }
              >
                <span className="gb-en-detail-nav__label">Next Event →</span>
                <strong className="gb-en-detail-nav__title">{nextEvent.title}</strong>
              </a>
            ) : (
              <div className="gb-en-detail-nav__spacer" aria-hidden="true" />
            )}
          </nav>

          {/* 10. Back to Events & News Button */}
          <div className="gb-en-detail-back-wrap">
            <a
              href="/events"
              className="gb-en-back-btn"
              onClick={(e) => handleLinkClick(e, onBackToEvents)}
            >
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
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back to Events &amp; News</span>
            </a>
          </div>
        </div>
      </article>

      {/* Lightbox for Gallery Images */}
      {lightboxImage && (
        <div
          className="gb-en-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="gb-en-lightbox__inner"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gb-en-lightbox__close"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="gb-en-lightbox__img"
            />
          </div>
        </div>
      )}
    </main>
  )
}
