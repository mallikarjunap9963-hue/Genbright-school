import './SportsEducationSection.css'

const SPORTS_GALLERY = [
  {
    src: '/images/scene-09-motion-football-hd.jpg',
    alt: 'Students playing football on the GenBright outdoor sports turf',
  },
  {
    src: '/images/handson-sports-court.jpg',
    alt: 'Students playing basketball on the GenBright outdoor court',
  },
  {
    src: '/images/scene-02-happy-swim-hd.jpg',
    alt: 'Young student swimming in the GenBright campus swimming pool',
  },
  {
    src: '/images/scene-06-cricket-nets-hd.jpg',
    alt: 'Students practising cricket and athletics on the GenBright grounds',
  },
] as const

const SPORTS_FEATURES = [
  {
    id: 'football',
    label: 'Football & Athletics',
    tone: 'teal',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="14" cy="4.5" r="2" />
        <path d="M7 11l3.5-2.5 3 2 3.5-1.5" />
        <path d="M11 11.5l-2 4.5-3.5 2" />
        <path d="M13 13l3 3.5-1 4.5" />
      </svg>
    ),
  },
] as const

interface SportsEducationSectionProps {
  showExploreButton?: boolean
}

/**
 * Sports & Physical Education showcase rendered with a 2x2 sports image grid
 * and centered GenBright crest badge on the left, paired with existing Sports
 * copy, facilities, and benefits on the right.
 */
export function SportsEducationSection({ showExploreButton = false }: SportsEducationSectionProps) {
  return (
    <section
      id="life-sports-education"
      className="gb-sports-edu-section"
      aria-labelledby="gb-sports-edu-title"
    >
      <div className="gb-container gb-sports-edu-container">
        <div className="gb-sports-edu__layout">
          {/* Left Column: 2x2 Sports Photo Grid + Centered Circular GenBright Crest */}
          <div className="gb-sports-edu__grid">
            <div className="gb-sports-edu__center-badge" aria-hidden="true">
              <img
                src="/images/genbright-badge-clear.png"
                alt=""
                className="gb-sports-edu__badge-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            {SPORTS_GALLERY.map((photo) => (
              <div key={photo.src} className="gb-sports-edu__tile">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>

          {/* Right Column: Existing Sports Content */}
          <div className="gb-sports-edu__content">
            <span className="gb-sports-edu__pill">Sports &amp; Physical Education</span>

            <h2 id="gb-sports-edu-title" className="gb-sports-edu__title">
              <span>PLAY. LEARN. </span>
              <span className="gb-sports-edu__title-gold">GROW.</span>
            </h2>

            <p className="gb-sports-edu__lead">
              We believe in the power of sports to build confidence, promote teamwork and create healthy habits for life. Our well-equipped facilities and expert coaches encourage every child to stay active, explore their talents and enjoy the spirit of play.
            </p>

            <div className="gb-sports-edu__features">
              {SPORTS_FEATURES.map((item) => (
                <div key={item.id} className="gb-sports-edu__feature">
                  <span className={`gb-sports-edu__feature-icon gb-sports-edu__tone--${item.tone}`}>
                    {item.icon}
                  </span>
                  <span className="gb-sports-edu__feature-text">{item.label}</span>
                </div>
              ))}
            </div>

            {showExploreButton && (
              <div className="gb-sports-edu__actions">
                <a href="/sports" className="gb-btn gb-btn--primary-gold">
                  Explore Sports
                </a>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  )
}
