import type { FormEvent } from 'react'
import { EXPLORE_PAGES, schoolEmail } from '../data/explorePages'
import { BRAND_INFO, EXPLORE_NAV_ITEMS, type ExplorePath } from '../data/storyScenes'
import './ExplorePage.css'

const primaryButton = 'gb-btn gb-btn--primary-gold gb-hero-first-btn'
const secondaryButton = 'gb-btn gb-btn--outline-light gb-hero-second-btn'

interface WeekendPackageCard {
  id: string
  name: string
  sessions: string
  activities: string
  fee: string
  theme: 'green' | 'peach' | 'blue' | 'purple' | 'gold'
  icon: 'sports' | 'palette' | 'trophy' | 'calendar' | 'crown'
}

const weekendPackageCards: WeekendPackageCard[] = [
  {
    id: 'sports-club',
    name: 'Move – Sports Club',
    sessions: '8',
    activities: '2 sports',
    fee: '₹3,499',
    theme: 'green',
    icon: 'sports',
  },
  {
    id: 'create-club',
    name: 'Create Club',
    sessions: '8',
    activities: '2 creative activities',
    fee: '₹3,999',
    theme: 'peach',
    icon: 'palette',
  },
  {
    id: 'all-access',
    name: 'All-Access',
    sessions: '12',
    activities: '2 sports + 1 creative',
    fee: '₹5,999',
    theme: 'blue',
    icon: 'trophy',
  },
  {
    id: 'weekend-max',
    name: 'Weekend Max',
    sessions: '16',
    activities: '2 sports + 2 creative',
    fee: '₹7,499',
    theme: 'purple',
    icon: 'calendar',
  },
  {
    id: 'max-plus',
    name: 'Max Plus',
    sessions: '16',
    activities: '4 creative activities',
    fee: '₹8,499',
    theme: 'gold',
    icon: 'crown',
  },
]

function WeekendTimetable() {
  return (
    <>
      <section className="gb-weekend-pricing-section" id="weekend-packages" aria-labelledby="weekend-packages-title">
        <div className="gb-container gb-weekend-pricing-container">
          {/* Package section heading */}
          <div className="gb-weekend-section-header">
            <h2 id="weekend-packages-title" className="gb-weekend-section-title">
              <span className="gb-explore-page__title-base">Choose a Monthly</span>{' '}
              <span className="gb-explore-page__title-accent">Package</span>
            </h2>
          </div>

          {/* Pricing Table / Pill Cards List */}
          <div className="gb-weekend-table-scroll">
            <div className="gb-weekend-pricing-table" role="table" aria-label="Weekend Club monthly packages">
              {/* Table Header Pill */}
              <div className="gb-weekend-table-header" role="row">
                <div className="gb-weekend-th gb-weekend-th--pkg" role="columnheader">
                  <svg className="gb-weekend-th-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                  <span>Package</span>
                </div>
                <div className="gb-weekend-th gb-weekend-th--sessions" role="columnheader">
                  <svg className="gb-weekend-th-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                    <circle cx="8" cy="14" r="1" fill="currentColor" />
                    <circle cx="12" cy="14" r="1" fill="currentColor" />
                    <circle cx="16" cy="14" r="1" fill="currentColor" />
                    <circle cx="8" cy="18" r="1" fill="currentColor" />
                    <circle cx="12" cy="18" r="1" fill="currentColor" />
                  </svg>
                  <span>Sessions per month</span>
                </div>
                <div className="gb-weekend-th gb-weekend-th--activities" role="columnheader">
                  <svg className="gb-weekend-th-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <span>Activities</span>
                </div>
                <div className="gb-weekend-th gb-weekend-th--fee" role="columnheader">
                  <svg className="gb-weekend-th-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <line x1="7" y1="7" x2="7.01" y2="7" />
                  </svg>
                  <span>Monthly fee</span>
                </div>
              </div>

              {/* Data Rows */}
              <div className="gb-weekend-table-body" role="rowgroup">
                {weekendPackageCards.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`gb-weekend-row gb-weekend-row--${pkg.theme}`}
                    role="row"
                  >
                    <div className="gb-weekend-td gb-weekend-td--pkg" role="cell">
                      <div className={`gb-weekend-icon-badge gb-weekend-icon-badge--${pkg.theme}`}>
                        {pkg.icon === 'sports' && (
                          <svg width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                            <circle cx="20" cy="20" r="18" stroke="#163e23" strokeWidth="2.5" />
                            <polygon points="20 12 24.5 15.2 22.8 20.4 17.2 20.4 15.5 15.2" fill="#163e23" />
                            <line x1="20" y1="12" x2="20" y2="6.5" stroke="#163e23" strokeWidth="2" />
                            <line x1="24.5" y1="15.2" x2="29.5" y2="12.5" stroke="#163e23" strokeWidth="2" />
                            <line x1="22.8" y1="20.4" x2="26" y2="25.5" stroke="#163e23" strokeWidth="2" />
                            <line x1="17.2" y1="20.4" x2="14" y2="25.5" stroke="#163e23" strokeWidth="2" />
                            <line x1="15.5" y1="15.2" x2="10.5" y2="12.5" stroke="#163e23" strokeWidth="2" />
                          </svg>
                        )}
                        {pkg.icon === 'palette' && (
                          <svg width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                            <path d="M20 9C13.4 9 8 14.4 8 21c0 5 4.5 9 10 9 1.5 0 2.5-1 2.5-2.2 0-.6-.2-1.1-.6-1.6-.4-.5-.6-1-.6-1.7 0-1.4 1.1-2.5 2.5-2.5H23c4.4 0 8-3.6 8-8 0-6.6-5.4-12-11-12z" fill="#d97736" />
                            <circle cx="13.5" cy="19.5" r="1.5" fill="#ffffff" />
                            <circle cx="17.5" cy="14.5" r="1.5" fill="#fbd14b" />
                            <circle cx="23.5" cy="14.5" r="1.5" fill="#38a3a5" />
                            <circle cx="26.5" cy="19.5" r="1.5" fill="#e76f51" />
                            <path d="M29 27L22 20" stroke="#794628" strokeWidth="2.2" strokeLinecap="round" />
                          </svg>
                        )}
                        {pkg.icon === 'trophy' && (
                          <svg width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                            <path d="M14 12h12v7c0 3.3-2.7 6-6 6s-6-2.7-6-6v-7z" fill="#2b82b8" stroke="#1a5f8a" strokeWidth="1.6" />
                            <path d="M14 14H10c-1.1 0-2 .9-2 2v1c0 2.2 1.8 4 4 4h2" stroke="#1a5f8a" strokeWidth="1.8" />
                            <path d="M26 14h4c1.1 0 2 .9 2 2v1c0 2.2-1.8 4-4 4h-2" stroke="#1a5f8a" strokeWidth="1.8" />
                            <path d="M20 25v5m-5 0h10" stroke="#1a5f8a" strokeWidth="2.2" strokeLinecap="round" />
                            <circle cx="20" cy="17" r="2.2" fill="#FFC548" />
                          </svg>
                        )}
                        {pkg.icon === 'calendar' && (
                          <svg width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                            <rect x="11" y="11" width="18" height="18" rx="3.5" fill="#7844b8" stroke="#5b2f91" strokeWidth="1.4" />
                            <rect x="11" y="11" width="18" height="5" rx="1.5" fill="#5b2f91" />
                            <circle cx="15" cy="9" r="1.2" fill="#5b2f91" />
                            <circle cx="25" cy="9" r="1.2" fill="#5b2f91" />
                            <polygon points="20 18 21.2 21 24.5 21.2 22 23.3 22.8 26.5 20 24.8 17.2 26.5 18 23.3 15.5 21.2 18.8 21" fill="#FFC548" />
                          </svg>
                        )}
                        {pkg.icon === 'crown' && (
                          <svg width="24" height="24" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                            <path d="M11 25L13 15L17.5 20L20 13L22.5 20L27 15L29 25H11Z" fill="#d49a18" stroke="#996e0f" strokeWidth="1.5" />
                            <circle cx="13" cy="14" r="1.5" fill="#c0392b" />
                            <circle cx="20" cy="12" r="1.5" fill="#2980b9" />
                            <circle cx="27" cy="14" r="1.5" fill="#27ae60" />
                            <rect x="11" y="25" width="18" height="2.5" rx="1.2" fill="#996e0f" />
                          </svg>
                        )}
                      </div>
                      <span className="gb-weekend-pkg-name">{pkg.name}</span>
                    </div>

                    <div className="gb-weekend-td gb-weekend-td--sessions" role="cell">
                      <span className={`gb-weekend-pill-badge gb-weekend-pill-badge--${pkg.theme}`}>
                        {pkg.sessions}
                      </span>
                    </div>

                    <div className="gb-weekend-td gb-weekend-td--activities" role="cell">
                      <span className="gb-weekend-pkg-activities">{pkg.activities}</span>
                    </div>

                    <div className="gb-weekend-td gb-weekend-td--fee" role="cell">
                      <span className={`gb-weekend-fee-badge gb-weekend-fee-badge--${pkg.theme}`}>
                        {pkg.fee}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </section>
      <section aria-labelledby="weekend-times">
        <div className="gb-container">
          <div className="gb-weekend-section-header">
            <h2 id="weekend-times" className="gb-weekend-section-title">
              <span className="gb-explore-page__title-base">When can my child</span>{' '}
              <span className="gb-explore-page__title-accent">attend?</span>
            </h2>
          </div>
          <dl className="gb-explore-page__grid">
            <div className="gb-explore-page__card"><dt>Saturday morning</dt><dd>9:00 AM–1:00 PM</dd></div>
            <div className="gb-explore-page__card"><dt>Saturday evening</dt><dd>4:00 PM–7:00 PM</dd></div>
            <div className="gb-explore-page__card"><dt>Sunday morning</dt><dd>8:00 AM–11:00 AM</dd></div>
          </dl>
          <p>Confirm activity availability and timings when enrolling.</p>
        </div>
      </section>

      {/* ===================================================================
          WEEKEND CLUB: A WEEKEND OF DISCOVERY (OUTCOME BANNER ABOVE FOOTER)
          =================================================================== */}
      <section className="gb-weekend-outcome-section" id="weekend-discovery" aria-label="A weekend of discovery">
        {/* Background Image with Opacity & Deep Blue Overlay */}
        <img
          src="/images/growth-memories-pavilion.jpg"
          alt="Growth and discovery at GenBright campus pavilion"
          className="gb-weekend-outcome-bg"
          loading="lazy"
          decoding="async"
        />
        <div className="gb-weekend-outcome-overlay" aria-hidden="true" />

        <div className="gb-container gb-weekend-outcome-container">
          {/* Header Title: A WEEKEND OF DISCOVERY */}
          <div className="gb-weekend-section-header">
            <h2 className="gb-weekend-section-title gb-weekend-section-title--light">
              <span className="gb-explore-page__title-white">A Weekend of</span>{' '}
              <span className="gb-explore-page__title-accent">Discovery</span>
            </h2>
          </div>

          {/* Prose Content */}
          <div className="gb-weekend-outcome-content">
            <p className="gb-weekend-outcome-prose">
              A child may begin with a sport and discover teamwork. Pottery may teach patience; robotics may inspire experimentation; dance may help confidence take shape. Each experience can become the beginning of a lifelong interest.
            </p>

            {/* Nav Actions Row: EXPLORE / [ Explore Activities ] ( Register Interest ) ( Contact Weekend Club ) */}
            <nav className="gb-weekend-outcome-actions" aria-label="Explore Weekend Club">
              <span className="gb-weekend-outcome-actions-label">
                EXPLORE <span className="gb-weekend-outcome-slash">/</span>
              </span>
              <a className="gb-weekend-outcome-action gb-weekend-outcome-action--primary" href="#weekend-packages">
                Explore Activities
              </a>
              <a className="gb-weekend-outcome-action" href={schoolEmail('Weekend Club registration of interest')}>
                Register Interest
              </a>
              <a className="gb-weekend-outcome-action" href={schoolEmail('Weekend Club enquiry')}>
                Contact Weekend Club
              </a>
            </nav>

            {/* Brand Vision Signoff */}
            <p className="gb-weekend-outcome-vision">
              <span className="gb-outcome-vision__part">
                <span className="gb-outcome-vision__white">A WORLD OF</span>{' '}
                <span className="gb-outcome-vision__gold">LEARNING.</span>
              </span>{' '}
              <span className="gb-outcome-vision__part">
                <span className="gb-outcome-vision__white">A CHILDHOOD OF</span>{' '}
                <span className="gb-outcome-vision__cyan">POSSIBILITIES.</span>
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

function NewsSections() {
  return (
    <>
      {/* ===================================================================
          NEWS PAGE: BRIGHT TIMES SHOWCASE SECTION
          =================================================================== */}
      <section className="gb-bt-section" id="bright-times" aria-label="Bright Times">
        <div className="gb-container gb-bt-container">
          {/* Header Title & Copy */}
          <div className="gb-bt-header">
            <h2 className="gb-bt-title">
              <span className="gb-bt-title-base">Bright</span>{' '}
              <span className="gb-bt-title-accent">Times</span>
            </h2>
            <p className="gb-bt-copy">
              Explore school stories, student work, events, achievements and publications. Our archives preserve meaningful moments so that families can revisit the journey.
            </p>
          </div>

          {/* Action Bar: EXPLORE / Latest News • Events Calendar • Bright Times • Archives */}
          <nav className="gb-bt-buttons" aria-label="Explore Bright Times">
            <span className="gb-bt-explore-label">
              EXPLORE <span className="gb-bt-explore-slash">/</span>
            </span>

            <a className="gb-bt-btn gb-bt-btn--gold" href="/stories">
              <span className="gb-bt-btn-text">Latest News</span>
              <span className="gb-bt-btn-circle gb-bt-btn-circle--white" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#132C20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </a>

            <a className="gb-bt-btn gb-bt-btn--outline" href={schoolEmail('Upcoming events at GenBright')}>
              <span className="gb-bt-btn-text">Events Calendar</span>
              <span className="gb-bt-btn-circle gb-bt-btn-circle--gold" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#132C20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </a>

            <a className="gb-bt-btn gb-bt-btn--outline" href={schoolEmail('Request a Bright Times edition')}>
              <span className="gb-bt-btn-text">Bright Times</span>
              <span className="gb-bt-btn-circle gb-bt-btn-circle--gold" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#132C20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </a>

            <a className="gb-bt-btn gb-bt-btn--outline" href={schoolEmail('GenBright archives enquiry')}>
              <span className="gb-bt-btn-text">Archives</span>
              <span className="gb-bt-btn-circle gb-bt-btn-circle--gold" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#132C20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </a>
          </nav>

          {/* 4 Photo Cards Grid */}
          <div className="gb-bt-cards-grid">
            <a className="gb-bt-card" href="/stories">
              <img
                src="/images/scene-03-learner-guitar-hd.jpg"
                alt="Latest News from GenBright World School"
                className="gb-bt-card-img"
                loading="lazy"
              />
              <div className="gb-bt-card-overlay" aria-hidden="true" />
              <div className="gb-bt-card-content">
                <h3 className="gb-bt-card-label">Latest News</h3>
              </div>
            </a>

            <a className="gb-bt-card" href={schoolEmail('Upcoming events at GenBright')}>
              <img
                src="/images/scene-03-learner-pickleball-hd.jpg"
                alt="GenBright Events Calendar"
                className="gb-bt-card-img"
                loading="lazy"
              />
              <div className="gb-bt-card-overlay" aria-hidden="true" />
              <div className="gb-bt-card-content">
                <h3 className="gb-bt-card-label">Events Calendar</h3>
              </div>
            </a>

            <a className="gb-bt-card" href={schoolEmail('Request a Bright Times edition')}>
              <img
                src="/images/scene-03-learner-reading-hd.jpg"
                alt="Bright Times school publication"
                className="gb-bt-card-img"
                loading="lazy"
              />
              <div className="gb-bt-card-overlay" aria-hidden="true" />
              <div className="gb-bt-card-content">
                <h3 className="gb-bt-card-label">Bright Times</h3>
              </div>
            </a>

            <a className="gb-bt-card" href={schoolEmail('GenBright archives enquiry')}>
              <img
                src="/images/scene-03-learner-hands-on-hd.jpg"
                alt="GenBright school archives"
                className="gb-bt-card-img"
                loading="lazy"
              />
              <div className="gb-bt-card-overlay" aria-hidden="true" />
              <div className="gb-bt-card-content">
                <h3 className="gb-bt-card-label">Archives</h3>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

interface CampusSpaceItem {
  number: string
  title: string
  lead?: string
  copy: string
  photo: string
  alt: string
}

const campusSpaceItems: CampusSpaceItem[] = [
  {
    number: '03',
    title: 'Thirteen ways to discover the world',
    copy: 'The 13 Learning Centres are an integrated educational framework. Some are physical environments; others are programmes, relationships and experiences.',
    photo: 'scene-04-whole-child-inquiry-hd.jpg',
    alt: 'GenBright students collaborating around a globe during classroom inquiry',
  },
  {
    number: '04',
    title: 'The Farm — nature as a teacher',
    lead: 'Some of life’s most meaningful lessons begin with a handful of soil.',
    copy: 'A seed needs time, care and patience. At Farm Eco-Habitat, children explore plants, soil, water, food systems and environmental relationships through observation and practical experiences. A garden can inspire scientific questions and help children discover that growth is gradual.',
    photo: 'scene-14-archives-nature-pavilion-hd.jpg',
    alt: 'GenBright campus nature pavilion surrounded by greenery',
  },
  {
    number: '05',
    title: 'The Makers Space — from idea to invention',
    lead: 'What if we tried it another way?',
    copy: 'A child sketches an idea, builds it, tests it and changes something. Frame encourages designing, experimenting, investigating materials and solving practical problems. Making connects mathematics, science, creativity and reasoning. Sometimes the most important result is a child who has learned to persist.',
    photo: 'scene-08-centre-making-hd.jpg',
    alt: 'GenBright students building and experimenting in the Makers Space',
  },
  {
    number: '06',
    title: 'Learning studios — thinking together',
    lead: 'A classroom should invite a child into learning.',
    copy: 'A place to read closely, discuss an idea, solve a problem, work independently and collaborate. Our learning studios support Cambridge International academic foundations alongside inquiry and hands-on exploration. Children benefit from focused teaching, independent practice, conversation and reflection.',
    photo: 'scene-09-motion-classroom-hd.jpg',
    alt: 'Students thinking and learning together in a GenBright learning studio',
  },
  {
    number: '07',
    title: 'Sports and movement — freedom to grow',
    lead: 'Growing stronger is about more than winning.',
    copy: 'The first time you catch a ball. The courage to enter a game. The patience to practise. Through Fit, movement and sports help children develop coordination, teamwork, resilience and healthy habits. We want children to enjoy being active and discover their own possibilities.',
    photo: 'scene-08-centre-sports-hd.jpg',
    alt: 'GenBright students enjoying outdoor sports and movement',
  },
  {
    number: '08',
    title: 'Creative spaces — expression finds a home',
    lead: 'Not every important thought begins with words.',
    copy: 'Some ideas begin with colour, movement, rhythm or clay. Flow helps children explore materials, techniques, emotions and perspectives. We want children to develop confidence in their own ideas and appreciate different ways of expressing themselves. Creativity belongs to every child.',
    photo: 'scene-08-centre-art-hd.jpg',
    alt: 'GenBright students expressing creativity in the art studio',
  },
  {
    number: '09',
    title: 'Technology and tomorrow’s world',
    lead: 'Help children think wisely about tomorrow’s tools.',
    copy: 'Children need more than familiarity with digital tools: they need to question what those tools produce, recognise limitations and make responsible choices. Form AI in Learning introduces age-appropriate digital experiences, critical thinking and thoughtful engagement with emerging technology.',
    photo: 'scene-08-centre-ai-hd.jpg',
    alt: 'GenBright students exploring digital tools and technology thoughtfully',
  },
  {
    number: '10',
    title: 'Places to pause — stillness matters',
    lead: 'Growing minds need moments of stillness.',
    copy: 'Not every moment of a school day needs to be busy. Children also need time to reflect, read quietly, notice their feelings and regain calm. Pause is one of GenBright’s four pillars, alongside Think, Feel and Move. Balance means recognising both energy and quiet.',
    photo: 'scene-08-centre-wellbeing-hd.jpg',
    alt: 'Calm reflective wellbeing moment at GenBright campus',
  },
  {
    number: '12',
    title: 'Beyond the campus gates',
    lead: 'The world outside school has lessons of its own.',
    copy: 'A historical monument, working farm, science institution or community organisation can help children see learning in a different light. Field experiences connect classroom understanding with the wider world through observation, questions and reflection.',
    photo: 'scene-06-circle-assembly-hd.jpg',
    alt: 'Children and educators gathered outdoors for experiential learning',
  },
  {
    number: '13',
    title: 'Come experience GenBright',
    lead: 'A photograph can show a space. A visit helps you feel it.',
    copy: 'Walk through our campus, explore the learning studios and farm, see where children create and move, and meet our educators. Bring your questions and imagine your child discovering something new here. Seven acres. A world of possibilities.',
    photo: 'scene-10-campus-entrance-hd.jpg',
    alt: 'GenBright World School seven-acre campus entrance in Mokila',
  },
]

function CampusHighlights() {
  return (
    <section className="gb-campus-showcase" id="campus-experiences" aria-label="The campus at a glance">
      <div className="gb-container gb-campus-showcase__container">
        {/* Top Featured Wide Card: The campus at a glance */}
        <article className="gb-campus-featured-card">
          <div className="gb-campus-featured-card__media">
            <img
              src="/images/scene-10-school-facade-hd.jpg"
              alt="GenBright World School campus facade"
              loading="lazy"
            />
          </div>
          <div className="gb-campus-featured-card__body">
            <span className="gb-campus-badge" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFC548" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m3 10 9-7 9 7v11H3z" />
                <path d="M9 21v-7h6v7" />
              </svg>
            </span>
            <h2 className="gb-campus-featured-card__title">
              <span className="gb-campus-title-base">The campus</span>{' '}
              <span className="gb-campus-title-accent">at a glance</span>
            </h2>
            <p className="gb-campus-card__lead">One campus. Many ways to learn.</p>
            <p className="gb-campus-card__copy">
              Some children understand by listening. Others by observing, making, moving or reflecting. Our campus is conceived to support this diversity through academic studios, creative environments, outdoor spaces, sports and nature-based experiences. A child’s world should never feel limited to a desk.
            </p>
          </div>
        </article>

        {/* 2-Column Split Grid for Items 03–13 */}
        <div className="gb-campus-grid">
          {campusSpaceItems.map((item) => (
            <article className="gb-campus-item-card" key={item.number}>
              <div className="gb-campus-item-card__body">
                <span className="gb-campus-badge" aria-hidden="true">
                  {item.number}
                </span>
                <h3 className="gb-campus-item-card__title">{item.title}</h3>
                {item.lead && <p className="gb-campus-card__lead">{item.lead}</p>}
                <p className="gb-campus-card__copy">{item.copy}</p>
              </div>
              <div className="gb-campus-item-card__media">
                <img src={`/images/${item.photo}`} alt={item.alt} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function VisitEnquiry() {
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BRAND_INFO.schoolName} ${BRAND_INFO.address}`)}`

  const draftVisitEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const body = [
      'Hello GenBright, I would like to request a campus visit.',
      '',
      `Parent or guardian: ${fields.get('name')}`,
      `Preferred contact: ${fields.get('contact')}`,
      `Child’s age or grade of interest: ${fields.get('grade')}`,
      `Preferred visit date: ${fields.get('date') || 'Flexible'}`,
    ].join('\r\n')
    window.location.href = schoolEmail('Campus visit enquiry', body)
  }

  return (
    <section id="visit-enquiry" aria-labelledby="visit-title">
      <div className="gb-container gb-explore-page__split">
        <div className="gb-explore-page__card gb-contact-form-card">
          <div className="gb-contact-form-card__header">
            <span className="gb-contact-form-card__header-icon" aria-hidden="true">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <circle cx="8" cy="14" r="1" fill="currentColor" />
                <circle cx="12" cy="14" r="1" fill="currentColor" />
                <circle cx="16" cy="14" r="1" fill="currentColor" />
                <circle cx="8" cy="18" r="1" fill="currentColor" />
                <circle cx="12" cy="18" r="1" fill="currentColor" />
              </svg>
            </span>
            <div className="gb-contact-form-card__header-text">
              <h2 id="visit-title" className="gb-contact-form-card__title">
                <span className="gb-contact-form-card__title-base">Plan your</span>{' '}
                <span className="gb-contact-form-card__title-accent">visit</span>
              </h2>
              <p className="gb-contact-form-card__subtitle">
                Tell us a few details and our admissions team will guide you.
              </p>
            </div>
          </div>

          <form className="gb-contact-form-card__form" onSubmit={draftVisitEmail}>
            <div className="gb-contact-form-card__field">
              <span className="gb-contact-form-card__field-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <label className="gb-contact-form-card__label">
                <span>Parent or guardian name <strong className="gb-contact-form-card__req">*</strong></span>
                <input name="name" autoComplete="name" placeholder="Enter your name" required />
              </label>
            </div>

            <div className="gb-contact-form-card__field">
              <span className="gb-contact-form-card__field-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <label className="gb-contact-form-card__label">
                <span>Preferred email or phone <strong className="gb-contact-form-card__req">*</strong></span>
                <input name="contact" placeholder="Enter email or phone number" required />
              </label>
            </div>

            <div className="gb-contact-form-card__field">
              <span className="gb-contact-form-card__field-icon gb-contact-form-card__field-icon--green" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <label className="gb-contact-form-card__label">
                <span>Child’s age or grade of interest <strong className="gb-contact-form-card__req">*</strong></span>
                <input name="grade" placeholder="e.g., 4 years / Pre-K" required />
              </label>
            </div>

            <div className="gb-contact-form-card__field">
              <span className="gb-contact-form-card__field-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </span>
              <label className="gb-contact-form-card__label">
                <span>Preferred visit date (optional)</span>
                <input name="date" type="date" />
              </label>
            </div>

            <div className="gb-contact-form-card__submit-wrap">
              <button type="submit" className="gb-contact-form-card__submit">
                <span>Book a Campus Visit</span>
                <span className="gb-contact-form-card__submit-circle" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </button>
            </div>
          </form>
        </div>
        <address className="gb-explore-page__card gb-contact-campus-card">
          <div className="gb-contact-campus-card__media">
            <img
              src="/images/scene-10-campus-entrance-hd.jpg"
              alt="Street view of the GenBright campus entrance"
              loading="lazy"
            />
          </div>

          <div className="gb-contact-campus-card__details">
            <div className="gb-contact-campus-card__row">
              <span className="gb-contact-campus-card__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div className="gb-contact-campus-card__text">
                <strong className="gb-contact-campus-card__name">{BRAND_INFO.schoolName}</strong>
                <span className="gb-contact-campus-card__address">{BRAND_INFO.address}</span>
              </div>
            </div>

            <div className="gb-contact-campus-card__row">
              <span className="gb-contact-campus-card__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <a className="gb-contact-campus-card__info-link" href={`mailto:${BRAND_INFO.email}`}>
                {BRAND_INFO.email}
              </a>
            </div>

            <div className="gb-contact-campus-card__row">
              <span className="gb-contact-campus-card__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </span>
              <a
                className="gb-contact-campus-card__info-link"
                href="https://www.genbright.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.genbright.in
              </a>
            </div>
          </div>

          <hr className="gb-contact-campus-card__divider" />

          <div className="gb-contact-campus-card__actions">
            <a
              className="gb-contact-campus-card__btn gb-contact-campus-card__btn--primary"
              href={schoolEmail('GenBright admissions enquiry')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>Begin an Enquiry</span>
            </a>

            <a
              className="gb-contact-campus-card__btn gb-contact-campus-card__btn--outline"
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Get Directions</span>
            </a>
          </div>
        </address>
      </div>
    </section>
  )
}

const topicSections = {
  '/campus': 'campus-experiences',
  '/weekend-club': 'weekend-activities',
  '/little-circle': 'partnerships',
  '/careers': 'career-opportunities',
}

export function ExplorePage({ path }: { path: ExplorePath }) {
  const page = EXPLORE_PAGES[path]
  const label = EXPLORE_NAV_ITEMS.find(({ href }) => href === path)?.label
  const isCampus = path === '/campus'
  const isWeekend = path === '/weekend-club'
  const isLittleCircle = path === '/little-circle'
  const isCareers = path === '/careers'
  return (
    <main className={`gb-explore-page${isWeekend ? ' gb-explore-page--weekend' : ''}${isLittleCircle ? ' gb-explore-page--little-circle' : ''}${isCareers ? ' gb-explore-page--careers' : ''}`}>
      <section className={`gb-disc-hero__banner gb-explore-page__hero${isCampus ? ' gb-explore-page__hero--campus' : ''}`} aria-labelledby="explore-page-title">
        <div className="gb-container gb-disc-hero__container">
          <div className="gb-disc-hero__content">
            <p className="gb-explore-page__eyebrow">
              <span className="gb-disc-hero__kicker-pill">{label}</span>
            </p>
            <h1 className="gb-disc-hero__title" id="explore-page-title">
              <span className="gb-disc-hero__title-line1">{page.title}</span>{' '}
              <span className="gb-disc-hero__title-accent">{page.accent}</span>
            </h1>
            <p className="gb-disc-hero__text">{page.intro}</p>
            {!isCampus && !isWeekend && path !== '/news' && !isLittleCircle && !isCareers && path !== '/contact' && (
              <div className="gb-explore-page__actions gb-cta-group gb-feature-ctas gb-hero-overlay__ctas">
                <a className={primaryButton} href={page.primary.href}>{page.primary.label}</a>
                <a className={secondaryButton} href={page.secondary.href}>{page.secondary.label}</a>
              </div>
            )}
          </div>
        </div>
        <img className="gb-explore-page__hero-photo" src={`/images/${page.photo.src}`} alt={page.photo.alt} fetchPriority="high" />
      </section>

      {path !== '/news' && path !== '/contact' && !isCampus && (
        <section
          className={
            isCampus
              ? 'gb-explore-page__campus-topics'
              : isWeekend
                ? 'gb-weekend-clubs-section'
                : isLittleCircle
                  ? 'gb-lc-partners-section'
                  : isCareers
                    ? 'gb-careers-showcase'
                    : undefined
          }
          aria-labelledby={topicSections[path]}
        >
          <div className="gb-container">
            {isWeekend ? (
              <div className="gb-weekend-section-header">
                <h2 id={topicSections[path]} className="gb-weekend-section-title">
                  <span className="gb-explore-page__title-base">Find Something They’ll Look</span>{' '}
                  <span className="gb-explore-page__title-accent">Forward To</span>
                </h2>
              </div>
            ) : !isLittleCircle && !isCareers ? (
              <h2 id={topicSections[path]}>{page.sectionTitle}</h2>
            ) : null}

            {isWeekend ? (
              <div className="gb-weekend-cards-grid">
                {/* Card 1: MOVE – SPORTS CLUB */}
                <article className="gb-weekend-card">
                  <div className="gb-weekend-card__body">
                    <div className="gb-weekend-card__kicker">
                      <span>MOVE – SPORTS CLUB</span>
                    </div>
                    <h3 className="gb-weekend-card__title">Build Skills for Active Living</h3>
                    <p className="gb-weekend-card__copy">
                      From ball games to basic athletic skills, swimming and movement play, children build strength, confidence and teamwork.
                    </p>
                    <a className="gb-weekend-card__cta" href="#weekend-packages">
                      Explore Sports Club <span aria-hidden="true">&rsaquo;</span>
                    </a>
                  </div>
                  <div className="gb-weekend-card__visual">
                    <img
                      src="/images/scene-08-centre-swimming.jpg"
                      alt="Two young smiling students swimming in campus pool"
                      loading="lazy"
                    />
                  </div>
                </article>

                {/* Card 2: CREATE CLUB */}
                <article className="gb-weekend-card">
                  <div className="gb-weekend-card__body">
                    <div className="gb-weekend-card__kicker">
                      <span>CREATE CLUB</span>
                    </div>
                    <h3 className="gb-weekend-card__title">Explore, Create and Express</h3>
                    <p className="gb-weekend-card__copy">
                      Drawing, music, drama and hands-on making, children explore their ideas, express themselves and discover new talents.
                    </p>
                    <a className="gb-weekend-card__cta" href="#weekend-packages">
                      Explore Create Club <span aria-hidden="true">&rsaquo;</span>
                    </a>
                  </div>
                  <div className="gb-weekend-card__visual">
                    <img
                      src="/images/scene-03-learner-guitar-hd.jpg"
                      alt="Student practicing guitar in creative studio"
                      loading="lazy"
                    />
                  </div>
                </article>
              </div>
            ) : isLittleCircle ? (
              <article className="gb-lc-partner-card gb-lc-partner-card--featured">
                <div className="gb-lc-partner-card__content">
                  <div className="gb-lc-partner-card__icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFC548" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 15h2a2 2 0 0 0 1.4-.6l4.6-4.6a1 1 0 0 0 0-1.4l-2.6-2.6a1 1 0 0 0-1.4 0L12 8.8" />
                      <path d="m7 15-1.8-1.8a2 2 0 0 1 0-2.8l2.6-2.6a1 1 0 0 1 1.4 0L12 10.6" />
                      <path d="m11 15 2 2a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4l-2-2" />
                      <path d="M2 13l4-4" />
                      <path d="M22 13l-4-4" />
                    </svg>
                  </div>

                  <h2 id={topicSections[path]} className="gb-lc-partners-title gb-lc-partners-title--left">
                    <span className="gb-lc-partners-title-base">Partnerships</span>{' '}
                    <span className="gb-lc-partners-title-accent">beyond school</span>
                  </h2>

                  <p className="gb-lc-partner-card__copy">
                    We welcome meaningful conversations with artists, scientists, farmers, entrepreneurs, higher education institutions, NGOs, industry partners and volunteers who can help children connect learning to the world around them.
                  </p>

                  <nav className="gb-lc-partner-actions" aria-label="Explore Little Circle and Partnerships">
                    <span className="gb-lc-partner-actions__label">
                      EXPLORE <span className="gb-lc-partner-actions__slash">/</span>
                    </span>
                    <a className="gb-lc-partner-card__link" href={schoolEmail('Join GenBright Little Circle')}>
                      <span>Join Little Circle</span>
                      <span className="gb-lc-partner-card__arrow" aria-hidden="true">↗</span>
                    </a>
                    <a className="gb-lc-partner-card__link gb-lc-partner-card__link--outline" href={schoolEmail('GenBright partnership proposal')}>
                      <span>Propose a Partnership</span>
                      <span className="gb-lc-partner-card__arrow" aria-hidden="true">↗</span>
                    </a>
                    <a className="gb-lc-partner-card__link gb-lc-partner-card__link--outline" href={schoolEmail('Volunteering with GenBright')}>
                      <span>Volunteer</span>
                      <span className="gb-lc-partner-card__arrow" aria-hidden="true">↗</span>
                    </a>
                  </nav>
                </div>

                <div className="gb-lc-partner-card__media">
                  <img
                    src="/images/scene-13-educator-guidance-hd.jpg"
                    alt="GenBright mentor and student collaborating on a hands-on activity outdoors"
                    loading="lazy"
                  />
                </div>
              </article>
            ) : isCareers ? (
              <div className="gb-careers-layout">
                <div className="gb-careers-split">
                  <div className="gb-careers-content">
                    <div className="gb-careers-kicker">
                      <span>CAREERS &amp; GROWTH</span>
                      <span className="gb-careers-kicker-line" aria-hidden="true" />
                    </div>
                    <h2 id={topicSections[path]} className="gb-careers-title">
                      <span className="gb-careers-title-base">Grow while helping</span>{' '}
                      <span className="gb-careers-title-accent">children grow</span>
                    </h2>
                    <p className="gb-careers-copy">
                      What kind of people will guide your child? We seek thoughtful educators and professionals who remain curious, reflective and committed to learning themselves. A culture of collaboration, professional development and care shapes the experience children receive every day.
                    </p>
                  </div>

                  <div className="gb-careers-media">
                    <img
                      src="/images/scene-13-educator-mentoring-hd.jpg"
                      alt="GenBright educator guiding students at an outdoor learning table"
                      loading="lazy"
                    />
                  </div>
                </div>

                <nav className="gb-careers-actions" aria-label="Explore Careers and Growth">
                  <span className="gb-careers-explore-pill">
                    <span>EXPLORE</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>

                  <span className="gb-careers-actions-divider" aria-hidden="true" />

                  <div className="gb-careers-pills">
                    <a className="gb-careers-pill-btn" href={schoolEmail('Current roles at GenBright')}>
                      <svg className="gb-careers-pill-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                      <span>Explore Open Roles</span>
                    </a>

                    <a
                      className="gb-careers-pill-btn"
                      href={schoolEmail(
                        'GenBright careers profile',
                        'Hello GenBright,\n\nI am interested in joining your team. My area of interest is:\n\nI have attached my profile for your consideration.'
                      )}
                    >
                      <svg className="gb-careers-pill-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <circle cx="10" cy="13" r="2" />
                        <path d="M7.5 18a3.5 3.5 0 0 1 5 0" />
                        <line x1="14" y1="13" x2="17" y2="13" />
                        <line x1="14" y1="16" x2="17" y2="16" />
                      </svg>
                      <span>Submit Your Profile</span>
                    </a>

                    <a className="gb-careers-pill-btn" href={schoolEmail('GenBright internship enquiry')}>
                      <svg className="gb-careers-pill-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                      </svg>
                      <span>Explore Internships</span>
                    </a>
                  </div>
                </nav>
              </div>
            ) : (
              <div className="gb-explore-page__grid">
                {page.topics?.map(({ title, copy, photo, link }) => (
                  <article className="gb-explore-page__card" key={title}>
                    {photo && <img src={`/images/${photo.src}`} alt={photo.alt} loading="lazy" />}
                    <h3>{title}</h3>
                    <p>{copy}</p>
                    {link && <a href={link.href}>{link.label}</a>}
                  </article>
                ))}
              </div>
            )}
          </div>

        </section>
      )}
      {path === '/campus' && <CampusHighlights />}
      {path === '/weekend-club' && <WeekendTimetable />}
      {path === '/news' && <NewsSections />}
      {path === '/contact' && <VisitEnquiry />}
    </main>
  )
}
