import { useState } from 'react'
import { VisitEnquirySection } from './VisitEnquirySection'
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

        {/* 2-Column Split Grid for Campus Experiences */}
        <div className="gb-campus-grid">
          {campusSpaceItems.map((item) => (
            <article className="gb-campus-item-card" key={item.number}>
              <div className="gb-campus-item-card__body">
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

function VisitEnquiry({ onOpenModal }: { onOpenModal: (id: string) => void }) {
  return <VisitEnquirySection id="visit-enquiry" headingId="visit-title" onOpenModal={onOpenModal} />
}

const topicSections = {
  '/campus': 'campus-experiences',
  '/weekend-club': 'weekend-activities',
  '/little-circle': 'partnerships',
  '/careers': 'career-opportunities',
}

export function ExplorePage({ path, onOpenModal }: { path: ExplorePath; onOpenModal: (id: string) => void }) {
  const page = EXPLORE_PAGES[path]
  const label = EXPLORE_NAV_ITEMS.find(({ href }) => href === path)?.label
  const isCampus = path === '/campus'
  const isWeekend = path === '/weekend-club'
  const isLittleCircle = path === '/little-circle'
  const isCareers = path === '/careers'
  const [selectedCareerRole, setSelectedCareerRole] = useState<string>('Head of School')
  const [selectedCareerTrack, setSelectedCareerTrack] = useState<CareerTrack>('Academic')
  return (
    <main className={`gb-explore-page${isWeekend ? ' gb-explore-page--weekend' : ''}${isLittleCircle ? ' gb-explore-page--little-circle' : ''}${isCareers ? ' gb-explore-page--careers' : ''}${path === '/contact' ? ' gb-explore-page--contact' : ''}${path === '/media' ? ' gb-explore-page--news' : ''}`}>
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
            {!isCampus && !isWeekend && !isLittleCircle && !isCareers && path !== '/contact' && (
              <div className="gb-explore-page__actions gb-cta-group gb-feature-ctas gb-hero-overlay__ctas">
                <a className={primaryButton} href={page.primary.href}>{page.primary.label}</a>
                <a className={secondaryButton} href={page.secondary.href}>{page.secondary.label}</a>
              </div>
            )}
          </div>
        </div>
        <HeroBreadcrumb currentLabel={label ?? 'Explore'} />
      </section>

      {path !== '/media' && path !== '/contact' && !isCampus && !isWeekend && !isCareers && (
        <section
          className={isLittleCircle ? 'gb-lc-partners-section' : undefined}
          aria-labelledby={topicSections[path]}
        >
          <div className="gb-container">
            {!isLittleCircle ? <h2 id={topicSections[path]}>{page.sectionTitle}</h2> : null}

            {isLittleCircle ? (
              <article className="gb-lc-partner-card gb-lc-partner-card--featured">
                <div className="gb-lc-partner-card__content">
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
                    <button type="button" className="gb-lc-partner-card__link" onClick={() => onOpenModal('little-circle')}>
                      Join Little Circle
                    </button>
                    <button type="button" className="gb-lc-partner-card__link gb-lc-partner-card__link--outline" onClick={() => onOpenModal('community-partner')}>
                      Propose a Partnership
                    </button>
                    <button type="button" className="gb-lc-partner-card__link gb-lc-partner-card__link--outline" onClick={() => onOpenModal('community-partner')}>
                      Volunteer
                    </button>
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
