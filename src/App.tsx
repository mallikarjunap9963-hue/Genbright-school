import { HelpOptions } from './components/HelpOptions'
import { useState, useEffect, useCallback, useRef } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { Header } from './components/Header'
import { StoryScenesList } from './components/StoryScenesList'
import { Footer } from './components/Footer'
import { InteractiveModal } from './components/InteractiveModal'
import { BrandLoader } from './components/BrandLoader'
import { Discover2Page } from './components/Discover2Page'
import { LearningPage } from './components/LearningPage'
import { IndividualLearningGoalsPage } from './components/IndividualLearningGoalsPage'
import { LifePage } from './components/LifePage'
import { DiscoverPage } from './components/DiscoverPage'
import { JourneyPage, STAGE_COMMUNITIES } from './components/JourneyPage'
import { ProgramStagePage } from './components/ProgramStagePage'
import { CommunityPage } from './components/CommunityPage'
import { AdmissionsPage } from './components/AdmissionsPage'
import { StoriesPage } from './components/StoriesPage'
import { ExplorePage } from './components/ExplorePage'
import { EventsNewsPage } from './components/EventsNewsPage'
import { EventDetailPage } from './components/EventDetailPage'
import { CalendarPage } from './components/CalendarPage'
import { TestimonialsSection } from './components/TestimonialsSection'
import { BRAND_INFO, EXPLORE_NAV_ITEMS, STORY_SCENES, type ExplorePath } from './data/storyScenes'
import './App.css'
import './PageLayout.css'
import './ActionButtons.css'

const PROGRAM_STAGE_SLUGS = ['seed', 'sprout', 'sapling', 'bloom', 'flourish'] as const
type ProgramStageSlug = (typeof PROGRAM_STAGE_SLUGS)[number]
type ProgramStageView = `program-stage:${ProgramStageSlug}`

type ActiveView =
  | 'home'
  | 'discover'
  | 'discover2'
  | 'discover3'
  | 'learning'
  | 'ilg'
  | 'life'
  | 'journey'
  | 'community'
  | 'admissions'
  | 'stories'
  | 'calendar'
  | 'events'
  | ProgramStageView
  | `event:${string}`
  | ExplorePath

function getInitialView(): ActiveView {
  if (typeof window === 'undefined') return 'home'
  const pathname = window.location.pathname.replace(/\/$/, '')
  const stageSlug = pathname.match(/^\/program\/(seed|sprout|sapling|bloom|flourish)$/)?.[1]
  if (stageSlug) return `program-stage:${stageSlug as ProgramStageSlug}`
  if (pathname === '/individual-learning-goals' || pathname === '/ilg') return 'ilg'
  if ((pathname === '/news' || pathname === '/media') && ['#bright-times', '#news-archives'].includes(window.location.hash)) return '/media'
  if (pathname === '/events' || pathname === '/news' || pathname === '/social-media' || pathname === '/media') return 'events'
  if (pathname.startsWith('/media/')) {
    const slug = pathname.slice('/media/'.length).trim()
    if (slug) return `event:${slug}`
  }
  if (pathname.startsWith('/events/')) {
    const slug = pathname.slice('/events/'.length).trim()
    if (slug) return `event:${slug}`
  }
  const explorePage = EXPLORE_NAV_ITEMS.find(({ href }) => href === pathname)
  if (explorePage) return explorePage.href
  if (pathname === '/stories' || pathname === '/gallery') return 'stories'
  if (pathname === '/calendar') return 'calendar'
  if (
    window.location.pathname === '/admissions' ||
    window.location.pathname === '/admissions-at-genbright' ||
    window.location.hash === '#admissions' ||
    window.location.hash === '#admissions-at-genbright' ||
    window.location.hash.startsWith('#admissions')
  ) {
    return 'admissions'
  }
  if (
    window.location.pathname === '/community' ||
    window.location.pathname === '/the-genbright-community' ||
    window.location.hash === '#community' ||
    window.location.hash === '#the-genbright-community' ||
    window.location.hash.startsWith('#community')
  ) {
    return 'community'
  }
  if (
    pathname === '/program' ||
    window.location.pathname === '/journey' ||
    window.location.pathname === '/your-childs-journey' ||
    window.location.hash === '#journey' ||
    window.location.hash === '#your-childs-journey' ||
    window.location.hash.startsWith('#journey')
  ) {
    return 'journey'
  }
  if (
    window.location.pathname === '/discover' ||
    window.location.pathname === '/about-us' ||
    window.location.hash === '#discover' ||
    window.location.hash.startsWith('#discover?')
  ) {
    return 'discover'
  }
  if (
    window.location.pathname === '/life-at-genbright' ||
    window.location.hash.startsWith('#life-at-genbright') ||
    window.location.pathname === '/life' ||
    window.location.hash.startsWith('#life')
  ) {
    return 'life'
  }
  if (
    window.location.pathname === '/learning' ||
    window.location.hash.startsWith('#learning')
  ) {
    return 'learning'
  }
  if (
    window.location.pathname === '/discover-2' ||
    window.location.hash.startsWith('#discover-2')
  ) {
    return 'discover2'
  }
  if (
    window.location.pathname === '/discover-3' ||
    window.location.hash.startsWith('#discover-3')
  ) {
    return 'discover3'
  }
  if (
    window.location.pathname === '/discover-1' ||
    window.location.hash.startsWith('#discover-1') ||
    window.location.hash.startsWith('#scene-')
  ) {
    return 'home'
  }
  return 'home'
}

export function App({ showWelcome }: { showWelcome: boolean }) {
  const [activeView, setActiveView] = useState<ActiveView>(getInitialView)
  const explorePage = EXPLORE_NAV_ITEMS.find(({ href }) => href === activeView)
  const activeProgramStage = activeView.startsWith('program-stage:')
    ? STAGE_COMMUNITIES.find(({ id }) => id === `stage-${activeView.slice('program-stage:'.length)}`)
    : undefined
  const [activeScene, setActiveScene] = useState<string>('scene-01')
  const [activeModal, setActiveModal] = useState<string | null>(null)
  const welcomePending = useRef(showWelcome)
  const entryView = useRef(activeView)
  const [chatOpen, setChatOpen] = useState(false)
  const [showLoader, setShowLoader] = useState(
    () =>
      showWelcome &&
      getInitialView() !== 'calendar' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (activeView !== entryView.current || activeModal || chatOpen) welcomePending.current = false
    if (!welcomePending.current) return
    const timer = window.setTimeout(() => {
      welcomePending.current = false
      setShowLoader(false)
      setActiveModal('campus-welcome')
    }, 5000)
    return () => window.clearTimeout(timer)
  }, [activeView, activeModal, chatOpen])

  useEffect(() => {
    const pageNames: Partial<Record<ActiveView, string>> = {
      home: 'Home',
      discover: 'About Us',
      discover2: 'Discover GenBright',
      discover3: 'Our Approach',
      learning: 'Learning at GenBright',
      ilg: 'Individual Learners Goals (ILG)',
      life: 'Life at GenBright',
      journey: 'Program',
      community: 'The GenBright Community',
      admissions: 'Admissions',
      stories: 'Gallery & Stories',
      calendar: 'Academic Calendar',
      events: 'Media',
    }
    const eventName = activeView.startsWith('event:')
      ? activeView.slice('event:'.length).split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')
      : undefined
    const programStageName = activeProgramStage
      ? `${activeProgramStage.name.charAt(0)}${activeProgramStage.name.slice(1).toLowerCase()} | Program`
      : undefined
    const pageName = programStageName ?? pageNames[activeView] ?? explorePage?.label ?? eventName ?? 'Home'
    document.title = `${pageName} | GenBright World School`
  }, [activeView, activeProgramStage, explorePage])

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false)
  }, [])

  useEffect(() => {
    if (window.location.pathname.replace(/\/$/, '') === '/discover') {
      window.history.replaceState(null, '', `/about-us${window.location.hash}`)
    }
    if (['/journey', '/your-childs-journey'].includes(window.location.pathname.replace(/\/$/, ''))) {
      window.history.replaceState(null, '', `/program${window.location.hash}`)
    }
    AOS.init({
      duration: 2200,
      easing: 'ease-out-cubic',
      offset: 120,
      delay: 0,
      once: true,
      mirror: false,
      anchorPlacement: 'top-bottom',
    })

    return () => AOS.refreshHard()
  }, [])

  useEffect(() => {
    window.requestAnimationFrame(() => AOS.refreshHard())
  }, [activeView])

  useEffect(() => {
    let observer: IntersectionObserver | null = null
    const frameId = window.requestAnimationFrame(() => {
      const pageRoots = [
        '.gb-scene',
        '.gb-d2',
        '.gb-discover-page',
        '.gb-learning-page',
        '.gb-life-page',
        '.gb-journey-page',
        '.gb-community-page',
        '.gb-admissions-page',
        '.gb-stories',
        '.gb-explore-page',
        '.gb-en-page',
        '.gb-en-detail-page',
      ]

      const textSelectors = [
        ...pageRoots.flatMap((root) => [
          `${root} h1`,
          `${root} h2`,
          `${root} h3`,
          `${root} p`,
          `${root} span[class*="kicker"]`,
        ]),
        '.gb-ref-footer h1',
        '.gb-ref-footer h2',
        '.gb-ref-footer h3',
        '.gb-ref-footer p',
        '.gb-ref-footer__brand-meta',
      ]

      document.querySelectorAll(textSelectors.join(',')).forEach((element) => {
        const htmlElement = element as HTMLElement
        if (
          htmlElement.closest('header, nav, button, [role="dialog"], .gb-modal, .gb-chat-drawer')
        ) {
          return
        }

        const scene = htmlElement.closest('.gb-scene')
        const sceneId = scene?.id
        const isVerticalSection =
          sceneId === 'scene-03' ||
          sceneId === 'scene-08'
        const textStartsFromRight =
          sceneId === 'scene-05' ||
          sceneId === 'scene-07'

        htmlElement.setAttribute(
          'data-aos',
          isVerticalSection
            ? 'fade-down'
            : textStartsFromRight
              ? 'fade-left'
              : 'fade-right'
        )
        htmlElement.setAttribute('data-aos-duration', '1400')
        htmlElement.setAttribute('data-aos-offset', '70')
      })

      const mediaSelectors = [
        '#scene-02 .gb-scene02-collage',
        '#scene-03 .gb-learner-card',
        '#scene-04 .gb-scene04-top__media',
        '#scene-05 .gb-scene05-dark-split__media',
        '#scene-06 .gb-scene06-media',
        '#scene-07 .gb-scene07-carousel-container',
        '#scene-08 .gb-centres-carousel',
        '#scene-13 .gb-scene13-media-wrap',
      ]

      document.querySelectorAll(mediaSelectors.join(',')).forEach((element) => {
        const htmlElement = element as HTMLElement
        const sceneId = htmlElement.closest('.gb-scene')?.id
        const isVerticalSection =
          sceneId === 'scene-03' ||
          sceneId === 'scene-08'
        const mediaStartsFromLeft =
          sceneId === 'scene-05' ||
          sceneId === 'scene-07'

        htmlElement.setAttribute(
          'data-aos',
          isVerticalSection
            ? 'fade-up'
            : mediaStartsFromLeft
              ? 'fade-right'
              : 'fade-left'
        )
        htmlElement.setAttribute('data-aos-duration', '1400')
        htmlElement.setAttribute('data-aos-offset', '70')
      })

      AOS.refreshHard()

      const animatedText = document.querySelectorAll<HTMLElement>('[data-aos]')
      if (!('IntersectionObserver' in window)) {
        animatedText.forEach((element) => element.classList.add('aos-animate'))
        return
      }

      const textObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('aos-animate')
              textObserver.unobserve(entry.target)
            }
          })
        },
        { rootMargin: '0px 0px -5% 0px', threshold: 0 }
      )

      observer = textObserver
      animatedText.forEach((element) => textObserver.observe(element))
    })

    return () => {
      window.cancelAnimationFrame(frameId)
      observer?.disconnect()
    }
  }, [activeView])

  useEffect(() => {
    if (activeView !== 'home') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveScene(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: 0.05,
      }
    )

    STORY_SCENES.forEach((scene) => {
      const el = document.getElementById(scene.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [activeView])

  const scrollToScene = useCallback((id: string) => {
    const cleanId = id.replace(/^#/, '')
    const el = document.getElementById(cleanId)
    if (el) {
      const header = document.querySelector('header')
      const headerHeight = header ? header.getBoundingClientRect().height : 72
      const targetY = el.getBoundingClientRect().top + window.pageYOffset - headerHeight + 2

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: 'smooth',
      })
    } else {
      console.warn(`[GenBright] Target section #${cleanId} not found`)
    }
  }, [])

  useEffect(() => {
    let frame: number
    const scrollToLinkedSection = () => {
      const hash = window.location.hash.slice(1)
      const id = activeView === 'home' && hash === 'scene-10' ? 'gb-home-news-heading' : hash
      const targets = ['scene-06', 'gb-home-news-heading', 'scene-13', 'section-03', 'section-04', 'campus-visits', 'learning-centres', 'life-skills', 'four-pillars', 'our-story', 'our-founders', 'scene-07', 'our-advisors', 'social-media', 'follow-hashtags']
      const isJourneyStage = activeView === 'journey' && id.startsWith('stage-')
      if (!id || (!explorePage && activeView !== 'learning' && activeView !== 'life' && activeView !== 'community' && activeView !== 'admissions' && !isJourneyStage && !targets.includes(id))) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (document.getElementById(id)) scrollToScene(id)
      })
    }

    scrollToLinkedSection()
    window.addEventListener('hashchange', scrollToLinkedSection)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', scrollToLinkedSection)
    }
  }, [activeView, explorePage, scrollToScene])

  const handleOpenDiscover = useCallback(() => {
    setActiveView('discover')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/about-us' || window.location.hash) {
      window.history.pushState(null, '', '/about-us')
    }
  }, [])

  const handleOpenDiscover2 = useCallback(() => {
    setActiveView('discover2')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/discover-2' || window.location.hash) {
      window.history.pushState(null, '', '/discover-2')
    }
  }, [])

  const handleOpenDiscover3 = useCallback(() => {
    setActiveView('discover3')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/discover-3' || window.location.hash) {
      window.history.pushState(null, '', '/discover-3')
    }
  }, [])

  const handleOpenLearning = useCallback((sectionId?: string) => {
    setActiveView('learning')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    const learningUrl = sectionId ? `/learning#${encodeURIComponent(sectionId)}` : '/learning'
    if (window.location.pathname !== '/learning' || window.location.hash !== (sectionId ? `#${encodeURIComponent(sectionId)}` : '')) {
      window.history.pushState(null, '', learningUrl)
    }
  }, [])

  const handleOpenILG = useCallback(() => {
    setActiveView('ilg')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/individual-learning-goals' || window.location.hash) {
      window.history.pushState(null, '', '/individual-learning-goals')
    }
  }, [])

  const handleOpenLife = useCallback(() => {
    setActiveView('life')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/life-at-genbright' || window.location.hash) {
      window.history.pushState(null, '', '/life-at-genbright')
    }
  }, [])

  const handleOpenJourney = useCallback(() => {
    setActiveView('journey')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/program' || window.location.hash) {
      window.history.pushState(null, '', '/program')
    }
  }, [])

  const handleOpenProgramStage = useCallback((slug: ProgramStageSlug) => {
    setActiveView(`program-stage:${slug}`)
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    const stagePath = `/program/${slug}`
    if (window.location.pathname !== stagePath || window.location.hash) {
      window.history.pushState(null, '', stagePath)
    }
  }, [])

  const handleOpenCommunity = useCallback(() => {
    setActiveView('community')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/community' || window.location.hash) {
      window.history.pushState(null, '', '/community')
    }
  }, [])

  const handleOpenAdmissions = useCallback(() => {
    setActiveView('admissions')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/admissions' || window.location.hash) {
      window.history.pushState(null, '', '/admissions')
    }
  }, [])

  const handleBackHome = useCallback(
    (targetScene?: string) => {
      setActiveView('home')
      if (window.location.pathname !== '/' || window.location.hash) {
        window.history.pushState(null, '', '/')
      }
      if (targetScene && targetScene !== 'scene-01') {
        window.setTimeout(() => scrollToScene(targetScene), 60)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [scrollToScene]
  )

  useEffect(() => {
    const onNavSync = () => {
      setActiveView(getInitialView())
    }
    window.addEventListener('popstate', onNavSync)
    window.addEventListener('hashchange', onNavSync)
    return () => {
      window.removeEventListener('popstate', onNavSync)
      window.removeEventListener('hashchange', onNavSync)
    }
  }, [])

  const handleOpenStories = useCallback(() => {
    setActiveView('stories')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/stories') {
      window.history.pushState(null, '', '/stories')
    }
  }, [])

  const handleOpenEvents = useCallback(
    (sectionId?: string) => {
      const cleanSectionId = typeof sectionId === 'string' && sectionId.length > 0 ? sectionId : undefined
      setActiveView('events')
      setChatOpen(false)
      if (!cleanSectionId) {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
      const nextUrl = cleanSectionId ? `/media#${encodeURIComponent(cleanSectionId)}` : '/media'
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState(null, '', nextUrl)
      }
      if (cleanSectionId) {
        window.requestAnimationFrame(() => {
          if (document.getElementById(cleanSectionId)) scrollToScene(cleanSectionId)
        })
      }
    },
    [scrollToScene],
  )

  const handleOpenCalendar = useCallback(() => {
    setActiveView('calendar')
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    if (window.location.pathname !== '/calendar') {
      window.history.pushState(null, '', '/calendar')
    }
  }, [])

  const handleOpenEventDetail = useCallback((slug: string) => {
    const cleanSlug = slug.replace(/^\/+|\/+$/g, '')
    setActiveView(`event:${cleanSlug}`)
    setChatOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
    const targetPath = `/media/${cleanSlug}`
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath)
    }
  }, [])

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href) return

      if (
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        anchor.target === '_blank' ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey ||
        e.defaultPrevented
      ) {
        return
      }

      // Keep footer deep links intact, including native same-page fragment navigation.
      if (anchor.hash && anchor.closest('.gb-ref-footer')) return

      if (href.startsWith('/')) {
        const cleanHref = href.split('?')[0].split('#')[0].replace(/\/$/, '') || '/'

        if (cleanHref === '/media' || cleanHref === '/events' || cleanHref === '/news') {
          e.preventDefault()
          handleOpenEvents(anchor.hash ? decodeURIComponent(anchor.hash.slice(1)) : undefined)
          return
        }

        if (cleanHref === '/social-media') {
          e.preventDefault()
          handleOpenEvents('follow-hashtags')
          return
        }

        if (cleanHref.startsWith('/media/')) {
          const slug = cleanHref.slice('/media/'.length)
          if (slug) {
            e.preventDefault()
            handleOpenEventDetail(slug)
            return
          }
        }

        if (cleanHref.startsWith('/events/')) {
          const slug = cleanHref.slice('/events/'.length)
          if (slug) {
            e.preventDefault()
            handleOpenEventDetail(slug)
            return
          }
        }

        if (cleanHref === '/stories' || cleanHref === '/gallery') {
          e.preventDefault()
          handleOpenStories()
          return
        }

        if (cleanHref === '/calendar') {
          e.preventDefault()
          handleOpenCalendar()
          return
        }

        if (cleanHref === '/admissions' || cleanHref === '/admissions-at-genbright') {
          e.preventDefault()
          handleOpenAdmissions()
          return
        }

        if (cleanHref === '/learning') {
          e.preventDefault()
          handleOpenLearning(anchor.hash ? decodeURIComponent(anchor.hash.slice(1)) : undefined)
          return
        }

        if (cleanHref === '/individual-learning-goals' || cleanHref === '/ilg') {
          e.preventDefault()
          handleOpenILG()
          return
        }

        if (cleanHref === '/life' || cleanHref === '/life-at-genbright') {
          e.preventDefault()
          handleOpenLife()
          return
        }

        const programStageSlug = cleanHref.match(/^\/program\/(seed|sprout|sapling|bloom|flourish)$/)?.[1]
        if (programStageSlug) {
          e.preventDefault()
          handleOpenProgramStage(programStageSlug as ProgramStageSlug)
          return
        }

        if (cleanHref === '/program' || cleanHref === '/journey' || cleanHref === '/your-childs-journey') {
          e.preventDefault()
          handleOpenJourney()
          return
        }

        if (cleanHref === '/community' || cleanHref === '/the-genbright-community') {
          e.preventDefault()
          handleOpenCommunity()
          return
        }

        if (cleanHref === '/discover' || cleanHref === '/about-us') {
          e.preventDefault()
          handleOpenDiscover()
          return
        }
        if (cleanHref === '/discover-2') {
          e.preventDefault()
          handleOpenDiscover2()
          return
        }
        if (cleanHref === '/discover-3') {
          e.preventDefault()
          handleOpenDiscover3()
          return
        }

        const exploreItem = EXPLORE_NAV_ITEMS.find((item) => item.href === cleanHref)
        if (exploreItem) {
          e.preventDefault()
          setActiveView(exploreItem.href)
          setChatOpen(false)
          window.scrollTo({ top: 0, behavior: 'auto' })
          if (window.location.pathname !== exploreItem.href) {
            window.history.pushState(null, '', exploreItem.href)
          }
          return
        }

        if (cleanHref === '' || cleanHref === '/') {
          e.preventDefault()
          handleBackHome()
          return
        }
      }
    }

    document.addEventListener('click', handleDocumentClick)
    return () => document.removeEventListener('click', handleDocumentClick)
  }, [
    handleOpenEvents,
    handleOpenCalendar,
    handleOpenEventDetail,
    handleOpenStories,
    handleOpenAdmissions,
    handleOpenLearning,
    handleOpenILG,
    handleOpenLife,
    handleOpenJourney,
    handleOpenProgramStage,
    handleOpenCommunity,
    handleOpenDiscover,
    handleOpenDiscover2,
    handleOpenDiscover3,
    handleBackHome,
  ])

  const handleOpenModal = useCallback((modalId: string) => {
    setActiveModal(modalId)
  }, [])

  const handleCloseModal = useCallback(() => {
    setActiveModal(null)
  }, [])

  return (
    <div className="gb-app">
      {showLoader && <BrandLoader onComplete={handleLoaderComplete} />}

      {activeView === 'events' || activeView.startsWith('event:') ? (
        <>
          <Header
            activeScene={activeView}
            onScrollTo={handleBackHome}
            onOpenModal={handleOpenModal}
            onOpenDiscover2={handleOpenDiscover2}
            onOpenDiscover3={handleOpenDiscover3}
            onOpenLearning={handleOpenLearning}
            onOpenLife={handleOpenLife}
            onOpenDiscover={handleOpenDiscover}
            onOpenJourney={handleOpenJourney}
            onOpenCommunity={handleOpenCommunity}
            onOpenAdmissions={handleOpenAdmissions}
            onOpenStories={handleOpenStories}
          />
          {activeView === 'events' ? (
            <EventsNewsPage
              onSelectEvent={handleOpenEventDetail}
              onOpenStories={handleOpenStories}
            />
          ) : (
            <EventDetailPage
              slug={activeView.slice('event:'.length)}
              onBackHome={() => handleBackHome()}
              onBackToEvents={handleOpenEvents}
              onSelectEvent={handleOpenEventDetail}
            />
          )}
          <Footer
            onScrollTo={handleBackHome}
            onOpenModal={handleOpenModal}
            showContactSection={false}
          />
        </>
      ) : activeView === 'stories' || explorePage ? (
        <>
          <Header
            activeScene={activeView}
            onScrollTo={handleBackHome}
            onOpenModal={handleOpenModal}
            onOpenDiscover2={handleOpenDiscover2}
            onOpenDiscover3={handleOpenDiscover3}
            onOpenLearning={handleOpenLearning}
            onOpenLife={handleOpenLife}
            onOpenDiscover={handleOpenDiscover}
            onOpenJourney={handleOpenJourney}
            onOpenCommunity={handleOpenCommunity}
            onOpenAdmissions={handleOpenAdmissions}
            onOpenStories={handleOpenStories}
          />
          {explorePage ? <ExplorePage path={explorePage.href} onOpenModal={handleOpenModal} /> : <StoriesPage />}
          <Footer onScrollTo={handleBackHome} onOpenModal={handleOpenModal} />
        </>
      ) : activeView === 'calendar' ? (
        <CalendarPage
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
          onOpenLearning={handleOpenLearning}
          onOpenLife={handleOpenLife}
          onOpenDiscover={handleOpenDiscover}
          onOpenJourney={handleOpenJourney}
          onOpenCommunity={handleOpenCommunity}
          onOpenAdmissions={handleOpenAdmissions}
          onOpenStories={handleOpenStories}
        />
      ) : activeView === 'discover' ? (
        <DiscoverPage
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
          onOpenLearning={handleOpenLearning}
          onOpenLife={handleOpenLife}
          onOpenDiscover={handleOpenDiscover}
          onOpenJourney={handleOpenJourney}
          onOpenCommunity={handleOpenCommunity}
          onOpenAdmissions={handleOpenAdmissions}
        />
      ) : activeView === 'discover2' ? (
        <Discover2Page
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
        />
      ) : activeView === 'discover3' ? (
        <Discover2Page
          variant="discover3"
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
        />
      ) : activeView === 'learning' ? (
        <LearningPage
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
          onOpenLearning={handleOpenLearning}
          onOpenLife={handleOpenLife}
          onOpenDiscover={handleOpenDiscover}
          onOpenJourney={handleOpenJourney}
          onOpenCommunity={handleOpenCommunity}
          onOpenAdmissions={handleOpenAdmissions}
        />
      ) : activeView === 'ilg' ? (
        <IndividualLearningGoalsPage
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
          onOpenLearning={handleOpenLearning}
          onOpenLife={handleOpenLife}
          onOpenDiscover={handleOpenDiscover}
          onOpenJourney={handleOpenJourney}
          onOpenCommunity={handleOpenCommunity}
          onOpenAdmissions={handleOpenAdmissions}
        />
      ) : activeView === 'life' ? (
        <LifePage
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
          onOpenLearning={handleOpenLearning}
          onOpenLife={handleOpenLife}
          onOpenDiscover={handleOpenDiscover}
          onOpenJourney={handleOpenJourney}
          onOpenCommunity={handleOpenCommunity}
          onOpenAdmissions={handleOpenAdmissions}
        />
      ) : activeProgramStage ? (
        <ProgramStagePage
          stage={activeProgramStage}
          stageIndex={STAGE_COMMUNITIES.indexOf(activeProgramStage)}
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
          onOpenLearning={handleOpenLearning}
          onOpenLife={handleOpenLife}
          onOpenDiscover={handleOpenDiscover}
          onOpenJourney={handleOpenJourney}
          onOpenCommunity={handleOpenCommunity}
          onOpenAdmissions={handleOpenAdmissions}
        />
      ) : activeView === 'journey' ? (
        <JourneyPage
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
          onOpenLearning={handleOpenLearning}
          onOpenLife={handleOpenLife}
          onOpenDiscover={handleOpenDiscover}
          onOpenJourney={handleOpenJourney}
          onOpenCommunity={handleOpenCommunity}
          onOpenAdmissions={handleOpenAdmissions}
        />
      ) : activeView === 'community' ? (
        <CommunityPage
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
          onOpenLearning={handleOpenLearning}
          onOpenLife={handleOpenLife}
          onOpenDiscover={handleOpenDiscover}
          onOpenJourney={handleOpenJourney}
          onOpenCommunity={handleOpenCommunity}
          onOpenAdmissions={handleOpenAdmissions}
        />
      ) : activeView === 'admissions' ? (
        <AdmissionsPage
          onBackHome={handleBackHome}
          onOpenModal={handleOpenModal}
          onOpenDiscover2={handleOpenDiscover2}
          onOpenDiscover3={handleOpenDiscover3}
          onOpenLearning={handleOpenLearning}
          onOpenLife={handleOpenLife}
          onOpenDiscover={handleOpenDiscover}
          onOpenJourney={handleOpenJourney}
          onOpenCommunity={handleOpenCommunity}
          onOpenAdmissions={handleOpenAdmissions}
        />
      ) : (
        <>
          <Header
            activeScene={activeScene}
            onScrollTo={scrollToScene}
            onOpenModal={handleOpenModal}
            onOpenDiscover2={handleOpenDiscover2}
            onOpenDiscover3={handleOpenDiscover3}
            onOpenLearning={handleOpenLearning}
            onOpenLife={handleOpenLife}
            onOpenDiscover={handleOpenDiscover}
            onOpenJourney={handleOpenJourney}
            onOpenCommunity={handleOpenCommunity}
            onOpenAdmissions={handleOpenAdmissions}
            onOpenStories={handleOpenStories}
          />

          <StoryScenesList
            onScrollTo={scrollToScene}
            onOpenModal={handleOpenModal}
            onOpenLearning={handleOpenLearning}
            onOpenILG={handleOpenILG}
          />

          <TestimonialsSection />
          <Footer
            onScrollTo={scrollToScene}
            onOpenModal={handleOpenModal}
          />
        </>
      )}

      <InteractiveModal
        modalId={activeModal}
        onClose={handleCloseModal}
      />

      {!chatOpen && (
        <div className="gb-floating-social" aria-label="Social media quick links">
          <a
            className="gb-floating-social__btn gb-floating-social__btn--instagram"
            href="https://www.instagram.com/genbright_worldschool/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow GenBright on Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
            </svg>
            <span className="gb-floating-social__label">Instagram</span>
          </a>
          <a
            className="gb-floating-social__btn gb-floating-social__btn--facebook"
            href="https://www.facebook.com/p/GenBright-World-School-61587051952252/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow GenBright on Facebook"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V21h3.4Z" />
            </svg>
            <span className="gb-floating-social__label">Facebook</span>
          </a>
          <a
            className="gb-floating-social__btn gb-floating-social__btn--youtube"
            href="https://www.youtube.com/@GenBrightWorldSchool-i6k"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Subscribe to GenBright on YouTube"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
            </svg>
            <span className="gb-floating-social__label">YouTube</span>
          </a>
          <a
            className="gb-floating-social__btn gb-chat-widget__whatsapp"
            href={'https://wa.me/' + BRAND_INFO.phone.replace(/\D/g, '')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with GenBright on WhatsApp"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.64 15.03L2 22l5.1-1.34A10 10 0 1 0 12 2Zm0 18.2a8.17 8.17 0 0 1-4.19-1.15l-.32-.19-2.84.75.76-2.77-.21-.34A8.2 8.2 0 1 1 12 20.2Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.16.24-.63.8-.78.96-.14.16-.29.18-.54.06-.24-.13-1.04-.39-1.98-1.23-.73-.65-1.22-1.45-1.36-1.69-.14-.25-.02-.38.11-.5.11-.11.24-.29.37-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.24-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.16 1.73 2.64 4.2 3.7.59.25 1.05.41 1.41.52.59.19 1.12.16 1.55.1.47-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.47-.28Z" />
            </svg>
            <span className="gb-floating-social__label">WhatsApp</span>
          </a>
        </div>
      )}

      {chatOpen && (
        <section className="gb-chat-widget" aria-label="GenBright chat">
          <div className="gb-chat-widget__header">
            <span className="gb-chat-widget__avatar" aria-hidden="true">G</span>
            <div>
              <strong>GenBright</strong>
              <span>How can we help?</span>
            </div>
            <button
              type="button"
              className="gb-chat-widget__close"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>
          <HelpOptions />
        </section>
      )}
      <button
        type="button"
        className={`gb-chat-widget__toggle ${chatOpen ? 'is-open' : ''}`}
        onClick={() => setChatOpen((open) => !open)}
        aria-expanded={chatOpen}
        aria-label={chatOpen ? 'Close GenBright chat' : 'Need help? Open GenBright chat'}
      >
        {!chatOpen && <span className="gb-chat-widget__prompt" aria-hidden="true">Need help?</span>}
        <img src="/images/chat%20bot%20img.avif" alt="" aria-hidden="true" />
      </button>

    </div>
  )
}

export default App
