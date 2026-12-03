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
  const [discoverMenuOpen, setDiscoverMenuOpen] = useState(false)
  const discoverWrapRef = useRef<HTMLDivElement | null>(null)
  const closeTimerRef = useRef<number | null>(null)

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
        setDiscoverMenuOpen(false)
      }
    }
    const handleOutside = (e: MouseEvent) => {
      if (discoverWrapRef.current && !discoverWrapRef.current.contains(e.target as Node)) {
        setDiscoverMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleEscape)
    document.addEventListener('mousedown', handleOutside)
    return () => {
      window.removeEventListener('keydown', handleEscape)
      document.removeEventListener('mousedown', handleOutside)
    }
  }, [])

  const cancelDiscoverClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const scheduleDiscoverClose = () => {
    cancelDiscoverClose()
    closeTimerRef.current = window.setTimeout(() => setDiscoverMenuOpen(false), 160)
  }

  const currentSceneNumber = STORY_SCENES.find((scene) => scene.id === activeScene)?.number

  return (
    <header className={`gb-header ${scrolled ? 'gb-header--scrolled' : ''}`}>
      {/* Top Navy Utility Bar */}
      <div className="gb-header__utility">
        <div className="gb-container gb-header__utility-inner">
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
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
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
            const isActive =
              item.label === 'Discover'
                ? activeScene === 'discover'
                : item.label === 'Journey'
                  ? activeScene === 'journey'
                  : item.label === 'Community'
                    ? activeScene === 'community'
                    : item.label === 'Admissions'
                      ? activeScene === 'admissions'
                      : item.scenes.some((scene) => scene === currentSceneNumber)
            if (item.label === 'Home') {
              return (
                <div
                  key={item.label}
                  ref={discoverWrapRef}
                  className="gb-nav__discover-wrap"
                  onMouseEnter={() => {
                    cancelDiscoverClose()
                    setDiscoverMenuOpen(true)
                  }}
                  onMouseLeave={scheduleDiscoverClose}
                >
                  <div className="gb-nav__discover-split">
                    <button
                      type="button"
                      className={`gb-nav__link ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        setDiscoverMenuOpen(false)
                        onScrollTo(item.target)
                      }}
                    >
                      {item.label}
                    </button>
                    <button
                      type="button"
                      className={`gb-nav__discover-toggle ${discoverMenuOpen ? 'is-open' : ''}`}
                      aria-label="Toggle Home menu"
                      aria-expanded={discoverMenuOpen}
                      aria-haspopup="true"
                      onFocus={() => {
                        cancelDiscoverClose()
                        setDiscoverMenuOpen(true)
                      }}
                      onClick={() => setDiscoverMenuOpen((open) => !open)}
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                  </div>

                  {discoverMenuOpen && (
                    <div className="gb-d2-dropdown gb-home-d2-dropdown" role="menu">
                      <button
                        type="button"
                        role="menuitem"
                        className="gb-d2-dropdown__item is-current"
                        onClick={() => {
                          setDiscoverMenuOpen(false)
                          onScrollTo(item.target)
                        }}
                      >
                        <strong>Home</strong>
                        <span>Explore the main school story</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="gb-d2-dropdown__item"
                        onClick={() => {
                          setDiscoverMenuOpen(false)
                          onOpenDiscover2()
                        }}
                      >
                        <strong>Discover 2</strong>
                        <span>Full-screen campus video showcase</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="gb-d2-dropdown__item"
                        onClick={() => {
                          setDiscoverMenuOpen(false)
                          onOpenDiscover3()
                        }}
                      >
                        <strong>Discover 3</strong>
                        <span>Violet campus hero showcase</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="gb-d2-dropdown__item"
                        onClick={() => {
                          setDiscoverMenuOpen(false)
                          if (onOpenJourney) onOpenJourney()
                        }}
                      >
                        <strong>Your Child's Journey</strong>
                        <span>Seed to Flourish · 5 Learning Communities</span>
                      </button>
                    </div>
                  )}
                </div>
              )
            }
            return (
              <button
                key={item.label}
                type="button"
                className={`gb-nav__link ${isActive ? 'active' : ''}`}
                aria-label={NAV_DESTINATIONS[item.label].label}
                onClick={() => {
                  if (item.label === 'Discover' && onOpenDiscover) {
                    onOpenDiscover()
                  } else if (item.label === 'Learning' && onOpenLearning) {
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
            onClick={() => onOpenModal('admissions')}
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
