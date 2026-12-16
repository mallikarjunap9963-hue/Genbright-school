import './ExperiencesSection.css'

const EXPERIENCE_CARDS = [
  {
    id: 'experi-science',
    title: 'EXPERI-SCIENCE',
    tone: 'teal',
    image: '/images/scene-03-learner-hands-on-hd.jpg',
    alt: 'GenBright students observing and experimenting with hands-on science materials',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3h6" />
        <path d="M10 3v6.2l-4.6 7.7A2 2 0 0 0 7.1 20h9.8a2 2 0 0 0 1.7-3.1L14 9.2V3" />
        <path d="M7.5 14.5h9" />
      </svg>
    ),
  },
  {
    id: 'magicmatics',
    title: 'MAGICMATICS',
    tone: 'amber',
    image: '/images/scene-02-happy-blocks-hd.jpg',
    alt: 'Children exploring mathematical patterns and problem solving with colourful blocks',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="7" y1="5" x2="7" y2="11" />
        <line x1="4" y1="8" x2="10" y2="8" />
        <line x1="14" y1="8" x2="20" y2="8" />
        <line x1="4.8" y1="14.8" x2="9.2" y2="19.2" />
        <line x1="9.2" y1="14.8" x2="4.8" y2="19.2" />
        <line x1="14" y1="17" x2="20" y2="17" />
        <circle cx="17" cy="14" r="0.6" fill="currentColor" />
        <circle cx="17" cy="20" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'tree-of-dreams',
    title: 'TREE OF DREAMS',
    tone: 'blue',
    image: '/images/gallery-motion-nature.jpg',
    alt: 'Students nurturing seedlings and learning amidst campus greenery',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22v-9" />
        <path d="M12 13c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6Z" />
        <path d="M12 13c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6Z" />
        <path d="M8 22h8" />
      </svg>
    ),
  },
  {
    id: 'grow-something',
    title: 'GROW SOMETHING',
    tone: 'coral',
    image: '/images/scene-06-outdoor-craft-hd.jpg',
    alt: 'Students collaborating and building creative eco-projects outdoors',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 14v-4" />
        <path d="M12 10c0-2.5 2-4.5 4.5-4.5 0 2.5-2 4.5-4.5 4.5Z" />
        <path d="M12 10c0-2.5-2-4.5-4.5-4.5 0 2.5 2 4.5 4.5 4.5Z" />
        <path d="M4 17.5h7.5l3-2.5h4.5a1.5 1.5 0 0 1 0 3l-5.5 2H5.5a1.5 1.5 0 0 1-1.5-1.5v-1Z" />
      </svg>
    ),
  },
] as const

interface ExperiencesSectionProps {
  showExploreButton?: boolean
}

/**
 * Experiences & Experiments showcase section styled in GenBright's navy,
 * royal blue, honey-gold palette and display/sans font system.
 */
export function ExperiencesSection({ showExploreButton = false }: ExperiencesSectionProps) {
  return (
    <section
      id="life-experiences"
      className="gb-exp-section"
      aria-labelledby="gb-exp-title"
    >
      <div className="gb-container gb-exp-container">
        {/* Top Row: Editorial Intro (Left) + Featured Inquiry Photo (Right) */}
        <div className="gb-exp__top">
          <div className="gb-exp__intro">
            <h2 id="gb-exp-title" className="gb-exp__title">
              <span className="gb-exp__title-dark">EXPERIENCES &amp;</span>
              <br />
              <span className="gb-exp__title-gold">EXPERIMENTS</span>
            </h2>

            <p className="gb-exp__lead">
              From asking why to trying it ourselves, children turn ideas into experiences — and experiences into understanding.
            </p>

            {showExploreButton && (
              <div className="gb-exp__actions">
                <a href="/experiences-and-experiments" className="gb-btn gb-btn--primary-gold">
                  Explore Experiences
                </a>
              </div>
            )}
          </div>

          <div className="gb-exp__hero-media">
            <img
              src="/images/scene-09-motion-science-inquiry-hd.jpg"
              alt="GenBright students and mentor conducting a science experiment together"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Bottom Row: 4 Experience Cards */}
        <div className="gb-exp__grid">
          {EXPERIENCE_CARDS.map((card) => (
            <article key={card.id} className="gb-exp-card">
              <div className="gb-exp-card__media">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="gb-exp-card__footer">
                <span className={`gb-exp-card__icon gb-exp-card__icon--${card.tone}`}>
                  {card.icon}
                </span>
                <div className="gb-exp-card__label-wrap">
                  <h3 className="gb-exp-card__title">{card.title}</h3>
                  <span className={`gb-exp-card__rule gb-exp-card__rule--${card.tone}`} aria-hidden="true" />
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
