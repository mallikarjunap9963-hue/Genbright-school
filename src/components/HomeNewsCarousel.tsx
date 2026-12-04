import { useEffect, useRef, useState } from 'react'
import { EVENTS_NEWS_ITEMS } from '../data/eventsNews'
import './HomeNewsCarousel.css'

const stories = EVENTS_NEWS_ITEMS.slice(0, 8)

export function HomeNewsCarousel() {
  const trackRef = useRef<HTMLUListElement>(null)
  const positions = useRef([0])
  const [position, setPosition] = useState(0)
  const [positionCount, setPositionCount] = useState(1)
  const [inView, setInView] = useState(false)
  const [focused, setFocused] = useState(false)
  const [paused, setPaused] = useState(false)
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
    const intersectionObserver = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    intersectionObserver.observe(track)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReduceMotion(motion.matches)
    motion.addEventListener('change', updateMotion)
    track.addEventListener('scroll', updatePosition, { passive: true })
    return () => {
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      motion.removeEventListener('change', updateMotion)
      track.removeEventListener('scroll', updatePosition)
    }
  }, [])

  useEffect(() => {
    if (!inView || focused || paused || reduceMotion || positionCount < 2) return
    const timer = window.setTimeout(() => {
      const next = (position + 1) % positionCount
      trackRef.current?.scrollTo({ left: positions.current[next], behavior: next === 0 ? 'instant' : 'smooth' })
    }, 4500)
    return () => window.clearTimeout(timer)
  }, [focused, inView, paused, position, positionCount, reduceMotion])

  return (
    <section
      className="gb-home-news"
      aria-labelledby="gb-home-news-heading"
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
    >
      <div className="gb-container">
        <div className="gb-home-news__heading">
          <div className="gb-ref-header gb-ref-header--amber">
            <h2 id="gb-home-news-heading" className="gb-ref-title">
              <span className="gb-ref-title__dark">Events &amp; </span>
              <span className="gb-ref-title__grey">News</span>
            </h2>
          </div>
          <a className="gb-btn gb-btn--primary-gold" href="/news">View all news</a>
        </div>
        <ul id="gb-home-news-track" className="gb-home-news__track" aria-label="Stories from GenBright">
          {stories.map(({ slug, title, image, category }) => (
            <li key={slug} className="gb-home-news__slide">
              <a href={`/events/${slug}`} className="gb-home-news__card" aria-labelledby={`gb-home-news-${slug}`}>
                <img src={image.src} alt={image.alt} loading="lazy" decoding="async" width="480" height="288" />
                <div className="gb-home-news__body">
                  {category && <span className="gb-home-news__category">{category}</span>}
                  <h3 id={`gb-home-news-${slug}`}>{title}</h3>
                  <span className="gb-home-news__read" aria-hidden="true">Read More</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
        {positionCount > 1 && (
          <div className="gb-home-news__controls">
            <div className="gb-home-news__dots" role="group" aria-label="Choose a news carousel position">
              {Array.from({ length: positionCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show news from story ${index + 1}`}
                  aria-current={position === index ? 'true' : undefined}
                  aria-controls="gb-home-news-track"
                  onClick={() => trackRef.current?.scrollTo({ left: positions.current[index], behavior: reduceMotion ? 'instant' : 'smooth' })}
                >
                  <span aria-hidden="true" />
                </button>
              ))}
            </div>
            {!reduceMotion && (
              <button
                className="gb-home-news__pause"
                type="button"
                aria-controls="gb-home-news-track"
                aria-label={paused ? 'Resume automatic news scrolling' : 'Pause automatic news scrolling'}
                onClick={() => setPaused((value) => !value)}
              >
                <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
