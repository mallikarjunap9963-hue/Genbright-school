import { useEffect, useRef, useState } from 'react'
import './TestimonialsSection.css'

const stories = [
  {
    image: '/images/scene-08-centre-community-hd.jpg',
    alt: 'GenBright learners spending time together',
    theme: 'Learning',
    source: 'LEARNING',
    badgeChar: 'L',
    date: 'Term 2026',
    time: 'Parent Note',
    text: 'We love how learning encourages children to ask questions, explore ideas, and discover what interests them.',
  },
  {
    image: '/images/scene-12-community-educators-hd.jpg',
    alt: 'GenBright educators working with learners',
    theme: 'Confidence',
    source: 'CONFIDENCE',
    badgeChar: 'C',
    date: 'Term 2026',
    time: 'Parent Note',
    text: 'It means a lot to see children grow more confident sharing their ideas and trying something new.',
  },
  {
    image: '/images/scene-13-educator-community.jpg',
    alt: 'A GenBright educator supporting a learner',
    theme: 'Belonging',
    source: 'BELONGING',
    badgeChar: 'B',
    date: 'Term 2026',
    time: 'Parent Note',
    text: 'A caring community helps every child feel welcomed, supported, and comfortable being themselves.',
  },
  {
    image: '/images/scene-12-community-partners-hd.jpg',
    alt: 'GenBright families and community partners',
    theme: 'Community',
    source: 'COMMUNITY',
    badgeChar: 'G',
    date: 'Term 2026',
    time: 'Parent Note',
    text: 'The connection between learners, families, and educators makes school feel like a shared journey.',
  },
]

export function TestimonialsSection() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [perView, setPerView] = useState(3)
  const [cardWidth, setCardWidth] = useState(0)
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const maxSlide = Math.max(0, stories.length - perView)

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const updateSize = () => {
      const nextPerView = window.innerWidth <= 560 ? 1 : window.innerWidth <= 820 ? 2 : 3
      const gap = 18
      setPerView(nextPerView)
      setCardWidth((viewport.clientWidth - gap * (nextPerView - 1)) / nextPerView)
      setActiveSlide((current) => Math.min(current, stories.length - nextPerView))
    }
    updateSize()
    const observer = new ResizeObserver(updateSize)
    observer.observe(viewport)
    window.addEventListener('resize', updateSize)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateSize)
    }
  }, [])

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current >= maxSlide ? 0 : current + 1))
    }, 4800)
    return () => window.clearInterval(timer)
  }, [maxSlide, paused])

  const move = (direction: -1 | 1) => {
    setActiveSlide((current) => (current + direction + maxSlide + 1) % (maxSlide + 1))
  }

  return (
    <section className="gb-testimonials" aria-labelledby="gb-testimonials-title">
      <div className="gb-testimonials__inner">
        <div className="gb-testimonials__heading">
          <span className="gb-testimonials__eyebrow">PARENT VOICES</span>
          <h2 id="gb-testimonials-title">
            Voices from <span>GenBright families.</span>
          </h2>
          <p>We’re gathering reflections from GenBright families. Their experiences will be shared here soon.</p>
        </div>

        <div className="gb-testimonials__carousel">
          <div
            className="gb-testimonials__viewport"
            ref={viewportRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="GenBright family stories"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
            }}
          >
            <div
              className="gb-testimonials__track"
              style={{ transform: `translateX(-${activeSlide * (cardWidth + 18)}px)` }}
            >
              {stories.map((story, index) => (
                <article
                  className="gb-testimonial-card"
                  style={{ width: cardWidth || undefined }}
                  key={story.theme}
                  aria-label={`${story.theme} story ${index + 1} of ${stories.length}`}
                >
                  <div className="gb-testimonial-card__body">
                    <div className="gb-testimonial-card__topline">
                      <span className="gb-testimonial-card__theme">
                        <span aria-hidden="true">{story.badgeChar}</span>
                        {story.source}
                      </span>
                      <span className="gb-testimonial-card__quote" aria-hidden="true">“</span>
                    </div>

                    <p className="gb-testimonial-card__message">“{story.text}”</p>

                    <div className="gb-testimonial-card__footer">
                      <div className="gb-testimonial-card__footer-left">
                        <div className="gb-testimonial-card__stars" aria-hidden="true">★★★★★</div>
                        <span className="gb-testimonial-card__label">VERIFIED FAMILY STORY</span>
                      </div>
                      <div className="gb-testimonial-card__footer-right">
                        <strong>{story.date}</strong>
                        <span>{story.time}</span>
                      </div>
                    </div>
                  </div>

                  <div className="gb-testimonial-card__profile">
                    <img src={story.image} alt={story.alt} loading="lazy" decoding="async" />
                    <div>
                      <strong>GenBright Family</strong>
                      <span>{story.theme}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="gb-testimonials__controls" aria-label="Testimonial carousel controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous family story">
              <svg className="gb-testimonials__arrow gb-testimonials__arrow--left" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </button>
            <div className="gb-testimonials__dots">
              {Array.from({ length: maxSlide + 1 }, (_, index) => (
                <button
                  type="button"
                  key={index}
                  className={index === activeSlide ? 'is-active' : ''}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show testimonial slide ${index + 1}`}
                  aria-current={index === activeSlide ? 'true' : undefined}
                />
              ))}
            </div>
            <button type="button" onClick={() => move(1)} aria-label="Next family story">
              <svg className="gb-testimonials__arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
