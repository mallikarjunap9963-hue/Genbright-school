import { useEffect, useRef, useState } from 'react'
import { EVENTS_NEWS_ITEMS, getEventPreview } from '../data/eventsNews'
import './HomeNewsCarousel.css'

const slidingStories = EVENTS_NEWS_ITEMS.slice(0, 11)
const AUTO_SCROLL_DELAY = 5000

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
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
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

  useEffect(() => {
    if (positionCount < 2 || reduceMotion || isHovered || hasFocus) return

    const timer = window.setTimeout(() => {
      const next = (position + 1) % positionCount
      trackRef.current?.scrollTo({
        left: positions.current[next],
        behavior: next === 0 ? 'instant' : 'smooth',
      })
    }, AUTO_SCROLL_DELAY)

    return () => window.clearTimeout(timer)
  }, [position, positionCount, reduceMotion, isHovered, hasFocus])

  return (
    <section
      className="gb-home-news"
      aria-labelledby="gb-home-news-heading"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setHasFocus(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
      }}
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

        <ul
          id="gb-home-news-track"
          ref={trackRef}
          className="gb-home-news__track"
          aria-label="Stories from GenBright"
        >
          {slidingStories.map(({ slug, title, description, image, category, preview }) => (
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
                  <p className={preview ? 'gb-home-news__excerpt gb-home-news__excerpt--full' : 'gb-home-news__excerpt'}>
                    {preview ?? getEventPreview(description, 102)}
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
          <div className="gb-home-news__controls" role="group" aria-label="Story carousel navigation">
            {Array.from({ length: positionCount }, (_, index) => (
              <button
                key={index}
                type="button"
                className="gb-home-news__dot"
                onClick={() => trackRef.current?.scrollTo({
                  left: positions.current[index],
                  behavior: reduceMotion ? 'instant' : 'smooth',
                })}
                aria-label={`Go to carousel position ${index + 1}`}
                aria-current={position === index ? 'true' : undefined}
                aria-controls="gb-home-news-track"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
