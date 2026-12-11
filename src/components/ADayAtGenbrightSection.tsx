import { useState } from 'react'
import './ADayAtGenbrightSection.css'

interface SchoolDayCard {
  id: 'pre-primary' | 'primary' | 'middle-school'
  pill: string
  stageName: string
  image: string
  alt: string
  description: string
  highlights: string[]
}

const SCHOOL_DAY_CARDS: SchoolDayCard[] = [
  {
    id: 'pre-primary',
    pill: 'Stage 01 · Pre-Primary (PP)',
    stageName: 'Pre-Primary (PP)',
    image: '/images/scene-02-happy-blocks-hd.jpg',
    alt: 'GenBright Pre-Primary learners building and exploring with wooden blocks',
    description:
      'A familiar rhythm helps young children settle in, explore through play, and become more independent through welcome circles, early language and number work, outdoor nature play, shared meals, and quiet reflection.',
    highlights: [
      'Welcome & circle time',
      'Play, language & early number work',
      'Outdoor movement & nature',
      'Shared meals, creative play & reflection',
    ],
  },
  {
    id: 'primary',
    pill: 'Stage 02 · Primary',
    stageName: 'Primary',
    image: '/images/handson-classroom-desks.jpg',
    alt: 'GenBright Primary students engaged in focused classroom inquiry and projects',
    description:
      'Primary learners build foundations in reading, writing, and maths and use those skills in farm and STEM inquiry, creative projects, outdoor sports, and guided reflection.',
    highlights: [
      'Arrival & check-in',
      'Focused reading, writing & maths',
      'Movement, sports & farm STEM inquiry',
      'Projects, life skills & reflection',
    ],
  },
  {
    id: 'middle-school',
    pill: 'Stage 03 · Middle School',
    stageName: 'Middle School',
    image: '/images/scene-08-centre-ai-hd.jpg',
    alt: 'GenBright Middle School students collaborating in core learning and projects',
    description:
      'Middle School learners develop academic understanding through a 2-hour core learning session—pairing GLIP adaptive digital learning with real-time mentor guidance—then apply what they know in workshops, experiments, and projects.',
    highlights: [
      'Arrival & check-in',
      'Core learning | 2 hours (GLIP + Mentor)',
      'Workshops, experiments & projects',
      'Movement, ILG interests & downtime',
    ],
  },
]

interface ADayAtGenbrightSectionProps {
  onOpenModal?: (modalId: string) => void
}

/**
 * Sticky left editorial column + 3 school-photo cards (Pre-Primary, Primary, Middle School)
 * whose narrative rhythm text reveals smoothly on hover (or tap/focus).
 */
export function ADayAtGenbrightSection({ onOpenModal }: ADayAtGenbrightSectionProps) {
  const [openCardId, setOpenCardId] = useState<string | null>(null)

  return (
    <section
      className="gb-learn-section gb-aday-section"
      id="a-day-at-genbright"
      aria-labelledby="gb-aday-title"
    >
      <div className="gb-container">
        <div className="gb-aday-layout">
          <div className="gb-aday-sticky">
            <h2 id="gb-aday-title" className="gb-aday-title">
              A Day at <br />
              <span>GenBright</span>
            </h2>
            <p className="gb-aday-lead">
              A familiar rhythm helps children settle in, explore, and grow in independence across Pre-Primary, Primary, and Middle School.
            </p>

            <button
              type="button"
              className="gb-aday-cta"
              onClick={() => onOpenModal?.('campus-visit')}
            >
              <span>Experience a School Day</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className="gb-aday-cards">
            {SCHOOL_DAY_CARDS.map((card) => {
              const isOpen = openCardId === card.id
              return (
                <article
                  className={`gb-aday-card${isOpen ? ' is-open' : ''}`}
                  id={`aday-${card.id}`}
                  key={card.id}
                  tabIndex={0}
                  aria-labelledby={`aday-heading-${card.id}`}
                  onClick={() => setOpenCardId((prev) => (prev === card.id ? null : card.id))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setOpenCardId((prev) => (prev === card.id ? null : card.id))
                    }
                  }}
                >
                  <img
                    className="gb-aday-card__img"
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="gb-aday-card__bottom-bar">
                    <span className="gb-aday-card__pill">{card.pill}</span>
                    <h3 id={`aday-heading-${card.id}`} className="gb-aday-card__heading">
                      {card.stageName}
                    </h3>
                  </div>

                  <div className="gb-aday-card__hover-overlay">
                    <span className="gb-aday-card__pill">{card.pill}</span>
                    <h3 className="gb-aday-card__heading">{card.stageName}</h3>
                    <p className="gb-aday-card__copy">{card.description}</p>
                    <ul className="gb-aday-tags" aria-label={`${card.stageName} daily rhythm highlights`}>
                      {card.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
