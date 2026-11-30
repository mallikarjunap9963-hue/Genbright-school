import type { FormEvent } from 'react'
import { EXPLORE_PAGES, schoolEmail } from '../data/explorePages'
import { BRAND_INFO, EXPLORE_NAV_ITEMS, type ExplorePath } from '../data/storyScenes'
import './ExplorePage.css'

const primaryButton = 'gb-btn gb-btn--primary-gold gb-hero-first-btn'
const secondaryButton = 'gb-btn gb-btn--outline-light gb-hero-second-btn'

const weekendPackages = [
  ['Move – Sports Club', '8', '2 sports', '₹3,499'],
  ['Create Club', '8', '2 creative activities', '₹3,999'],
  ['All-Access', '12', '2 sports + 1 creative', '₹5,999'],
  ['Weekend Max', '16', '2 sports + 2 creative', '₹7,499'],
  ['Max Plus', '16', '4 creative activities', '₹8,499'],
]

function WeekendTimetable() {
  return (
    <>
      <section className="gb-explore-page__blue" aria-labelledby="weekend-packages">
        <div className="gb-container">
          <h2 id="weekend-packages">Choose a monthly package</h2>
          <div className="gb-explore-page__table" tabIndex={0} role="region" aria-label="Weekend Club packages">
            <table>
              <thead><tr><th scope="col">Package</th><th scope="col">Sessions per month</th><th scope="col">Activities</th><th scope="col">Monthly fee</th></tr></thead>
              <tbody>
                {weekendPackages.map(([name, sessions, choice, fee]) => (
                  <tr key={name}><th scope="row">{name}</th><td>{sessions}</td><td>{choice}</td><td>{fee}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section aria-labelledby="weekend-times">
        <div className="gb-container">
          <h2 id="weekend-times">When can my child attend?</h2>
          <dl className="gb-explore-page__grid">
            <div className="gb-explore-page__card"><dt>Saturday morning</dt><dd>9:00 AM–1:00 PM</dd></div>
            <div className="gb-explore-page__card"><dt>Saturday evening</dt><dd>4:00 PM–7:00 PM</dd></div>
            <div className="gb-explore-page__card"><dt>Sunday morning</dt><dd>8:00 AM–11:00 AM</dd></div>
          </dl>
          <p>Confirm activity availability and timings when enrolling.</p>
          <a className={primaryButton} href={schoolEmail('Weekend Club schedule and availability')}>Contact Weekend Club</a>
        </div>
      </section>
    </>
  )
}

function NewsSections() {
  return (
    <>
      <section aria-labelledby="latest-news">
        <div className="gb-container">
          <h2 id="latest-news">Stories from school life</h2>
          <div className="gb-explore-page__grid gb-explore-page__grid--two">
            <article className="gb-explore-page__card">
              <img src="/images/scene-09-motion-student-work-hd.jpg" alt="A collection of student work" loading="lazy" />
              <h3>Student work and discoveries</h3>
              <p>Explore classroom inquiry, student projects and everyday discoveries in Gallery &amp; Stories.</p>
              <a href="/stories">Browse the gallery</a>
            </article>
            <article className="gb-explore-page__card" id="events-calendar">
              <img src="/images/section-10-growing-bg.jpg" alt="The school pool and adjoining activity pavilion" loading="lazy" />
              <h3>Events calendar</h3>
              <p>Contact the school office for upcoming events and confirmed dates.</p>
              <a href={schoolEmail('Upcoming events at GenBright')}>Ask about upcoming events</a>
            </article>
          </div>
        </div>
      </section>
      <section className="gb-explore-page__blue" aria-labelledby="bright-times">
        <div className="gb-container gb-explore-page__split">
          <div>
            <h2 id="bright-times">Bright Times</h2>
            <p>Explore school stories, student work, events and achievements through GenBright’s school publication.</p>
            <a className={primaryButton} href={schoolEmail('Request a Bright Times edition')}>Request an edition</a>
          </div>
          <div id="news-archives">
            <h3>Archives</h3>
            <p>Revisit meaningful moments from the school community or ask for a past publication.</p>
            <a href={schoolEmail('GenBright archives enquiry')}>Ask for an archived edition</a>
          </div>
        </div>
      </section>
    </>
  )
}

function CampusHighlights() {
  return (
    <section className="gb-explore-page__blue" aria-label="Learning on campus">
      <div className="gb-container gb-explore-page__highlights-grid">
        <article className="gb-explore-page__highlight">
          <img src="/images/scene-09-motion-montessori-map-hd.jpg" alt="Children exploring a hands-on map activity" loading="lazy" />
          <div className="gb-explore-page__highlight-body">
            <h2 id="through-their-eyes">The campus through a child’s eyes</h2>
            <p>Younger children may begin with sensory play and outdoor discovery. As they grow, they can take on independent inquiry, practical projects and team activities.</p>
            <a className={secondaryButton} href="/journey">Explore your child’s journey</a>
          </div>
        </article>
        <article className="gb-explore-page__highlight">
          <img src="/images/scene-09-motion-science-inquiry-hd.jpg" alt="Students and a mentor gathered around a science activity" loading="lazy" />
          <div className="gb-explore-page__highlight-body">
            <h2>13 Learning Centres</h2>
            <p>The centres form one learning framework. Some are physical environments, while others are programmes, partnerships and experiences.</p>
            <a className={primaryButton} href="/learning#learning-centres">Discover the Learning Centres</a>
          </div>
        </article>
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
        <div className="gb-explore-page__card">
          <h2 id="visit-title">Plan your visit</h2>
          <p>Share a few details to open an email draft for the admissions team.</p>
          <form onSubmit={draftVisitEmail}>
            <label>Parent or guardian name<input name="name" autoComplete="name" required /></label>
            <label>Preferred email or phone<input name="contact" required /></label>
            <label>Child’s age or grade of interest<input name="grade" required /></label>
            <label>Preferred visit date (optional)<input name="date" type="date" /></label>
            <button type="submit" className={primaryButton}>Open visit email</button>
          </form>
        </div>
        <address className="gb-explore-page__card">
          <img src="/images/scene-10-campus-entrance-hd.jpg" alt="Street view of the GenBright campus entrance" loading="lazy" />
          <h3>Find us in Mokila</h3>
          <p><strong>{BRAND_INFO.schoolName}</strong><br />{BRAND_INFO.address}</p>
          <a href={`mailto:${BRAND_INFO.email}`}>{BRAND_INFO.email}</a>
          <a className={primaryButton} href={directions}>Get directions</a>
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
  return (
    <main className="gb-explore-page">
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
            <div className="gb-explore-page__actions gb-cta-group gb-feature-ctas gb-hero-overlay__ctas">
              <a className={primaryButton} href={page.primary.href}>{page.primary.label}</a>
              <a className={secondaryButton} href={page.secondary.href}>{page.secondary.label}</a>
            </div>
          </div>
        </div>
        <img className="gb-explore-page__hero-photo" src={`/images/${page.photo.src}`} alt={page.photo.alt} fetchPriority="high" />
      </section>

      {path !== '/news' && path !== '/contact' && (
        <section className={isCampus ? 'gb-explore-page__campus-topics' : undefined} aria-labelledby={topicSections[path]}>
          <div className="gb-container">
            <h2 id={topicSections[path]}>{page.sectionTitle}</h2>
            <div className={`gb-explore-page__grid ${path === '/weekend-club' ? 'gb-explore-page__grid--two' : ''}`}>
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
      {path === '/campus' && <CampusHighlights />}
      {path === '/weekend-club' && <WeekendTimetable />}
      {path === '/news' && <NewsSections />}
      {path === '/contact' && <VisitEnquiry />}
    </main>
  )
}
