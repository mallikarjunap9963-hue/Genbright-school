interface FoodNutritionSectionProps {
  id?: string
}

/**
 * Mealtimes & Food and Nutrition bento editorial section shared by LifePage
 * and the standalone Food and Nutrition page.
 */
export function FoodNutritionSection({ id = 'life-scene-05' }: FoodNutritionSectionProps) {
  return (
    <section className="gb-scene05-editorial-section" id={id} aria-label="Mealtimes">
      <div className="gb-container gb-scene05-bento">
        {/* Row 1: Editorial Intro (Left) + Featured Horizontal Card (Right) */}
        <div className="gb-scene05-bento__top">
          <div className="gb-scene05-cell gb-scene05-cell--header">
            <h2 className="gb-scene05-editorial-title">
              <span className="gb-scene05-title-dark">FOOD, NOURISHMENT AND</span>{' '}
              <span className="gb-scene05-title-gold">INDEPENDENCE</span>
            </h2>

            <p className="gb-scene05-editorial-lead">
              Did my child eat well today? It is a simple question that can stay with you all afternoon.
            </p>

            <div className="gb-scene05-actions">
              <a href="/food-and-nutrition" className="gb-btn gb-btn--primary-gold">
                Explore Food and Nutrition
              </a>
            </div>
          </div>

          <article className="gb-scene05-card">
            <div className="gb-scene05-card__media">
              <img
                src="/images/life-dining-rainbow.jpg"
                alt="GenBright students dining around a round table with the Eat the Rainbow nutrition mural and serving station behind them"
                className="gb-scene05-editorial-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="gb-scene05-card__panel">
              <div className="gb-scene05-card__badge" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                  <path d="M7 2v20" />
                  <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                </svg>
              </div>
              <p className="gb-scene05-card__copy">
                Families should communicate dietary needs so the school can respond within its verified food and care arrangements.
              </p>
              <span className="gb-scene05-card__rule" aria-hidden="true" />
            </div>
          </article>
        </div>

        {/* Row 2: Two Equal Horizontal Bento Cards */}
        <div className="gb-scene05-bento__bottom">
          <article className="gb-scene05-card">
            <div className="gb-scene05-card__media">
              <img
                src="/images/life-dining-mentor-conversation.jpg"
                alt="GenBright mentor sitting at the dining table sharing a meal and conversation with students"
                className="gb-scene05-editorial-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="gb-scene05-card__panel">
              <div className="gb-scene05-card__badge" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="3.5" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a3.5 3.5 0 0 1 0 6.75" />
                </svg>
              </div>
              <p className="gb-scene05-card__copy">
                Mealtimes also offer opportunities for routines, conversation, self-care and growing independence.
              </p>
              <span className="gb-scene05-card__rule" aria-hidden="true" />
            </div>
          </article>

          <article className="gb-scene05-card">
            <div className="gb-scene05-card__media">
              <img
                src="/images/life-dining-independence.jpg"
                alt="Students smiling and eating independently from steel meal trays with water bottles"
                className="gb-scene05-editorial-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="gb-scene05-card__panel">
              <div className="gb-scene05-card__badge" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <p className="gb-scene05-card__copy">
                Children practise handwashing, managing belongings and communicating their needs.
              </p>
              <span className="gb-scene05-card__rule" aria-hidden="true" />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
