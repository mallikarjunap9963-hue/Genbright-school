import { useEffect } from 'react'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './CampusPage.css'

const CAMPUS_GALLERY_ITEMS = [
  {
    id: 'pavilion',
    spanClass: 'gb-cmps-tile--tall',
    tag: 'OUTDOOR PAVILION',
    caption: 'Shaded Nature Pavilion & Greenery',
    image: '/images/scene-14-archives-nature-pavilion-hd.jpg',
    alt: 'GenBright campus nature pavilion surrounded by greenery',
  },
  {
    id: 'courtyard',
    spanClass: 'gb-cmps-tile--wide',
    tag: 'CAMPUS COURTYARD',
    caption: 'Collaborative Learning Outdoors',
    image: '/images/handson-students-courtyard.jpg',
    alt: 'Students collaborating together in the GenBright campus courtyard',
  },
  {
    id: 'studios',
    spanClass: 'gb-cmps-tile--mid',
    tag: 'LEARNING STUDIOS',
    caption: 'Sunlit Hands-On Classrooms',
    image: '/images/handson-classroom-desks.jpg',
    alt: 'Students learning with hands-on materials in sunlit GenBright classrooms',
  },
  {
    id: 'courts',
    spanClass: 'gb-cmps-tile--compact',
    tag: 'SPORTS COURTS',
    caption: 'Active Courts & Team Play',
    image: '/images/handson-sports-court.jpg',
    alt: 'GenBright students playing on outdoor campus sports courts',
  },
] as const

export function CampusPage() {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <main className="gb-cmps-page">
      {/* 1. UNIFIED SITE HERO BANNER */}
      <section className="gb-learn-hero gb-cmps-hero-banner" aria-labelledby="gb-cmps-hero-title">
        <div className="gb-learn-hero__banner">
          <div className="gb-container gb-learn-hero__container">
            <div className="gb-learn-hero__content">
              <div className="gb-learn-hero__kicker-pill-wrap">
                <span className="gb-learn-hero__kicker-pill">CAMPUS · MOKILA, HYDERABAD</span>
              </div>

              <h1 id="gb-cmps-hero-title" className="gb-learn-hero__title">
                <span className="gb-learn-hero__title-line1">Seven acres.</span>
                <span className="gb-learn-hero__title-accent">Endless possibilities to discover.</span>
              </h1>

              <div className="gb-learn-hero__lead-wrap">
                <p className="gb-learn-hero__lead">
                  At GenBright World School in Mokila, Hyderabad, our seven-acre campus brings together academic studios,
                  nature, creativity, movement and real-world learning.
                </p>
              </div>
            </div>
          </div>

          <HeroBreadcrumb
            currentLabel="Campus"
            parentItem={{ label: 'Life', href: '/life' }}
          />
        </div>
      </section>

      {/* 2. SEVEN ACRES — EDITORIAL SPLIT */}
      <section id="seven-acres" className="gb-cmps-editorial" aria-labelledby="gb-cmps-editorial-title">
        <div className="gb-container">
          <div className="gb-cmps-editorial__grid">
            <div className="gb-cmps-editorial__copy">
              <span className="gb-cmps-kicker">01 / SEVEN ACRES</span>

              <h2 id="gb-cmps-editorial-title" className="gb-cmps-heading">
                <span className="gb-cmps-heading__black">The campus</span>{' '}
                <span className="gb-cmps-heading__yellow">at a glance</span>
              </h2>

              <p className="gb-cmps-editorial__lead">One campus. Many ways to learn.</p>

              <p>
                Some children understand by listening. Others by observing, making, moving or reflecting. Our
                seven-acre campus in Mokila is shaped around this diversity — combining sunlit learning studios,
                outdoor gardens, creative workshops and open sports grounds so a child’s world never feels confined to
                a desk.
              </p>

              <p>
                Here there is room to run, build, get muddy in the garden, gather in shaded pavilions, and pause in a
                quiet corner to think. Every pathway and learning zone is thoughtfully planned for safety, calm and
                daily discovery.
              </p>

              <dl className="gb-cmps-stats">
                <div className="gb-cmps-stat">
                  <dt>7 Acres</dt>
                  <dd>Open green grounds in Mokila</dd>
                </div>
                <div className="gb-cmps-stat">
                  <dt>Indoor + Outdoor</dt>
                  <dd>Studios, farm, courts &amp; pavilions</dd>
                </div>
                <div className="gb-cmps-stat">
                  <dt>Built for Wonder</dt>
                  <dd>Safe spaces to move, make &amp; pause</dd>
                </div>
              </dl>
            </div>

            <div className="gb-cmps-editorial__visual">
              <figure className="gb-cmps-editorial__main-frame">
                <img
                  src="/images/gbws-campus-building.jpg"
                  alt="GenBright World School modern campus building with wave facade and landscaped entrance"
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              <figure className="gb-cmps-editorial__inset-frame">
                <img
                  src="/images/scene-10-campus-entrance-hd.jpg"
                  alt="GenBright World School campus entrance gate in Donthanpalle, Mokila"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>5-159, Donthanpalle · Mokila, Hyderabad</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LEARNING EVERYWHERE — ASYMMETRICAL GALLERY */}
      <section id="learning-everywhere" className="gb-cmps-gallery" aria-labelledby="gb-cmps-gallery-title">
        <div className="gb-container">
          <header className="gb-cmps-section-header">
            <span className="gb-cmps-kicker">02 / LEARNING EVERYWHERE</span>
            <h2 id="gb-cmps-gallery-title" className="gb-cmps-heading">
              <span className="gb-cmps-heading__black">Learning</span>{' '}
              <span className="gb-cmps-heading__yellow">everywhere</span>
            </h2>
            <p className="gb-cmps-section-sub">
              Every corner of campus — from shaded outdoor pavilions and sunlit courtyards to classrooms and courts —
              invites children to explore.
            </p>
          </header>

          <div className="gb-cmps-gallery__grid">
            {CAMPUS_GALLERY_ITEMS.map((item) => (
              <figure key={item.id} className={`gb-cmps-tile ${item.spanClass}`}>
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                <figcaption className="gb-cmps-tile__overlay">
                  <span className="gb-cmps-tile__tag">{item.tag}</span>
                  <strong className="gb-cmps-tile__caption">{item.caption}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
