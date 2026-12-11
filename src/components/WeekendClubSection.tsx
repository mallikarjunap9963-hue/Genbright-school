import { useState } from 'react'
import './WeekendClubSection.css'

interface WeekendClubSectionProps {
  onOpenModal: (modalId: string) => void
}

const WEEKEND_PLANS = [
  {
    num: '01',
    id: 'wc-move-sports',
    title: 'MOVE – SPORTS CLUB',
    sessions: '8 sessions / month',
    details: 'Choose 2 sports',
    price: '₹3,499',
    unit: '/month',
    tone: 'teal',
    image: '/images/scene-09-motion-football-hd.jpg',
    alt: 'Students playing football on the GenBright outdoor sports turf',
    featured: false,
  },
  {
    num: '02',
    id: 'wc-create-club',
    title: 'CREATE CLUB',
    sessions: '8 sessions / month',
    details: 'Choose 2 create club activities',
    price: '₹3,999',
    unit: '/month',
    tone: 'amber',
    image: '/images/scene-08-centre-art-hd.jpg',
    alt: 'Young learner painting and creating artwork at GenBright',
    featured: false,
  },
  {
    num: '03',
    id: 'wc-all-access',
    title: 'ALL-ACCESS',
    sessions: '12 sessions / month',
    details: 'Choose 2 sports + 1 create',
    price: '₹5,999',
    unit: '/month',
    tone: 'blue',
    image: '/images/scene-03-learner-pickleball-hd.jpg',
    alt: 'Student enjoying multi-sport weekend sessions at GenBright',
    featured: true,
  },
  {
    num: '04',
    id: 'wc-weekend-max',
    title: 'WEEKEND MAX',
    sessions: '16 sessions / month',
    details: 'Choose 2 sports + 2 create',
    price: '₹7,499',
    unit: '/month',
    tone: 'navy',
    image: '/images/scene-02-happy-swim-hd.jpg',
    alt: 'Learner swimming during Weekend Max sessions at GenBright',
    featured: false,
  },
  {
    num: '05',
    id: 'wc-max-plus',
    title: 'MAX PLUS',
    sessions: '16 sessions / month',
    details: 'Choose 4 create club activities',
    price: '₹8,499',
    unit: '/month',
    tone: 'coral',
    image: '/images/scene-08-centre-making-hd.jpg',
    alt: 'Students building robotics and hands-on STEAM projects at GenBright',
    featured: false,
  },
] as const

/**
 * Weekend Club overview with five image-led package cards.
 */
export function WeekendClubSection({ onOpenModal }: WeekendClubSectionProps) {
  const [activeId, setActiveId] = useState<string>(WEEKEND_PLANS[0].id)

  return (
    <section
      id="life-weekend-club"
      className="gb-wc-section"
      aria-labelledby="gb-wc-title"
    >
      <div className="gb-container gb-wc-container">
        <div className="gb-wc-layout">
          {/* WEEKEND CLUB INTRODUCTION & TIMINGS */}
          <aside className="gb-wc-sticky" aria-label="Weekend Club overview">
            <h2 id="gb-wc-title" className="gb-wc-title">
              <span>WEEKEND </span>
              <span className="gb-wc-title__gold">CLUB</span>
            </h2>

            <div className="gb-wc-lead-group">
              <p className="gb-wc-lead">
                A perfect blend of fun and learning beyond the classroom, welcoming children aged 3–15 to explore new passions at their own pace.
              </p>
              <p className="gb-wc-lead">
                From sports, swimming and athletics to creative arts, robotics and STEAM studios, every weekend builds confidence, teamwork and joy.
              </p>
            </div>

            {/* Session Timing Pills */}
            <div className="gb-wc-timings">
              <div className="gb-wc-timing-chip">
                <span className="gb-wc-timing-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
                <div>
                  <strong>Saturday Morning</strong>
                  <span>9:00 AM to 1:00 PM</span>
                </div>
              </div>

              <div className="gb-wc-timing-chip">
                <span className="gb-wc-timing-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
                <div>
                  <strong>Friday Evening</strong>
                  <span>4:00 PM to 7:00 PM</span>
                </div>
              </div>
            </div>

            <a
              className="gb-wc-download"
              href="/weekend-club-packages.pdf"
              download="GenBright-Weekend-Club-Packages.pdf"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
                <path d="M12 15V3" />
              </svg>
              <span>Download Weekend Club Flyer (PDF)</span>
            </a>
          </aside>

          {/* WEEKEND CLUB PACKAGE CARDS */}
          <div className="gb-wc-cards">
            {WEEKEND_PLANS.map((plan) => (
              <article
                key={plan.id}
                id={plan.id}
                className={`gb-wc-card${activeId === plan.id ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveId(plan.id)}
              >
                <div className="gb-wc-card__body">
                  <span className="gb-wc-card__num">{plan.num}</span>

                  <div className="gb-wc-card__bottom">
                    <div className="gb-wc-card__heading-wrap">
                      <h3 className="gb-wc-card__title">
                        {plan.title}
                        {plan.featured && (
                          <span className="gb-wc-card__star" aria-label="Popular package" title="Popular package">
                            ★
                          </span>
                        )}
                      </h3>
                      <p className="gb-wc-card__meta">
                        <strong>{plan.sessions}</strong> · {plan.details}
                      </p>
                    </div>

                    <div className="gb-wc-card__footer">
                      <div className="gb-wc-price-pill">
                        <span>{plan.price}</span>
                        <small>{plan.unit}</small>
                      </div>

                      <button
                        type="button"
                        className="gb-wc-enroll-link"
                        onClick={() => onOpenModal('weekend-club')}
                      >
                        <span>Register</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M7 17 17 7" />
                          <path d="M7 7h10v10" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="gb-wc-card__media">
                  <img
                    src={plan.image}
                    alt={plan.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
