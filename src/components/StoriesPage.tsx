import { useRef, useState } from 'react'
import { BRAND_INFO, HERO_VIDEO_REELS, STORY_SCENES } from '../data/storyScenes'
import './StoriesPage.css'

const stories = [
  { category: 'Classrooms and inquiry', title: 'What happens if we try this?', image: 'scene-09-motion-science-inquiry-hd.jpg', alt: 'Students and a mentor gathered around a science activity', copy: 'A question can turn a classroom into a place of discovery.' },
  { category: 'Farm and nature', title: 'A little closer to nature', image: 'gallery-motion-nature.jpg', alt: 'Children exploring the natural world outdoors', copy: 'Time outdoors gives children room to notice, wonder and get their hands dirty.' },
  { category: 'Sports and movement', title: 'Finding their feet', image: 'scene-09-motion-football-hd.jpg', alt: 'Children playing football together', copy: 'On the field, children practise courage, coordination and playing as a team.' },
  { category: 'Arts and making', title: 'An idea takes shape', image: 'scene-06-outdoor-craft-hd.jpg', alt: 'Children working with craft materials outdoors', copy: 'Working with their hands gives children another way to express what they imagine.' },
  { category: 'Field experiences', title: 'Learning in the open', image: 'scene-10-campus-field-hd.jpg', alt: 'Open field on the GenBright campus', copy: 'Taking learning outside gives children space to observe, move and explore.' },
  { category: 'Celebrations and student projects', title: 'Look what we made', image: 'scene-09-motion-student-work-hd.jpg', alt: 'A display of student work', copy: 'Sharing what they make gives children a chance to celebrate their ideas and each other.' },
]

const filters = ['All experiences', ...stories.map(({ category }) => category)]
const homeGallery = STORY_SCENES.find(({ id }) => id === 'scene-09')!

export function StoriesPage() {
  const [filter, setFilter] = useState(filters[0])
  const [selected, setSelected] = useState<(typeof stories)[number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visibleStories = filter === filters[0] ? stories : stories.filter(({ category }) => category === filter)

  return (
    <main className="gb-stories">
      <section className="gb-stories__hero" aria-labelledby="stories-title">
        <div className="gb-container gb-stories__hero-inner">
          <div>
            <p className="gb-stories__eyebrow">Gallery &amp; Stories</p>
            <h1 id="stories-title" className="gb-scene09-mosaic-headline">
              <span className="gb-scene09-headline__dark">{homeGallery.titleDark}</span>{' '}
              <span className="gb-scene09-headline__gold">{homeGallery.titleGrey}</span>
            </h1>
            <p className="gb-scene09-mosaic-copy">{homeGallery.copy}</p>
            <div className="gb-stories__actions">
              <a className="gb-stories__button" href="#stories-gallery">{homeGallery.primaryCta.label} <span aria-hidden="true">↓</span></a>
              <a className="gb-stories__text-link" href="#stories-film"><span aria-hidden="true">▶</span> Watch School Films</a>
            </div>
          </div>
          <figure className="gb-stories__hero-photo">
            <img src="/images/scene-09-motion-paper-globe-hd.jpg" alt="Children showing a handmade paper globe" fetchPriority="high" />
            <figcaption>Making and discovering together</figcaption>
          </figure>
        </div>
      </section>

      <section id="stories-gallery" aria-labelledby="stories-gallery-title">
        <div className="gb-container">
          <h2 id="stories-gallery-title">Explore by experience</h2>
          <div className="gb-stories__filters" role="group" aria-label="Filter the gallery">
            {filters.map((category) => (
              <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
                {category}
              </button>
            ))}
          </div>
          <div className="gb-stories__grid">
            {visibleStories.map((story) => (
              <button className="gb-stories__card" key={story.category} type="button" aria-haspopup="dialog" onClick={() => {
                setSelected(story)
                dialog.current?.showModal()
              }}>
                <img src={`/images/${story.image}`} alt="" loading="lazy" />
                <span className="gb-stories__card-body">
                  <span className="gb-stories__eyebrow">{story.category}</span>
                  <span className="gb-stories__card-title">{story.title}</span>
                  <span>{story.copy}</span>
                  <span className="gb-stories__card-arrow" aria-hidden="true">↗</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="gb-stories__film" id="stories-film" aria-labelledby="stories-film-title">
        <div className="gb-container gb-stories__film-inner">
          <div>
            <p className="gb-stories__eyebrow">School film</p>
            <h2 id="stories-film-title">Wonder in nature</h2>
          </div>
          <video controls playsInline preload="none" src={HERO_VIDEO_REELS[0].videoUrl} poster="/images/gallery-motion-nature.jpg" aria-label="Wonder in nature school film" />
        </div>
      </section>

      <section className="gb-stories__visit" aria-labelledby="stories-visit-title">
        <div className="gb-container gb-stories__visit-inner">
          <div>
            <h2 id="stories-visit-title">Come see for yourself.</h2>
            <p>Explore the campus and meet the people who help children learn and grow.</p>
          </div>
          <a className="gb-stories__button" href={`mailto:${BRAND_INFO.email}?subject=Campus%20visit%20enquiry`}>Visit Our Campus <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <dialog className="gb-stories__dialog" ref={dialog} aria-labelledby="stories-photo-title">
        <form method="dialog">
          <button type="submit" aria-label="Close photo">×</button>
        </form>
        {selected && (
          <figure>
            <img src={`/images/${selected.image}`} alt={selected.alt} />
            <figcaption>
              <h2 id="stories-photo-title">{selected.title}</h2>
              <p>{selected.copy}</p>
            </figcaption>
          </figure>
        )}
      </dialog>
    </main>
  )
}
