import { useState, type FormEvent } from 'react'
import { BRAND_INFO } from '../data/storyScenes'
import './HomeContactSection.css'

type DesignId = 'split-campus' | 'forest-editorial' | 'navy-executive'

interface DesignSlide {
  id: DesignId
  badge: string
  name: string
}

const CONTACT_CONTENT = {
  pill: 'Get in Touch',
  lead: 'To discover how GenBright nurtures your child’s curiosity and confidence, send us a message and our admissions team will connect with you.',
}

const DESIGN_SLIDES: DesignSlide[] = [
  { id: 'split-campus', badge: 'Design 01', name: 'Split Campus Showcase' },
  { id: 'forest-editorial', badge: 'Design 02', name: 'Reach & Live Chat' },
  { id: 'navy-executive', badge: 'Design 03', name: 'Deep Navy Executive' },
]

function ContactForm({
  variant,
}: {
  variant: 'rounded' | 'coral' | 'underline'
}) {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="gb-hc-thanks" role="status">
        <h3>Thank you for reaching out</h3>
        <p>Our admissions team has received your message and will connect with you shortly.</p>
        <button
          type="button"
          className={`gb-hc-submit gb-hc-submit--${variant}`}
          onClick={() => setSubmitted(false)}
        >
          <span>Send Another Message</span>
        </button>
      </div>
    )
  }

  return (
    <form className={`gb-hc-form gb-hc-form--${variant}`} onSubmit={handleSubmit}>
      <label className="gb-hc-field">
        <span>First Name</span>
        <input type="text" name="firstName" required placeholder="Please enter your first name..." />
      </label>

      <label className="gb-hc-field">
        <span>Last Name</span>
        <input type="text" name="lastName" required placeholder="Please enter your last name..." />
      </label>

      <label className="gb-hc-field">
        <span>Email Address</span>
        <input type="email" name="email" required placeholder="Please enter your email address..." />
      </label>

      <label className="gb-hc-field">
        <span>Phone Number</span>
        <input type="tel" name="phone" required placeholder="Please enter your phone number..." />
      </label>

      <label className="gb-hc-field gb-hc-field--wide">
        <span>Your Message</span>
        <textarea
          name="message"
          rows={2}
          required
          placeholder="Please let us know what you're looking for..."
        />
      </label>

      <button type="submit" className={`gb-hc-submit gb-hc-submit--${variant}`}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
        <span>Send Message</span>
        <span aria-hidden="true">→</span>
      </button>
    </form>
  )
}

function SlideDesignOne() {
  return (
    <div className="gb-hc-slide-inner gb-hc-d1">
      <div className="gb-hc-container">
        <div className="gb-hc-d1__split">
          <div className="gb-hc-d1__media">
            <img
              src="/images/gbws-campus-building.jpg"
              alt="GenBright World School modern campus entrance building in Mokila, Hyderabad"
              className="gb-hc-d1__img"
              style={{ objectPosition: '58% center' }}
              loading="lazy"
              decoding="async"
            />
            <div className="gb-hc-d1__scrim" aria-hidden="true" />
            <div className="gb-hc-d1__chips">
              <a href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`} className="gb-hc-chip">
                <span className="gb-hc-chip__icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                  </svg>
                </span>
                <span>
                  <small>Call Us</small>
                  <strong>{BRAND_INFO.phone}</strong>
                </span>
              </a>

              <a href={`mailto:${BRAND_INFO.email}`} className="gb-hc-chip">
                <span className="gb-hc-chip__icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span>
                  <small>Email</small>
                  <strong>{BRAND_INFO.email}</strong>
                </span>
              </a>

              <div className="gb-hc-chip gb-hc-chip--wide">
                <span className="gb-hc-chip__icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
                  </svg>
                </span>
                <span>
                  <small>Campus</small>
                  <strong>{BRAND_INFO.address}</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="gb-hc-d1__panel">
            <span className="gb-hc-d1__pill">{CONTACT_CONTENT.pill}</span>
            <h2 className="gb-hc-d1__title">
              <span className="gb-hc-text-navy">CONTACT </span>
              <span className="gb-hc-text-gold">US</span>
            </h2>
            <p className="gb-hc-d1__lead">{CONTACT_CONTENT.lead}</p>
            <ContactForm variant="rounded" />
          </div>
        </div>
      </div>
    </div>
  )
}

function SlideDesignTwo() {
  return (
    <div className="gb-hc-slide-inner gb-hc-d2">
      <div className="gb-hc-container gb-hc-d2__grid">
        {/* LEFT + CENTER ATTACHED: CONTACT DETAILS CARD + GENBRIGHT SCHOOLGIRL CUTOUT */}
        <div className="gb-hc-d2__visual-pair">
          <div className="gb-hc-d2__live-card">
            <div className="gb-hc-d2__live-icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
                <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z" />
              </svg>
            </div>
            <h3 className="gb-hc-d2__live-title">{CONTACT_CONTENT.pill}</h3>
            <div className="gb-hc-d2__info-stack">
              <a href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`} className="gb-hc-d2__info-item">
                <small>CALL US</small>
                <strong>{BRAND_INFO.phone}</strong>
              </a>
              <a href={`mailto:${BRAND_INFO.email}`} className="gb-hc-d2__info-item">
                <small>EMAIL</small>
                <strong>{BRAND_INFO.email}</strong>
              </a>
              <div className="gb-hc-d2__info-item">
                <small>CAMPUS</small>
                <strong>{BRAND_INFO.address}</strong>
              </div>
            </div>
          </div>

          <div className="gb-hc-d2__photo-wrap">
            <img
              src="/images/contact-girl-reading-cutout.png"
              alt="GenBright World School student reading in uniform"
              className="gb-hc-d2__photo"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* RIGHT: UNIFIED CONTACT US FORM */}
        <div className="gb-hc-d2__form-col">
          <h2 className="gb-hc-d2__heading">
            CONTACT <span className="gb-hc-d2__heading-accent">US</span>
          </h2>
          <p className="gb-hc-d2__lead-copy">{CONTACT_CONTENT.lead}</p>
          <ContactForm variant="coral" />
        </div>
      </div>
    </div>
  )
}

function SlideDesignThree() {
  return (
    <div className="gb-hc-slide-inner gb-hc-d3">
      <div className="gb-hc-d3__scrim" aria-hidden="true" />
      <div className="gb-hc-container gb-hc-d3__grid">
        <div className="gb-hc-d3__info">
          <p className="gb-hc-d3__eyebrow">{CONTACT_CONTENT.pill}</p>
          <h2 className="gb-hc-d3__title">
            <span className="gb-hc-text-white">CONTACT </span>
            <span className="gb-hc-text-gold">US</span>
          </h2>
          <p className="gb-hc-d3__lead">{CONTACT_CONTENT.lead}</p>

          <div className="gb-hc-d3__blocks">
            <div>
              <span>CALL US</span>
              <a href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}>{BRAND_INFO.phone}</a>
            </div>
            <div>
              <span>EMAIL</span>
              <a href={`mailto:${BRAND_INFO.email}`}>{BRAND_INFO.email}</a>
            </div>
            <div>
              <span>CAMPUS</span>
              <p>{BRAND_INFO.address}</p>
            </div>
          </div>
        </div>

        <div className="gb-hc-d3__card">
          <ContactForm variant="underline" />
        </div>
      </div>
    </div>
  )
}

export function HomeContactSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const renderDesign = (id: DesignId) => {
    if (id === 'split-campus') return <SlideDesignOne />
    if (id === 'forest-editorial') return <SlideDesignTwo />
    return <SlideDesignThree />
  }

  return (
    <section
      id="home-contact-us"
      className="gb-home-contact gb-home-contact--slider"
      aria-label="Contact Us Design Preview Slider"
    >
      {/* FULL-WIDTH SLIDES TRACK */}
      <div className="gb-hc-viewport">
        <div
          className="gb-hc-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {DESIGN_SLIDES.map((slide) => (
            <div key={slide.id} className="gb-hc-slide">
              {renderDesign(slide.id)}
            </div>
          ))}
        </div>

        <div className="gb-hc-dots-overlay" role="tablist" aria-label="Choose Contact Us design preview">
          {DESIGN_SLIDES.map((dotSlide, idx) => (
            <button
              key={dotSlide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Preview ${dotSlide.name}`}
              className={`gb-hc-dot${idx === activeIndex ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
