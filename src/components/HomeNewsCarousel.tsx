import { useEffect, useRef, useState } from 'react'
import { EVENTS_NEWS_ITEMS, getEventPreview } from '../data/eventsNews'
import './HomeNewsCarousel.css'

const featuredStory = EVENTS_NEWS_ITEMS[0]
const slidingStories = EVENTS_NEWS_ITEMS.slice(1, 11)

function ThemeArrowIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7 M7 7h10v10" />
    </svg>
  )
}

export function HomeNewsCarousel() {
  const trackRef = useRef<HTMLUListElement>(null)
  const positions = useRef([0])
  const [position, setPosition] = useState(0)
  const [positionCount, setPositionCount] = useState(1)
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const updatePosition = () => {
      const nearest = positions.current.reduce((closest, current, index, offsets) =>
        Math.abs(current - track.scrollLeft) < Math.abs(offsets[closest] - track.scrollLeft) ? index : closest, 0)
      setPosition(nearest)
    }

    const updatePositions = () => {
      const max = Math.max(0, track.scrollWidth - track.clientWidth)
      const start = track.firstElementChild?.getBoundingClientRect().left ?? 0
      const offsets = Array.from(track.children, (card) => Math.min(max, card.getBoundingClientRect().left - start))
      positions.current = offsets.filter((offset, index) => index === 0 || offset - offsets[index - 1] > 1)
      setPositionCount(positions.current.length)
      updatePosition()
    }

    const resizeObserver = new ResizeObserver(updatePositions)
    resizeObserver.observe(track)
    updatePositions()
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReduceMotion(motion.matches)
    motion.addEventListener('change', updateMotion)
    track.addEventListener('scroll', updatePosition, { passive: true })
    return () => {
      resizeObserver.disconnect()
      motion.removeEventListener('change', updateMotion)
      track.removeEventListener('scroll', updatePosition)
    }
  }, [])

  const slideBy = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track || positions.current.length < 2) return
    const total = positions.current.length
    const next = (position + direction + total) % total
    track.scrollTo({
      left: positions.current[next],
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <section
      className="gb-home-news"
      aria-labelledby="gb-home-news-heading"
    >
      <div className="gb-container gb-home-news__container">
        <div className="gb-home-news__heading">
          <h2 id="gb-home-news-heading" className="gb-home-news__title">
            Explore <span className="gb-home-news__title-accent">Our World</span>
          </h2>

          <div className="gb-home-news__heading-actions">
            <a className="gb-btn gb-home-news__view-all" href="/media">
              <span>View All</span>
            </a>
          </div>
        </div>

        <div className="gb-home-news__showcase">
          {/* 1st Featured Card (Left Wide Card) */}
          <a
            href={`/media/${featuredStory.slug}`}
            className="gb-home-news__featured"
            aria-labelledby={`gb-home-news-${featuredStory.slug}`}
          >
            <div className="gb-home-news__featured-media">
              <img
                src={featuredStory.image.src}
                alt={featuredStory.image.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="gb-home-news__featured-body">
              {featuredStory.category && (
                <span className="gb-home-news__pill">{featuredStory.category}</span>
              )}
              <h3 id={`gb-home-news-${featuredStory.slug}`}>{featuredStory.title}</h3>
              <p className="gb-home-news__excerpt">
                {getEventPreview(featuredStory.description, 155)}
              </p>
              <span className="gb-home-news__cta" aria-hidden="true">
                <span className="gb-home-news__cta-label">Read More</span>
                <span className="gb-home-news__cta-circle">
                  <ThemeArrowIcon />
                </span>
              </span>
            </div>
          </a>

          {/* Right Sliding Double-Card Shell */}
          <div className="gb-home-news__slider-shell">
            {positionCount > 1 && (
              <button
                type="button"
                className="gb-home-news__arrow gb-home-news__arrow--prev"
                onClick={() => slideBy(-1)}
                aria-label="Previous media stories"
                aria-controls="gb-home-news-track"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>
            )}

            <ul
              id="gb-home-news-track"
              ref={trackRef}
              className="gb-home-news__track"
              aria-label="Stories from GenBright"
            >
              {slidingStories.map(({ slug, title, description, image, category }) => (
                <li key={slug} className="gb-home-news__slide">
                  <a
                    href={`/media/${slug}`}
                    className="gb-home-news__card"
                    aria-labelledby={`gb-home-news-${slug}`}
                  >
                    <div className="gb-home-news__card-media">
                      <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                    </div>
                    <div className="gb-home-news__body">
                      {category && <span className="gb-home-news__pill">{category}</span>}
                      <h3 id={`gb-home-news-${slug}`}>{title}</h3>
                      <p className="gb-home-news__excerpt">
                        {getEventPreview(description, 102)}
                      </p>
                      <span className="gb-home-news__cta" aria-hidden="true">
                        <span className="gb-home-news__cta-label">Read More</span>
                        <span className="gb-home-news__cta-circle">
                          <ThemeArrowIcon />
                        </span>
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            {positionCount > 1 && (
              <button
                type="button"
                className="gb-home-news__arrow gb-home-news__arrow--next"
                onClick={() => slideBy(1)}
                aria-label="Next media stories"
                aria-controls="gb-home-news-track"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
