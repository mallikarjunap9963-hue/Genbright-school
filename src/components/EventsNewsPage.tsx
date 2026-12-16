import { useEffect, useMemo, useState, type MouseEvent } from 'react'
import {
  EVENTS_NEWS_ITEMS,
  getEventPreview,
  type EventNewsItem,
} from '../data/eventsNews'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './EventsNewsPage.css'

interface EventsNewsPageProps {
  sectionMode?: 'all' | 'news' | 'social-media'
  onSelectEvent: (slug: string) => void
  onOpenStories?: () => void
  onBackHome?: (targetScene?: string) => void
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
    caption: 'Handcrafted clay creations and student-run stalls bringing creative entrepreneurship to life.',
    hashtag: '#YoungEntrepreneurs',
    dateLabel: '14 November 2026',
    platform: 'facebook',
    src: '/images/gallery/campus/photo-60.jpg',
    alt: 'Young learner holding handmade clay sculptures crafted for the market',
    relatedSlug: 'young-entrepreneurs-market',
  },
  {
    id: 'hashtag-sports-turf',
    title: 'Messy Fun Day Play',
    caption: 'Joyful outdoor play, teamwork, and colorful painted challenges shared across campus.',
    hashtag: '#MessyFunDay',
    dateLabel: 'Campus Play',
    platform: 'instagram',
    src: '/images/gallery/campus/photo-61.jpg',
    alt: 'Children smiling together at the GenBright World School Messy Fun Day banner',
    relatedSlug: 'messy-fun-day',
  },
  {
    id: 'hashtag-traditional-day',
    title: 'Traditional Day & Community',
    caption: 'Celebrating India’s vibrant cultural heritage together with learners, mentors, and families.',
    hashtag: '#RootsAndWings',
    dateLabel: 'Cultural Day',
    platform: 'facebook',
    src: '/images/gallery/campus/photo-01.jpg',
    alt: 'Children and educators dressed with tricolor stoles and flags on campus',
    relatedSlug: 'independence-day',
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

const MEDIA_GALLERY_PREVIEWS = [
  {
    id: 'mg-1',
    src: '/images/gallery/summer-camp-01.jpg',
    alt: 'GenBright Summer Camp creative session',
    album: 'Summer Camp',
  },
  {
    id: 'mg-2',
    src: '/images/gallery/campus/photo-25.jpg',
    alt: 'GenBright educators and community circle inside Seed Studio',
    album: 'Campus Life',
  },
  {
    id: 'mg-3',
    src: '/images/gallery/summer-camp-04.jpg',
    alt: 'Learners collaborating in the courtyard at GenBright',
    album: 'Summer Camp',
  },
  {
    id: 'mg-4',
    src: '/images/gallery/campus/photo-35.jpg',
    alt: 'GenBright student speaking on stage during Parents Circle',
    album: 'Parents Circle',
  },
  {
    id: 'mg-5',
    src: '/images/gallery/summer-camp-08.jpg',
    alt: 'Hands-on exploration during Summer Camp at GenBright',
    album: 'Summer Camp',
  },
  {
    id: 'mg-6',
    src: '/images/gallery/campus/photo-45.jpg',
    alt: 'Learners observing nature outdoors on the GenBright playground',
    album: 'Discovery',
  },
  {
    id: 'mg-7',
    src: '/images/gallery/summer-camp-15.jpg',
    alt: 'Art and painting session under the GenBright lawn canopy',
    album: 'Summer Camp',
  },
  {
    id: 'mg-8',
    src: '/images/gallery/campus/photo-55.jpg',
    alt: 'Campus wellness checkup with GenBright families and care team',
    album: 'Campus Care',
  },
] as const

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

export function EventsNewsPage({
  sectionMode = 'all',
  onSelectEvent,
  onOpenStories,
  onBackHome,
}: EventsNewsPageProps) {
  const showNews = sectionMode === 'all' || sectionMode === 'news'
  const showSocial = sectionMode === 'all' || sectionMode === 'social-media'
  const showGalleryPreview = sectionMode === 'all'

  const heroMeta =
    sectionMode === 'news'
      ? {
          titleBase: 'GenBright',
          titleAccent: 'News',
          subtitle: 'Stories, campus milestones, celebrations, and everyday learning moments from across the GenBright community.',
          breadcrumbLabel: 'News',
          parentItem: { label: 'Media', href: '/media' },
        }
      : sectionMode === 'social-media'
        ? {
            titleBase: 'Social',
            titleAccent: 'Media',
            subtitle: 'Everyday moments of curiosity, creativity, and community life across our campus.',
            breadcrumbLabel: 'Social Media',
            parentItem: { label: 'Media', href: '/media' },
          }
        : {
            titleBase: 'GenBright',
            titleAccent: 'Media',
            subtitle: 'Stay updated with the latest happenings, celebrations and milestones at GenBright.',
            breadcrumbLabel: 'Media',
            parentItem: undefined,
          }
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

  const gridEvents = EVENTS_NEWS_ITEMS

  const totalPages = Math.max(1, Math.ceil(gridEvents.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedEvents = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE
    return gridEvents.slice(start, start + ITEMS_PER_PAGE)
  }, [gridEvents, safePage])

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
              <span className="gb-en-card__cta-circle" aria-hidden="true">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7 M7 7h10v10" />
                </svg>
              </span>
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
            <span>{heroMeta.titleBase}</span>{' '}
            <span className="gb-en-hero__title-accent">{heroMeta.titleAccent}</span>
          </h1>
          <p className="gb-en-hero__subtitle">{heroMeta.subtitle}</p>
        </div>
        <HeroBreadcrumb
          currentLabel={heroMeta.breadcrumbLabel}
          parentItem={heroMeta.parentItem}
          onBackHome={onBackHome}
        />
      </section>

      {/* Editorial Media Cards Grid + Pagination */}
      {showNews && (
        <section className="gb-en-grid-section" id="events-grid-top" aria-labelledby="gb-en-news-title">
          <div className="gb-container">
            <div className="gb-en-grid-header">
              <h2 id="gb-en-news-title" className="gb-en-grid-header__title">
                <span>LATEST</span>{' '}
                <span className="gb-en-grid-header__accent">NEWS</span>
              </h2>
              <p className="gb-en-grid-header__subtitle">
                Stories, campus milestones, celebrations, and everyday learning moments from across the GenBright community.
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
      )}

      {/* Follow Our Hashtags – Framed Editorial Carousel Strip */}
      {showSocial && (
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
      )}

      {/* Media Gallery Preview Section (Navigates to Gallery Page) */}
      {showGalleryPreview && (
        <section id="media-gallery" className="gb-en-gallery-sec" aria-labelledby="gb-en-gallery-title">
          <div className="gb-container">
            <div className="gb-en-gallery-header">
              <span className="gb-en-gallery-kicker">GALLERY</span>
              <h2 id="gb-en-gallery-title" className="gb-en-gallery-title">
                GENBRIGHT <span className="gb-en-gallery-title__accent">GALLERY</span>
              </h2>
              <p className="gb-en-gallery-subtitle">
                Real photographs of curiosity, celebrations, creativity, and everyday discovery across our campus.
              </p>
            </div>

            <div className="gb-en-gallery-grid">
              {MEDIA_GALLERY_PREVIEWS.map((photo) => (
                <a
                  key={photo.id}
                  href="/gallery"
                  className="gb-en-gallery-card"
                  onClick={handleGalleryNavigation}
                  aria-label={`View ${photo.album} photos in Gallery`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="gb-en-gallery-card__img"
                  />
                  <span className="gb-en-gallery-card__badge">{photo.album}</span>
                </a>
              ))}
            </div>

            <div className="gb-en-gallery-footer">
              <a
                href="/gallery"
                className="gb-en-gallery-viewmore-btn"
                onClick={handleGalleryNavigation}
              >
                <span>View More</span>
                <span className="gb-en-gallery-viewmore-icon" aria-hidden="true">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7 M7 7h10v10" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Cross-Navigation for Dedicated Media Pages */}
      {sectionMode !== 'all' && (
        <section className="gb-en-more-sec" aria-label="Explore more Media">
          <div className="gb-container">
            <div className="gb-en-more-card">
              <h2 className="gb-en-more-card__title">Explore GenBright Media</h2>
              <nav className="gb-en-more-card__nav" aria-label="Media pages">
                {sectionMode !== 'news' && (
                  <a href="/news" className="gb-en-more-card__pill">
                    News
                  </a>
                )}
                {sectionMode !== 'social-media' && (
                  <a href="/social-media" className="gb-en-more-card__pill">
                    Social Media
                  </a>
                )}
                <a href="/gallery" className="gb-en-more-card__pill">
                  Gallery
                </a>
                <a href="/media" className="gb-en-more-card__pill">
                  All Media
                </a>
              </nav>
            </div>
          </div>
        </section>
      )}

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
