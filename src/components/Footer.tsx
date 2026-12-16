import React from 'react'
import { BRAND_INFO } from '../data/storyScenes'
import { HomeContactSection } from './HomeContactSection'

interface FooterProps {
  onScrollTo: (id: string) => void
  onOpenModal: (modalId: string) => void
  showContactSection?: boolean
}

export const Footer = React.memo(function Footer({ onScrollTo, onOpenModal, showContactSection = true }: FooterProps) {
  return (
    <>
    {showContactSection && <HomeContactSection />}
    <footer className="gb-ref-footer" role="contentinfo">
      <div className="gb-ref-footer__container">
        {/* BRAND HEADER: LOGO, TAGLINE, SOCIALS & ADMISSIONS CTA */}
        <div className="gb-ref-footer__brand-header">
          <div className="gb-ref-footer__brand-left">
            <button
              type="button"
              className="gb-ref-footer__logo-btn"
              onClick={() => onScrollTo('scene-01')}
              aria-label="GenBright World School - Back to top"
            >
              <img
                src="/genbright-logo.png"
                alt="GenBright World School Logo"
                className="gb-ref-footer__logo"
                loading="lazy"
                decoding="async"
              />
            </button>
            <div className="gb-ref-footer__brand-meta">
              <span className="gb-ref-footer__school-name">GenBright World School</span>
              <span className="gb-ref-footer__school-tagline">
                Admissions 2027–28 · Nursery to Grade 8 · Mokila, Hyderabad
              </span>
            </div>
          </div>

          <div className="gb-ref-footer__brand-right">
            {/* SOCIAL ICONS (MATCHING REFERENCE STYLE) */}
            <div id="social-media" className="gb-ref-footer__socials" aria-label="Follow GenBright on social media">
              <a
                className="gb-ref-footer__social-link"
                href="https://www.instagram.com/genbright_worldschool/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow GenBright on Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                className="gb-ref-footer__social-link"
                href="https://www.facebook.com/p/GenBright-World-School-61587051952252/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow GenBright on Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V21h3.4Z" />
                </svg>
              </a>
              <a
                className="gb-ref-footer__social-link"
                href="https://www.youtube.com/@GenBrightWorldSchool-i6k"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to GenBright on YouTube"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
                </svg>
              </a>
            </div>

            <button
              type="button"
              className="gb-btn gb-btn--primary-forest gb-ref-footer__cta-btn"
              onClick={() => onOpenModal('admissions')}
            >
              Enquire for 2027–28
            </button>
          </div>
        </div>

        {/* 4 COLUMNS */}
        <div className="gb-ref-footer__grid gb-ref-footer__grid--4col">
          {/* COLUMN 1 - DISCOVER */}
          <div className="gb-ref-footer__col">
            <h3 className="gb-ref-footer__heading">Discover</h3>
            <ul className="gb-ref-footer__list">
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/about-us#our-story">Story</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/about-us#our-founders">Founders</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/philosophy">Philosophy</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/program">Academics</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/individual-learning-goals">Individual Learning Goals</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/a-day-at-genbright">A Day at GenBright</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/glip">GLIP</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/learning-centres">Learning Centres</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/life">Life at GenBright</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/admissions">Admissions</a>
              </li>
            </ul>
          </div>

          {/* COLUMN 2 - CONNECT */}
          <div className="gb-ref-footer__col">
            <h3 className="gb-ref-footer__heading">Connect</h3>
            <ul className="gb-ref-footer__list">
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/gallery">Gallery &amp; Stories</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/media">Media</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/media#news-archives">Archives</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/community#mentors">Mentors &amp; Community</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/little-circle">Little Circle &amp; Partnerships</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/careers">Careers &amp; Growth</a>
              </li>
            </ul>
          </div>

          {/* COLUMN 3 - OUR COMMUNITY */}
          <div className="gb-ref-footer__col">
            <h3 className="gb-ref-footer__heading">Our Community</h3>
            <ul className="gb-ref-footer__list">
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/campus">Campus &amp; Experiences</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/weekend-club">Weekend Club</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/media#bright-times">Bright Times</a>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <button type="button" onClick={() => onOpenModal('parent-portal')}>Parent Portal</button>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <button type="button" onClick={() => onOpenModal('student-portal')}>Student Portal</button>
              </li>
              <li>
                <span className="gb-ref-footer__dot">•</span>
                <a href="/contact#visit-enquiry">Contact &amp; Campus Visits</a>
              </li>
            </ul>
          </div>

          {/* COLUMN 4 - VISIT US */}
          <div className="gb-ref-footer__col gb-ref-footer__col--visit">
            <h3 className="gb-ref-footer__heading">Visit Us</h3>
            <div className="gb-ref-footer__visit-stack">
              {/* ADDRESS */}
              <div className="gb-ref-footer__visit-row">
                <span className="gb-ref-footer__visit-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFC548" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="gb-ref-footer__visit-text">{BRAND_INFO.address}</span>
              </div>

              {/* PHONE */}
              <div className="gb-ref-footer__visit-row">
                <span className="gb-ref-footer__visit-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFC548" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <a href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`} className="gb-ref-footer__visit-link">
                  {BRAND_INFO.phone}
                </a>
              </div>

              {/* EMAIL */}
              <div className="gb-ref-footer__visit-row">
                <span className="gb-ref-footer__visit-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFC548" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <a href={`mailto:${BRAND_INFO.email}`} className="gb-ref-footer__visit-link">
                  {BRAND_INFO.email}
                </a>
              </div>

              {/* WEBSITE */}
              <div className="gb-ref-footer__visit-row">
                <span className="gb-ref-footer__visit-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFC548" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <a
                  href={`https://${BRAND_INFO.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gb-ref-footer__visit-link"
                >
                  {BRAND_INFO.website}
                </a>
              </div>

              {/* DIRECTIONS BUTTON */}
              <div className="gb-ref-footer__visit-row gb-ref-footer__visit-row--cta">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=GenBright%20World%20School%2C%20Mokila%2C%20Hyderabad%2C%20Telangana%20501203%2017.431263%2C78.2155151"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gb-ref-footer__directions-action"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="3 11 22 2 13 21 11 13 3 11" />
                  </svg>
                  <span>Directions</span>
                  <span className="gb-ref-footer__link-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM LEGAL BAR */}
        <div className="gb-ref-footer__bottom">
          <div className="gb-ref-footer__copyright">
            © 2026 {BRAND_INFO.schoolName}. All rights reserved.
          </div>
          <div className="gb-ref-footer__credit">
            Designed by <a href="https://sunseaz.com" target="_blank" rel="noopener noreferrer">Sunseaz</a>
          </div>
          <div className="gb-ref-footer__legal-group">
            <button type="button" onClick={() => onOpenModal('privacy')}>Privacy Policy</button>
            <span className="gb-ref-footer__bar-dot">•</span>
            <button type="button" onClick={() => onOpenModal('terms')}>Terms</button>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
})
