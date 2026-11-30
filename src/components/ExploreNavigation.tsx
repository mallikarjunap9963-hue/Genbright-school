import { EXPLORE_NAV_ITEMS } from '../data/storyScenes'
import './ExploreNavigation.css'

export function ExploreNavigation({ activePath }: { activePath?: string }) {
  const isActive = EXPLORE_NAV_ITEMS.some(({ href }) => href === activePath)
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
        {EXPLORE_NAV_ITEMS.map(({ href, label }) => (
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
