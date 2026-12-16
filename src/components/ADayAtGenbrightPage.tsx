import { useEffect, type CSSProperties } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import './ADayAtGenbrightPage.css'

type DayIconKind =
  | 'welcome'
  | 'blocks'
  | 'nature'
  | 'meals'
  | 'making'
  | 'quiet'
  | 'books'
  | 'sports'
  | 'stem'
  | 'projects'
  | 'core'

interface DayActivityBlock {
  num: string
  title: string
  paragraphs: readonly string[]
  icon: DayIconKind
  wide?: boolean
  image?: string
  imageAlt?: string
}

interface SchoolStageSchedule {
  id: 'pre-primary' | 'primary' | 'middle-school'
  stageHeading: string
  intro: string
  image: string
  alt: string
  accent: string
  accentBg: string
  accentBorder: string
  barGradient: string
  blocks: readonly DayActivityBlock[]
}

const DAY_AT_GENBRIGHT_STAGES: readonly SchoolStageSchedule[] = [
  {
    id: 'pre-primary',
    stageHeading: 'Pre-Primary (PP)',
    intro:
      'A familiar rhythm helps young children settle in, explore through play, and become more independent. Activities and their order can vary with the group. The timings shown for Middle School describe the core learning block.',
    image: '/images/scene-02-happy-blocks-hd.jpg',
    alt: 'Pre-Primary (PP) at GenBright',
    accent: '#ffc548',
    accentBg: '#f4f6f9',
    accentBorder: 'rgba(3, 30, 60, 0.16)',
    barGradient: 'linear-gradient(90deg, #003469 0%, #ffc548 100%)',
    blocks: [
      {
        num: '01',
        title: 'Welcome and circle time',
        paragraphs: [
          'Children greet familiar adults and friends and gather for songs, stories, rhymes, or a simple feelings check-in. A familiar song or a moment to put materials away helps them move from one activity to the next.',
        ],
        icon: 'welcome',
        image: '/images/scene-06-circle-assembly-hd.jpg',
        imageAlt: 'Children and educators gathered together in morning circle time',
      },
      {
        num: '02',
        title: 'Play, language, and early number work',
        paragraphs: [
          'Children handle and arrange materials, explore textures, count objects, and talk about what they notice. Stories, pretend play, and conversation give them reasons to use new words and share ideas.',
        ],
        icon: 'blocks',
        image: '/images/scene-06-classroom-puzzle-hd.jpg',
        imageAlt: 'Young learner exploring shapes and early number materials at a desk',
      },
      {
        num: '03',
        title: 'Outdoor movement and nature',
        paragraphs: [
          'Outdoor play gives children space to move, explore, and play with others. In the garden, they might collect fallen leaves, compare textures, carry water, or notice how the ground changes after rain.',
        ],
        icon: 'nature',
        image: '/images/scene-04-sandbox-inquiry-hd.jpg',
        imageAlt: 'Children exploring outdoors in the sand play and nature area',
      },
      {
        num: '04',
        title: 'Shared meals and everyday care',
        paragraphs: [
          'Mealtimes and familiar care routines give children opportunities to take turns, ask for help, and practise doing things for themselves.',
        ],
        icon: 'meals',
        image: '/images/life-dining-independence.jpg',
        imageAlt: 'Children enjoying shared meals together in the dining area',
      },
      {
        num: '05',
        title: 'Making and playing together',
        paragraphs: [
          'Children try ways of putting materials together and describe what they made. Stories, puppets, and role-play help them practise joining a game, sharing materials, and saying how they feel.',
        ],
        icon: 'making',
        image: '/images/scene-02-happy-craft-hd.jpg',
        imageAlt: 'Children collaborating on a hands-on craft model together',
      },
      {
        num: '06',
        title: 'Quiet time and reflection',
        paragraphs: [
          'A shared story, quiet drawing, or time with a familiar activity helps children settle. They can show something they made or tell an adult what caught their attention.',
        ],
        icon: 'quiet',
        image: '/images/scene-03-learner-reading-hd.jpg',
        imageAlt: 'Learner relaxing with a story book during quiet reflection time',
      },
    ],
  },
  {
    id: 'primary',
    stageHeading: 'Primary',
    intro:
      'Primary learners build foundations in reading, writing, and maths and use those skills in investigations, creative work, and projects.',
    image: '/images/handson-classroom-desks.jpg',
    alt: 'Primary at GenBright',
    accent: '#003469',
    accentBg: '#f4f6f9',
    accentBorder: 'rgba(3, 30, 60, 0.16)',
    barGradient: 'linear-gradient(90deg, #031e3c 0%, #003469 60%, #ffc548 100%)',
    blocks: [
      {
        num: '01',
        title: 'Arrival and check-in',
        paragraphs: [
          'Children reconnect with their group through conversation or circle time. They can share how they are feeling and settle into focused work.',
        ],
        icon: 'welcome',
      },
      {
        num: '02',
        title: 'Focused reading, writing, and maths',
        paragraphs: [
          'Teachers introduce and revisit concepts through direct teaching, materials, and inquiry. Learners might discuss a reading passage, organise their ideas before writing, or use materials to explain how they solved a maths problem.',
        ],
        icon: 'books',
      },
      {
        num: '03',
        title: 'Movement, sports, and outdoor play',
        paragraphs: [
          'Physical activity is part of the school day. Games and sports give children opportunities to build coordination, practise teamwork, and return to learning with renewed attention.',
        ],
        icon: 'sports',
      },
      {
        num: '04',
        title: 'Farm and STEM inquiry',
        paragraphs: [
          'Learners observe, measure, compare, and record what they find. For example, they might compare how plants grow in two conditions, track the changes, and use drawings or a table to explain what they noticed.',
        ],
        icon: 'stem',
      },
      {
        num: '05',
        title: 'Projects, creative work, and life skills',
        paragraphs: [
          'A group might sketch a shelter for a garden creature, compare measurements, build a model, and revise it after testing. Shared tasks give learners practice in listening, dividing responsibilities, and explaining their decisions.',
        ],
        icon: 'projects',
      },
      {
        num: '06',
        title: 'Pause, share, and reflect',
        paragraphs: [
          'Quiet time can include reading, resting, or time with friends. Learners can show their work, explain a choice they made, and describe one thing they would try differently next time.',
        ],
        icon: 'quiet',
      },
    ],
  },
  {
    id: 'middle-school',
    stageHeading: 'Middle School',
    intro:
      'Middle School learners develop academic understanding through focused core learning, then apply what they know in workshops, experiments, and projects.',
    image: '/images/scene-08-centre-ai-hd.jpg',
    alt: 'Middle School at GenBright',
    accent: '#031e3c',
    accentBg: '#f4f6f9',
    accentBorder: 'rgba(3, 30, 60, 0.16)',
    barGradient: 'linear-gradient(90deg, #031e3c 0%, #003469 65%, #ffc548 100%)',
    blocks: [
      {
        num: '01',
        title: 'Arrival and check-in',
        paragraphs: [
          'Conversations and check-ins give learners a chance to connect with their group and get ready for focused work.',
        ],
        icon: 'welcome',
        image: '/images/scene-08-centre-community-hd.jpg',
        imageAlt: 'Middle School learners connecting with peers and mentors during check-in',
      },
      {
        num: '02',
        title: 'Core learning | 2 hours',
        paragraphs: [
          'The core session runs in three 40-minute blocks. Each block includes 20 minutes of adaptive digital learning in the GenBright Learning Intelligence Program (GLIP) and 20 minutes of real-time mentor learning. Across the session, this adds up to 60 minutes of digital learning and 60 minutes with a mentor.',
          'Digital activities start from the learner’s current understanding. Using GenBright My Space, the learner and mentor review the work, discuss the learner’s reasoning, revisit a concept where needed, and agree on what to try next.',
        ],
        icon: 'core',
        wide: true,
        image: '/images/assessment-flip-mentor-students.jpg',
        imageAlt: 'Middle School learners working with a mentor and digital learning tools',
      },
      {
        num: '03',
        title: 'Workshops, experiments, and projects',
        paragraphs: [
          'Later in the day, learners apply concepts in practical work. They might test a prototype, investigate a real-world question, or develop a product or service. They can present what they made, explain who it is for and what they tested, and use feedback to revise it.',
        ],
        icon: 'projects',
        image: '/images/scene-08-centre-making-hd.jpg',
        imageAlt: 'Middle School learners building prototypes and projects in the making workshop',
      },
      {
        num: '04',
        title: 'Movement, interests, and practical skills',
        paragraphs: [
          'Sports and physical activity are part of the day. Project work gives learners a chance to practise technical skills alongside collaboration. Learners can also pursue a next step towards an Individual Learner Goal (ILG) connected to a personal interest.',
        ],
        icon: 'sports',
        image: '/images/scene-08-centre-sports-hd.jpg',
        imageAlt: 'Learners engaged in outdoor sports, movement, and collaborative teamwork',
      },
      {
        num: '05',
        title: 'Downtime and reflection',
        paragraphs: [
          'Quiet wakefulness gives learners time to process the day. Reading, a quiet activity outdoors, or another settling activity can give them space to pause and consider what they want to work on next.',
        ],
        icon: 'quiet',
        image: '/images/cambridge-student-reading-library.jpg',
        imageAlt: 'Middle School learner reading quietly during downtime and reflection',
      },
    ],
  },
] as const

function DayBlockIcon({ kind }: { kind: DayIconKind }) {
  switch (kind) {
    case 'welcome':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      )
    case 'blocks':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="13" width="8" height="8" rx="1.8" />
          <rect x="13" y="13" width="8" height="8" rx="1.8" />
          <rect x="8" y="3" width="8" height="8" rx="1.8" />
        </svg>
      )
    case 'nature':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      )
    case 'meals':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8Z" />
          <path d="M6 2v3M10 2v3M14 2v3" />
        </svg>
      )
    case 'making':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.99 6.5 17.5 2 12 2Z" />
        </svg>
      )
    case 'books':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      )
    case 'sports':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      )
    case 'stem':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 2v7.31l-4.89 8.15A2 2 0 0 0 6.83 20.5h10.34a2 2 0 0 0 1.72-3.04L14 9.31V2" />
          <path d="M8.5 2h7" />
          <path d="M7 16h10" />
        </svg>
      )
    case 'projects':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </svg>
      )
    case 'core':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
          <path d="m9 10 2 2 4-4" />
        </svg>
      )
    case 'quiet':
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
        </svg>
      )
  }
}

/** Renders the 3-column activity block grid for Primary and Middle School stages. */
function StageBlocksGrid({ blocks }: { blocks: readonly DayActivityBlock[] }) {
  return (
    <div className="gb-adayp-blocks-grid" role="list">
      {blocks.map((block) => {
        const textContent = (
          <>
            <div className="gb-adayp-block-card__head">
              <span className="gb-adayp-block-card__num" aria-hidden="true">
                {block.num}
              </span>
              <span className="gb-adayp-block-card__icon" aria-hidden="true">
                <DayBlockIcon kind={block.icon} />
              </span>
            </div>

            <h3 className="gb-adayp-block-card__title">{block.title}</h3>

            <div className="gb-adayp-block-card__prose">
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </>
        )

        return (
          <article
            key={block.num}
            role="listitem"
            className={`gb-adayp-block-card${block.wide ? ' gb-adayp-block-card--wide' : ''}${block.image ? ' gb-adayp-block-card--split' : ''}`}
          >
            <span className="gb-adayp-block-card__top-bar" aria-hidden="true" />

            {block.image ? (
              <>
                <div className="gb-adayp-block-card__body">{textContent}</div>
                <div className="gb-adayp-block-card__media">
                  <img
                    className="gb-adayp-block-card__split-img"
                    src={block.image}
                    alt={block.imageAlt ?? block.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </>
            ) : (
              textContent
            )}
          </article>
        )
      })}
    </div>
  )
}

interface ADayAtGenbrightPageProps {
  onBackHome: (targetScene?: string) => void
  onOpenModal: (modalId: string) => void
  onOpenDiscover2: () => void
  onOpenDiscover3: () => void
  onOpenLearning?: (sectionId?: string) => void
  onOpenLife?: (sectionId?: string) => void
  onOpenDiscover?: (sectionId?: string) => void
  onOpenJourney?: (sectionId?: string) => void
  onOpenCommunity?: (sectionId?: string) => void
  onOpenAdmissions?: (sectionId?: string) => void
  onOpenStories?: () => void
}

export function ADayAtGenbrightPage({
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
}: ADayAtGenbrightPageProps) {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <div className="gb-adayp-page">
      <Header
        activeScene="a-day-at-genbright"
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
        onOpenDiscover2={onOpenDiscover2}
        onOpenDiscover3={onOpenDiscover3}
        onOpenLearning={() => onOpenLearning?.()}
        onOpenLife={() => onOpenLife?.()}
        onOpenDiscover={() => onOpenDiscover?.()}
        onOpenJourney={() => onOpenJourney?.()}
        onOpenCommunity={() => onOpenCommunity?.()}
        onOpenAdmissions={() => onOpenAdmissions?.()}
        onOpenStories={onOpenStories}
      />

      <main className="gb-adayp-main">
        {/* HERO SECTION */}
        <section className="gb-learn-hero gb-adayp-hero" aria-labelledby="gb-adayp-hero-title">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                <h1 id="gb-adayp-hero-title" className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">A Day at</span>
                  <span className="gb-learn-hero__title-accent">GenBright</span>
                </h1>

                <nav className="gb-adayp-stage-nav" aria-label="School stages">
                  {DAY_AT_GENBRIGHT_STAGES.map((stage) => (
                    <a
                      key={stage.id}
                      href={`#${stage.id}`}
                      className="gb-adayp-stage-nav__pill"
                    >
                      {stage.stageHeading}
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel="A Day at GenBright"
              parentItem={{ label: 'Learning', href: '/learning' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        {/* THREE SCHOOL STAGES FROM PDF */}
        {DAY_AT_GENBRIGHT_STAGES.map((stage, stageIdx) => (
          <section
            key={stage.id}
            id={stage.id}
            className={`gb-adayp-stage-section gb-adayp-stage-section--${stage.id}`}
            aria-labelledby={`gb-adayp-heading-${stage.id}`}
            style={
              {
                '--stage-accent': stage.accent,
                '--stage-bg': stage.accentBg,
                '--stage-border': stage.accentBorder,
                '--stage-bar': stage.barGradient,
              } as CSSProperties
            }
          >
            <div className="gb-container">
              {/* Stage Banner Split Card */}
              <div className={`gb-adayp-stage-intro${stageIdx % 2 === 1 ? ' gb-adayp-stage-intro--reverse' : ''}`}>
                <div className="gb-adayp-stage-intro__content">
                  <span className="gb-adayp-stage-intro__num" aria-hidden="true">
                    0{stageIdx + 1}
                  </span>
                  <h2 id={`gb-adayp-heading-${stage.id}`} className="gb-adayp-stage-intro__title">
                    {stage.stageHeading}
                  </h2>
                  <p className="gb-adayp-stage-intro__copy">{stage.intro}</p>
                </div>

                <div className="gb-adayp-stage-intro__media">
                  <img
                    className="gb-adayp-stage-intro__img"
                    src={stage.image}
                    alt={stage.alt}
                    loading={stageIdx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
              </div>

              {/* Stage Daily Rhythm Cards */}
              {stage.id === 'pre-primary' ? (
                <div className="gb-adayp-pp-grid" role="list">
                  {stage.blocks.map((block) => (
                    <article
                      key={block.num}
                      role="listitem"
                      className="gb-adayp-pp-card"
                    >
                      <div className="gb-adayp-pp-card__body">
                        <span className="gb-adayp-pp-card__icon" aria-hidden="true">
                          <DayBlockIcon kind={block.icon} />
                        </span>

                        <h3 className="gb-adayp-pp-card__title">{block.title}</h3>

                        <div className="gb-adayp-pp-card__prose">
                          {block.paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                        </div>
                      </div>

                      {block.image && (
                        <div className="gb-adayp-pp-card__media">
                          <img
                            className="gb-adayp-pp-card__img"
                            src={block.image}
                            alt={block.imageAlt ?? block.title}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ) : stage.id === 'primary' ? null : (
                <StageBlocksGrid blocks={stage.blocks} />
              )}
            </div>

            {stage.id === 'primary' && (
              <div className="gb-adayp-primary-cards-band">
                <div className="gb-container">
                  <StageBlocksGrid blocks={stage.blocks} />
                </div>
              </div>
            )}
          </section>
        ))}
      </main>

      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
