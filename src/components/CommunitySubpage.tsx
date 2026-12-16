import { useEffect, useState, type ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import {
  CommunityMemberModal,
  MentorsSection,
  ParentCircleSection,
  ParentsPartnershipSection,
  SupportiveTeamSection,
  type MentorMember,
} from './CommunitySections'
import './CommunitySubpage.css'

export type CommunitySubpageSlug = 'parents' | 'mentors' | 'support-teams'

interface CommunitySubpageConfig {
  kicker: string
  titleBase: string
  titleAccent: string
  lead: string
  breadcrumbLabel: string
  renderBody: (onSelectMember: (member: MentorMember) => void) => ReactNode
}

const COMMUNITY_SUBPAGE_CONFIG: Record<CommunitySubpageSlug, CommunitySubpageConfig> = {
  parents: {
    kicker: 'The GenBright Community · Parents',
    titleBase: 'PARENTS ARE',
    titleAccent: 'PARTNERS',
    lead: 'Building meaningful relationships between families and educators through shared understanding and discovery.',
    breadcrumbLabel: 'Parents',
    renderBody: () => (
      <>
        <ParentsPartnershipSection id="section-01" />
        <ParentCircleSection id="parent-circle" />
      </>
    ),
  },
  mentors: {
    kicker: 'Mentorship & Guidance',
    titleBase: 'OUR',
    titleAccent: 'MENTORS',
    lead: 'Educators and mentors who nurture curiosity, guide whole-child growth, and understand every learner.',
    breadcrumbLabel: 'Mentors',
    renderBody: (onSelectMember) => (
      <MentorsSection id="mentors" onSelectMember={onSelectMember} />
    ),
  },
  'support-teams': {
    kicker: 'Everyday Campus Care',
    titleBase: 'SUPPORTIVE',
    titleAccent: 'TEAM',
    lead: 'Dedicated campus operations, classroom companions, family coordination, and daily child care teams.',
    breadcrumbLabel: 'Support Teams',
    renderBody: (onSelectMember) => (
      <SupportiveTeamSection id="supportive-team" onSelectMember={onSelectMember} />
    ),
  },
}

const COMMUNITY_DIRECTORY_LINKS = [
  { label: 'Parents', href: '/parents' },
  { label: 'Little Circle', href: '/little-circle' },
  { label: 'Mentors', href: '/mentors' },
  { label: 'Support Teams', href: '/support-teams' },
  { label: 'Careers', href: '/careers' },
] as const

interface CommunitySubpageProps {
  slug: CommunitySubpageSlug
  onBackHome: (targetScene?: string) => void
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

/**
 * Dedicated page shell for Community subpages (/parents, /mentors, /support-teams),
 * preserving the existing Community hero and section designs.
 */
export function CommunitySubpage({
  slug,
  onBackHome,
  onOpenModal,
  onOpenDiscover2,
  onOpenDiscover3,
  onOpenLearning,
  onOpenLife,
  onOpenDiscover,
  onOpenJourney,
  onOpenCommunity,
  onOpenAdmissions,
  onOpenStories,
}: CommunitySubpageProps) {
  const config = COMMUNITY_SUBPAGE_CONFIG[slug]
  const [selectedMember, setSelectedMember] = useState<MentorMember | null>(null)

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [slug])

  useEffect(() => {
    if (!selectedMember) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedMember(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedMember])

  return (
    <div className={`gb-commsub-page gb-commsub-page--${slug}`}>
      <Header
        activeScene={slug}
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
        onOpenDiscover2={onOpenDiscover2}
        onOpenDiscover3={onOpenDiscover3}
        onOpenLearning={onOpenLearning}
        onOpenLife={onOpenLife}
        onOpenDiscover={onOpenDiscover}
        onOpenJourney={onOpenJourney}
        onOpenCommunity={onOpenCommunity}
        onOpenAdmissions={onOpenAdmissions}
        onOpenStories={onOpenStories}
      />

      <main className="gb-commsub-main">
        <section className="gb-community-hero is-visible" aria-label={`${config.breadcrumbLabel} Hero`}>
          <div className="gb-community-hero__banner">
            <div className="gb-container gb-community-hero__container">
              <div className="gb-community-hero__content">
                <div className="gb-community-hero__kicker-pill-wrap">
                  <span className="gb-community-hero__kicker-pill">{config.kicker}</span>
                </div>

                <h1 className="gb-community-hero__title">
                  {config.titleBase}{' '}
                  <span className="gb-community-hero__title-accent">{config.titleAccent}</span>
                </h1>

                <div className="gb-community-hero__lead-wrap">
                  <p className="gb-community-hero__lead">{config.lead}</p>
                </div>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel={config.breadcrumbLabel}
              parentItem={{ label: 'Community', href: '/community' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        <div className="gb-commsub-body">
          {config.renderBody(setSelectedMember)}
        </div>

        <section className="gb-commsub-more" aria-label="More in The GenBright Community">
          <div className="gb-container">
            <div className="gb-commsub-more__card">
              <h2 className="gb-commsub-more__title">Explore The GenBright Community</h2>
              <nav className="gb-commsub-more__nav" aria-label="Community pages">
                {COMMUNITY_DIRECTORY_LINKS.filter((item) => item.href !== `/${slug}`).map((item) => (
                  <a key={item.href} href={item.href} className="gb-commsub-more__pill">
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>
      </main>

      <CommunityMemberModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />

      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
