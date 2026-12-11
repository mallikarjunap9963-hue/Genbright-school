import { Header } from './Header'
import { Footer } from './Footer'
import { IlgShowcaseSection } from './IlgShowcaseSection'
import './IndividualLearningGoalsPage.css'

interface IndividualLearningGoalsPageProps {
  onBackHome: (targetScene?: string) => void
  onOpenModal: (modalId: string) => void
  onOpenDiscover2: () => void
  onOpenDiscover3: () => void
  onOpenLearning: () => void
  onOpenLife: () => void
  onOpenDiscover: () => void
  onOpenJourney: () => void
  onOpenCommunity: () => void
  onOpenAdmissions: () => void
}

export function IndividualLearningGoalsPage({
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
}: IndividualLearningGoalsPageProps) {
  return (
    <div className="gb-ilg-page">
      <Header
        activeScene="scene-03"
        onScrollTo={onBackHome}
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

      <main>
        <IlgShowcaseSection headingLevel="h1" sectionClassName="" id="ilg-goals" onOpenModal={onOpenModal} />
      </main>

      <Footer onScrollTo={onBackHome} onOpenModal={onOpenModal} />
    </div>
  )
}
