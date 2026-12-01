import { useRef, useState } from 'react'
import { schoolEmail } from '../data/explorePages'
import './StoriesPage.css'

interface MosaicPhoto {
  category: string
  title: string
  image: string
  alt: string
  copy: string
}

const mosaicPhotos: MosaicPhoto[] = [
  // Column 1: 2 Tall Photos
  {
    category: 'Arts and making',
    title: 'Two smiling students happily crafting paper-mâché globes',
    image: '/images/scene-09-motion-paper-globe-hd.jpg',
    alt: 'Students crafting paper-mâché globes together outdoors',
    copy: 'Working with their hands gives children another way to express what they imagine.',
  },
  {
    category: 'Classrooms and inquiry',
    title: 'Student scientific discovery & hands-on laboratory inquiry',
    image: '/images/scene-09-motion-science-inquiry-hd.jpg',
    alt: 'Students and mentor conducting science inquiry activity',
    copy: 'A question can turn a classroom into a place of discovery.',
  },
  // Column 2: 1 Tall Photo + 2 Medium Photos
  {
    category: 'Farm and nature',
    title: 'Children exploring the natural world and campus greenery',
    image: '/images/gallery-motion-nature.jpg',
    alt: 'Children exploring nature and planting outdoors',
    copy: 'Time outdoors gives children room to notice, wonder and get their hands dirty.',
  },
  {
    category: 'Sports and movement',
    title: 'Teamwork, coordination and active play on the football turf',
    image: '/images/scene-09-motion-football-hd.jpg',
    alt: 'Children playing football together on campus turf',
    copy: 'On the field, children practise courage, coordination and playing as a team.',
  },
  {
    category: 'Field experiences',
    title: 'Active learning, sports and exploration on the open campus field',
    image: '/images/scene-10-campus-field-hd.jpg',
    alt: 'Open sports field on the GenBright campus',
    copy: 'Taking learning outside gives children space to observe, move and explore.',
  },
  // Column 3: 4 Stacked Photos
  {
    category: 'Classrooms and inquiry',
    title: 'Montessori puzzle mapping and tactile geography inquiry',
    image: '/images/scene-09-motion-montessori-map-hd.jpg',
    alt: 'Students examining Montessori geographical puzzle maps',
    copy: 'Interactive learning tools bridge conceptual theory with tangible practice.',
  },
  {
    category: 'Celebrations and student projects',
    title: 'A celebration of creative student artwork and milestones',
    image: '/images/scene-09-motion-student-work-hd.jpg',
    alt: 'A vibrant showcase of student artwork and projects',
    copy: 'Sharing what they make gives children a chance to celebrate their ideas and each other.',
  },
  {
    category: 'Farm and nature',
    title: 'Joyful sensory discovery in outdoor open sand play spaces',
    image: '/images/scene-09-motion-outdoor-sand-hd.jpg',
    alt: 'Children engaging in hands-on sand play outdoors',
    copy: 'Unstructured natural play nurtures tactile creativity and social collaboration.',
  },
  {
    category: 'Sports and movement',
    title: 'Coordination, agility and fast-paced fun on the pickleball courts',
    image: '/images/scene-09-motion-pickleball-hd.jpg',
    alt: 'Students practicing pickleball strokes on campus courts',
    copy: 'Dynamic racquets and athletic play build lifelong agility and sporting joy.',
  },
]

export function StoriesPage() {
  const [selected, setSelected] = useState<MosaicPhoto | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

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
        </div>
      </section>

      {/* ===================================================================
          SECTION BELOW HERO: EXPLORE BY EXPERIENCE (MATCHING REFERENCE DESIGN)
          =================================================================== */}
      <section className="gb-stories-explore" aria-label="Explore by Experience">
        <div className="gb-container gb-stories-explore__container">
          {/* Top Row: EXPLORE / Browse Gallery • Watch School Films • Visit Our Campus */}
          <nav className="gb-stories-explore__actions" aria-label="Explore Gallery and Stories">
            <span className="gb-stories-explore__actions-label">
              EXPLORE <span className="gb-stories-explore__slash">/</span>
            </span>
            <a className="gb-stories-explore__action gb-stories-explore__action--primary" href="#stories-mosaic">
              Browse Gallery
            </a>
            <a
              className="gb-stories-explore__action"
              href="/discover-2"
            >
              Watch School Films
            </a>
            <a className="gb-stories-explore__action" href="/contact">
              Visit Our Campus
            </a>
          </nav>

          {/* Main Heading: EXPLORE BY EXPERIENCE */}
          <h2 id="stories-title" className="gb-stories-explore__heading">
            <span className="gb-stories-explore__heading-white">EXPLORE BY </span>
            <span className="gb-stories-explore__heading-gold">EXPERIENCE</span>
          </h2>

          {/* Categories Bar */}
          <div className="gb-stories__categories-bar">
            <span>Classrooms and inquiry</span>
            <span className="gb-stories__dot" aria-hidden="true">•</span>
            <span>Farm and nature</span>
            <span className="gb-stories__dot" aria-hidden="true">•</span>
            <span>Sports and movement</span>
            <span className="gb-stories__dot" aria-hidden="true">•</span>
            <span>Arts and making</span>
            <span className="gb-stories__dot" aria-hidden="true">•</span>
            <span>Field experiences</span>
            <span className="gb-stories__dot" aria-hidden="true">•</span>
            <span>Celebrations and student projects</span>
          </div>
        </div>
      </section>

      {/* ===================================================================
          MOSAIC GALLERY SECTION: 3-COLUMN EDITORIAL COLLAGE
          =================================================================== */}
      <section id="stories-mosaic" className="gb-stories__mosaic-section" aria-label="Explore by experience gallery">
        <div className="gb-container">
          {/* 3-Column Editorial Mosaic Gallery (Matching User Reference Image) */}
          <div className="gb-stories__mosaic-grid">
            {/* Column 1: 2 Tall Photos */}
            <div className="gb-stories__mosaic-col gb-stories__mosaic-col--1">
              <button
                type="button"
                className="gb-stories__mosaic-item"
                onClick={() => {
                  setSelected(mosaicPhotos[0])
                  dialog.current?.showModal()
                }}
                aria-label={`View ${mosaicPhotos[0].title}`}
              >
                <img src={mosaicPhotos[0].image} alt={mosaicPhotos[0].alt} loading="lazy" />
                <div className="gb-stories__mosaic-hover">
                  <span className="gb-stories__mosaic-badge">{mosaicPhotos[0].category}</span>
                </div>
              </button>

              <button
                type="button"
                className="gb-stories__mosaic-item"
                onClick={() => {
                  setSelected(mosaicPhotos[1])
                  dialog.current?.showModal()
                }}
                aria-label={`View ${mosaicPhotos[1].title}`}
              >
                <img src={mosaicPhotos[1].image} alt={mosaicPhotos[1].alt} loading="lazy" />
                <div className="gb-stories__mosaic-hover">
                  <span className="gb-stories__mosaic-badge">{mosaicPhotos[1].category}</span>
                </div>
              </button>
            </div>

            {/* Column 2: 1 Tall Photo + 2 Medium Photos */}
            <div className="gb-stories__mosaic-col gb-stories__mosaic-col--2">
              <button
                type="button"
                className="gb-stories__mosaic-item gb-stories__mosaic-item--tall"
                onClick={() => {
                  setSelected(mosaicPhotos[2])
                  dialog.current?.showModal()
                }}
                aria-label={`View ${mosaicPhotos[2].title}`}
              >
                <img src={mosaicPhotos[2].image} alt={mosaicPhotos[2].alt} loading="lazy" />
                <div className="gb-stories__mosaic-hover">
                  <span className="gb-stories__mosaic-badge">{mosaicPhotos[2].category}</span>
                </div>
              </button>

              <button
                type="button"
                className="gb-stories__mosaic-item"
                onClick={() => {
                  setSelected(mosaicPhotos[3])
                  dialog.current?.showModal()
                }}
                aria-label={`View ${mosaicPhotos[3].title}`}
              >
                <img src={mosaicPhotos[3].image} alt={mosaicPhotos[3].alt} loading="lazy" />
                <div className="gb-stories__mosaic-hover">
                  <span className="gb-stories__mosaic-badge">{mosaicPhotos[3].category}</span>
                </div>
              </button>

              <button
                type="button"
                className="gb-stories__mosaic-item"
                onClick={() => {
                  setSelected(mosaicPhotos[4])
                  dialog.current?.showModal()
                }}
                aria-label={`View ${mosaicPhotos[4].title}`}
              >
                <img src={mosaicPhotos[4].image} alt={mosaicPhotos[4].alt} loading="lazy" />
                <div className="gb-stories__mosaic-hover">
                  <span className="gb-stories__mosaic-badge">{mosaicPhotos[4].category}</span>
                </div>
              </button>
            </div>

            {/* Column 3: 4 Stacked Photos */}
            <div className="gb-stories__mosaic-col gb-stories__mosaic-col--3">
              <button
                type="button"
                className="gb-stories__mosaic-item"
                onClick={() => {
                  setSelected(mosaicPhotos[5])
                  dialog.current?.showModal()
                }}
                aria-label={`View ${mosaicPhotos[5].title}`}
              >
                <img src={mosaicPhotos[5].image} alt={mosaicPhotos[5].alt} loading="lazy" />
                <div className="gb-stories__mosaic-hover">
                  <span className="gb-stories__mosaic-badge">{mosaicPhotos[5].category}</span>
                </div>
              </button>

              <button
                type="button"
                className="gb-stories__mosaic-item"
                onClick={() => {
                  setSelected(mosaicPhotos[6])
                  dialog.current?.showModal()
                }}
                aria-label={`View ${mosaicPhotos[6].title}`}
              >
                <img src={mosaicPhotos[6].image} alt={mosaicPhotos[6].alt} loading="lazy" />
                <div className="gb-stories__mosaic-hover">
                  <span className="gb-stories__mosaic-badge">{mosaicPhotos[6].category}</span>
                </div>
              </button>

              <button
                type="button"
                className="gb-stories__mosaic-item"
                onClick={() => {
                  setSelected(mosaicPhotos[7])
                  dialog.current?.showModal()
                }}
                aria-label={`View ${mosaicPhotos[7].title}`}
              >
                <img src={mosaicPhotos[7].image} alt={mosaicPhotos[7].alt} loading="lazy" />
                <div className="gb-stories__mosaic-hover">
                  <span className="gb-stories__mosaic-badge">{mosaicPhotos[7].category}</span>
                </div>
              </button>

              <button
                type="button"
                className="gb-stories__mosaic-item"
                onClick={() => {
                  setSelected(mosaicPhotos[8])
                  dialog.current?.showModal()
                }}
                aria-label={`View ${mosaicPhotos[8].title}`}
              >
                <img src={mosaicPhotos[8].image} alt={mosaicPhotos[8].alt} loading="lazy" />
                <div className="gb-stories__mosaic-hover">
                  <span className="gb-stories__mosaic-badge">{mosaicPhotos[8].category}</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          BRIGHT TIMES SECTION: 1-SIDE IMAGE, 1-SIDE TEXT
          =================================================================== */}
      <section className="gb-stories-bright-times" id="bright-times" aria-labelledby="bright-times-title">
        <div className="gb-container gb-stories-bright-times__container">
          <div className="gb-stories-bright-times__grid">
            {/* Visual Column (1 Side Image) */}
            <div className="gb-stories-bright-times__visual">
              <img
                src="/images/scene-09-motion-student-work-hd.jpg"
                alt="GenBright student work, publications and meaningful learning moments"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Content Column (1 Side Text) */}
            <div className="gb-stories-bright-times__content">
              <h2 id="bright-times-title" className="gb-stories-bright-times__title">
                <span className="gb-stories-bright-times__title-base">Bright</span>{' '}
                <span className="gb-stories-bright-times__title-accent">Times</span>
              </h2>

              <p className="gb-stories-bright-times__copy">
                Explore school stories, student work, events, achievements and publications. Our archives preserve meaningful moments so that families can revisit the journey.
              </p>

              {/* Action Bar: EXPLORE / Latest News • Events Calendar • Bright Times • Archives */}
              <nav className="gb-stories-bright-times__actions" aria-label="Explore Bright Times and stories">
                <span className="gb-stories-bright-times__actions-label">
                  EXPLORE <span className="gb-stories-bright-times__slash">/</span>
                </span>
                <a className="gb-stories-bright-times__action gb-stories-bright-times__action--primary" href="/news">
                  Latest News
                </a>
                <a className="gb-stories-bright-times__action" href={schoolEmail('Upcoming events at GenBright')}>
                  Events Calendar
                </a>
                <a className="gb-stories-bright-times__action" href={schoolEmail('Request a Bright Times edition')}>
                  Bright Times
                </a>
                <a className="gb-stories-bright-times__action" href={schoolEmail('GenBright archives enquiry')}>
                  Archives
                </a>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* High-Resolution Photo Lightbox Dialog */}
      <dialog className="gb-stories__dialog" ref={dialog} aria-labelledby="stories-photo-title">
        <form method="dialog">
          <button type="submit" aria-label="Close photo">×</button>
        </form>
        {selected && (
          <figure>
            <img src={selected.image} alt={selected.alt} />
            <figcaption>
              <span className="gb-stories__eyebrow">{selected.category}</span>
              <h2 id="stories-photo-title">{selected.title}</h2>
              <p>{selected.copy}</p>
            </figcaption>
          </figure>
        )}
      </dialog>
    </main>
  )
}
