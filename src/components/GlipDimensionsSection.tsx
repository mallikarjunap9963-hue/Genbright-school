import { useState } from 'react'
import './GlipDimensionsSection.css'

interface GlipDimensionItem {
  num: string
  id: 'assessments' | 'adaptive' | 'ilg' | 'experiential' | 'mentorship'
  title: string
  tagline: string
  description: string
  highlights: string[]
  photos: [
    { src: string; alt: string },
    { src: string; alt: string },
  ]
}

const GLIP_DIMENSIONS: GlipDimensionItem[] = [
  {
    num: '01',
    id: 'assessments',
    title: 'Intelligent Assessments',
    tagline: 'Understand before we teach.',
    description:
      'Diagnostic, formative, adaptive and experiential assessments help us identify individual strengths, misconceptions and learning readiness across subjects.',
    highlights: [
      'Diagnostic & Formative',
      'Adaptive Readiness',
      'Experiential Checks',
      'Subject Strengths',
    ],
    photos: [
      {
        src: '/images/scene-08-centre-assessment-hd.jpg',
        alt: 'Learners engaged in calm formative assessment at GenBright',
      },
      {
        src: '/images/assessment-flip-mentor-students.jpg',
        alt: 'A mentor reviewing student thinking and observations together',
      },
    ],
  },
  {
    num: '02',
    id: 'adaptive',
    title: 'Adaptive Learning',
    tagline: 'The learning adapts to the child.',
    description:
      'Personalised learning pathways allow children to revisit concepts, strengthen understanding or explore advanced topics.',
    highlights: [
      'Personalised Pathways',
      'Revisit Key Concepts',
      'Strengthen Foundations',
      'Advanced Exploration',
    ],
    photos: [
      {
        src: '/images/scene-08-centre-ai-hd.jpg',
        alt: 'Students using adaptive digital learning tools thoughtfully',
      },
      {
        src: '/images/lifeskills-smartboard-students.jpg',
        alt: 'Interactive classroom learning adapting to learner curiosity',
      },
    ],
  },
  {
    num: '03',
    id: 'ilg',
    title: 'Individual Learning Goals (ILG)',
    tagline: 'A roadmap unique to every learner.',
    description:
      'Every child works towards meaningful goals that evolve through observation and reflection.',
    highlights: [
      'Personal Roadmap',
      'Meaningful Next Steps',
      'Mentor Observation',
      'Ongoing Reflection',
    ],
    photos: [
      {
        src: '/images/scene-03-learner-reading-hd.jpg',
        alt: 'A student working independently toward an Individual Learning Goal',
      },
      {
        src: '/images/personal-progression-students.jpg',
        alt: 'Learners collaborating with a mentor on individual progress',
      },
    ],
  },
  {
    num: '04',
    id: 'experiential',
    title: 'Experiential & Experimental Learning',
    tagline: 'From knowing to doing.',
    description:
      'Knowledge moves beyond the classroom into labs, farms, studios and real-world projects.',
    highlights: [
      'Science & Discovery Labs',
      'Campus Farm Ecology',
      'Creative Studios',
      'Real-World Projects',
    ],
    photos: [
      {
        src: '/images/scene-09-motion-science-inquiry-hd.jpg',
        alt: 'Students running hands-on experiments during science inquiry',
      },
      {
        src: '/images/scene-08-centre-making-hd.jpg',
        alt: 'Learners building real prototypes in the GenBright makers studio',
      },
    ],
  },
  {
    num: '05',
    id: 'mentorship',
    title: 'Human Mentorship',
    tagline: 'Technology informs. Mentors understand.',
    description:
      'Learning intelligence supports our mentors in making informed decisions.',
    highlights: [
      'Human-First Guidance',
      'Informed Mentor Insight',
      'Personal Attention',
      'Thoughtful Support',
    ],
    photos: [
      {
        src: '/images/scene-13-educator-mentorship-hd.jpg',
        alt: 'A GenBright mentor guiding a student one-on-one',
      },
      {
        src: '/images/community-mentors-collaboration.jpg',
        alt: 'Mentors and learners sharing a collaborative conversation',
      },
    ],
  },
]

function DimensionIcon({ id }: { id: GlipDimensionItem['id'] }) {
  switch (id) {
    case 'assessments':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9.5 4.5a3 3 0 0 0-3 3v.5a2.5 2.5 0 0 0-2 2.45 2.5 2.5 0 0 0 1 2v.05a2.5 2.5 0 0 0 2.5 2.5h1.5V4.5Z" />
          <path d="M14.5 4.5a3 3 0 0 1 3 3v.5a2.5 2.5 0 0 1 2 2.45 2.5 2.5 0 0 1-1 2v.05a2.5 2.5 0 0 1-2.5 2.5h-1.5V4.5Z" />
          <path d="M9.5 15v2.5a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V15" />
          <path d="M9.5 9.5H7.8" />
          <path d="M16.2 9.5H14.5" />
        </svg>
      )
    case 'adaptive':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="5" width="16" height="11" rx="2" />
          <path d="M2.5 19h19" />
          <path d="M9 19l1-3" />
          <path d="M15 19l-1-3" />
        </svg>
      )
    case 'ilg':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
          <path d="M16.5 7.5 21 3" />
          <path d="M17 3h4v4" />
        </svg>
      )
    case 'experiential':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9.5 3h5" />
          <path d="M10.5 3v5.5L5.8 16.9A2.2 2.2 0 0 0 7.7 20h8.6a2.2 2.2 0 0 0 1.9-3.1L13.5 8.5V3" />
          <path d="M8 14.5h8" />
        </svg>
      )
    case 'mentorship':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9" cy="8.5" r="2.75" />
          <circle cx="15.5" cy="9" r="2.25" />
          <path d="M4.5 18.5a4.5 4.5 0 0 1 9 0" />
          <path d="M13.5 18.5a3.75 3.75 0 0 1 6 0" />
        </svg>
      )
  }
}

interface GlipDimensionsSectionProps {
  onOpenModal?: (modalId: string) => void
}

/**
 * Interactive "The five dimensions of GLIP" showcase featuring a left 2-column
 * dimension selector grid, center detail stage with wireframe backdrop, and
 * right stacked campus photo pair.
 */
export function GlipDimensionsSection({ onOpenModal }: GlipDimensionsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = GLIP_DIMENSIONS[activeIndex] ?? GLIP_DIMENSIONS[0]
  const nextIndex = (activeIndex + 1) % GLIP_DIMENSIONS.length
  const nextDimension = GLIP_DIMENSIONS[nextIndex]

  return (
    <section
      className="gb-learn-section gb-glip-section"
      id="glip-dimensions"
      aria-labelledby="gb-glip-title"
    >
      <div className="gb-container">
        <header className="gb-glip-header">
          <h2 id="gb-glip-title" className="gb-glip-title">
            The five dimensions of <span>GLIP</span>
          </h2>
        </header>

        <div className="gb-glip-stage">
          {/* LEFT: DIMENSION SELECTOR TILE GRID */}
          <div className="gb-glip-tiles" role="tablist" aria-label="Five dimensions of GLIP">
            {GLIP_DIMENSIONS.map((item, idx) => {
              const isSelected = idx === activeIndex
              const isWide = idx === GLIP_DIMENSIONS.length - 1
              return (
                <button
                  key={item.num}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`gb-glip-panel-${item.id}`}
                  id={`gb-glip-tab-${item.id}`}
                  className={`gb-glip-tile${isSelected ? ' is-active' : ''}${isWide ? ' is-wide' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="gb-glip-tile__icon" aria-hidden="true">
                    <DimensionIcon id={item.id} />
                  </span>
                  <span className="gb-glip-tile__label">{item.title}</span>
                </button>
              )
            })}
          </div>

          {/* CENTER: ACTIVE DIMENSION DETAIL PANEL */}
          <div
            className="gb-glip-detail"
            role="tabpanel"
            id={`gb-glip-panel-${active.id}`}
            aria-labelledby={`gb-glip-tab-${active.id}`}
          >
            <div className="gb-glip-detail__inner">
              <div className="gb-glip-tag">
                <span>
                  {active.num} · {active.title}
                </span>
              </div>

              <h3 className="gb-glip-detail__headline">{active.tagline}</h3>

              <p className="gb-glip-detail__copy">{active.description}</p>

              <ul className="gb-glip-highlights" aria-label={`${active.title} key highlights`}>
                {active.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="gb-glip-actions">
                <button
                  type="button"
                  className="gb-glip-btn-primary"
                  onClick={() => onOpenModal?.('campus-visit')}
                >
                  Experience GLIP
                </button>

                <button
                  type="button"
                  className="gb-glip-btn-next"
                  onClick={() => setActiveIndex(nextIndex)}
                >
                  <span className="gb-glip-btn-next__circle" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                    </svg>
                  </span>
                  <span>Next: {nextDimension.title}</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: STACKED CAMPUS PHOTO PAIR */}
          <div className="gb-glip-photos" aria-label={`${active.title} photos`}>
            {active.photos.map((photo) => (
              <figure className="gb-glip-photo-card" key={photo.src}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
