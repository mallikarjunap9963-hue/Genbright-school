export function FoodNutritionPageSection() {
  return (
    <section
      className="gb-foodp-section"
      id="food-and-nutrition"
      aria-labelledby="gb-foodp-title"
    >
      <div className="gb-container">
        {/* 1. Editorial Split: Dining Hall & Meal Overview */}
        <div className="gb-foodp-intro">
          <figure className="gb-foodp-intro__media">
            <img
              src="/images/life-dining-rainbow.jpg"
              alt="GenBright students dining around a round table with the Eat the Rainbow nutrition mural behind them"
              loading="eager"
              decoding="async"
            />
            <figcaption className="gb-foodp-intro__badge">
              Midday Meal &amp; Friendship
            </figcaption>
          </figure>

          <div className="gb-foodp-intro__copy">
            <span className="gb-foodp-kicker">MEALTIMES · DAILY CARE</span>
            <h2 id="gb-foodp-title" className="gb-foodp-title">
              <span>Food, Nourishment</span>{' '}
              <span className="gb-foodp-title__accent">and Independence</span>
            </h2>
            <p className="gb-foodp-lead">
              Did my child eat well today? It is a simple question that can stay with you all afternoon.
            </p>
            <p>
              At GenBright, mealtimes are unhurried moments designed for nourishment, comfort, and daily connection. Children sit together around shared tables alongside familiar educators, turning lunch and snack breaks into calm, social routines.
            </p>
            <p>
              Families can opt into the school’s paid lunch and snack service or send lunch and snacks from home — keeping nutrition thoughtful, transparent, and responsive to each child.
            </p>
          </div>
        </div>

        {/* 2. Two-Column Vertical Showcase Cards */}
        <div className="gb-foodp-cards">
          <article className="gb-foodp-card">
            <div className="gb-foodp-card__media">
              <img
                src="/images/life-dining-mentor-conversation.jpg"
                alt="GenBright mentor sitting at the dining table sharing a meal and conversation with students"
                loading="lazy"
                decoding="async"
              />
              <span className="gb-foodp-card__num gb-foodp-card__num--gold" aria-hidden="true">
                01
              </span>
            </div>
            <div className="gb-foodp-card__body">
              <h3 className="gb-foodp-card__title">Shared Conversation &amp; Connection</h3>
              <p>
                Mealtimes also offer opportunities for routines, conversation, self-care and growing independence.
              </p>
            </div>
          </article>

          <article className="gb-foodp-card">
            <div className="gb-foodp-card__media">
              <img
                src="/images/life-dining-independence.jpg"
                alt="Students smiling and eating independently from steel meal trays with water bottles"
                loading="lazy"
                decoding="async"
              />
              <span className="gb-foodp-card__num gb-foodp-card__num--green" aria-hidden="true">
                02
              </span>
            </div>
            <div className="gb-foodp-card__body">
              <h3 className="gb-foodp-card__title">Everyday Self-Care &amp; Routines</h3>
              <p>
                Children practise handwashing, managing belongings and communicating their needs.
              </p>
            </div>
          </article>
        </div>

        {/* 3. Dietary Needs & Meal Arrangement Callout */}
        <aside className="gb-foodp-callout" aria-label="Dietary needs and meal arrangements">
          <div className="gb-foodp-callout__icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </div>
          <div className="gb-foodp-callout__content">
            <h3 className="gb-foodp-callout__title">Allergies &amp; Dietary Communication</h3>
            <p>
              Families should communicate dietary needs — including allergies or food preferences — so the school can discuss meal options and respond within its verified food and care arrangements.
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
