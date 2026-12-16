import { useEffect, useMemo, useState } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HeroBreadcrumb } from './HeroBreadcrumb'
import { PARENT_FAQ_CATEGORIES } from '../data/parentFaqs'
import './ParentQuestionsPage.css'

interface ParentQuestionsPageProps {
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

export function ParentQuestionsPage({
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
}: ParentQuestionsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [openKey, setOpenKey] = useState<string | null>('learning-at-genbright:0')

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredCategories = useMemo(() => {
    return PARENT_FAQ_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory,
    )
      .map((cat) => {
        if (!normalizedQuery) return cat
        const matchingItems = cat.items.filter(
          (item) =>
            item.question.toLowerCase().includes(normalizedQuery) ||
            item.answer.toLowerCase().includes(normalizedQuery) ||
            item.tableRows?.some(
              (row) =>
                row.pathway.toLowerCase().includes(normalizedQuery) ||
                row.hours.toLowerCase().includes(normalizedQuery),
            ),
        )
        return { ...cat, items: matchingItems }
      })
      .filter((cat) => cat.items.length > 0)
  }, [selectedCategory, normalizedQuery])

  const totalAllQuestions = PARENT_FAQ_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0,
  )

  const totalVisibleQuestions = filteredCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0,
  )

  const renderTwoToneTitle = (title: string) => {
    const words = title.trim().split(/\s+/)
    if (words.length <= 1) {
      return <span className="gb-faqp-title-black">{title}</span>
    }
    const splitIndex = Math.ceil(words.length / 2)
    return (
      <>
        <span className="gb-faqp-title-black">{words.slice(0, splitIndex).join(' ')} </span>
        <span className="gb-faqp-title-yellow">{words.slice(splitIndex).join(' ')}</span>
      </>
    )
  }

  return (
    <div className="gb-faqp-page">
      <Header
        activeScene="parent-questions"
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

      <main className="gb-faqp-main">
        {/* HERO SECTION */}
        <section className="gb-learn-hero gb-faqp-hero" aria-labelledby="gb-faqp-hero-title">
          <div className="gb-learn-hero__banner">
            <div className="gb-container gb-learn-hero__container">
              <div className="gb-learn-hero__content">
                <div className="gb-learn-hero__kicker-pill-wrap">
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                  <span className="gb-learn-hero__kicker-pill">ADMISSIONS · PARENT QUESTIONS</span>
                  <span className="gb-learn-hero__kicker-line" aria-hidden="true" />
                </div>

                <h1 id="gb-faqp-hero-title" className="gb-learn-hero__title">
                  <span className="gb-learn-hero__title-line1">GenBright World School</span>
                  <span className="gb-learn-hero__title-accent">FAQ</span>
                </h1>

                <div className="gb-learn-hero__lead-wrap">
                  <p className="gb-learn-hero__lead">
                    Answers for prospective parents and families preparing to join GenBright.
                  </p>
                </div>
              </div>
            </div>

            <HeroBreadcrumb
              currentLabel="Parent Questions"
              parentItem={{ label: 'Admissions', href: '/admissions' }}
              onBackHome={onBackHome}
            />
          </div>
        </section>

        {/* TWO-COLUMN SIDEBAR DIRECTORY + THEME FAQ ACCORDION */}
        <section className="gb-faqp-section" aria-label="Parent Questions">
          <div className="gb-container">
            <div className="gb-faqp-layout">
              <aside className="gb-faqp-sidebar" aria-label="Filter parent questions">
                <div className="gb-faqp-sidebar__card">
                  <div className="gb-faqp-sidebar__head">
                    <span className="gb-faqp-sidebar__eyebrow">FAQ Directory</span>
                    <h2 className="gb-faqp-sidebar__heading">
                      <span className="gb-faqp-title-black">Browse </span>
                      <span className="gb-faqp-title-yellow">Topics</span>
                    </h2>
                    <p className="gb-faqp-sidebar__count">
                      Showing <strong>{totalVisibleQuestions}</strong> of {totalAllQuestions} questions
                    </p>
                  </div>

                  <div className="gb-faqp-search-wrap">
                    <label htmlFor="gb-faqp-search" className="gb-faqp-sr-only">
                      Search parent questions
                    </label>
                    <svg
                      className="gb-faqp-search-icon"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                    <input
                      id="gb-faqp-search"
                      type="search"
                      className="gb-faqp-search-input"
                      placeholder="Search hours, Cambridge, ILG..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="gb-faqp-tabs" role="tablist" aria-label="FAQ categories">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedCategory === 'all'}
                      className={`gb-faqp-tab${selectedCategory === 'all' ? ' is-active' : ''}`}
                      onClick={() => setSelectedCategory('all')}
                    >
                      <span className="gb-faqp-tab__num">All</span>
                      <span className="gb-faqp-tab__label">All Questions</span>
                      <span className="gb-faqp-tab__count">{totalAllQuestions}</span>
                    </button>
                    {PARENT_FAQ_CATEGORIES.map((category, idx) => (
                      <button
                        key={category.id}
                        type="button"
                        role="tab"
                        aria-selected={selectedCategory === category.id}
                        className={`gb-faqp-tab${selectedCategory === category.id ? ' is-active' : ''}`}
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        <span className="gb-faqp-tab__num">0{idx + 1}</span>
                        <span className="gb-faqp-tab__label">{category.title}</span>
                        <span className="gb-faqp-tab__count">{category.items.length}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="gb-faqp-help-card">
                  <span className="gb-faqp-help-card__eyebrow">Admissions Support</span>
                  <h3 className="gb-faqp-help-card__title">
                    Still have <span>questions?</span>
                  </h3>
                  <p className="gb-faqp-help-card__copy">
                    Reach our admissions office or arrange a visit to our Mokila campus.
                  </p>
                  <ul className="gb-faqp-help-card__list">
                    <li>
                      <a href="tel:+919884335050">+91 988 433 5050</a>
                    </li>
                    <li>
                      <a href="mailto:admissions@genbright.in">admissions@genbright.in</a>
                    </li>
                    <li>5-159, Donthanpalle, Mokila, Hyderabad 501203</li>
                  </ul>
                  <a href="/enquiry" className="gb-btn gb-btn--primary-gold gb-faqp-help-card__cta">
                    Enquire Now
                  </a>
                </div>
              </aside>

              <div className="gb-faqp-content">
                {filteredCategories.length === 0 ? (
                  <div className="gb-faqp-empty">
                    <p>No matching questions found for “{searchQuery}”.</p>
                    <button
                      type="button"
                      className="gb-faqp-reset-btn"
                      onClick={() => {
                        setSearchQuery('')
                        setSelectedCategory('all')
                      }}
                    >
                      Show All Questions
                    </button>
                  </div>
                ) : (
                  <div className="gb-faqp-categories">
                    {filteredCategories.map((category) => {
                      const realIndex = PARENT_FAQ_CATEGORIES.findIndex(
                        (cat) => cat.id === category.id,
                      )
                      const categoryNumber = String(realIndex + 1).padStart(2, '0')
                      return (
                        <div key={category.id} className="gb-faqp-group" id={category.id}>
                          <div className="gb-faqp-group__header">
                            <span className="gb-faqp-group__num">{categoryNumber}</span>
                            <h2 className="gb-faqp-group__title">
                              {renderTwoToneTitle(category.title)}
                            </h2>
                            <span className="gb-faqp-group__count">
                              {category.items.length}{' '}
                              {category.items.length === 1 ? 'question' : 'questions'}
                            </span>
                          </div>

                          <div className="gb-faqp-list">
                      {category.items.map((item, itemIdx) => {
                        const key = `${category.id}:${itemIdx}`
                        const isOpen = openKey === key || Boolean(normalizedQuery)
                        return (
                          <article
                            key={item.question}
                            className={`gb-faqp-card${isOpen ? ' is-open' : ''}`}
                          >
                            <button
                              type="button"
                              className="gb-faqp-card__trigger"
                              aria-expanded={isOpen}
                              onClick={() => setOpenKey(isOpen ? null : key)}
                            >
                              <span className="gb-faqp-card__num" aria-hidden="true">
                                {String(itemIdx + 1).padStart(2, '0')}
                              </span>
                              <span className="gb-faqp-card__q">{item.question}</span>
                              <span className="gb-faqp-card__toggle" aria-hidden="true">
                                <svg
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <polyline points="6 9 12 15 18 9" />
                                </svg>
                              </span>
                            </button>

                            {isOpen && (
                              <div className="gb-faqp-card__body">
                                {!item.tableRows && (
                                  <p className="gb-faqp-card__answer">{item.answer}</p>
                                )}

                                {item.tableRows && (
                                  <div className="gb-faqp-table-wrap">
                                    <table className="gb-faqp-table">
                                      <thead>
                                        <tr>
                                          <th>Pathway</th>
                                          <th>School hours</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {item.tableRows.map((row) => (
                                          <tr key={row.pathway}>
                                            <td>{row.pathway}</td>
                                            <td>{row.hours}</td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                )}
                              </div>
                            )}
                          </article>
                        )
                      })}
                    </div>
                  </div>
                      )
                    })}
              </div>
            )}

                <p className="gb-faqp-summary">
                  Showing {totalVisibleQuestions} parent{' '}
                  {totalVisibleQuestions === 1 ? 'question' : 'questions'}.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onScrollTo={(id) => onBackHome(id)}
        onOpenModal={onOpenModal}
      />
    </div>
  )
}
