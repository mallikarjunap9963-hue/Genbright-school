import { EXPLORE_NAV_ITEMS, NAV_DESTINATIONS } from '../data/storyScenes'
import './ExploreNavigation.css'

const exploreMenuItems = EXPLORE_NAV_ITEMS.filter(({ href }) => href !== '/contact')

export function ExploreNavigation({ activePath }: { activePath?: string }) {
  const isActive = exploreMenuItems.some(({ href }) => href === activePath)
  return (
    <details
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
        Explore
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </summary>
      <ul>
        {exploreMenuItems.map(({ href, label }) => (
          <li key={href}>
            <a href={href} aria-current={href === activePath ? 'page' : undefined} onClick={(event) => {
              const menu = event.currentTarget.closest('details')
              if (menu) menu.open = false
            }}>{label}</a>
          </li>
        ))}
      </ul>
    </details>
  )
}

export function AdmissionsNavigation({ isActive, activePath, navigate }: {
  isActive?: boolean
  activePath?: string
  navigate?: () => void
}) {
  return (
    <details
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
      <summary className={`gb-nav__link ${isActive || activePath === '/contact' ? 'active' : ''}`}>
        Admissions
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <ul>
        <li>
          <a href={NAV_DESTINATIONS.Admissions.href} onClick={(event) => {
            if (!navigate || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            const menu = event.currentTarget.closest('details')
            if (menu) menu.open = false
            navigate()
          }}>{NAV_DESTINATIONS.Admissions.label}</a>
        </li>
        <li><a href="/contact" aria-current={activePath === '/contact' ? 'page' : undefined}>Contact &amp; Campus Visits</a></li>
      </ul>
    </details>
  )
}
