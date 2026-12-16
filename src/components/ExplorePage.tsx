import { useState } from 'react'
import { VisitEnquirySection } from './VisitEnquirySection'
import { CampusPage } from './CampusPage'
import { CareersSection, type CareerTrack } from './CareersSection'
import { WeekendPackagesGrid } from './WeekendClubSection'
import { EXPLORE_PAGES } from '../data/explorePages'
import { newsGroups, newsStories } from '../data/newsStories'
import { EXPLORE_NAV_ITEMS, type ExplorePath } from '../data/storyScenes'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './ExplorePage.css'

const primaryButton = 'gb-btn gb-btn--primary-gold gb-hero-first-btn'
const secondaryButton = 'gb-btn gb-btn--outline-light gb-hero-second-btn'

const WEEKEND_CLUB_TRACKS = [
  {
    id: 'move-club',
    title: 'Move Club',
    accent: 'Sports & Athletics',
    description:
      'Active field, court, rink, and pool sessions that build coordination, stamina, and teamwork.',
    activities: ['Football', 'Basketball', 'Pickleball', 'Skating', 'Archery', 'Swimming'],
  },
  {
    id: 'create-club',
    title: 'Create Club',
    accent: 'Arts, Craft & STEAM',
    description:
      'Guided studios spanning performing arts, culinary craft, technology, and hands-on nature learning.',
    activities: [
      'Dance',
      'Music',
      'Instruments',
      'Pottery',
      'Art',
      'Baking',
      'Coding',
      'Robotics',
      'Farming',
    ],
  },
] as const

function WeekendTimetable({ onOpenModal }: { onOpenModal: (id: string) => void }) {
  return (
    <>
      <section className="gb-weekend-pricing-section" id="weekend-packages" aria-labelledby="weekend-packages-title">
        <div className="gb-container gb-weekend-pricing-container">
          {/* Package section heading & Weekend Club PDF overview */}
          <div className="gb-weekend-section-header">
            <h2 id="weekend-packages-title" className="gb-weekend-section-title">
              <span className="gb-explore-page__title-base">Choose a Monthly</span>{' '}
              <span className="gb-explore-page__title-accent">Package</span>
            </h2>
            <p className="gb-weekend-section-lead">
              Select a monthly plan tailored to your child&apos;s interests—choose sports from Move Club, creative studios from Create Club, or combine both across our Friday and Saturday sessions.
            </p>
            <div className="gb-weekend-schedule-row" aria-label="Weekend Club session timings">
              <span className="gb-weekend-schedule-chip">
                <strong>Saturday Morning:</strong> 9:00 AM to 1:00 PM
              </span>
              <span className="gb-weekend-schedule-chip">
                <strong>Friday Evening:</strong> 4:00 PM to 7:00 PM
              </span>
            </div>
          </div>

          <WeekendPackagesGrid onOpenModal={onOpenModal} />

          <div className="gb-weekend-club-directory" aria-label="Move Club and Create Club activities">
            {WEEKEND_CLUB_TRACKS.map((track) => (
              <article key={track.id} className="gb-weekend-club-guide">
                <div className="gb-weekend-club-guide__head">
                  <h3 className="gb-weekend-club-guide__title">{track.title}</h3>
                  <span className="gb-weekend-club-guide__tag">{track.accent}</span>
                </div>
                <p className="gb-weekend-club-guide__copy">{track.description}</p>
                <ul className="gb-weekend-club-guide__list" aria-label={`${track.title} activities`}>
                  {track.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="gb-weekend-flyer-actions">
            <p className="gb-weekend-flyer-note">
              Campus: <strong>Mokila, Donthanpalli</strong> · Weekend Club Enquiries:{' '}
              <a href="tel:+919884335050">988 433 5050</a>
            </p>
            <a
              className="gb-weekend-flyer-download"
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
          </div>
        </div>
      </section>
    </>
  )
}

const newsAlbumPhotos = [
  { file: 'school-community', alt: 'Children and adults posing together on campus' },
  { file: 'outdoor-activity', alt: 'Children working together at outdoor activity tables' },
  { file: 'garden-learning', alt: 'A student tending plants in the campus garden' },
  { file: 'track-activity', alt: 'Children and an educator on the school running track' },
  { file: 'creative-movement', alt: 'Children taking part in a movement activity indoors' },
  { file: 'classroom-gathering', alt: 'Families and educators gathered in a classroom' },
  { file: 'music-practice', alt: 'A learner sitting with traditional musical instruments' },
  { file: 'field-group', alt: 'Students and educators posing together outdoors' },
  { file: 'table-activity', alt: 'Children and adults working on activities around tables' },
  { file: 'sports-practice', alt: 'Children taking part in sports practice on the track' },
  { file: 'stage-gathering', alt: 'A group posing onstage at a school gathering' },
  { file: 'school-gathering', alt: 'Students and adults gathered outside the school on a red carpet' },
]

function NewsSections({ onOpenModal }: { onOpenModal: (id: string) => void }) {
  return (
    <>
      <section className="gb-news-stories" id="latest-news" aria-label="News and Events">
        <div className="gb-container">
          {newsGroups.map(({ id, titleBase, titleAccent }) => (
            <section className="gb-news-topic" id={id} key={id} aria-labelledby={`${id}-title`}>
              <h3 id={`${id}-title`} className="gb-news-topic__title">
                <span className="gb-news-topic__title-base">{titleBase}</span>{' '}
                <span className="gb-news-topic__title-accent">{titleAccent}</span>
              </h3>
              <div className="gb-news-topic__grid">
                {newsStories.filter((story) => story.group === id).map((story) => (
                  <article className="gb-news-story gb-news-story--with-photo" id={story.id} key={story.id}>
                    <div className="gb-news-story__media">
                      <img className="gb-news-story__photo" src={story.photo.src} alt={story.photo.alt} loading="lazy" decoding="async" />
                      {story.date && (
                        <time className="gb-news-story__date-pill" dateTime={story.date.value}>
                          {story.date.label}
                        </time>
                      )}
                    </div>
                    <div className="gb-news-story__body">
                      <h4 className="gb-news-story__heading">
                        <span className="gb-news-story__title">{story.title}</span>
                        <span className="gb-news-story__dash"> – </span>
                        <span className="gb-news-story__subtitle">{story.subtitle}</span>
                      </h4>
                      <p className="gb-news-story__summary">{story.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="gb-news-photos" id="event-photos" aria-labelledby="event-photos-title">
        <div className="gb-container">
          <header className="gb-news-stories__header">
            <h2 id="event-photos-title">School Life <span>in Photos</span></h2>
            <a className="gb-news-photos__album-link" href="https://photos.app.goo.gl/BjcHh1VzLw3yX9j4A">View full album</a>
          </header>
          <div className="gb-news-photos__grid">
            {newsAlbumPhotos.map(({ file, alt }) => (
              <img key={file} src={`/images/news-events/${file}.webp`} alt={alt} loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      </section>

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

            <a className="gb-bt-btn gb-bt-btn--gold" href="#latest-news">
              <span className="gb-bt-btn-text">Latest News</span>
              <span className="gb-bt-btn-circle gb-bt-btn-circle--white" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#132C20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </a>

            <button type="button" className="gb-bt-btn gb-bt-btn--outline" onClick={() => onOpenModal('events-enquiry')}>
              <span className="gb-bt-btn-text">Events Calendar</span>
              <span className="gb-bt-btn-circle gb-bt-btn-circle--gold" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#132C20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </button>

            <button type="button" className="gb-bt-btn gb-bt-btn--outline" onClick={() => onOpenModal('bright-times-enquiry')}>
              <span className="gb-bt-btn-text">Bright Times</span>
              <span className="gb-bt-btn-circle gb-bt-btn-circle--gold" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#132C20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </button>

            <button type="button" className="gb-bt-btn gb-bt-btn--outline" onClick={() => onOpenModal('archives-enquiry')}>
              <span className="gb-bt-btn-text">Archives</span>
              <span className="gb-bt-btn-circle gb-bt-btn-circle--gold" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#132C20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </button>
          </nav>

          {/* 4 Photo Cards Grid */}
          <div className="gb-bt-cards-grid">
            <a className="gb-bt-card" href="#latest-news" aria-label="Latest News">
              <img
                src="/images/scene-03-learner-guitar-hd.jpg"
                alt="Latest News from GenBright World School"
                className="gb-bt-card-img"
                loading="lazy"
              />
              <div className="gb-bt-card-overlay" aria-hidden="true" />
            </a>

            <button type="button" className="gb-bt-card" onClick={() => onOpenModal('events-enquiry')} aria-label="Events Calendar">
              <img
                src="/images/scene-03-learner-pickleball-hd.jpg"
                alt="GenBright Events Calendar"
                className="gb-bt-card-img"
                loading="lazy"
              />
              <div className="gb-bt-card-overlay" aria-hidden="true" />
            </button>

            <button type="button" className="gb-bt-card" onClick={() => onOpenModal('bright-times-enquiry')} aria-label="Bright Times">
              <img
                src="/images/scene-03-learner-reading-hd.jpg"
                alt="Bright Times school publication"
                className="gb-bt-card-img"
                loading="lazy"
              />
              <div className="gb-bt-card-overlay" aria-hidden="true" />
            </button>

            <button id="news-archives" type="button" className="gb-bt-card" onClick={() => onOpenModal('archives-enquiry')} aria-label="Archives">
              <img
                src="/images/scene-03-learner-hands-on-hd.jpg"
                alt="GenBright school archives"
                className="gb-bt-card-img"
                loading="lazy"
              />
              <div className="gb-bt-card-overlay" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

function VisitEnquiry({ onOpenModal }: { onOpenModal: (id: string) => void }) {
  return <VisitEnquirySection id="visit-enquiry" headingId="visit-title" onOpenModal={onOpenModal} />
}

const topicSections: Partial<Record<ExplorePath, string>> = {
  '/campus': 'campus-experiences',
  '/weekend-club': 'weekend-activities',
  '/careers': 'career-opportunities',
}

export function ExplorePage({ path, onOpenModal }: { path: ExplorePath; onOpenModal: (id: string) => void }) {
  const page = EXPLORE_PAGES[path]
  const label = EXPLORE_NAV_ITEMS.find(({ href }) => href === path)?.label
  const isWeekend = path === '/weekend-club'
  const isCareers = path === '/careers'
  const [selectedCareerRole, setSelectedCareerRole] = useState<string>('Head of School')
  const [selectedCareerTrack, setSelectedCareerTrack] = useState<CareerTrack>('Academic')

  if (path === '/campus') {
    return <CampusPage onOpenModal={onOpenModal} />
  }

  return (
    <main className={`gb-explore-page${isWeekend ? ' gb-explore-page--weekend' : ''}${isCareers ? ' gb-explore-page--careers' : ''}${path === '/contact' ? ' gb-explore-page--contact' : ''}${path === '/media' ? ' gb-explore-page--news' : ''}`}>
      <section className="gb-disc-hero__banner gb-explore-page__hero" aria-labelledby="explore-page-title">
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
            {!isWeekend && !isCareers && path !== '/contact' && (
              <div className="gb-explore-page__actions gb-cta-group gb-feature-ctas gb-hero-overlay__ctas">
                <a className={primaryButton} href={page.primary.href}>{page.primary.label}</a>
                <a className={secondaryButton} href={page.secondary.href}>{page.secondary.label}</a>
              </div>
            )}
          </div>
        </div>
        <HeroBreadcrumb currentLabel={label ?? 'Explore'} />
      </section>

      {path !== '/media' && path !== '/contact' && !isWeekend && !isCareers && (
        <section aria-labelledby={topicSections[path]}>
          <div className="gb-container">
            <h2 id={topicSections[path]}>{page.sectionTitle}</h2>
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
          </div>
        </section>
      )}
      {path === '/weekend-club' && <WeekendTimetable onOpenModal={onOpenModal} />}
      {path === '/media' && <NewsSections onOpenModal={onOpenModal} />}
      {path === '/contact' && <VisitEnquiry onOpenModal={onOpenModal} />}
      {isCareers && (
        <CareersSection
          selectedRole={selectedCareerRole}
          selectedTrack={selectedCareerTrack}
          onSelectRole={(roleTitle, track) => {
            setSelectedCareerRole(roleTitle)
            setSelectedCareerTrack(track)
          }}
        />
      )}
    </main>
  )
}
