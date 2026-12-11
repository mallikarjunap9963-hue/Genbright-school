import { useEffect, useRef, useState } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { HERO_VIDEO_REELS } from '../data/storyScenes'
import { PROGRAM_STAGE_STORIES, type StageStoryBlock } from '../data/programStageDetails'
import type { StageCommunity } from './JourneyPage'
import './ProgramStagePage.css'

interface ProgramStagePageProps {
  stage: StageCommunity
  stageIndex: number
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
}

const stageSlugs = ['seed', 'sprout', 'sapling', 'bloom', 'flourish'] as const

const STAGE_LABELS: Record<(typeof stageSlugs)[number], string> = {
  seed: 'Seed',
  sprout: 'Sprout',
  sapling: 'Sapling',
  bloom: 'Bloom',
  flourish: 'Flourish',
}

type CurveVariant = 'hero-center' | 'body-left' | 'footer-end'

/**
 * Shared scroll scanline across the viewport so Hero, alternating spines,
 * full-bleed curved banners, stage nav, and Footer hand off seamlessly with zero jumps.
 */
function getPipelineViewportY(): number {
  const vh = window.innerHeight || 800
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh)
  const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll))
  const startTrigger = Math.min(vh * 0.26, 220)
  const midTrigger = vh * 0.56

  if (ratio < 0.14) {
    const t = ratio / 0.14
    return startTrigger + (midTrigger - startTrigger) * t
  }
  if (ratio > 0.84) {
    const t = (ratio - 0.84) / 0.16
    return midTrigger + (vh - midTrigger) * t
  }
  return midTrigger
}

function buildCurvePath(
  variant: CurveVariant,
  w: number,
  h: number,
  rInput: number,
  isMobile: boolean
): string {
  const r = Math.max(18, Math.min(rInput, Math.floor(Math.min(w, h) / 4)))
  if (variant === 'hero-center') {
    if (isMobile) {
      return `M ${w} ${Math.round(h / 3)} L ${w} ${r} Q ${w} 0 ${w - r} 0 L ${r} 0 Q 0 0 0 ${r} L 0 ${h}`
    }
    const bottomY = Math.max(r * 2, h - 56)
    const midX = w / 2
    return `M ${w} ${Math.round(h / 3)} L ${w} ${r} Q ${w} 0 ${w - r} 0 L ${r} 0 Q 0 0 0 ${r} L 0 ${bottomY - r} Q 0 ${bottomY} ${r} ${bottomY} L ${midX - r} ${bottomY} Q ${midX} ${bottomY} ${midX} ${h}`
  }

  if (variant === 'footer-end') {
    if (isMobile) {
      return `M 0 0 L 0 ${h}`
    }
    const rFooter = Math.max(20, Math.min(36, Math.floor(Math.min(w, h) / 6)))
    const midX = w / 2
    return `M ${midX} 0 Q ${midX} ${rFooter} ${midX - rFooter} ${rFooter} L ${rFooter} ${rFooter} Q 0 ${rFooter} 0 ${rFooter * 2} L 0 ${h}`
  }

  // body-left: enters from center top, sweeps left around editorial quote, exits center bottom
  if (isMobile) {
    return `M 0 0 L 0 ${h}`
  }
  const midX = w / 2
  return `M ${midX} 0 Q ${midX} ${r} ${midX - r} ${r} L ${r} ${r} Q 0 ${r} 0 ${r * 2} L 0 ${h - r * 2} Q 0 ${h - r} ${r} ${h - r} L ${midX - r} ${h - r} Q ${midX} ${h - r} ${midX} ${h}`
}

function ScrollPipelineCurve({
  variant = 'hero-center',
  containerRef,
}: {
  variant?: CurveVariant
  containerRef: React.RefObject<HTMLElement | HTMLDivElement | null>
}) {
  const pathRef = useRef<SVGPathElement | null>(null)
  const [box, setBox] = useState({ w: 1120, h: 500, isMobile: false })
  const [progress, setProgress] = useState(0)
  const [pathLen, setPathLen] = useState(2400)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const measure = () => {
      const mobile = window.innerWidth <= 900
      const sidePad = mobile ? 36 : 96
      const w = Math.max(240, Math.min(el.clientWidth - sidePad, 1380))
      const topInset = variant === 'hero-center' ? (mobile ? 16 : 24) : 0
      const h = Math.max(180, el.clientHeight - topInset)
      setBox({ w, h, isMobile: mobile })
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [containerRef, variant])

  const d = buildCurvePath(variant, box.w, box.h, box.isMobile ? 42 : 84, box.isMobile)

  useEffect(() => {
    const pathEl = pathRef.current
    if (!pathEl) return
    const total = pathEl.getTotalLength()
    setPathLen(total)

    let raf = 0
    const updateScroll = () => {
      raf = 0
      const target = containerRef.current
      if (!target) return
      const rect = target.getBoundingClientRect()
      const triggerY = getPipelineViewportY()
      const next = Math.min(1, Math.max(0, (triggerY - rect.top) / Math.max(1, rect.height)))
      setProgress(next)
    }

    const onScrollOrResize = () => {
      if (!raf) raf = window.requestAnimationFrame(updateScroll)
    }

    updateScroll()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [containerRef, d, variant])

  const dashOffset = pathLen * (1 - progress)
  const pipeClass =
    variant === 'hero-center'
      ? 'gb-gs-svg-pipe gb-gs-svg-pipe--hero'
      : variant === 'footer-end'
        ? 'gb-gs-svg-pipe gb-gs-svg-pipe--fullheight gb-gs-svg-pipe--footer'
        : 'gb-gs-svg-pipe gb-gs-svg-pipe--fullheight'

  return (
    <div className={pipeClass} aria-hidden="true">
      <svg width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`}>
        <path className="gb-gs-svg-pipe__base" d={d} />
        <path
          ref={pathRef}
          className="gb-gs-svg-pipe__glow"
          d={d}
          strokeDasharray={`${pathLen} ${pathLen}`}
          strokeDashoffset={dashOffset}
          style={{ opacity: progress > 0.002 ? 1 : 0 }}
        />
      </svg>
    </div>
  )
}

/**
 * Continuous vertical center pipeline (#custom-line) extending seamlessly in step
 * with the hero and curved banner SVG paths.
 */
function VerticalLineSpine({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLElement | null>
}) {
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const triggerY = getPipelineViewportY()
      const p = Math.min(1, Math.max(0, (triggerY - rect.top) / Math.max(1, rect.height)))
      setScrollPct(p)
    }

    const onScrollOrResize = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [sectionRef])

  const markerActive = scrollPct > 0.01 && scrollPct < 0.995

  return (
    <div className="gb-gs-spine" aria-hidden="true">
      <div className="gb-gs-spine__backing" />
      <div
        className="gb-gs-spine__progress"
        style={{ height: `${(scrollPct * 100).toFixed(2)}%` }}
      />
      {markerActive && (
        <div
          className="gb-gs-spine__marker"
          style={{ top: `calc(${(scrollPct * 100).toFixed(2)}% - 22px)` }}
        />
      )}
    </div>
  )
}

/** Renders a single alternating left-right story row anchored to the pipeline spine. */
function StoryBlockRow({
  block,
  imageLeft,
  eagerImage = false,
}: {
  block: StageStoryBlock
  imageLeft: boolean
  eagerImage?: boolean
}) {
  return (
    <article className={`gb-gs-story-row${imageLeft ? ' is-reversed' : ''}`}>
      <div className="gb-gs-story-node" aria-hidden="true">
        <span>{block.num}</span>
      </div>

      <div className="gb-gs-story-copy">
        <span className="gb-gs-story-eyebrow">
          {block.num} · {block.eyebrow}
        </span>
        <div className="gb-gs-accent-rule" aria-hidden="true" />
        <h2 className="gb-gs-story-heading">{block.heading}</h2>
        <p className="gb-gs-story-body">{block.body}</p>
      </div>

      <div className="gb-gs-story-media">
        <figure className="gb-gs-story-figure">
          <img
            src={block.imageUrl}
            alt={block.imageAlt}
            loading={eagerImage ? 'eager' : 'lazy'}
            decoding="async"
          />
          <figcaption>
            <span>{block.imageCaption}</span>
          </figcaption>
        </figure>
      </div>
    </article>
  )
}

export function ProgramStagePage({
  stage,
  stageIndex,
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
}: ProgramStagePageProps) {
  const stageSlug = (stageSlugs[stageIndex] ?? 'seed') as (typeof stageSlugs)[number]
  const stageName = STAGE_LABELS[stageSlug]
  const story = PROGRAM_STAGE_STORIES[stageSlug]
  const previousStage = stageIndex > 0 ? stageSlugs[stageIndex - 1] : null
  const nextStage = stageIndex < stageSlugs.length - 1 ? stageSlugs[stageIndex + 1] : null

  const heroRef = useRef<HTMLElement | null>(null)
  const heroVideoRef = useRef<HTMLVideoElement | null>(null)
  const storyUpperRef = useRef<HTMLElement | null>(null)
  const practiceBannerRef = useRef<HTMLElement | null>(null)
  const storyLowerRef = useRef<HTMLElement | null>(null)
  const quoteBannerRef = useRef<HTMLElement | null>(null)
  const stageNavRef = useRef<HTMLElement | null>(null)
  const footerWrapRef = useRef<HTMLDivElement | null>(null)
  const spotlightVideoRef = useRef<HTMLVideoElement | null>(null)
  const [spotlightPlaying, setSpotlightPlaying] = useState(false)

  const upperBlocks = story.blocks.slice(0, 2)
  const practiceBlock = story.blocks[2]
  const lowerBlocks = story.blocks.slice(3)

  const heroReel = HERO_VIDEO_REELS[stageIndex % HERO_VIDEO_REELS.length] ?? HERO_VIDEO_REELS[0]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setSpotlightPlaying(false)
  }, [stage.id])

  useEffect(() => {
    const video = heroVideoRef.current
    if (!video || typeof IntersectionObserver === 'undefined') return
    const videoObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.05 }
    )
    videoObserver.observe(video)
    return () => videoObserver.disconnect()
  }, [stage.id])

  useEffect(() => {
    const roots = [storyUpperRef.current, storyLowerRef.current].filter(
      (node): node is HTMLElement => Boolean(node)
    )
    if (!roots.length) return
    const rows = roots.flatMap((root) =>
      Array.from(root.querySelectorAll<HTMLElement>('.gb-gs-story-row, .gb-gs-spotlight-row'))
    )
    if (typeof IntersectionObserver === 'undefined') {
      rows.forEach((row) => row.classList.add('is-revealed'))
      return
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    )

    rows.forEach((row, idx) => {
      if (idx === 0) row.classList.add('is-revealed')
      obs.observe(row)
    })

    return () => obs.disconnect()
  }, [stage.id])

  const handleToggleSpotlightVideo = () => {
    const vid = spotlightVideoRef.current
    if (!vid) return
    if (vid.paused) {
      vid.play().then(() => setSpotlightPlaying(true)).catch(() => {})
    } else {
      vid.pause()
      setSpotlightPlaying(false)
    }
  }

  return (
    <div className={`gb-program-stage-page gb-program-stage-page--${stageSlug}`}>
      <Header
        activeScene="journey"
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
      />

      <main className="gb-program-stage-main">
        {/* HERO WITH LOOPING VIDEO & GORDONSTOUN CURVED PIPELINE */}
        <section ref={heroRef} className="gb-gs-hero" aria-labelledby="program-stage-title">
          <video
            ref={heroVideoRef}
            key={stage.id}
            className="gb-gs-hero__bg"
            poster={stage.imageUrl}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
          >
            <source src="/videos/Img%203304.mp4" type="video/mp4" />
            <source src={heroReel.fallbackUrl} type="video/mp4" />
          </video>
          <div className="gb-gs-hero__scrim" aria-hidden="true" />
          <ScrollPipelineCurve variant="hero-center" containerRef={heroRef} />

          <div className="gb-gs-container gb-gs-hero__inner">
            <div className="gb-gs-hero__topbar">
              <span className="gb-gs-hero__badge">
                STAGE {stage.num} OF 05 · {story.subtitle.toUpperCase()}
              </span>
            </div>

            <div className="gb-gs-hero__center">
              <p className="gb-gs-hero__kicker">{story.subtitle}</p>
              <h1 id="program-stage-title" className="gb-gs-hero__title">
                {stageName}
                <span className="gb-gs-hero__dot">.</span>
              </h1>
              <p className="gb-gs-hero__tagline">{story.heroLead}</p>
            </div>
          </div>
        </section>

        {/* CONTINUOUS ALTERNATING LEFT-RIGHT PIPELINE (BLOCKS 01 & 02) */}
        <section ref={storyUpperRef} className="gb-gs-story-zone" id="stage-learning" aria-label={`${stageName} learning journey introduction`}>
          <VerticalLineSpine sectionRef={storyUpperRef} />
          <div className="gb-gs-container gb-gs-story-list">

            {upperBlocks.map((block, idx) => (
              <StoryBlockRow
                key={block.num}
                block={block}
                imageLeft={idx % 2 === 1}
                eagerImage={idx === 0}
              />
            ))}
          </div>
        </section>

        {/* SECTION 03: FULL-BLEED CURVED PIPELINE BANNER ("WHAT IT LOOKS LIKE IN PRACTICE") */}
        {practiceBlock && (
          <section
            ref={practiceBannerRef}
            className="gb-gs-quote-banner gb-gs-quote-banner--practice"
            aria-label={`${stageName} — ${practiceBlock.heading}`}
          >
            <img
              className="gb-gs-quote-banner__bg"
              src={practiceBlock.imageUrl}
              alt={practiceBlock.imageAlt}
              loading="lazy"
            />
            <div className="gb-gs-quote-banner__scrim" aria-hidden="true" />
            <ScrollPipelineCurve variant="body-left" containerRef={practiceBannerRef} />

            <div className="gb-gs-container gb-gs-quote-banner__inner">
              <div className="gb-gs-quote-banner__card">
                <div className="gb-gs-quote-banner__header-row">
                  <div className="gb-gs-quote-banner__crest" aria-hidden="true">
                    <img src="/images/genbright-badge-clear.png" alt="" />
                  </div>
                  <span className="gb-gs-quote-banner__eyebrow">
                    {practiceBlock.num} · {practiceBlock.eyebrow}
                  </span>
                </div>

                <h2 className="gb-gs-quote-banner__text">
                  {practiceBlock.heading}
                </h2>

                <p className="gb-gs-quote-banner__body">
                  {practiceBlock.body}
                </p>

                <button
                  type="button"
                  className="gb-gs-emblem-btn gb-gs-emblem-btn--gold-accent"
                  onClick={() => onOpenModal('campus-visit')}
                >
                  <span className="gb-gs-emblem-btn__crest" aria-hidden="true">
                    <img src="/images/genbright-badge-clear.png" alt="" />
                  </span>
                  <span>Visit {stageName}</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* CONTINUOUS ALTERNATING PIPELINE (BLOCKS 04 & 05) + CENTERED VIDEO SPOTLIGHT */}
        <section ref={storyLowerRef} className="gb-gs-story-zone" aria-label={`${stageName} progress, philosophy, and campus spotlight`}>
          <VerticalLineSpine sectionRef={storyLowerRef} />
          <div className="gb-gs-container gb-gs-story-list">

            {lowerBlocks.map((block, idx) => (
              <StoryBlockRow
                key={block.num}
                block={block}
                imageLeft={idx % 2 === 1}
              />
            ))}

            {/* GORDONSTOUN DESIGN SECTION 1: CENTERED SPINE MEDIA SPOTLIGHT */}
            <article className="gb-gs-spotlight-row" aria-label={`${stageName} campus video spotlight`}>
              <div className="gb-gs-spotlight-caption">
                <p>
                  Experience <strong>{stageName} Learning</strong> at our seven-acre Mokila campus.
                </p>
              </div>

              <div className="gb-gs-spotlight-frame">
                <video
                  ref={spotlightVideoRef}
                  key={`${stage.id}-spotlight`}
                  className="gb-gs-spotlight-video"
                  poster={stage.imageUrl}
                  playsInline
                  loop
                  muted
                  onEnded={() => setSpotlightPlaying(false)}
                >
                  <source src="/videos/Img%203304.mp4" type="video/mp4" />
                  <source src={heroReel.fallbackUrl} type="video/mp4" />
                </video>
                <button
                  type="button"
                  className={`gb-gs-spotlight-play${spotlightPlaying ? ' is-playing' : ''}`}
                  onClick={handleToggleSpotlightVideo}
                  aria-label={spotlightPlaying ? `Pause ${stageName} campus video` : `Play ${stageName} campus video`}
                >
                  {spotlightPlaying ? (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="5" width="4" height="14" rx="1" />
                      <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                  ) : (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                    </svg>
                  )}
                </button>
              </div>

              <div className="gb-gs-spotlight-copy">
                <h2 className="gb-gs-spotlight-title">
                  CLASSROOMS<br />
                  <span>WITHOUT CORRIDORS</span>
                </h2>
                <p className="gb-gs-spotlight-italic">
                  Where {stageName} learners think, feel, move, and grow together.
                </p>
                <p className="gb-gs-spotlight-body">
                  Across our seven-acre campus in Mokila, Hyderabad, spaces are designed so children learn both indoors and outdoors with mentors who know them well.
                </p>
                <button
                  type="button"
                  className="gb-gs-emblem-btn"
                  onClick={() => onOpenModal('campus-visit')}
                >
                  <span className="gb-gs-emblem-btn__crest" aria-hidden="true">
                    <img src="/images/genbright-badge-clear.png" alt="" />
                  </span>
                  <span>Visit GenBright</span>
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* GORDONSTOUN DESIGN SECTION 2: FULL-BLEED BANNER WITH CURVED PIPELINE & QUOTE */}
        <section
          ref={quoteBannerRef}
          className="gb-gs-quote-banner"
          aria-label={`${stageName} community promise`}
        >
          <img
            className="gb-gs-quote-banner__bg"
            src={stage.secondaryImageUrl}
            alt={stage.imageAlt}
            loading="lazy"
          />
          <div className="gb-gs-quote-banner__scrim" aria-hidden="true" />
          <ScrollPipelineCurve variant="body-left" containerRef={quoteBannerRef} />

          <div className="gb-gs-container gb-gs-quote-banner__inner">
            <div className="gb-gs-quote-banner__card">
              <div className="gb-gs-quote-banner__crest" aria-hidden="true">
                <img src="/images/genbright-badge-clear.png" alt="" />
              </div>

              <blockquote className="gb-gs-quote-banner__text">
                “{stage.parentQuestion.replace(/^[“"]|[”"]$/g, '')}”
              </blockquote>

              <button
                type="button"
                className="gb-gs-emblem-btn gb-gs-emblem-btn--gold-accent"
                onClick={() => onOpenModal('campus-visit')}
              >
                <span className="gb-gs-emblem-btn__crest" aria-hidden="true">
                  <img src="/images/genbright-badge-clear.png" alt="" />
                </span>
                <span>Explore {stageName}</span>
              </button>
            </div>
          </div>
        </section>

        {/* PREVIOUS / NEXT STAGE NAVIGATION WITH CONNECTED SPINE */}
        <section ref={stageNavRef} className="gb-gs-stage-nav-zone" aria-label="Learning stage navigation">
          <VerticalLineSpine sectionRef={stageNavRef} />
          <nav className="gb-gs-stage-nav gb-gs-container">
            {previousStage ? (
              <a className="gb-gs-stage-nav__link" href={`/program/${previousStage}`}>
                <span>← Previous stage</span>
                <strong>{STAGE_LABELS[previousStage]}</strong>
              </a>
            ) : (
              <a className="gb-gs-stage-nav__link" href="/program">
                <span>← Back to</span>
                <strong>All stages</strong>
              </a>
            )}

            {nextStage ? (
              <a className="gb-gs-stage-nav__link gb-gs-stage-nav__link--next" href={`/program/${nextStage}`}>
                <span>Next stage →</span>
                <strong>{STAGE_LABELS[nextStage]}</strong>
              </a>
            ) : (
              <a className="gb-gs-stage-nav__link gb-gs-stage-nav__link--next" href="/program">
                <span>Return to</span>
                <strong>All stages</strong>
              </a>
            )}
          </nav>
        </section>
      </main>

      <div ref={footerWrapRef} className="gb-gs-footer-pipeline">
        <ScrollPipelineCurve variant="footer-end" containerRef={footerWrapRef} />
        <Footer onScrollTo={(id) => onBackHome(id)} onOpenModal={onOpenModal} showContactSection={false} />
      </div>
    </div>
  )
}

export default ProgramStagePage
