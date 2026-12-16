import { useState, useEffect, useRef } from 'react'
import { NAV_DESTINATIONS, NAV_ITEMS } from '../data/storyScenes'
import './HeaderMenu.css'

const ABOUT_US_LINKS = [
  { label: 'Our Story', href: '/about-us#our-story' },
  { label: 'Our Founders', href: '/#scene-07' },
  { label: 'Our Advisors', href: '/about-us#our-advisors' },
]

const PROGRAM_LINKS = ['Seed', 'Sprout', 'Sapling', 'Bloom', 'Flourish'].map((label) => ({
  label,
  href: `${NAV_DESTINATIONS.Program.href}/${label.toLowerCase()}`,
}))

const MENU_GROUPS = {
  'About Us': ABOUT_US_LINKS,
  Program: PROGRAM_LINKS,
  Learning: [
    { label: 'Philosophy', href: '/philosophy' },
    { label: 'ILG', href: '/individual-learning-goals' },
    { label: 'A Day at GenBright', href: '/a-day-at-genbright' },
    { label: 'GLIP', href: '/glip' },
    { label: 'Learning Centres', href: '/learning-centres' },
  ],
  Life: [
    { label: 'Campus', href: '/campus' },
    { label: 'Academic Calendar', href: '/calendar' },
    { label: 'Food and Nutrition', href: '/food-and-nutrition' },
    { label: 'Sports', href: '/sports' },
    { label: 'Experiences and Experiments', href: '/experiences-and-experiments' },
    { label: 'Weekend Club', href: '/weekend-club' },
  ],
  Community: [
    { label: 'Parents', href: '/parents' },
    { label: 'Little Circle', href: '/little-circle' },
    { label: 'Mentors', href: '/mentors' },
    { label: 'Support Teams', href: '/support-teams' },
    NAV_DESTINATIONS.Careers,
  ],
  Media: [
    { label: 'News', href: '/news' },
    { label: 'Social Media', href: '/social-media' },
    { label: 'Gallery', href: '/gallery' },
  ],
  Admissions: [
    { label: 'Admission Journey', href: '/admissions#admission-process' },
    { label: 'Enquiry', href: '/enquiry' },
    { label: 'Visit', href: '/admissions#admission-invitation' },
    { label: 'Parent Questions', href: '/parent-questions' },
  ],
}

type MenuGroup = keyof typeof MENU_GROUPS

const RELATED_PAGE_GROUPS: Partial<Record<string, MenuGroup>> = {
  '/campus': 'Life',
  '/weekend-club': 'Life',
  calendar: 'Life',
  'food-and-nutrition': 'Life',
  sports: 'Life',
  'experiences-and-experiments': 'Life',
  ilg: 'Learning',
  'learning-centres': 'Learning',
  'a-day-at-genbright': 'Learning',
  glip: 'Learning',
  philosophy: 'Learning',
  '/little-circle': 'Community',
  '/careers': 'Community',
  parents: 'Community',
  mentors: 'Community',
  'support-teams': 'Community',
  '/contact': 'Admissions',
  enquiry: 'Admissions',
  'parent-questions': 'Admissions',
  '/media': 'Media',
  news: 'Media',
  'social-media': 'Media',
  stories: 'Media',
}

const MENU_PHOTOS: Record<MenuGroup | 'Home', string> = {
  Home: 'scene-06-campus-building-hd.jpg',
  'About Us': 'scene-06-circle-assembly.jpg',
  Program: 'scene-03-learner-project.webp',
  Learning: 'academically-prepared-students.jpg',
  Life: 'scene-06-outdoor-craft.jpg',
  Community: 'news-events/school-community.webp',
  Media: 'news-events/stage-gathering.webp',
  Admissions: 'scene-15-next-chapter-buses-hd.jpg',
}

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

export function Header({ activeScene, onScrollTo, onOpenModal, onOpenLearning, onOpenLife, onOpenDiscover, onOpenJourney, onOpenCommunity, onOpenAdmissions }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuGroup, setMenuGroup] = useState<MenuGroup>('About Us')
  const [mobileGroup, setMobileGroup] = useState<MenuGroup | null>(null)
  const [previewHome, setPreviewHome] = useState(false)
  const menuRef = useRef<HTMLDialogElement>(null)
  const submenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const menu = menuRef.current
    if (menuOpen && menu && !menu.open) menu.showModal()
    if (!menuOpen && menu?.open) menu.close()
  }, [menuOpen])

  const currentPhoto = MENU_PHOTOS[previewHome ? 'Home' : menuGroup]
  const relatedPageGroup = activeScene.startsWith('event:') ? 'Media' : RELATED_PAGE_GROUPS[activeScene]

  const pageActions = {
    Home: () => onScrollTo('scene-01'),
    'About Us': onOpenDiscover,
    Program: onOpenJourney,
    Learning: onOpenLearning,
    Life: onOpenLife,
    Community: onOpenCommunity,
    Admissions: onOpenAdmissions,
  }
  const renderSubmenuLinks = (group: MenuGroup) => (
    <ul>
      {MENU_GROUPS[group].map(({ href, label }) => (
        <li key={label}>
          <a
            href={href}
            aria-current={
              href === activeScene ||
              (href === '/learning-centres' && activeScene === 'learning-centres') ||
              (href === '/a-day-at-genbright' && activeScene === 'a-day-at-genbright') ||
              (href === '/glip' && activeScene === 'glip') ||
              (href === '/philosophy' && activeScene === 'philosophy') ||
              (href === '/calendar' && activeScene === 'calendar') ||
              (href === '/food-and-nutrition' && activeScene === 'food-and-nutrition') ||
              (href === '/sports' && activeScene === 'sports') ||
              (href === '/experiences-and-experiments' && activeScene === 'experiences-and-experiments') ||
              (href === '/parents' && activeScene === 'parents') ||
              (href === '/mentors' && activeScene === 'mentors') ||
              (href === '/support-teams' && activeScene === 'support-teams') ||
              (href === '/news' && activeScene === 'news') ||
              (href === '/social-media' && activeScene === 'social-media') ||
              (href === '/gallery' && activeScene === 'stories') ||
              (href === '/enquiry' && activeScene === 'enquiry') ||
              (href === '/parent-questions' && activeScene === 'parent-questions') ||
              (href === '/individual-learning-goals' && activeScene === 'ilg') ||
              activeScene === `program-stage:${label.toLowerCase()}`
                ? 'page'
                : undefined
            }
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  )

  const renderMenuGroup = (group: MenuGroup, isActive: boolean) => {
    const label = group === 'Admissions' ? 'Admissions & Contact Us' : group
    const navigate = group === 'Media' ? undefined : pageActions[group]
    const mobileSubmenuId = 'gb-mobile-menu-' + group.toLowerCase().replaceAll(' ', '-')

    return (
      <div
        className="gb-menu-overlay__item"
        key={group}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') {
            setPreviewHome(false)
            setMenuGroup(group)
          }
        }}
      >
        <a
          className={!previewHome && menuGroup === group ? 'gb-nav__link active' : 'gb-nav__link'}
          href={NAV_DESTINATIONS[group].href}
          aria-current={isActive ? 'page' : undefined}
          onFocus={() => {
            setPreviewHome(false)
            setMenuGroup(group)
          }}
          onClick={(event) => {
            if (!navigate || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            navigate()
          }}
        >
          {label}
        </a>
        <button
          type="button"
          className="gb-menu-overlay__submenu-toggle"
          data-menu-group
          aria-label={label + ' submenu'}
          aria-controls="gb-menu-submenu"
          aria-pressed={menuGroup === group}
          onClick={(event) => {
            setMenuGroup(group)
            if (event.detail === 0) {
              requestAnimationFrame(() => submenuRef.current?.querySelector('a')?.focus())
            }
          }}
        >
          <span aria-hidden="true">Links</span>
        </button>
        <button
          type="button"
          className="gb-menu-overlay__mobile-toggle"
          data-menu-group
          aria-label={label + ' submenu'}
          aria-controls={mobileSubmenuId}
          aria-expanded={mobileGroup === group}
          onClick={() => setMobileGroup((current) => current === group ? null : group)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <div className="gb-menu-overlay__mobile-submenu" id={mobileSubmenuId} hidden={mobileGroup !== group}>
          {renderSubmenuLinks(group)}
        </div>
      </div>
    )
  }

  return (
    <header className={`gb-header ${scrolled ? 'gb-header--scrolled' : ''}`}>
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

          <div className="gb-nav__logins">
            <button
              type="button"
              className="gb-portal-btn"
              onClick={() => onOpenModal('parent-portal')}
              aria-label="Parent Login"
            >
              <svg
                className="gb-portal-btn__icon"
                width="19"
                height="19"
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
              onClick={() => onOpenModal('student-portal')}
              aria-label="Student Login"
            >
              <svg
                className="gb-portal-btn__icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 13.5L5.5 13v3.5c0 1.93 2.91 3.5 6.5 3.5s6.5-1.57 6.5-3.5V13L12 16.5z" />
              </svg>
              <span className="gb-portal-btn__text">Student Login</span>
            </button>
            <a
              className="gb-header__careers"
              href={NAV_DESTINATIONS.Careers.href}
              aria-current={activeScene === NAV_DESTINATIONS.Careers.href ? 'page' : undefined}
            >
              <span className="gb-portal-btn__text">{NAV_DESTINATIONS.Careers.label}</span>
            </a>
          </div>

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
              className="gb-menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-haspopup="dialog"
              aria-controls="gb-header-menu"
              aria-expanded={menuOpen}
            >
              <span className="gb-menu-toggle__icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="gb-header-menu"
        className="gb-menu-overlay"
        aria-label="Site menu"
        onCancel={(event) => {
          event.preventDefault()
          setMenuOpen(false)
        }}
      >
        <div className="gb-menu-overlay__layout">
          <div className="gb-menu-overlay__photo" aria-hidden="true">
            {Object.values(MENU_PHOTOS).map((photo) => (
              <img
                key={photo}
                src={'/images/' + photo}
                alt=""
                loading="lazy"
                decoding="async"
                data-current={photo === currentPhoto ? '' : undefined}
              />
            ))}
          </div>
          <div className="gb-menu-overlay__content">
            <div className="gb-menu-overlay__top">
              <img src="/genbright-logo.png" alt="GenBright World School" />
              <button className="gb-menu-overlay__close" type="button" onClick={() => setMenuOpen(false)} aria-label="Close navigation menu">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
                  <path d="m6.5 6.5 11 11m0-11-11 11" />
                </svg>
              </button>
            </div>
            <nav
              className="gb-menu-overlay__navigation"
              aria-label="Main navigation"
              onClick={(event) => {
                if ((event.target as Element).closest('button:not([data-menu-group]), a')) {
                  if (menuRef.current?.open) menuRef.current.close()
                  setMenuOpen(false)
                }
              }}
            >
              <div className="gb-menu-overlay__primary">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.label === 'Home'
                    ? activeScene === 'home' || activeScene.startsWith('scene-')
                    : activeScene === item.target || activeScene === item.label.toLowerCase() || relatedPageGroup === item.label
                  if (item.label === 'About Us' || item.label === 'Program' || item.label === 'Learning' || item.label === 'Life' || item.label === 'Community' || item.label === 'Media' || item.label === 'Admissions') {
                    return renderMenuGroup(item.label, isActive)
                  }
                  const navigate = pageActions[item.label] ?? (() => onScrollTo(item.target))
                  return (
                    <button
                      key={item.label}
                      type="button"
                      className="gb-nav__link"
                      aria-current={isActive ? 'page' : undefined}
                      aria-label={NAV_DESTINATIONS[item.label].label}
                      onPointerEnter={() => setPreviewHome(true)}
                      onPointerLeave={() => setPreviewHome(false)}
                      onFocus={() => setPreviewHome(true)}
                      onBlur={() => setPreviewHome(false)}
                      onClick={() => {
                        setPreviewHome(false)
                        navigate()
                      }}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
              <div className="gb-menu-overlay__explore" id="gb-menu-submenu" ref={submenuRef}>
                <div
                  className={previewHome ? 'gb-menu-overlay__submenu gb-menu-overlay__submenu--hidden' : 'gb-menu-overlay__submenu'}
                  key={menuGroup}
                  aria-hidden={previewHome || undefined}
                >
                  {renderSubmenuLinks(menuGroup)}
                </div>
              </div>
            </nav>
          </div>
        </div>
      </dialog>
    </header>
  )
}
