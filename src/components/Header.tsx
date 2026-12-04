import { useState, useEffect, useRef } from 'react'
import { EXPLORE_NAV_ITEMS, NAV_DESTINATIONS, NAV_ITEMS, STORY_SCENES } from '../data/storyScenes'
import { ExploreNavigation } from './ExploreNavigation'

interface HeaderProps {
  activeScene: string
  onScrollTo: (id: string) => void
  onOpenModal: (modalId: string) => void
  onOpenDiscover2: () => void
  onOpenDiscover3: () => void
  onOpenLearning?: () => void
  onOpenLife?: () => void
  onOpenDiscover?: () => void
  onOpenJourney?: () => void
  onOpenCommunity?: () => void
  onOpenAdmissions?: () => void
  onOpenStories?: () => void
}

export function Header({ activeScene, onScrollTo, onOpenModal, onOpenDiscover2, onOpenDiscover3, onOpenLearning, onOpenLife, onOpenDiscover, onOpenJourney, onOpenCommunity, onOpenAdmissions, onOpenStories }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchRef = useRef<HTMLDivElement>(null)
  const searchButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
        if (searchRef.current?.contains(document.activeElement)) searchButtonRef.current?.focus()
        setSearchOpen(false)
      }
    }
    const handleOutside = (e: MouseEvent) => {
      if (!searchRef.current?.contains(e.target as Node)) setSearchOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    document.addEventListener('mousedown', handleOutside)
    return () => {
      window.removeEventListener('keydown', handleEscape)
      document.removeEventListener('mousedown', handleOutside)
    }
  }, [])

  const currentSceneNumber = STORY_SCENES.find((scene) => scene.id === activeScene)?.number

  const pageActions = {
    Home: () => onScrollTo('scene-01'),
    Discover: onOpenDiscover,
    Journey: onOpenJourney,
    Learning: onOpenLearning,
    Life: onOpenLife,
    Community: onOpenCommunity,
    Stories: onOpenStories,
    Admissions: onOpenAdmissions,
  }
  const searchResults = [...Object.values(NAV_DESTINATIONS), ...EXPLORE_NAV_ITEMS]
    .filter(({ label }) => label.toLowerCase().includes(searchQuery.trim().toLowerCase()))

  return (
    <header className={`gb-header ${scrolled ? 'gb-header--scrolled' : ''}`}>
      {/* Top Navy Utility Bar */}
      <div className="gb-header__utility">
        <div className="gb-container gb-header__utility-inner">
          <div className="gb-header__utility-tagline">
            <svg className="gb-header__utility-cap" width="36" height="26" viewBox="0 0 24 20" fill="currentColor" aria-hidden="true">
              <path d="M12 1 0 7l12 6 8-4v6h2V8l2-1L12 1ZM5 11v4l7 4 7-4v-4l-7 3.5L5 11Z" />
            </svg>
            <span className="gb-header__utility-motto">Nurturing Today... Inspiring Tomorrow...</span>
            <span className="gb-header__utility-divider" aria-hidden="true" />
          </div>
          <div className="gb-header__utility-actions">
            <button
              type="button"
              className="gb-portal-btn"
              onClick={() => onOpenModal('parent-portal')}
              aria-label="Parent Login"
            >
              <svg
                className="gb-portal-btn__icon"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="gb-portal-btn__text">Parent Login</span>
            </button>

            <span className="gb-header__utility-divider" aria-hidden="true" />

            <button
              type="button"
              className="gb-portal-btn"
              onClick={() => onOpenModal('student-portal')}
              aria-label="Student Login"
            >
              <svg
                className="gb-portal-btn__icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 13.5L5.5 13v3.5c0 1.93 2.91 3.5 6.5 3.5s6.5-1.57 6.5-3.5V13L12 16.5z" />
              </svg>
              <span className="gb-portal-btn__text">Student Login</span>
            </button>
            <span className="gb-header__utility-divider" aria-hidden="true" />
            <div className="gb-header__search-wrap" ref={searchRef}>
              <button
                type="button"
                ref={searchButtonRef}
                className="gb-header__search-btn"
                aria-label="Search site"
                aria-expanded={searchOpen}
                onClick={() => {
                  setSearchQuery('')
                  setSearchOpen((open) => !open)
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m16 16 5 5" />
                </svg>
              </button>
              {searchOpen && (
                <div className="gb-header__search-popover" role="search" aria-label="Site search">
                  <input
                    type="search"
                    autoFocus
                    className="gb-header__search-input"
                    aria-label="Search school pages"
                    placeholder="Search school pages"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                  />
                  <div className="gb-header__search-results">
                    {searchResults.map(({ href, label }) => {
                      const item = NAV_ITEMS.find(({ label }) => NAV_DESTINATIONS[label].href === href)
                      const navigate = item && pageActions[item.label]
                      return (
                        <a
                          key={href}
                          href={href}
                          className="gb-header__search-item"
                          onClick={(event) => {
                            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
                            setSearchOpen(false)
                            if (navigate) {
                              event.preventDefault()
                              navigate()
                            }
                          }}
                        >
                          {label}
                        </a>
                      )
                    })}
                    {searchResults.length === 0 && <p className="gb-header__search-empty" role="status">No matching pages.</p>}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="gb-header__main">
        <div className="gb-container gb-nav">
          <button
            type="button"
            className="gb-brand"
            onClick={() => onScrollTo('scene-01')}
            aria-label="GenBright World School Home"
          >
            <img
              src="/genbright-logo.png"
              alt="GenBright World School Logo"
              className="gb-brand__logo"
            />
          </button>

          <nav className="gb-nav__links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              if (item.label === 'Stories') {
                return (
                  <a
                    key={item.label}
                    href="/stories"
                    className={`gb-nav__link ${activeScene === 'stories' ? 'active' : ''}`}
                    aria-current={activeScene === 'stories' ? 'page' : undefined}
                    onClick={(e) => {
                      if (onOpenStories) {
                        e.preventDefault()
                        onOpenStories()
                      }
                    }}
                  >
                    {NAV_DESTINATIONS.Stories.label}
                  </a>
                )
              }
              const isActive = activeScene === item.label.toLowerCase()
                || item.scenes.some((scene) => scene === currentSceneNumber)
              const navigate = pageActions[item.label] ?? (() => onScrollTo(item.target))
              if (item.label === 'Admissions') {
                return (
                  <details
                    key={item.label}
                    className="gb-explore-nav"
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
                    }}
                    onKeyDown={(event) => {
                      if (event.key !== 'Escape' || !event.currentTarget.open) return
                      event.currentTarget.open = false
                      event.currentTarget.querySelector('summary')?.focus()
                    }}
                  >
                    <summary className={`gb-nav__link ${isActive ? 'active' : ''}`}>
                      Admissions
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </summary>
                    <ul>
                      <li>
                        <a href={NAV_DESTINATIONS.Admissions.href} onClick={(event) => {
                          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
                          event.preventDefault()
                          const menu = event.currentTarget.closest('details')
                          if (menu) menu.open = false
                          navigate()
                        }}>{NAV_DESTINATIONS.Admissions.label}</a>
                      </li>
                      <li><a href="/contact">Contact &amp; Campus Visits</a></li>
                    </ul>
                  </details>
                )
              }
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`gb-nav__link ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={NAV_DESTINATIONS[item.label].label}
                  onClick={navigate}
                >
                  {item.label}
                </button>
              )
            })}
            <ExploreNavigation activePath={activeScene} />
          </nav>

          <div className="gb-nav__actions">
            <button
              type="button"
              className="gb-apply-btn"
              onClick={() => onOpenModal('student-application')}
            >
              Apply Now
            </button>
            <button
              type="button"
              className="gb-mobile-toggle"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

      </div>

      {/* Mobile Compact Menu */}
      {mobileMenuOpen && (
        <nav className="gb-mobile-menu" aria-label="Main navigation">
          <div className="gb-mobile-menu__links">
            <button
              type="button"
              className="gb-mobile-menu__link"
              onClick={() => {
                onScrollTo('scene-01')
                setMobileMenuOpen(false)
              }}
            >
              <span>Home</span>
            </button>
            <button
              type="button"
              className="gb-mobile-menu__link"
              onClick={() => {
                setMobileMenuOpen(false)
                if (onOpenDiscover) onOpenDiscover()
              }}
            >
              <span>{NAV_DESTINATIONS.Discover.label}</span>
            </button>
            <button
              type="button"
              className="gb-mobile-menu__link"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenDiscover2()
              }}
            >
              <span>Discover 2</span>
            </button>
            <button
              type="button"
              className="gb-mobile-menu__link"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenDiscover3()
              }}
            >
              Discover 3
            </button>
            {NAV_ITEMS.map((item) => (
              (item.label === 'Home' || item.label === 'Discover') ? null :
                item.label === 'Stories' ? (
                  <a
                    key={item.label}
                    href="/stories"
                    className="gb-mobile-menu__link"
                    aria-current={activeScene === 'stories' ? 'page' : undefined}
                    onClick={(e) => {
                      setMobileMenuOpen(false)
                      if (onOpenStories) {
                        e.preventDefault()
                        onOpenStories()
                      }
                    }}
                  >
                    <span>{NAV_DESTINATIONS[item.label].label}</span>
                  </a>
                ) :
                <button
                  key={item.label}
                  type="button"
                  className="gb-mobile-menu__link"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    if (item.label === 'Learning' && onOpenLearning) {
                      onOpenLearning()
                    } else if (item.label === 'Life' && onOpenLife) {
                      onOpenLife()
                    } else if (item.label === 'Journey' && onOpenJourney) {
                      onOpenJourney()
                    } else if (item.label === 'Community' && onOpenCommunity) {
                      onOpenCommunity()
                    } else if (item.label === 'Admissions' && onOpenAdmissions) {
                      onOpenAdmissions()
                    } else {
                      onScrollTo(item.target)
                    }
                  }}
                >
                  <span>{NAV_DESTINATIONS[item.label].label}</span>
                </button>
            ))}
            {EXPLORE_NAV_ITEMS.map(({ href, label }) => (
              <a key={href} href={href} className="gb-mobile-menu__link" aria-current={href === activeScene ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>
          <div className="gb-mobile-menu__portals" role="group" aria-label="Parent & Student Portals">
            <button
              type="button"
              className="gb-portal-btn"
              onClick={() => {
                onOpenModal('parent-portal')
                setMobileMenuOpen(false)
              }}
            >
              <svg
                className="gb-portal-btn__icon"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="gb-portal-btn__text">Parent Login</span>
            </button>
            <button
              type="button"
              className="gb-portal-btn"
              onClick={() => {
                onOpenModal('student-portal')
                setMobileMenuOpen(false)
              }}
            >
              <svg
                className="gb-portal-btn__icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              <span className="gb-portal-btn__text">Student Login</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}
