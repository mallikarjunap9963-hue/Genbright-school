import { createPortal } from 'react-dom'

export interface MentorMember {
  id: string
  name: string
  role: string
  sectionTag: string
  image: string
  objectPosition: string
  description: string
  focusAreas: string[]
}

const COMMUNITY_MENTORS: MentorMember[] = [
  {
    id: 'mentor-saritha',
    name: 'SARITHA NARMETHA',
    role: 'HOA (HEAD OF ADMINISTRATION)',
    sectionTag: 'Our Mentors',
    image: '/images/scene-07-leader-04-hd.jpg',
    objectPosition: '50% 18%',
    description:
      'Oversees school administration, daily campus coordination, and parent-school communication at GenBright World School so families and mentors experience warm, seamless support every day.',
    focusAreas: [
      'School Administration & Campus Systems',
      'Parent Communication & Family Support',
      'Daily Operational Coordination',
    ],
  },
  {
    id: 'mentor-abinaya',
    name: 'ABINAYA P',
    role: 'LEAD MENTOR',
    sectionTag: 'Our Mentors',
    image: '/images/mentor-abinaya.jpg',
    objectPosition: '50% 15%',
    description:
      'Guides mentoring practices across learning spaces, supporting educators and learners in cultivating curiosity, whole-child growth, and thoughtful inquiry at GenBright World School.',
    focusAreas: [
      'Curriculum & Inquiry Mentoring',
      'Educator Guidance & Classroom Culture',
      'Whole-Child Progress & Reflection',
    ],
  },
  {
    id: 'mentor-neelima',
    name: 'Neelima Goel',
    role: 'Downtime Lead | AI Learning Lead',
    sectionTag: 'Our Mentors',
    image: '/images/mentor-neelima.jpg',
    objectPosition: '50% 15%',
    description:
      'Leads mindful downtime experiences and AI Learning initiatives at GenBright, balancing restorative reflection with responsible, future-ready exploration across learning stages.',
    focusAreas: [
      'Mindful Downtime & Student Wellbeing',
      'AI Learning Integration & Exploration',
      'Reflective Habits & Responsible Tech',
    ],
  },
]

const SUPPORTIVE_TEAM: MentorMember[] = [
  {
    id: 'support-operations',
    name: 'Campus & Safety Operations',
    role: 'Operations & Facility Support',
    sectionTag: 'Supportive Team',
    image: '/images/scene-07-leader-02-hd.jpg',
    objectPosition: '50% 18%',
    description:
      'Maintains safe, clean, and welcoming learning spaces across classrooms, outdoor play zones, and our seven-acre campus so learners thrive comfortably every day.',
    focusAreas: [
      'Campus Safety & Daily Readiness',
      'Classroom & Outdoor Facility Care',
      'Healthy Learning Environment Standards',
    ],
  },
  {
    id: 'support-classroom',
    name: 'Classroom & Learning Companion',
    role: 'Mentor Assistant & Student Care',
    sectionTag: 'Supportive Team',
    image: '/images/scene-07-leader-03-hd.jpg',
    objectPosition: '50% 15%',
    description:
      'Provides a steady, caring presence beside learners during everyday classroom routines, collaborative projects, and transitions across stages.',
    focusAreas: [
      'Daily Classroom Assistance',
      'Small-Group & Project Support',
      'Warm Transition & Routine Care',
    ],
  },
  {
    id: 'support-admin',
    name: 'Admissions & Parent Coordination',
    role: 'Administration & Family Care',
    sectionTag: 'Supportive Team',
    image: '/images/supportive-team-admissions.jpg',
    objectPosition: '50% 15%',
    description:
      'Supports families through campus visits, admissions conversations, records coordination, and everyday school-home communication with clarity and warmth.',
    focusAreas: [
      'Family Enquiries & Campus Tours',
      'Admissions Records & Onboarding',
      'Parent Desk Coordination',
    ],
  },
  {
    id: 'support-wellbeing',
    name: 'Child Care & Activity Support',
    role: 'Daily Wellbeing & Guidance',
    sectionTag: 'Supportive Team',
    image: '/images/supportive-team-wellbeing.jpg',
    objectPosition: '50% 15%',
    description:
      'Nurtures children during hands-on studio blocks, outdoor activity time, and shared campus routines with attentive care and encouragement.',
    focusAreas: [
      'Daily Child Wellbeing & Comfort',
      'Hands-On Activity Supervision',
      'Supportive Campus Routines',
    ],
  },
]

function CommunityExploreButton({
  href,
  label,
  align = 'center',
}: {
  href: string
  label: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={`gb-comm-section-actions${align === 'left' ? ' gb-comm-section-actions--left' : ''}`}>
      <a href={href} className="gb-comm-careers-explore-btn">
        <span>{label}</span>
        <span className="gb-comm-careers-explore-circle" aria-hidden="true">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7 M7 7h10v10" />
          </svg>
        </span>
      </a>
    </div>
  )
}

interface SectionActionProps {
  id?: string
  ctaHref?: string
  ctaLabel?: string
}

export function ParentsPartnershipSection({
  id = 'section-01',
  ctaHref,
  ctaLabel,
}: SectionActionProps) {
  return (
    <section
      id={id}
      className="gb-comm-section gb-comm-section--white gb-comm-row-section gb-comm-collage-section"
      aria-label="Parents are Partners"
    >
      <div className="gb-container">
        <div className="gb-comm-row-card gb-comm-row-card--01">
          <div className="gb-comm-collage-layout">
            {/* Left Column: Overlapping Photographic Collage with circular contour */}
            <div className="gb-comm-collage-media-wrap">
              <div className="gb-comm-collage-media">
                <div className="gb-comm-collage-circle-doodle" aria-hidden="true" />
                <div className="gb-comm-collage-img-box gb-comm-collage-img-box--secondary">
                  <img
                    src="/images/news-events/classroom-gathering.webp"
                    alt="Families and educators gathered together in a GenBright classroom"
                    className="gb-comm-collage-img"
                    loading="lazy"
                  />
                </div>
                <div className="gb-comm-collage-img-box gb-comm-collage-img-box--primary">
                  <img
                    src="/images/scene-13-educator-mentoring-hd.jpg"
                    alt="GenBright parents and educators in collaborative partnership"
                    className="gb-comm-collage-img"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Editorial Copy & 4 Pillars with Website Theme Colors */}
            <div className="gb-comm-collage-content">
              <div className="gb-comm-collage-intro">
                <div className="gb-comm-pill-header">
                  <span className="gb-comm-pill gb-comm-pill--green">The community at a glance</span>
                </div>
                <h2 className="gb-comm-collage-title">
                  <span className="gb-comm-title-dark">Parents are partners, </span>
                  <span className="gb-comm-title-accent">not spectators</span>
                </h2>
                <p className="gb-comm-text gb-comm-collage-lead">
                  Nobody knows your child quite like you do. You know the stories behind their smiles, the questions they ask at bedtime, their small victories, worries and emerging dreams.
                </p>
                <p className="gb-comm-text">
                  Through our Fix Parent Partnership Centre, GenBright seeks to build meaningful relationships between families and educators. We value conversations that help us understand each child more fully, celebrate progress, discuss challenges and work together when children need support.
                </p>
              </div>

              <div className="gb-comm-pillars-wrapper">
                <div className="gb-comm-collage-pillars">
                  <div className="gb-comm-collage-pillar-step">
                    <div className="gb-comm-pillar-badge gb-comm-pillar-badge--teal" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                      </svg>
                    </div>
                    <span className="gb-comm-pillar-name">Understand</span>
                  </div>

                  <div className="gb-comm-pillar-arrow" aria-hidden="true">
                    <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 6h20M16 1.5l5 4.5-5 4.5" />
                    </svg>
                  </div>

                  <div className="gb-comm-collage-pillar-step">
                    <div className="gb-comm-pillar-badge gb-comm-pillar-badge--yellow" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </div>
                    <span className="gb-comm-pillar-name">Celebrate</span>
                  </div>

                  <div className="gb-comm-pillar-arrow" aria-hidden="true">
                    <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 6h20M16 1.5l5 4.5-5 4.5" />
                    </svg>
                  </div>

                  <div className="gb-comm-collage-pillar-step">
                    <div className="gb-comm-pillar-badge gb-comm-pillar-badge--blue" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                    </div>
                    <span className="gb-comm-pillar-name">Discuss</span>
                  </div>

                  <div className="gb-comm-pillar-arrow" aria-hidden="true">
                    <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 6h20M16 1.5l5 4.5-5 4.5" />
                    </svg>
                  </div>

                  <div className="gb-comm-collage-pillar-step">
                    <div className="gb-comm-pillar-badge gb-comm-pillar-badge--coral" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </div>
                    <span className="gb-comm-pillar-name">Work Together</span>
                  </div>
                </div>
              </div>

              {ctaHref && ctaLabel && (
                <CommunityExploreButton href={ctaHref} label={ctaLabel} align="left" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ParentCircleSection({
  id = 'section-02',
  ctaHref,
  ctaLabel,
}: SectionActionProps) {
  return (
    <section
      id={id}
      className="gb-comm-section gb-comm-row-section gb-comm-parent-circle-section"
      aria-label="The Parent Circle"
    >
      <div className="gb-container">
        <div className="gb-comm-row-card gb-comm-row-card--02">
          <div className="gb-comm-circle-header">
            <div className="gb-comm-pill-header">
              <span className="gb-comm-pill gb-comm-pill--gold">Four pillars of parent partnership</span>
            </div>
            <h2 className="gb-comm-circle-title">
              <span className="gb-comm-title-dark">The </span>
              <span className="gb-comm-title-accent">Parent Circle</span>
            </h2>
            <p className="gb-comm-circle-subtitle">
              What if a parent meeting felt more like a discovery? Imagine entering your child’s learning world through experiences rather than a report card: a science activity, a mathematical challenge, a creative task, or a moment of movement and reflection.
            </p>
            <p className="gb-comm-circle-lead">
              The GenBright Parent Circle is conceived as a space for connection, conversation and shared discovery. Through interactive experiences and dialogue, families gain a deeper understanding of what happens at school.
            </p>
          </div>

          <div className="gb-comm-circle-gallery">
            <div className="gb-comm-circle-card">
              <div className="gb-comm-circle-photo-wrap">
                <img
                  src="/images/scene-09-motion-science-inquiry-hd.jpg"
                  alt="Hands-on science inquiry and discovery station"
                  className="gb-comm-circle-photo"
                  loading="lazy"
                />
              </div>
              <div className="gb-comm-circle-card-meta">
                <div className="gb-comm-circle-outline-btn">Science Activity</div>
              </div>
            </div>

            <div className="gb-comm-circle-card">
              <div className="gb-comm-circle-photo-wrap">
                <img
                  src="/images/scene-06-classroom-puzzle-hd.jpg"
                  alt="Mathematical puzzles and hands-on reasoning station"
                  className="gb-comm-circle-photo"
                  loading="lazy"
                />
              </div>
              <div className="gb-comm-circle-card-meta">
                <div className="gb-comm-circle-outline-btn">Mathematical Challenge</div>
              </div>
            </div>

            <div className="gb-comm-circle-card">
              <div className="gb-comm-circle-photo-wrap">
                <img
                  src="/images/scene-08-centre-art-hd.jpg"
                  alt="Creative art studio and hands-on design station"
                  className="gb-comm-circle-photo"
                  loading="lazy"
                />
              </div>
              <div className="gb-comm-circle-card-meta">
                <div className="gb-comm-circle-outline-btn">Creative Task</div>
              </div>
            </div>

            <div className="gb-comm-circle-card">
              <div className="gb-comm-circle-photo-wrap">
                <img
                  src="/images/scene-06-campus-sports-hd.jpg"
                  alt="Outdoor movement, sport agility and reflection station"
                  className="gb-comm-circle-photo"
                  loading="lazy"
                />
              </div>
              <div className="gb-comm-circle-card-meta">
                <div className="gb-comm-circle-outline-btn">Movement &amp; Reflection</div>
              </div>
            </div>
          </div>

          {ctaHref && ctaLabel && (
            <CommunityExploreButton href={ctaHref} label={ctaLabel} />
          )}
        </div>
      </div>
    </section>
  )
}

interface MemberSectionProps extends SectionActionProps {
  onSelectMember: (member: MentorMember) => void
}

export function MentorsSection({
  id = 'mentors',
  onSelectMember,
  ctaHref,
  ctaLabel,
}: MemberSectionProps) {
  return (
    <section
      id={id}
      className="gb-comm-section gb-comm-section--white gb-comm-mentors-section"
      aria-labelledby="gb-comm-mentors-heading"
    >
      <div className="gb-container">
        <div className="gb-comm-row-card">
          <div className="gb-comm-circle-header gb-comm-mentors-header">
            <div className="gb-comm-pill-header">
              <span className="gb-comm-pill gb-comm-pill--gold">Mentorship &amp; Guidance</span>
            </div>
            <h2 id="gb-comm-mentors-heading" className="gb-comm-circle-title">
              <span className="gb-comm-title-dark">OUR </span>
              <span className="gb-comm-title-accent">MENTORS</span>
            </h2>
          </div>

          <div className="gb-comm-mentors-grid">
            {COMMUNITY_MENTORS.map((mentor) => (
              <button
                key={mentor.id}
                type="button"
                className="gb-comm-mentor-card"
                onClick={() => onSelectMember(mentor)}
                aria-label={`View profile and description of ${mentor.name}, ${mentor.role}`}
              >
                <div className="gb-comm-mentor-photo-wrap">
                  <img
                    src={mentor.image}
                    alt={`${mentor.name} — ${mentor.role}`}
                    className="gb-comm-mentor-photo"
                    style={{ objectPosition: mentor.objectPosition }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="gb-comm-mentor-name">{mentor.name}</h3>
                <p className="gb-comm-mentor-role">{mentor.role}</p>
              </button>
            ))}
          </div>

          {ctaHref && ctaLabel && (
            <CommunityExploreButton href={ctaHref} label={ctaLabel} />
          )}
        </div>
      </div>
    </section>
  )
}

export function SupportiveTeamSection({
  id = 'supportive-team',
  onSelectMember,
  ctaHref,
  ctaLabel,
}: MemberSectionProps) {
  return (
    <section
      id={id}
      className="gb-comm-section gb-comm-section--cream gb-comm-support-section"
      aria-labelledby="gb-comm-support-heading"
    >
      <div className="gb-container">
        <div className="gb-comm-row-card">
          <div className="gb-comm-circle-header gb-comm-mentors-header">
            <div className="gb-comm-pill-header">
              <span className="gb-comm-pill gb-comm-pill--gold">Everyday Campus Care</span>
            </div>
            <h2 id="gb-comm-support-heading" className="gb-comm-circle-title">
              <span className="gb-comm-title-dark">SUPPORTIVE </span>
              <span className="gb-comm-title-accent">TEAM</span>
            </h2>
          </div>

          <div className="gb-comm-support-grid">
            {SUPPORTIVE_TEAM.map((member) => (
              <button
                key={member.id}
                type="button"
                className="gb-comm-mentor-card"
                onClick={() => onSelectMember(member)}
                aria-label={`View role and description of ${member.name}, ${member.role}`}
              >
                <div className="gb-comm-mentor-photo-wrap">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    className="gb-comm-mentor-photo"
                    style={{ objectPosition: member.objectPosition }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="gb-comm-mentor-name">{member.name}</h3>
                <p className="gb-comm-mentor-role">{member.role}</p>
              </button>
            ))}
          </div>

          {ctaHref && ctaLabel && (
            <CommunityExploreButton href={ctaHref} label={ctaLabel} />
          )}
        </div>
      </div>
    </section>
  )
}

export function CommunityMemberModal({
  member,
  onClose,
}: {
  member: MentorMember | null
  onClose: () => void
}) {
  if (!member) return null

  return createPortal(
    <div
      className="gb-comm-member-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gb-comm-member-modal-title"
      onClick={onClose}
    >
      <div
        className="gb-comm-member-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="gb-comm-member-modal__close"
          onClick={onClose}
          aria-label="Close member description"
        >
          ×
        </button>

        <div className="gb-comm-member-modal__header">
          <div className="gb-comm-member-modal__avatar">
            <img
              src={member.image}
              alt={`${member.name} — ${member.role}`}
              style={{ objectPosition: member.objectPosition }}
            />
          </div>
          <div className="gb-comm-member-modal__heading">
            <span className="gb-comm-member-modal__badge">{member.sectionTag}</span>
            <h3 id="gb-comm-member-modal-title" className="gb-comm-member-modal__name">
              {member.name}
            </h3>
            <p className="gb-comm-member-modal__role">{member.role}</p>
          </div>
        </div>

        <div className="gb-comm-member-modal__body">
          <p className="gb-comm-member-modal__desc">{member.description}</p>
          <div className="gb-comm-member-modal__focus">
            <span className="gb-comm-member-modal__focus-label">Key Responsibilities</span>
            <ul className="gb-comm-member-modal__list">
              {member.focusAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
