interface BreadcrumbParentItem {
  label: string
  href: string
}

interface HeroBreadcrumbProps {
  currentLabel: string
  parentItem?: BreadcrumbParentItem
  onBackHome?: (targetSceneId?: string) => void
  className?: string
}

export function HeroBreadcrumb({
  currentLabel,
  parentItem,
  onBackHome,
  className = '',
}: HeroBreadcrumbProps) {
  return (
    <nav
      className={`gb-container gb-disc-hero__breadcrumb${className ? ` ${className}` : ''}`}
      aria-label="Breadcrumb"
    >
      <ol className="gb-disc-hero__breadcrumb-list">
        <li>
          <a
            href="/"
            className="gb-disc-hero__breadcrumb-link"
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
              if (onBackHome) {
                event.preventDefault()
                onBackHome()
              }
            }}
          >
            Home
          </a>
        </li>
        {parentItem && (
          <>
            <li className="gb-disc-hero__breadcrumb-sep" aria-hidden="true">
              /
            </li>
            <li>
              <a href={parentItem.href} className="gb-disc-hero__breadcrumb-link">
                {parentItem.label}
              </a>
            </li>
          </>
        )}
        <li className="gb-disc-hero__breadcrumb-sep" aria-hidden="true">
          /
        </li>
        <li className="gb-disc-hero__breadcrumb-current" aria-current="page">
          {currentLabel}
        </li>
      </ol>
    </nav>
  )
}
