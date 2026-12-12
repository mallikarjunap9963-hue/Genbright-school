import { useEffect, useMemo, useState } from 'react'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './StoriesPage.css'

type AlbumKey = 'All' | 'Summer Camp' | 'Dussehra Ustav'

interface GalleryPhoto {
  id: string
  album: Exclude<AlbumKey, 'All'>
  src: string
  alt: string
  indexLabel: string
}

const SUMMER_CAMP_PHOTOS: GalleryPhoto[] = Array.from({ length: 21 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0')
  return {
    id: `summer-camp-${num}`,
    album: 'Summer Camp',
    src: `/images/gallery/summer-camp-${num}.jpg`,
    alt: `GenBright World School Summer Camp memory ${num}`,
    indexLabel: num,
  }
})

const DUSSEHRA_USTAV_PHOTOS: GalleryPhoto[] = Array.from({ length: 8 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0')
  return {
    id: `dussehra-ustav-${num}`,
    album: 'Dussehra Ustav',
    src: `/images/gallery/dussehra-ustav-${num}.jpg`,
    alt: `GenBright World School Dussehra Ustav celebration ${num}`,
    indexLabel: num,
  }
})

const ALL_GALLERY_PHOTOS: GalleryPhoto[] = [...SUMMER_CAMP_PHOTOS, ...DUSSEHRA_USTAV_PHOTOS]

const ALBUM_FILTERS: AlbumKey[] = ['All', 'Summer Camp', 'Dussehra Ustav']

export function StoriesPage() {
  const [selectedAlbum, setSelectedAlbum] = useState<AlbumKey>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const visiblePhotos = useMemo(() => {
    if (selectedAlbum === 'All') return ALL_GALLERY_PHOTOS
    return ALL_GALLERY_PHOTOS.filter((photo) => photo.album === selectedAlbum)
  }, [selectedAlbum])

  useEffect(() => {
    if (lightboxIndex === null || visiblePhotos.length === 0) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null)
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % visiblePhotos.length : null,
        )
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + visiblePhotos.length) % visiblePhotos.length
            : null,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIndex, visiblePhotos.length])

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null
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
          CAMPUS PHOTO GALLERY GRID + LIGHTBOX
          =================================================================== */}
      <section id="summer-camp-gallery" className="gb-stories-album" aria-labelledby="gb-stories-album-title">
        <div className="gb-container">
          <header className="gb-stories-album__header">
            <span className="gb-stories-album__pill">CAMPUS GALLERY</span>
            <h2 id="gb-stories-album-title" className="gb-stories-album__title">
              <span>MOMENTS AT</span>{' '}
              <span className="gb-stories-album__title-accent">GENBRIGHT</span>
            </h2>
            <p className="gb-stories-album__meta">
              {visiblePhotos.length} captured moments · Click any photograph to enlarge
            </p>

            <div className="gb-stories-album__tabs" role="tablist" aria-label="Gallery albums">
              {ALBUM_FILTERS.map((album) => {
                const count =
                  album === 'All'
                    ? ALL_GALLERY_PHOTOS.length
                    : album === 'Summer Camp'
                      ? SUMMER_CAMP_PHOTOS.length
                      : DUSSEHRA_USTAV_PHOTOS.length
                const isActive = selectedAlbum === album
                return (
                  <button
                    key={album}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`gb-stories-album__tab${isActive ? ' is-active' : ''}`}
                    onClick={() => {
                      setSelectedAlbum(album)
                      setLightboxIndex(null)
                    }}
                  >
                    <span>{album}</span>
                    <span className="gb-stories-album__tab-count">{count}</span>
                  </button>
                )
              })}
            </div>
          </header>

          <div className="gb-stories-album__masonry">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                className="gb-stories-album__item"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${photo.album} photo ${photo.indexLabel}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={idx < 8 ? 'eager' : 'lazy'}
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
                    <span>{photo.album}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && lightboxIndex !== null && (
        <div
          className="gb-stories-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="gb-stories-lightbox__close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo preview"
          >
            ×
          </button>

          <button
            type="button"
            className="gb-stories-lightbox__nav gb-stories-lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex(
                (prev) => ((prev ?? 0) - 1 + visiblePhotos.length) % visiblePhotos.length,
              )
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>

          <button
            type="button"
            className="gb-stories-lightbox__nav gb-stories-lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((prev) => ((prev ?? 0) + 1) % visiblePhotos.length)
            }}
            aria-label="Next photo"
          >
            ›
          </button>

          <div className="gb-stories-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="gb-stories-lightbox__img"
            />
            <div className="gb-stories-lightbox__meta">
              <strong>{activePhoto.album}</strong>
              <span>
                Photo {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
