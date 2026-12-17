import { useState, type FormEvent } from 'react'
import { BRAND_INFO } from '../data/storyScenes'
import './HomeContactSection.css'

const CONTACT_CONTENT = {
  pill: 'Get in Touch',
}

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
        <input type="text" name="firstName" autoComplete="given-name" required />
      </label>

      <label className="gb-hc-field">
        <span>Last Name</span>
        <input type="text" name="lastName" autoComplete="family-name" required />
      </label>

      <label className="gb-hc-field">
        <span>Email Address</span>
        <input type="email" name="email" autoComplete="email" required />
      </label>

      <label className="gb-hc-field">
        <span>Phone Number</span>
        <input type="tel" name="phone" autoComplete="tel" required />
      </label>

      <label className="gb-hc-field gb-hc-field--wide">
        <span>Your Message</span>
        <textarea
          name="message"
          rows={3}
          placeholder="What would you like to know about GenBright?"
          required
        />
      </label>

      <button type="submit" className={`gb-hc-submit gb-hc-submit--${variant}`}>
        <span>Send message</span><span className="gb-hc-send-arrow" aria-hidden="true">↗</span>
      </button>
    </form>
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
          <div className="gb-hc-d2__form-card">
            <div className="gb-hc-form-header">
              <div>
                <h2 className="gb-hc-d2__heading">
                  Contact <span className="gb-hc-d2__heading-accent">admissions</span>
                </h2>
                <p>All fields are required.</p>
              </div>
              <svg aria-hidden="true" width="44" height="44" viewBox="0 0 44 44" fill="none">
                <circle cx="22" cy="22" r="22" fill="#f9e9ba" />
                <g stroke="#19394a" strokeWidth="1.6" strokeLinejoin="round">
                  <rect x="11" y="15" width="22" height="15" rx="2" />
                  <path d="m12 16 10 8 10-8" />
                </g>
              </svg>
            </div>
            <ContactForm variant="coral" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function HomeContactSection() {
  return (
    <section
      id="home-contact-us"
      className="gb-home-contact gb-home-contact--slider"
      aria-label="Contact Us"
    >
      <div className="gb-hc-viewport">
        <div className="gb-hc-track">
          <div className="gb-hc-slide">
            <SlideDesignTwo />
          </div>
        </div>
      </div>
    </section>
  )
}
