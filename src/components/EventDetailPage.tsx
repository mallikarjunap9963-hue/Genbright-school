import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from 'react'
import {
  EVENTS_NEWS_ITEMS,
  getEventBySlug,
  getEventPreview,
  type EventImage,
} from '../data/eventsNews'
import './EventDetailPage.css'

interface EventDetailPageProps {
  slug: string
  onBackHome: () => void
  onBackToEvents: () => void
  onSelectEvent: (slug: string) => void
  onOpenModal?: (modalId: string) => void
  onOpenAdmissions?: () => void
}

function splitStoryTitle(fullTitle: string) {
  const parts = fullTitle.match(/^(.+?)\s+[–—]\s+(.+)$/)
  return {
    headline: parts ? parts[1] : fullTitle,
    subtitle: parts ? parts[2] : undefined,
  }
}

function getMosaicVariant(index: number): string {
  // Alternating magazine grid rhythm across any photo count (wide / tall)
  return index % 4 === 0 || index % 4 === 3
    ? 'gb-nd-mosaic__tile gb-nd-mosaic__tile--wide'
    : 'gb-nd-mosaic__tile gb-nd-mosaic__tile--tall'
}

export function EventDetailPage({
  slug,
  onBackHome,
  onBackToEvents,
  onSelectEvent,
  onOpenModal,
  onOpenAdmissions,
}: EventDetailPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const pageRef = useRef<HTMLElement>(null)
  const heroFrameRef = useRef<HTMLButtonElement>(null)

  const currentIndex = EVENTS_NEWS_ITEMS.findIndex((item) => item.slug === slug)
  const event = getEventBySlug(slug)

  const storyPhotos = useMemo<EventImage[]>(() => {
    if (!event) return []
    const seen = new Set<string>()
    return [event.image, ...event.gallery].filter((photo) => {
      if (seen.has(photo.src)) return false
      seen.add(photo.src)
      return true
    })
  }, [event])

  const relatedStories = useMemo(() => {
    if (!event) return []
    const others = EVENTS_NEWS_ITEMS.filter((item) => item.slug !== event.slug)
    const sameCategory = others.filter((item) => item.category === event.category)
    const fallback = others.filter((item) => item.category !== event.category)
    return [...sameCategory, ...fallback].slice(0, 3)
  }, [event])

  // Reset transient state on route/article change
  useEffect(() => {
    setCopiedLink(false)
    setLightboxIndex(null)
  }, [slug])

  // Scroll-triggered reveals via IntersectionObserver (respects reduced motion)
  useEffect(() => {
    const root = pageRef.current
    if (!root) return

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>('.gb-nd-reveal, .gb-nd-clip-reveal'),
    )
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }

    targets.forEach((el) => el.classList.remove('is-visible'))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [slug])

  // Subtle scroll parallax on the hero photograph
  useEffect(() => {
    const frameEl = heroFrameRef.current
    if (!frameEl || typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId = 0
    const updateParallax = () => {
      rafId = 0
      const rect = frameEl.getBoundingClientRect()
      const viewportHeight = window.innerHeight || 800
      const progress = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight))
      frameEl.style.setProperty('--nd-parallax-y', `${(progress * -18).toFixed(1)}px`)
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax)
    }

    updateParallax()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [slug])

  // Lightbox keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (lightboxIndex === null || storyPhotos.length === 0) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null)
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % storyPhotos.length,
        )
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + storyPhotos.length) % storyPhotos.length,
        )
      }
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIndex, storyPhotos.length])

  if (!event) {
    return (
      <main className="gb-nd-page" ref={pageRef}>
        <div className="gb-container gb-nd-not-found">
          <h1 className="gb-nd-not-found__title">Story not found</h1>
          <p className="gb-nd-not-found__copy">
            The news story you are looking for could not be found.
          </p>
          <button type="button" className="gb-nd-back-btn" onClick={onBackToEvents}>
            <span className="gb-nd-back-btn__arrow" aria-hidden="true">←</span>
            <span>Back to News &amp; Events</span>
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

  const { headline, subtitle } = splitStoryTitle(event.title)

  // Partition existing event.description sentences cleanly without inventing text
  const sentences = event.description
    .split(/(?<=[.!])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)

  const heroIntro = sentences[0] ?? event.description
  const middleSentences = sentences.length > 2 ? sentences.slice(1, -1) : sentences.slice(1)
  const closingHighlight = sentences.length > 2 ? sentences[sentences.length - 1] : null

  const storyTriptych = event.gallery.slice(0, 3)
  const activeLightboxPhoto =
    lightboxIndex !== null ? storyPhotos[lightboxIndex] ?? null : null

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, action: () => void) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    action()
  }

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && typeof window !== 'undefined') {
        await navigator.clipboard.writeText(window.location.href)
      }
    } finally {
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 2400)
    }
  }

  const openPhotoInLightbox = (src: string) => {
    const idx = storyPhotos.findIndex((p) => p.src === src)
    setLightboxIndex(idx >= 0 ? idx : 0)
  }

  return (
    <main className="gb-nd-page" ref={pageRef} key={slug}>
      {/* =====================================================================
          SECTION 1 – NEWS HERO
          ===================================================================== */}
      <header className="gb-nd-hero" aria-labelledby="gb-nd-hero-title">
        <div className="gb-container">
          <div
            className="gb-nd-hero__topbar gb-nd-enter"
            style={{ '--nd-delay': '40ms' } as CSSProperties}
          >
            <nav aria-label="Breadcrumb">
              <ol className="gb-nd-breadcrumbs">
                <li>
                  <a
                    href="/"
                    className="gb-nd-breadcrumbs__link gb-nd-underline"
                    onClick={(e) => handleLinkClick(e, onBackHome)}
                  >
                    Home
                  </a>
                </li>
                <li aria-hidden="true" className="gb-nd-breadcrumbs__sep">
                  /
                </li>
                <li>
                  <a
                    href="/events"
                    className="gb-nd-breadcrumbs__link gb-nd-underline"
                    onClick={(e) => handleLinkClick(e, onBackToEvents)}
                  >
                    News &amp; Events
                  </a>
                </li>
                <li aria-hidden="true" className="gb-nd-breadcrumbs__sep">
                  /
                </li>
                <li aria-current="page" className="gb-nd-breadcrumbs__current">
                  {headline}
                </li>
              </ol>
            </nav>

            <a
              href="/events"
              className="gb-nd-back-pill"
              onClick={(e) => handleLinkClick(e, onBackToEvents)}
            >
              <span className="gb-nd-back-pill__arrow" aria-hidden="true">←</span>
              <span>All News &amp; Events</span>
            </a>
          </div>

          <div className="gb-nd-hero__header">
            <div
              className="gb-nd-meta-row gb-nd-enter"
              style={{ '--nd-delay': '110ms' } as CSSProperties}
            >
              {event.category && (
                <span className="gb-nd-category-badge">{event.category}</span>
              )}
              {event.date && (
                <time className="gb-nd-date-pill" dateTime={event.date}>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>{event.date}</span>
                </time>
              )}
            </div>

            <h1
              id="gb-nd-hero-title"
              className="gb-nd-hero__title gb-nd-enter"
              style={{ '--nd-delay': '180ms' } as CSSProperties}
            >
              <span>{headline}</span>
              {subtitle && <span className="gb-nd-hero__subtitle">{subtitle}</span>}
            </h1>

            <p
              className="gb-nd-hero__intro gb-nd-enter"
              style={{ '--nd-delay': '250ms' } as CSSProperties}
            >
              {heroIntro}
            </p>
          </div>

          <figure className="gb-nd-hero__media-wrap">
            <button
              ref={heroFrameRef}
              type="button"
              className="gb-nd-hero__frame"
              onClick={() => openPhotoInLightbox(event.image.src)}
              aria-label={`View larger photograph: ${event.image.alt}`}
            >
              <img
                src={event.image.src}
                alt={event.image.alt}
                className="gb-nd-hero__img"
              />
              <span className="gb-nd-hero__zoom-tag">Click to enlarge</span>
            </button>
            <figcaption className="gb-nd-hero__caption">{event.image.alt}</figcaption>
          </figure>
        </div>
      </header>

      {/* =====================================================================
          SECTION 2 – NEWS ARTICLE CONTENT (Brandeis Marin 3-Photo Strip + Hover)
          ===================================================================== */}
      {(middleSentences.length > 0 || closingHighlight || storyTriptych.length > 0) && (
        <section className="gb-nd-article" aria-labelledby="gb-nd-article-heading">
          <div className="gb-container">
            <div className="gb-nd-article__header gb-nd-reveal">
              <div>
                <span className="gb-nd-eyebrow">CAMPUS STORY</span>
                <h2 id="gb-nd-article-heading" className="gb-nd-section-heading">
                  Inside the <em>Experience</em>
                </h2>
              </div>

              <button
                type="button"
                className="gb-nd-article__share-btn"
                onClick={handleCopyLink}
              >
                <span>{copiedLink ? 'Story Link Copied ✓' : 'Share Story'}</span>
              </button>
            </div>

            {/* Editorial Left-Aligned Story Copy + Story Highlight */}
            <div className="gb-nd-story-editorial gb-nd-reveal">
              {(middleSentences.length > 0 || !closingHighlight) && (
                <div className="gb-nd-story-editorial__prose">
                  {(middleSentences.length > 0 ? middleSentences : [event.description]).map(
                    (sentence, idx) => (
                      <p key={`${event.slug}-s1-${idx}`} className="gb-nd-prose-p">
                        {sentence}
                      </p>
                    ),
                  )}
                </div>
              )}

              {closingHighlight && (
                <blockquote
                  className="gb-nd-highlight-block gb-nd-reveal"
                  style={{ '--nd-delay': '80ms' } as CSSProperties}
                >
                  <span className="gb-nd-highlight-block__label">
                    Story Highlight
                  </span>
                  <p className="gb-nd-highlight-block__text">
                    {closingHighlight}
                  </p>
                </blockquote>
              )}
            </div>

            {/* 3-Column Supporting Photo Strip with Smooth Hover Effects */}
            {storyTriptych.length > 0 && (
              <div
                className="gb-nd-story-triptych"
                aria-label="Supporting story photographs"
              >
                {storyTriptych.map((photo, idx) => (
                  <button
                    key={`${event.slug}-story-card-${idx}`}
                    type="button"
                    className="gb-nd-story-triptych__card gb-nd-clip-reveal"
                    style={{ '--nd-delay': `${idx * 90}ms` } as CSSProperties}
                    onClick={() => openPhotoInLightbox(photo.src)}
                    aria-label={`View larger image: ${photo.alt}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="gb-nd-story-triptych__img"
                    />
                    <span className="gb-nd-story-triptych__caption">
                      <span className="gb-nd-story-triptych__caption-text">
                        {photo.alt}
                      </span>
                      <span className="gb-nd-story-triptych__caption-pill">
                        View Photo ↗
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* =====================================================================
          SECTION 3 – PHOTO GALLERY (Varied Editorial Mosaic + Lightbox)
          ===================================================================== */}
      {storyPhotos.length > 0 && (
        <section className="gb-nd-gallery-sec" aria-labelledby="gb-nd-gallery-heading">
          <div className="gb-container">
            <div className="gb-nd-gallery-head gb-nd-reveal">
              <div>
                <span className="gb-nd-eyebrow">IN PICTURES</span>
                <h2 id="gb-nd-gallery-heading" className="gb-nd-section-heading">
                  Photo <em>Gallery</em>
                </h2>
              </div>
              <span className="gb-nd-gallery-hint">
                {storyPhotos.length} photographs · Select any frame to enlarge
              </span>
            </div>

            <div className="gb-nd-mosaic">
              {storyPhotos.map((photo, idx) => (
                <button
                  key={`${event.slug}-mosaic-${idx}`}
                  type="button"
                  className={`${getMosaicVariant(idx)} gb-nd-clip-reveal`}
                  style={{ '--nd-delay': `${idx * 75}ms` } as CSSProperties}
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View larger image: ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="gb-nd-mosaic__img"
                  />
                  <span className="gb-nd-mosaic__overlay">{photo.alt}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          SECTION 4 – MORE FROM GENBRIGHT
          ===================================================================== */}
      {relatedStories.length > 0 && (
        <section className="gb-nd-related" aria-labelledby="gb-nd-related-heading">
          <div className="gb-container">
            <div className="gb-nd-related__head gb-nd-reveal">
              <div>
                <span className="gb-nd-eyebrow">CONTINUE READING</span>
                <h2 id="gb-nd-related-heading" className="gb-nd-section-heading">
                  More From <em>GenBright</em>
                </h2>
              </div>

              <a
                href="/events"
                className="gb-nd-related__all-link gb-nd-underline"
                onClick={(e) => handleLinkClick(e, onBackToEvents)}
              >
                <span>View All Stories</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="gb-nd-related__grid">
              {relatedStories.map((story, idx) => (
                <article
                  key={story.slug}
                  className="gb-nd-card gb-nd-reveal"
                  style={{ '--nd-delay': `${idx * 90}ms` } as CSSProperties}
                >
                  <a
                    href={`/events/${story.slug}`}
                    className="gb-nd-card__link"
                    onClick={(e) => handleLinkClick(e, () => onSelectEvent(story.slug))}
                  >
                    <div className="gb-nd-card__media">
                      <img
                        src={story.image.src}
                        alt={story.image.alt}
                        loading="lazy"
                        decoding="async"
                        className="gb-nd-card__img"
                      />
                    </div>
                    <div className="gb-nd-card__body">
                      <div className="gb-nd-card__meta">
                        <span>{story.category ?? 'Campus Story'}</span>
                        {story.date && (
                          <time className="gb-nd-card__date">{story.date}</time>
                        )}
                      </div>
                      <h3 className="gb-nd-card__title">{story.title}</h3>
                      <p className="gb-nd-card__excerpt">
                        {getEventPreview(story.description, 118)}
                      </p>
                      <span className="gb-nd-card__read">
                        <span className="gb-nd-underline">Read More</span>
                        <span className="gb-nd-card__arrow" aria-hidden="true">
                          →
                        </span>
                      </span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          SECTION 5 – NEWS NAVIGATION (Prev / Next + Back to News & Events)
          ===================================================================== */}
      <section className="gb-nd-nav-sec" aria-label="Article navigation">
        <div className="gb-container">
          <nav className="gb-nd-pager" aria-label="Previous and next articles">
            {prevEvent ? (
              <a
                href={`/events/${prevEvent.slug}`}
                className="gb-nd-pager__card gb-nd-pager__card--prev gb-nd-reveal"
                onClick={(e) => handleLinkClick(e, () => onSelectEvent(prevEvent.slug))}
              >
                <span className="gb-nd-pager__label">
                  <span className="gb-nd-pager__arrow" aria-hidden="true">
                    ←
                  </span>
                  <span>Previous Article</span>
                </span>
                <strong className="gb-nd-pager__title">{prevEvent.title}</strong>
              </a>
            ) : (
              <div aria-hidden="true" />
            )}

            {nextEvent ? (
              <a
                href={`/events/${nextEvent.slug}`}
                className="gb-nd-pager__card gb-nd-pager__card--next gb-nd-reveal"
                style={{ '--nd-delay': '80ms' } as CSSProperties}
                onClick={(e) => handleLinkClick(e, () => onSelectEvent(nextEvent.slug))}
              >
                <span className="gb-nd-pager__label">
                  <span>Next Article</span>
                  <span className="gb-nd-pager__arrow" aria-hidden="true">
                    →
                  </span>
                </span>
                <strong className="gb-nd-pager__title">{nextEvent.title}</strong>
              </a>
            ) : (
              <div aria-hidden="true" />
            )}
          </nav>

          <div className="gb-nd-back-wrap gb-nd-reveal">
            <a
              href="/events"
              className="gb-nd-back-btn"
              onClick={(e) => handleLinkClick(e, onBackToEvents)}
            >
              <span className="gb-nd-back-btn__arrow" aria-hidden="true">
                ←
              </span>
              <span>Back to News &amp; Events</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6 – ADMISSIONS CTA (Paired with existing GenBright Footer)
          ===================================================================== */}
      <section className="gb-nd-cta-sec" aria-labelledby="gb-nd-cta-title">
        <div className="gb-container">
          <div className="gb-nd-cta-box gb-nd-reveal">
            <div>
              <span className="gb-nd-cta__kicker">ADMISSIONS 2027–28</span>
              <h2 id="gb-nd-cta-title" className="gb-nd-cta__title">
                Experience Learning at <em>GenBright</em>
              </h2>
              <p className="gb-nd-cta__copy">
                Rooted in Childhood. Ready for the World. Visit our campus to see how Seed, Sprout, Sapling, Bloom and Flourish learners grow every day.
              </p>
            </div>

            <div className="gb-nd-cta__actions">
              {onOpenModal ? (
                <button
                  type="button"
                  className="gb-nd-cta__primary"
                  onClick={() => onOpenModal('campus-visit')}
                >
                  <span>Book a Campus Visit</span>
                  <span aria-hidden="true">→</span>
                </button>
              ) : (
                <a href="/contact" className="gb-nd-cta__primary">
                  <span>Book a Campus Visit</span>
                  <span aria-hidden="true">→</span>
                </a>
              )}

              {onOpenAdmissions ? (
                <a
                  href="/admissions"
                  className="gb-nd-cta__secondary"
                  onClick={(e) => handleLinkClick(e, onOpenAdmissions)}
                >
                  <span>Explore Admissions</span>
                </a>
              ) : (
                <a href="/admissions" className="gb-nd-cta__secondary">
                  <span>Explore Admissions</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SMOOTH GALLERY LIGHTBOX
          ===================================================================== */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          className="gb-nd-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.alt}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="gb-nd-lightbox__close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery preview"
          >
            ×
          </button>

          {storyPhotos.length > 1 && (
            <>
              <button
                type="button"
                className="gb-nd-lightbox__nav gb-nd-lightbox__nav--prev"
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex(
                    (lightboxIndex - 1 + storyPhotos.length) % storyPhotos.length,
                  )
                }}
                aria-label="Previous image"
              >
                ‹
              </button>
              <button
                type="button"
                className="gb-nd-lightbox__nav gb-nd-lightbox__nav--next"
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex((lightboxIndex + 1) % storyPhotos.length)
                }}
                aria-label="Next image"
              >
                ›
              </button>
            </>
          )}

          <div className="gb-nd-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeLightboxPhoto.src}
              alt={activeLightboxPhoto.alt}
              className="gb-nd-lightbox__img"
            />
            <div className="gb-nd-lightbox__bar">
              <span>{activeLightboxPhoto.alt}</span>
              <span className="gb-nd-lightbox__count">
                {lightboxIndex + 1} / {storyPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
