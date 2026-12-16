import { COMMUNITY_MENTORS, type MentorMember } from '../data/communityMembers'
import './MentorsPageSection.css'

interface MentorsPageSectionProps {
  id?: string
  onSelectMember: (member: MentorMember) => void
}

function renderTwoToneName(name: string) {
  const words = name.trim().split(/\s+/)
  if (words.length <= 1) {
    return <span className="gb-mentorp-title-black">{name}</span>
  }
  const splitIndex = Math.ceil(words.length / 2)
  return (
    <>
      <span className="gb-mentorp-title-black">{words.slice(0, splitIndex).join(' ')} </span>
      <span className="gb-mentorp-title-yellow">{words.slice(splitIndex).join(' ')}</span>
    </>
  )
}

/**
 * Standalone editorial showcase layout for /mentors, rendering all 3 mentors
 * simultaneously with left spotlight copy + numbered focus areas and a
 * right-side circular warm-gold portrait stage.
 */
export function MentorsPageSection({
  id = 'mentors',
  onSelectMember,
}: MentorsPageSectionProps) {
  return (
    <section
      id={id}
      className="gb-mentorp-section"
      aria-label="Our Mentors"
    >
      <div className="gb-container">
        <div className="gb-mentorp-stack">
          {COMMUNITY_MENTORS.map((mentor, mentorIdx) => {
            const mentorNum = String(mentorIdx + 1).padStart(2, '0')
            return (
              <article key={mentor.id} className="gb-mentorp-card">
                <div className="gb-mentorp-left">
                  <span className="gb-mentorp-role-pill">
                    {mentorNum} · {mentor.role}
                  </span>

                  <h2 className="gb-mentorp-heading">
                    {renderTwoToneName(mentor.name)}
                  </h2>

                  <div className="gb-mentorp-rule" aria-hidden="true" />

                  <p className="gb-mentorp-desc">{mentor.description}</p>

                  <div className="gb-mentorp-focus" aria-label="Key Responsibilities">
                    <span className="gb-mentorp-focus-label">Key Responsibilities</span>
                    <ul className="gb-mentorp-list">
                      {mentor.focusAreas.map((area, areaIdx) => (
                        <li key={area} className="gb-mentorp-item">
                          <span className="gb-mentorp-item__num">
                            {String(areaIdx + 1).padStart(2, '0')}
                          </span>
                          <span className="gb-mentorp-item__name">{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="gb-mentorp-actions">
                    <button
                      type="button"
                      className="gb-btn"
                      onClick={() => onSelectMember(mentor)}
                    >
                      <span>View Full Profile</span>
                    </button>
                  </div>
                </div>

                <div className="gb-mentorp-right">
                  <div className="gb-mentorp-stage">
                    <button
                      type="button"
                      className="gb-mentorp-portrait-btn"
                      onClick={() => onSelectMember(mentor)}
                      aria-label={`Open full profile for ${mentor.name}`}
                    >
                      <img
                        src={mentor.image}
                        alt={`${mentor.name} — ${mentor.role}`}
                        className="gb-mentorp-portrait"
                        style={{ objectPosition: mentor.objectPosition }}
                      />
                      <span className="gb-mentorp-portrait-cta">View Full Profile</span>
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
