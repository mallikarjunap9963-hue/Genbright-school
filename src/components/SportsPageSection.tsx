const SPORTS_CARDS = [
  {
    id: 'football',
    label: 'Football & Athletics',
    tone: 'teal',
    src: '/images/scene-09-motion-football-hd.jpg',
    alt: 'Students playing football on the GenBright outdoor sports turf',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polygon points="12 7 15.8 9.8 14.3 14.3 9.7 14.3 8.2 9.8" />
        <line x1="12" y1="2" x2="12" y2="7" />
        <line x1="15.8" y1="9.8" x2="21.5" y2="8.9" />
        <line x1="14.3" y1="14.3" x2="17.9" y2="20" />
        <line x1="9.7" y1="14.3" x2="6.1" y2="20" />
        <line x1="8.2" y1="9.8" x2="2.5" y2="8.9" />
      </svg>
    ),
  },
  {
    id: 'basketball',
    label: 'Basketball & Indoor Games',
    tone: 'coral',
    src: '/images/handson-sports-court.jpg',
    alt: 'Students playing basketball on the GenBright outdoor court',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2.2 12h19.6" />
        <path d="M12 2.2v19.6" />
        <path d="M5.2 5.2a12 12 0 0 1 0 13.6" />
        <path d="M18.8 5.2a12 12 0 0 0 0 13.6" />
      </svg>
    ),
  },
  {
    id: 'swimming',
    label: 'Swimming Pool',
    tone: 'blue',
    src: '/images/scene-02-happy-swim-hd.jpg',
    alt: 'Young student swimming in the GenBright campus swimming pool',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="15.5" cy="7" r="2" />
        <path d="M6 12.5l4.2-2.8 4.1 2.1 2.7-1.6" />
        <path d="M2 17c1.4 0 1.4-1.2 2.8-1.2s1.4 1.2 2.8 1.2 1.4-1.2 2.8-1.2 1.4 1.2 2.8 1.2 1.4-1.2 2.8-1.2 1.4 1.2 2.8 1.2 1.4-1.2 2.8-1.2 1.4 1.2 2.4 1.2" />
      </svg>
    ),
  },
  {
    id: 'all-ages',
    label: 'Sports for All Ages',
    tone: 'amber',
    src: '/images/scene-06-cricket-nets-hd.jpg',
    alt: 'Students practising cricket and athletics on the GenBright grounds',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="14" cy="4.5" r="2" />
        <path d="M7 11l3.5-2.5 3 2 3.5-1.5" />
        <path d="M11 11.5l-2 4.5-3.5 2" />
        <path d="M13 13l3 3.5-1 4.5" />
      </svg>
    ),
  },
] as const

/**
 * Dedicated standalone Sports page layout using the exact verified
 * Sports & Physical Education content without altering LifePage's section.
 */
export function SportsPageSection() {
  return (
    <section
      id="life-sports-education"
      className="gb-sportsp-section"
      aria-labelledby="gb-sportsp-title"
    >
      <div className="gb-container">
        <div className="gb-sportsp-header">
          <div className="gb-sportsp-header__left">
            <span className="gb-sportsp-pill">Sports &amp; Physical Education</span>
            <h2 id="gb-sportsp-title" className="gb-sportsp-title">
              <span>PLAY. LEARN. </span>
              <span className="gb-sportsp-title__gold">GROW.</span>
            </h2>
          </div>

          <div className="gb-sportsp-header__right">
            <p className="gb-sportsp-lead">
              We believe in the power of sports to build confidence, promote teamwork and create healthy habits for life. Our well-equipped facilities and expert coaches encourage every child to stay active, explore their talents and enjoy the spirit of play.
            </p>
          </div>
        </div>

        <div className="gb-sportsp-grid">
          {SPORTS_CARDS.map((card) => (
            <article key={card.id} className="gb-sportsp-card">
              <img
                src={card.src}
                alt={card.alt}
                className="gb-sportsp-card__img"
                loading="lazy"
                decoding="async"
              />
              <div className="gb-sportsp-card__overlay">
                <span className={`gb-sportsp-card__icon gb-sportsp-tone--${card.tone}`}>
                  {card.icon}
                </span>
                <h3 className="gb-sportsp-card__label">{card.label}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
