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
}

function splitStoryTitle(fullTitle: string) {
  const parts = fullTitle.match(/^(.+?)\s+[–—]\s+(.+)$/)
  return {
    headline: parts ? parts[1] : fullTitle,
    subtitle: parts ? parts[2] : undefined,
  }
}

export function EventDetailPage({
  slug,
  onBackHome,
  onBackToEvents,
  onSelectEvent,
}: EventDetailPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [copiedLink, setCopiedLink] = useState(false)
  const pageRef = useRef<HTMLElement>(null)
  const heroFrameRef = useRef<HTMLButtonElement>(null)
  const stickyRightRef = useRef<HTMLDivElement>(null)
  const galleryRefs = useRef<(HTMLButtonElement | null)[]>([])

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
    return [...sameCategory, ...fallback]
  }, [event])

  // Reset transient state on route/article change
  useEffect(() => {
    setCopiedLink(false)
    setLightboxIndex(null)
    setActiveGalleryIndex(0)
    setCarouselIndex(0)
  }, [slug])

  // Sync sticky gallery indicator with active overlapping photo on scroll
  useEffect(() => {
    const rightCol = stickyRightRef.current
    if (!rightCol || storyPhotos.length === 0 || typeof window === 'undefined') return

    let rafId = 0
    const syncActiveCard = () => {
      rafId = 0
      const firstCard = galleryRefs.current[0]
      if (!firstCard) return

      const styles = window.getComputedStyle(rightCol)
      const parsedPaddingTop = parseFloat(styles.paddingTop)
      const paddingTop = Number.isFinite(parsedPaddingTop) ? parsedPaddingTop : 0
      const parsedGap = parseFloat(styles.rowGap)
      const rowGap = Number.isFinite(parsedGap) ? parsedGap : 0
      const cardHeight = firstCard.getBoundingClientRect().height
      const step = cardHeight + rowGap
      if (step <= 0) return

      const stickyTop = 84
      const rightTop = rightCol.getBoundingClientRect().top + paddingTop
      const offsetIntoStack = stickyTop - rightTop
      const nextIdx = Math.max(
        0,
        Math.min(storyPhotos.length - 1, Math.floor((offsetIntoStack + step * 0.45) / step)),
      )
      setActiveGalleryIndex((prev) => (prev === nextIdx ? prev : nextIdx))
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncActiveCard)
    }

    syncActiveCard()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [slug, storyPhotos.length])

  const scrollToGalleryMoment = (idx: number) => {
    setActiveGalleryIndex(idx)
    const rightCol = stickyRightRef.current
    const firstCard = galleryRefs.current[0]
    if (!rightCol || !firstCard || typeof window === 'undefined') {
      galleryRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    const styles = window.getComputedStyle(rightCol)
    const parsedPaddingTop = parseFloat(styles.paddingTop)
    const paddingTop = Number.isFinite(parsedPaddingTop) ? parsedPaddingTop : 0
    const parsedGap = parseFloat(styles.rowGap)
    const rowGap = Number.isFinite(parsedGap) ? parsedGap : 0
    const step = firstCard.getBoundingClientRect().height + rowGap
    const rightTopDoc = rightCol.getBoundingClientRect().top + window.scrollY + paddingTop
    const stickyTop = 84
    const targetY = Math.max(0, rightTopDoc + idx * step - stickyTop)
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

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
            <span>Back to Media</span>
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
  const bodySentences =
    sentences.length > 1 ? sentences.slice(1) : event.description ? [event.description] : []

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
                    href="/media"
                    className="gb-nd-breadcrumbs__link gb-nd-underline"
                    onClick={(e) => handleLinkClick(e, onBackToEvents)}
                  >
                    Media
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
              href="/media"
              className="gb-nd-back-pill"
              onClick={(e) => handleLinkClick(e, onBackToEvents)}
            >
              <span className="gb-nd-back-pill__arrow" aria-hidden="true">←</span>
              <span>All Media</span>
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
      {(bodySentences.length > 0 || storyTriptych.length > 0) && (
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

            {/* Editorial Left-Aligned Story Copy */}
            {bodySentences.length > 0 && (
              <div className="gb-nd-story-editorial gb-nd-reveal">
                <div className="gb-nd-story-editorial__prose">
                  {bodySentences.map((sentence, idx) => (
                    <p key={`${event.slug}-s1-${idx}`} className="gb-nd-prose-p">
                      {sentence}
                    </p>
                  ))}
                </div>
              </div>
            )}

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
                    <span className="gb-nd-story-triptych__rest-label" aria-hidden="true">
                      moment {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="gb-nd-story-triptych__caption">
                      <span className="gb-nd-story-triptych__caption-title">
                        moment {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="gb-nd-story-triptych__caption-sub">
                        {event.category ?? 'Campus Story'}
                      </span>
                      <span className="gb-nd-story-triptych__caption-text">
                        {photo.alt}
                      </span>
                      <span className="gb-nd-story-triptych__caption-pill">
                        VIEW PHOTO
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
          SECTION 3 – PHOTO GALLERY (Sticky Editorial Moments + Edge-to-Edge Photos)
          ===================================================================== */}
      {storyPhotos.length > 0 && (
        <section className="gb-nd-gallery-sec" aria-labelledby="gb-nd-gallery-heading">
          <div className="gb-nd-sticky-gallery">
            {/* Sticky Left Column */}
            <div className="gb-nd-sticky-left">
              <div className="gb-nd-sticky-panel">
                <div className="gb-nd-sticky-header gb-nd-reveal">
                  <span className="gb-nd-eyebrow">IN PICTURES</span>
                  <h2 id="gb-nd-gallery-heading" className="gb-nd-sticky-title">
                    <span className="gb-nd-sticky-title__lead">Photo</span>
                    <span className="gb-nd-sticky-title__accent">GALLERY</span>
                  </h2>
                  <p className="gb-nd-sticky-sub">
                    {storyPhotos.length} captured moments · Click any moment to view or enlarge
                  </p>
                </div>

                <div className="gb-nd-sticky-moments" aria-live="polite" aria-label="Active story moment">
                  {(() => {
                    const activePhoto = storyPhotos[activeGalleryIndex] ?? storyPhotos[0]
                    return (
                      <div
                        key={`${event.slug}-active-moment-${activeGalleryIndex}`}
                        className="gb-nd-sticky-active-moment"
                      >
                        <span className="gb-nd-sticky-moment__eyebrow">
                          Moment {String(activeGalleryIndex + 1).padStart(2, '0')} /{' '}
                          {String(storyPhotos.length).padStart(2, '0')}
                        </span>
                        <h3 className="gb-nd-sticky-moment__heading">
                          {activePhoto.alt}
                        </h3>
                      </div>
                    )
                  })()}

                  {storyPhotos.length > 1 && (
                    <div className="gb-nd-sticky-steps" role="tablist" aria-label="Select photo moment">
                      {storyPhotos.map((photo, idx) => {
                        const isActive = activeGalleryIndex === idx
                        return (
                          <button
                            key={`${event.slug}-step-${idx}`}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`Moment ${idx + 1}: ${photo.alt}`}
                            className={`gb-nd-sticky-step${isActive ? ' is-active' : ''}`}
                            onClick={() => scrollToGalleryMoment(idx)}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Scrolling Right Column: Sticky Stacking / Scroll Overlap Photos */}
            <div className="gb-nd-sticky-right" ref={stickyRightRef}>
              {storyPhotos.map((photo, idx) => (
                <button
                  key={`${event.slug}-sticky-photo-${idx}`}
                  ref={(el) => {
                    galleryRefs.current[idx] = el
                  }}
                  data-gallery-index={idx}
                  type="button"
                  className="gb-nd-sticky-photo-btn"
                  style={{ '--stack-idx': idx } as CSSProperties}
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View larger image: ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="gb-nd-sticky-photo-img"
                  />
                  <span className="gb-nd-sticky-photo-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')} /{' '}
                    {String(storyPhotos.length).padStart(2, '0')}
                  </span>
                  <span className="gb-nd-sticky-photo-badge">
                    View Photo ↗
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          SECTION 4 – MORE FROM GENBRIGHT (Editorial Carousel with Grayscale Peeks)
          ===================================================================== */}
      {relatedStories.length > 0 && (() => {
        const totalRelated = relatedStories.length
        const safeCarouselIdx = carouselIndex % totalRelated
        const activeRelated = relatedStories[safeCarouselIdx]
        const prevPeek =
          relatedStories[(safeCarouselIdx - 1 + totalRelated) % totalRelated]
        const nextPeek = relatedStories[(safeCarouselIdx + 1) % totalRelated]
        const activeShort = splitStoryTitle(activeRelated.title).headline

        return (
          <section className="gb-nd-related" aria-labelledby="gb-nd-related-heading">
            {/* Top 3-Panel Visual Strip: Left Grayscale Peek · Center Color Feature · Right Grayscale Peek */}
            <div className="gb-nd-carousel-stage">
              <button
                type="button"
                className="gb-nd-carousel-peek gb-nd-carousel-peek--left"
                onClick={() =>
                  setCarouselIndex((safeCarouselIdx - 1 + totalRelated) % totalRelated)
                }
                aria-label={`Previous story: ${prevPeek.title}`}
              >
                <img
                  src={prevPeek.image.src}
                  alt={prevPeek.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="gb-nd-carousel-peek__img"
                />
              </button>

              <a
                href={`/media/${activeRelated.slug}`}
                className="gb-nd-carousel-feature"
                onClick={(e) =>
                  handleLinkClick(e, () => onSelectEvent(activeRelated.slug))
                }
                aria-label={`Read story: ${activeRelated.title}`}
              >
                <img
                  key={activeRelated.slug}
                  src={activeRelated.image.src}
                  alt={activeRelated.image.alt}
                  className="gb-nd-carousel-feature__img"
                />
              </a>

              <button
                type="button"
                className="gb-nd-carousel-peek gb-nd-carousel-peek--right"
                onClick={() => setCarouselIndex((safeCarouselIdx + 1) % totalRelated)}
                aria-label={`Next story: ${nextPeek.title}`}
              >
                <img
                  src={nextPeek.image.src}
                  alt={nextPeek.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="gb-nd-carousel-peek__img"
                />
              </button>
            </div>

            {/* Bottom Split Editorial Info + Circular Controls */}
            <div className="gb-nd-carousel-footer">
              <div className="gb-nd-carousel-footer__left">
                <h2 id="gb-nd-related-heading" className="gb-nd-carousel-heading">
                  <span className="gb-nd-carousel-heading__lead">More From</span>
                  <span className="gb-nd-carousel-heading__accent">GENBRIGHT</span>
                </h2>

                <div className="gb-nd-carousel-arrows">
                  <button
                    type="button"
                    className="gb-nd-carousel-arrow-btn"
                    onClick={() =>
                      setCarouselIndex(
                        (safeCarouselIdx - 1 + totalRelated) % totalRelated,
                      )
                    }
                    aria-label="Previous related story"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="gb-nd-carousel-arrow-btn"
                    onClick={() =>
                      setCarouselIndex((safeCarouselIdx + 1) % totalRelated)
                    }
                    aria-label="Next related story"
                  >
                    ›
                  </button>
                </div>
              </div>

              <div className="gb-nd-carousel-footer__main">
                <div className="gb-nd-carousel-meta">
                  <span>{activeRelated.category ?? 'Campus Story'}</span>
                  {activeRelated.date && (
                    <time className="gb-nd-carousel-meta__date">
                      {activeRelated.date}
                    </time>
                  )}
                </div>

                <h3 className="gb-nd-carousel-story-title">{activeRelated.title}</h3>
                <p className="gb-nd-carousel-story-copy">
                  {getEventPreview(activeRelated.description, 175)}
                </p>

                <div className="gb-nd-carousel-links">
                  <a
                    href={`/media/${activeRelated.slug}`}
                    className="gb-nd-carousel-discover"
                    onClick={(e) =>
                      handleLinkClick(e, () => onSelectEvent(activeRelated.slug))
                    }
                  >
                    <span>Read {activeShort}</span>
                    <span aria-hidden="true">&rsaquo;</span>
                  </a>

                  <a
                    href="/media"
                    className="gb-nd-carousel-all gb-nd-underline"
                    onClick={(e) => handleLinkClick(e, onBackToEvents)}
                  >
                    <span>View All Stories</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              <div className="gb-nd-carousel-footer__spacer" aria-hidden="true" />
            </div>
          </section>
        )
      })()}

      {/* =====================================================================
          SECTION 5 – ORBITAL CIRCLE SHOWCASE & ARTICLE NAVIGATION
          ===================================================================== */}
      <section className="gb-nd-nav-sec" aria-label="Continue exploring and article navigation">
        <span className="gb-nd-orbit-dot--blue" aria-hidden="true" />
        <span className="gb-nd-orbit-dot--coral" aria-hidden="true" />
        <span className="gb-nd-orbit-dot--navy" aria-hidden="true" />
        {relatedStories.slice(0, 7).map((story, idx) => (
          <a
            key={`${event.slug}-orb-${story.slug}`}
            href={`/media/${story.slug}`}
            className={`gb-nd-orbit-orb gb-nd-orbit-orb--${idx + 1}`}
            onClick={(e) => handleLinkClick(e, () => onSelectEvent(story.slug))}
            aria-label={`Read story: ${story.title}`}
          >
            <img
              src={story.image.src}
              alt={story.image.alt}
              loading="lazy"
              decoding="async"
              className="gb-nd-orbit-orb__img"
            />
            <span className="gb-nd-orbit-orb__hover">
              <span className="gb-nd-orbit-orb__cat">
                {story.category ?? 'Campus Story'}
              </span>
              <strong className="gb-nd-orbit-orb__title">
                {splitStoryTitle(story.title).headline}
              </strong>
              <span className="gb-nd-orbit-orb__pill">Read Story →</span>
            </span>
          </a>
        ))}

        <div className="gb-nd-orbit-center">
          <span className="gb-nd-orbit-dot" aria-hidden="true" />

          <h2 className="gb-nd-orbit-heading">
            <span className="gb-nd-orbit-heading__lead">where possibilities</span>
            <span className="gb-nd-orbit-heading__accent">CONTINUE</span>
          </h2>

          <p className="gb-nd-orbit-copy">
            GenBright’s joyful, child-centred journey nurtures curiosity, confidence and meaningful connections across every learning stage.
          </p>

          <nav className="gb-nd-orbit-nav" aria-label="Previous and next articles">
            {prevEvent && (
              <a
                href={`/media/${prevEvent.slug}`}
                className="gb-nd-orbit-nav__btn"
                title={prevEvent.title}
                onClick={(e) => handleLinkClick(e, () => onSelectEvent(prevEvent.slug))}
              >
                <span className="gb-nd-pager__arrow" aria-hidden="true">←</span>
                <span>Previous</span>
              </a>
            )}

            <a
              href="/media"
              className="gb-nd-back-btn"
              onClick={(e) => handleLinkClick(e, onBackToEvents)}
            >
              <span>All Media</span>
            </a>

            {nextEvent && (
              <a
                href={`/media/${nextEvent.slug}`}
                className="gb-nd-orbit-nav__btn"
                title={nextEvent.title}
                onClick={(e) => handleLinkClick(e, () => onSelectEvent(nextEvent.slug))}
              >
                <span>Next</span>
                <span className="gb-nd-pager__arrow" aria-hidden="true">→</span>
              </a>
            )}
          </nav>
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
