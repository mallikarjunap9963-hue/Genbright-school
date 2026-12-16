import './IlgShowcaseSection.css'

interface IlgCardItem {
  id: 'mastery' | 'confidence' | 'passion'
  titlePrefix: string
  titleAccent: string
  image: string
  alt: string
  description: string
  example: string
}

const ILG_CARDS: IlgCardItem[] = [
  {
    id: 'mastery',
    titlePrefix: 'ILG –',
    titleAccent: 'Learning Mastery',
    image: '/images/scene-03-learner-reading-hd.jpg',
    alt: 'A learner practising reading and study mastery at GenBright',
    description:
      'Strengthen a school skill, make sense of a tricky topic, or build a study habit that helps you learn. Your goal could be to explain your maths reasoning, understand what you read, or organise your ideas before writing.',
    example:
      'For the next three weeks, I’ll solve two maths word problems each week and explain why I chose each operation.',
  },
  {
    id: 'confidence',
    titlePrefix: 'ILG –',
    titleAccent: 'Confident Growth',
    image: '/images/scene-03-learner-project-hd.jpg',
    alt: 'Learners collaborating and sharing ideas confidently together',
    description:
      'Practise the skills that help you express yourself and work with others. Your goal could be to speak up in a group, ask for help when you’re stuck, or listen closely to a teammate’s ideas.',
    example:
      'For the next four weeks, I’ll share one idea or ask one question in a group discussion each week.',
  },
  {
    id: 'passion',
    titlePrefix: 'ILG –',
    titleAccent: 'Passion Projects',
    image: '/images/scene-03-learner-digital.webp',
    alt: 'A learner exploring a creative personal passion project',
    description:
      'Explore something you’re curious about and create something that shows what you’ve learned. You might try photography, grow a plant from seed, compose a piece of music, or build a simple game.',
    example:
      'Over four weeks, I’ll photograph the same subject in different lighting and choose five photos that show how light changes the image.',
  },
]

const ILG_STEPS = [
  {
    title: 'Choose what you want to work on.',
    description: 'Pick a skill or interest that matters to you.',
  },
  {
    title: 'Make your goal specific.',
    description: 'Describe what you want to do and give yourself a timeframe.',
  },
  {
    title: 'Take the first step.',
    description: 'Decide what you’ll practise this week and what support would help.',
  },
  {
    title: 'Reflect on your progress.',
    description: 'Look back at your work, notice what’s changed, and decide what to try next.',
  },
] as const

interface IlgShowcaseSectionProps {
  headingLevel?: 'h1' | 'h2'
  sectionClassName?: string
  id?: string
  onOpenModal?: (modalId: string) => void
}

/**
 * Single-section Individual Learners Goals (ILG) showcase rendered in a 2x2
 * soft-fade photo card grid plus bottom spec strip matching the reference layout.
 */
export function IlgShowcaseSection({
  headingLevel = 'h2',
  sectionClassName = 'gb-learn-section',
  id = 'individual-learning',
}: IlgShowcaseSectionProps) {
  const HeadingTag = headingLevel

  return (
    <section
      className={`${sectionClassName} gb-ilg-showcase`}
      id={id}
      aria-labelledby="gb-ilg-showcase-heading"
    >
      <div className="gb-container">
        <header className="gb-ilg-showcase__header">
          <HeadingTag id="gb-ilg-showcase-heading" className="gb-ilg-showcase__title">
            Individual Learners <span>Goals (ILG)</span>
          </HeadingTag>
          <p className="gb-ilg-showcase__intro">
            Individual Learners Goals (ILG) help learners at GenBright choose something that matters to them and work towards it one step at a time. Each goal gives learners a clear next step and a way to see how far they’ve come.
          </p>
          <div className="gb-ilg-showcase__actions">
            <a href="/individual-learning-goals" className="gb-btn gb-btn--primary-gold">
              Explore ILG
            </a>
          </div>
        </header>

        <div className="gb-ilg-fade-grid">
          {ILG_CARDS.map((card) => (
            <article className="gb-ilg-fade-card" key={card.id}>
              <div className="gb-ilg-fade-card__hero">
                <div className="gb-ilg-fade-card__media">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="gb-ilg-fade-card__content">
                  <h3 className="gb-ilg-fade-card__title">
                    <span className="gb-ilg-fade-card__title-prefix">{card.titlePrefix}</span>
                    <span className="gb-ilg-fade-card__title-main">{card.titleAccent}</span>
                  </h3>
                  <p className="gb-ilg-fade-card__copy">{card.description}</p>
                  <p className="gb-ilg-fade-card__example">
                    <strong>Example goal:</strong> {card.example}
                  </p>
                </div>
              </div>
            </article>
          ))}

          {/* 4th Symmetrical Card: "How to set an ILG" matching the same card design */}
          <article className="gb-ilg-fade-card gb-ilg-fade-card--steps" aria-labelledby="gb-ilg-steps-title">
            <div className="gb-ilg-steps-card__head">
              <h3 id="gb-ilg-steps-title" className="gb-ilg-fade-card__title">
                <span className="gb-ilg-fade-card__title-prefix">ILG GUIDE ·</span>
                <span className="gb-ilg-fade-card__title-main">How to set an ILG</span>
              </h3>
            </div>

            <ol className="gb-ilg-steps-card__list">
              {ILG_STEPS.map((step, index) => (
                <li className="gb-ilg-steps-card__row" key={step.title}>
                  <span className="gb-ilg-steps-card__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  )
}
