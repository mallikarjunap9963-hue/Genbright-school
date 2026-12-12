import { useEffect, useMemo, useState, type MouseEvent } from 'react'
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
  onOpenStories?: () => void
}

const ITEMS_PER_PAGE = 8

interface SocialHashtagItem {
  id: string
  title: string
  caption: string
  hashtag: string
  dateLabel: string
  platform: 'instagram' | 'facebook' | 'youtube'
  src: string
  alt: string
  relatedSlug?: string
}

const SOCIAL_PLATFORMS = [
  {
    id: 'instagram',
    href: 'https://www.instagram.com/',
    cta: 'Follow on Instagram',
  },
  {
    id: 'facebook',
    href: 'https://www.facebook.com/',
    cta: 'Visit Facebook',
  },
  {
    id: 'youtube',
    href: 'https://www.youtube.com/',
    cta: 'Watch on YouTube',
  },
] as const

const HASHTAG_ITEMS: SocialHashtagItem[] = [
  {
    id: 'hashtag-campus-entrance',
    title: 'Mokila Seven-Acre Campus',
    caption: 'Tree-lined pathways, open fields, and sunlit learning spaces welcoming learners each morning.',
    hashtag: '#GenBrightCampus',
    dateLabel: 'AY 2026–27',
    platform: 'instagram',
    src: '/images/scene-10-campus-entrance-hd.jpg',
    alt: 'GenBright World School campus entrance and green grounds',
  },
  {
    id: 'hashtag-paper-globe',
    title: 'Summer Camp 2026 Art Studio',
    caption: 'Children painting watercolor stories and creating together under the GenBright Mokila canopy.',
    hashtag: '#SummerOfDiscovery',
    dateLabel: 'April–May 2026',
    platform: 'instagram',
    src: '/images/gallery/summer-camp-16.jpg',
    alt: 'Students painting watercolor artwork under the GenBright World School canopy',
    relatedSlug: 'summer-camp-2026',
  },
  {
    id: 'hashtag-circle-assembly',
    title: 'Cultural Extravaganza Circle',
    caption: 'Students and mentors gathered in dialogue, storytelling, and shared celebration on campus.',
    hashtag: '#CelebratingFriendship',
    dateLabel: 'August 2026',
    platform: 'instagram',
    src: '/images/scene-06-circle-assembly-hd.jpg',
    alt: 'Whole school circle gathering celebrating friendship and culture',
    relatedSlug: 'cultural-extravaganza',
  },
  {
    id: 'hashtag-science-inquiry',
    title: 'Science Inquiry Studio',
    caption: 'Curiosity-led laboratory exploration where learners observe, ask questions, and test ideas.',
    hashtag: '#CuriosityFirst',
    dateLabel: 'Campus Studio',
    platform: 'youtube',
    src: '/images/scene-09-motion-science-inquiry-hd.jpg',
    alt: 'Students and educator engaged in hands-on science inquiry',
  },
  {
    id: 'hashtag-makers-space',
    title: 'Young Entrepreneurs’ Market',
    caption: 'From crafting handmade goods to running stalls, learners step into real-world creative problem solving.',
    hashtag: '#YoungEntrepreneurs',
    dateLabel: '14 November 2026',
    platform: 'facebook',
    src: '/images/scene-08-centre-making-hd.jpg',
    alt: 'GenBright students creating products in the Makers Space',
    relatedSlug: 'young-entrepreneurs-market',
  },
  {
    id: 'hashtag-sports-turf',
    title: 'Movement & Team Sports',
    caption: 'Building agility, teamwork, and joyful movement on the campus football turf and courts.',
    hashtag: '#MoveAtGenBright',
    dateLabel: 'Sports & Play',
    platform: 'instagram',
    src: '/images/scene-09-motion-football-hd.jpg',
    alt: 'Children playing football together on GenBright campus turf',
  },
  {
    id: 'hashtag-traditional-day',
    title: 'Traditional Day & Community',
    caption: 'Celebrating India’s vibrant cultural heritage together with learners, mentors, and families.',
    hashtag: '#RootsAndWings',
    dateLabel: 'Cultural Day',
    platform: 'facebook',
    src: '/images/news-events/school-community.webp',
    alt: 'Children and educators dressed in traditional attire on campus',
    relatedSlug: 'traditional-day',
  },
  {
    id: 'hashtag-montessori-map',
    title: 'Montessori Geography & Mapping',
    caption: 'Tactile mapping tools that connect hands-on craft with deeper understanding of places and people.',
    hashtag: '#LearningByDoing',
    dateLabel: 'Discovery',
    platform: 'instagram',
    src: '/images/scene-09-motion-montessori-map-hd.jpg',
    alt: 'Students working with Montessori wooden geography maps',
    relatedSlug: 'india-map-project',
  },
  {
    id: 'hashtag-campus-pavilion',
    title: 'Courtyard Circle & Reflections',
    caption: 'Children and mentors gathering in joyful morning circles, movement, and shared camp memories.',
    hashtag: '#GenBrightCommunity',
    dateLabel: 'Mokila Campus',
    platform: 'youtube',
    src: '/images/gallery/summer-camp-05.jpg',
    alt: 'Learners and educators standing together in an outdoor courtyard circle at GenBright',
    relatedSlug: 'summer-camp-2026',
  },
]

function renderSocialPlatformIcon(platform: 'instagram' | 'facebook' | 'youtube', size = 24) {
  if (platform === 'instagram') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    )
  }
  if (platform === 'facebook') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6z" />
    </svg>
  )
}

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

export function EventsNewsPage({ onSelectEvent, onOpenStories }: EventsNewsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<EventCategoryFilter>('All')
  const [currentPage, setCurrentPage] = useState(1)
  const [hashtagIndex, setHashtagIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [visibleSlides, setVisibleSlides] = useState(() => {
    if (typeof window === 'undefined') return 4
    if (window.innerWidth <= 620) return 2
    if (window.innerWidth <= 1024) return 3
    return 4
  })

  useEffect(() => {
    const onResize = () => {
      const nextCount = window.innerWidth <= 620 ? 2 : window.innerWidth <= 1024 ? 3 : 4
      setVisibleSlides(nextCount)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const maxHashtagOffset = Math.max(0, HASHTAG_ITEMS.length - visibleSlides)
  const safeHashtagOffset = Math.min(hashtagIndex, maxHashtagOffset)

  const handleHashtagPrev = () => {
    setHashtagIndex((prev) => (prev <= 0 ? maxHashtagOffset : prev - 1))
  }

  const handleHashtagNext = () => {
    setHashtagIndex((prev) => (prev >= maxHashtagOffset ? 0 : prev + 1))
  }

  useEffect(() => {
    if (lightboxIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null)
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % HASHTAG_ITEMS.length : null))
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + HASHTAG_ITEMS.length) % HASHTAG_ITEMS.length : null,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIndex])

  const activeHashtagItem = lightboxIndex !== null ? HASHTAG_ITEMS[lightboxIndex] ?? null : null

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

  const gridEvents = selectedCategory === 'All'
    ? EVENTS_NEWS_ITEMS
    : EVENTS_NEWS_ITEMS.filter((item) => item.category === selectedCategory)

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

  const handleGalleryNavigation = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    if (onOpenStories) {
      e.preventDefault()
      onOpenStories()
    }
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
          href={`/media/${event.slug}`}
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
            <span>GenBright</span>{' '}
            <span className="gb-en-hero__title-accent">Media</span>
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

      {/* Editorial Media Cards Grid + Pagination */}
      <section className="gb-en-grid-section" id="events-grid-top" aria-label="All media">
        <div className="gb-container">
          <div className="gb-en-grid-header">
            <h2 className="gb-en-grid-header__title">
              <span className="gb-en-grid-header__icon" aria-hidden="true">
                {renderCategoryIcon(selectedCategory)}
              </span>
              <span>
                {selectedCategory === 'All' ? 'All Media' : selectedCategory}
              </span>
            </h2>
            <p className="gb-en-grid-header__meta">
              Showing {paginatedEvents.length} of {gridEvents.length}{' '}
              {gridEvents.length === 1 ? 'story' : 'stories'}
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

      {/* Follow Our Hashtags – Framed Editorial Carousel Strip */}
      <section id="follow-hashtags" className="gb-en-hashtags-sec" aria-labelledby="gb-en-hashtags-heading">
        <div className="gb-container gb-en-hashtags-header">
          <span className="gb-en-hashtags-kicker">SOCIAL COMMUNITY</span>
          <h2 id="gb-en-hashtags-heading" className="gb-en-hashtags-title">
            <span>Follow</span>{' '}
            <span className="gb-en-hashtags-title__accent">Our Hashtags</span>
          </h2>
          <p className="gb-en-hashtags-subtitle">
            Everyday moments of curiosity, creativity, and community life across our campus.
          </p>
          <div className="gb-en-hashtags-icons" aria-label="GenBright social platforms">
            {SOCIAL_PLATFORMS.map((channel) => (
              <a
                key={`hashtag-${channel.id}`}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={channel.cta}
                className={`gb-en-hashtags-icon gb-en-hashtags-icon--${channel.id}`}
              >
                {renderSocialPlatformIcon(channel.id, 24)}
              </a>
            ))}
          </div>
        </div>

        <div className="gb-en-hashtags-viewport">
          <div
            className="gb-en-hashtags-track"
            style={{
              transform: `translate3d(-${(safeHashtagOffset * 100) / visibleSlides}%, 0, 0)`,
            }}
          >
            {HASHTAG_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="gb-en-hashtag-tile"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View post: ${item.title} (${item.hashtag})`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="gb-en-hashtag-tile__img"
                />
                <div className="gb-en-hashtag-tile__overlay">
                  <span className="gb-en-hashtag-tile__platform" aria-hidden="true">
                    {renderSocialPlatformIcon(item.platform)}
                  </span>
                  <div className="gb-en-hashtag-tile__center">
                    <span className="gb-en-hashtag-tile__caption">{item.title}</span>
                    <span className="gb-en-hashtag-tile__tag">{item.hashtag}</span>
                  </div>
                  <span className="gb-en-hashtag-tile__date">{item.dateLabel}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="gb-container gb-en-hashtags-controls">
          <button
            type="button"
            className="gb-en-hashtags-arrow"
            onClick={handleHashtagPrev}
            aria-label="Previous social posts"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          <button
            type="button"
            className="gb-en-hashtags-arrow"
            onClick={handleHashtagNext}
            aria-label="Next social posts"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </section>

      {/* News Gallery Banner Callout (Navigates to Gallery Page) */}
      <section className="gb-en-gallery-banner-sec" aria-labelledby="gb-en-gallery-banner-title">
        <div className="gb-container">
          <div className="gb-en-gallery-banner">
            <div className="gb-en-gallery-banner__left">
              <div className="gb-en-gallery-banner__icon" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                  <path d="M18 14h-8" />
                  <path d="M15 18h-5" />
                  <path d="M10 6h8v4h-8V6Z" />
                </svg>
              </div>

              <div className="gb-en-gallery-banner__text">
                <span className="gb-en-gallery-banner__kicker">GALLERY &amp; MEDIA</span>
                <span className="gb-en-gallery-banner__sub">Stay Connected With</span>
                <h2 id="gb-en-gallery-banner-title" className="gb-en-gallery-banner__title">
                  GenBright Gallery &amp; Media
                </h2>
              </div>
            </div>

            <div className="gb-en-gallery-banner__actions">
              <a
                href="/gallery"
                className="gb-en-gallery-banner__btn gb-en-gallery-banner__btn--primary"
                onClick={handleGalleryNavigation}
              >
                <span>View Gallery</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="/calendar"
                className="gb-en-gallery-banner__btn gb-en-gallery-banner__btn--secondary"
              >
                <span>School Events</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {activeHashtagItem && lightboxIndex !== null && (
        <div
          className="gb-en-hashtag-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeHashtagItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="gb-en-hashtag-lightbox__close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close social photo preview"
          >
            ×
          </button>

          <button
            type="button"
            className="gb-en-hashtag-lightbox__nav gb-en-hashtag-lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex(
                (prev) => ((prev ?? 0) - 1 + HASHTAG_ITEMS.length) % HASHTAG_ITEMS.length,
              )
            }}
            aria-label="Previous social photo"
          >
            ‹
          </button>

          <button
            type="button"
            className="gb-en-hashtag-lightbox__nav gb-en-hashtag-lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((prev) => ((prev ?? 0) + 1) % HASHTAG_ITEMS.length)
            }}
            aria-label="Next social photo"
          >
            ›
          </button>

          <div className="gb-en-hashtag-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeHashtagItem.src}
              alt={activeHashtagItem.alt}
              className="gb-en-hashtag-lightbox__img"
            />
            <div className="gb-en-hashtag-lightbox__meta">
              <strong>{activeHashtagItem.title}</strong>
              <span>{activeHashtagItem.caption}</span>
              {activeHashtagItem.relatedSlug && (
                <a
                  href={`/media/${activeHashtagItem.relatedSlug}`}
                  className="gb-en-hashtag-lightbox__link"
                  onClick={(e) => {
                    e.preventDefault()
                    setLightboxIndex(null)
                    onSelectEvent(activeHashtagItem.relatedSlug!)
                  }}
                >
                  Read Related Story →
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
