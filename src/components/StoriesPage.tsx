import { useEffect, useRef, useState } from 'react'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './StoriesPage.css'

type AlbumName = 'Summer Camp' | 'Dussehra Ustav'

interface GalleryItem {
  id: string
  album: AlbumName
  kind: 'image' | 'video'
  src: string
  videoSrc?: string
  alt: string
  indexLabel: string
}

const SUMMER_CAMP_PHOTOS: GalleryItem[] = Array.from({ length: 21 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0')
  return {
    id: `summer-camp-${num}`,
    album: 'Summer Camp',
    kind: 'image',
    src: `/images/gallery/summer-camp-${num}.jpg`,
    alt: `GenBright World School Summer Camp memory ${num}`,
    indexLabel: num,
  }
})

const DUSSEHRA_USTAV_VIDEOS: GalleryItem[] = Array.from({ length: 8 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0')
  return {
    id: `dussehra-ustav-${num}`,
    album: 'Dussehra Ustav',
    kind: 'video',
    src: `/images/gallery/dussehra-ustav-${num}.jpg`,
    videoSrc: `/videos/dussehra-ustav/dussehra-ustav-${num}.mp4`,
    alt: `GenBright World School Dussehra Ustav video ${num}`,
    indexLabel: num,
  }
})

const ALL_GALLERY_ITEMS: GalleryItem[] = [...SUMMER_CAMP_PHOTOS, ...DUSSEHRA_USTAV_VIDEOS]

const GALLERY_SECTIONS = [
  {
    id: 'summer-camp-gallery',
    pill: 'SUMMER CAMP',
    titleStart: 'SUMMER CAMP',
    titleAccent: 'IMAGES',
    meta: `${SUMMER_CAMP_PHOTOS.length} captured photos · Click any photograph to enlarge`,
    items: SUMMER_CAMP_PHOTOS,
    offset: 0,
  },
  {
    id: 'dussehra-ustav-gallery',
    pill: 'DUSSEHRA USTAV',
    titleStart: 'DUSSEHRA USTAV',
    titleAccent: 'VIDEOS',
    meta: `${DUSSEHRA_USTAV_VIDEOS.length} celebration videos · Click play to watch or expand`,
    items: DUSSEHRA_USTAV_VIDEOS,
    offset: SUMMER_CAMP_PHOTOS.length,
  },
] as const

function GalleryVideoCard({ item, onExpand }: { item: GalleryItem; onExpand: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = () => {
    void videoRef.current?.play()
  }

  return (
    <div className="gb-stories-album__item gb-stories-album__item--video">
      <video
        ref={videoRef}
        className="gb-stories-album__video"
        src={item.videoSrc}
        poster={item.src}
        controls
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        aria-label={item.alt}
      />

      {!isPlaying && (
        <button
          type="button"
          className="gb-stories-album__play-btn"
          onClick={handlePlay}
          aria-label={`Play ${item.album} video ${item.indexLabel}`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="7 4 20 12 7 20 7 4" />
          </svg>
        </button>
      )}

      <button
        type="button"
        className="gb-stories-album__expand-btn"
        onClick={() => {
          videoRef.current?.pause()
          onExpand()
        }}
        aria-label={`Open ${item.album} video ${item.indexLabel} in full view`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="15 3 21 3 21 9" />
          <polyline points="9 21 3 21 3 15" />
          <line x1="21" y1="3" x2="14" y2="10" />
          <line x1="3" y1="21" x2="10" y2="14" />
        </svg>
      </button>
    </div>
  )
}

export function StoriesPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useEffect(() => {
    if (lightboxIndex === null || ALL_GALLERY_ITEMS.length === 0) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null)
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % ALL_GALLERY_ITEMS.length : null,
        )
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + ALL_GALLERY_ITEMS.length) % ALL_GALLERY_ITEMS.length
            : null,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIndex])

  const activeItem = lightboxIndex !== null ? ALL_GALLERY_ITEMS[lightboxIndex] ?? null : null
  return (
    <main className="gb-stories">
      {/* ===================================================================
          HERO SECTION: GALLERY & STORIES (MATCHING STANDARDIZED HERO THEME)
          =================================================================== */}
      <section className="gb-stories-hero" aria-label="Gallery & Stories Hero">
        <div className="gb-stories-hero__banner">
          <div className="gb-container gb-stories-hero__container">
            <div className="gb-stories-hero__content">
              {/* Eyebrow Kicker Pill */}
              <div className="gb-stories-hero__kicker-pill-wrap">
                <span className="gb-stories-hero__kicker-pill">
                  Gallery &amp; Stories
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="gb-stories-hero__title">
                <span className="gb-stories-hero__title-line1">CHILDHOOD</span>{' '}
                <span className="gb-stories-hero__title-accent">IN MOTION.</span>
              </h1>

              {/* Subtitle Lead */}
              <div className="gb-stories-hero__lead-wrap">
                <p className="gb-stories-hero__lead">
                  See childhood in motion
                </p>
              </div>

              {/* Narrative Story Paragraph */}
              <div className="gb-stories-hero__story">
                <p className="gb-stories-hero__text">
                  A smile after solving a problem. Muddy hands after planting a seed. A new friendship. A moment of courage. We invite you to see real photographs, films, student work and everyday experiences from our learning community.
                </p>
              </div>
            </div>
          </div>
          <HeroBreadcrumb currentLabel="Gallery" />
        </div>
      </section>

      {/* ===================================================================
          CAMPUS PHOTO GALLERY SECTIONS (SUMMER CAMP + DUSSEHRA USTAV) + LIGHTBOX
          =================================================================== */}
      <section className="gb-stories-album" aria-label="Campus photo and video gallery">
        <div className="gb-container">
          {GALLERY_SECTIONS.map(({ id, pill, titleStart, titleAccent, meta, items, offset }) => (
            <section key={id} id={id} className="gb-stories-album__section" aria-labelledby={`${id}-title`}>
              <header className="gb-stories-album__header">
                <span className="gb-stories-album__pill">{pill}</span>
                <h2 id={`${id}-title`} className="gb-stories-album__title">
                  <span>{titleStart}</span>{' '}
                  <span className="gb-stories-album__title-accent">{titleAccent}</span>
                </h2>
                <p className="gb-stories-album__meta">{meta}</p>
              </header>

              <div className="gb-stories-album__masonry">
                {items.map((item, idx) => {
                  const globalIndex = offset + idx
                  if (item.kind === 'video') {
                    return (
                      <GalleryVideoCard
                        key={item.id}
                        item={item}
                        onExpand={() => setLightboxIndex(globalIndex)}
                      />
                    )
                  }
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="gb-stories-album__item"
                      onClick={() => setLightboxIndex(globalIndex)}
                      aria-label={`View ${item.album} photo ${item.indexLabel}`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading={globalIndex < 8 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="gb-stories-album__img"
                      />
                      <span className="gb-stories-album__hover" aria-hidden="true">
                        <span className="gb-stories-album__zoom">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            <line x1="11" y1="8" x2="11" y2="14" />
                            <line x1="8" y1="11" x2="14" y2="11" />
                          </svg>
                          <span>{item.album}</span>
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </section>

      {activeItem && lightboxIndex !== null && (
        <div
          className="gb-stories-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="gb-stories-lightbox__close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close media preview"
          >
            ×
          </button>

          <button
            type="button"
            className="gb-stories-lightbox__nav gb-stories-lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex(
                (prev) => ((prev ?? 0) - 1 + ALL_GALLERY_ITEMS.length) % ALL_GALLERY_ITEMS.length,
              )
            }}
            aria-label="Previous media item"
          >
            ‹
          </button>

          <button
            type="button"
            className="gb-stories-lightbox__nav gb-stories-lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((prev) => ((prev ?? 0) + 1) % ALL_GALLERY_ITEMS.length)
            }}
            aria-label="Next media item"
          >
            ›
          </button>

          <div className="gb-stories-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            {activeItem.kind === 'video' ? (
              <video
                key={activeItem.id}
                src={activeItem.videoSrc}
                poster={activeItem.src}
                controls
                autoPlay
                playsInline
                className="gb-stories-lightbox__video"
              />
            ) : (
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="gb-stories-lightbox__img"
              />
            )}
            <div className="gb-stories-lightbox__meta">
              <strong>{activeItem.album}</strong>
              <span>
                {activeItem.kind === 'video' ? 'Video' : 'Photo'} {lightboxIndex + 1} / {ALL_GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
