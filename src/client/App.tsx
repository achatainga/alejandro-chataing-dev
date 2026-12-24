import { useState, useEffect } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProjectsShowcase } from './components/ProjectsShowcase'
import { InteractiveSandboxes } from './components/InteractiveSandboxes'
import { ExperienceSection } from './components/ExperienceSection'
import { SkillsMarketplace } from './components/SkillsMarketplace'
import { ServicesCards } from './components/ServicesCards'
import { SaaSDemoSection } from './components/SaaSDemoSection'
import { VideoShowcase } from './components/VideoShowcase'
import { BlogSection } from './components/BlogSection'
import { AIChatWidget } from './components/AIChatWidget'
import { HireMeModal } from './components/HireMeModal'
import { CVModal } from './components/CVModal'
import { PrintCV } from './components/PrintCV'
import { AdminDashboard } from './components/AdminDashboard'
import { Footer } from './components/Footer'
import { useLang } from './hooks/useLang'
import { useTelemetry } from './hooks/useTelemetry'

export function App() {
  const { lang, toggleLang } = useLang()
  const { visitorHash, trackEvent } = useTelemetry()

  const [hireModalOpen, setHireModalOpen] = useState(false)
  const [hireModalInterest, setHireModalInterest] = useState<string | undefined>(undefined)
  const [hireModalBudget, setHireModalBudget] = useState<string | undefined>(undefined)

  const [cvModalOpen, setCvModalOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)

  useEffect(() => {
    if (window.location.hash === '#admin' || window.location.search.includes('admin=true')) {
      setAdminOpen(true)
    }
  }, [])

  const handleOpenHireModal = (interest?: string, budget?: string) => {
    setHireModalInterest(interest)
    setHireModalBudget(budget)
    setHireModalOpen(true)
    trackEvent('cta_click', interest || 'hire_general')
  }

  return (
    <div className="min-h-screen bg-studio-bg text-studio-ink relative font-sans selection:bg-studio-accentSoft selection:text-studio-ink">
      <Navbar
        lang={lang}
        onToggleLang={toggleLang}
        onOpenHireModal={handleOpenHireModal}
        onOpenCVModal={() => setCvModalOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main>
        <Hero
          lang={lang}
          onOpenHireModal={handleOpenHireModal}
          onOpenCVModal={() => setCvModalOpen(true)}
          onOpenAdmin={() => setAdminOpen(true)}
        />
        <ProjectsShowcase lang={lang} />
        <InteractiveSandboxes lang={lang} onOpenHireModal={() => handleOpenHireModal()} />
        <ExperienceSection lang={lang} />
        <SkillsMarketplace lang={lang} />
        <ServicesCards lang={lang} onOpenHireModal={handleOpenHireModal} />
        <SaaSDemoSection lang={lang} onOpenHireModal={handleOpenHireModal} />
        <VideoShowcase lang={lang} onOpenAdmin={() => setAdminOpen(true)} />
        <BlogSection lang={lang} />
      </main>

      <AIChatWidget
        lang={lang}
        visitorHash={visitorHash}
        onOpenHireModal={() => handleOpenHireModal('chat_inquiry')}
      />

      <HireMeModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        lang={lang}
        initialServiceInterest={hireModalInterest}
        initialBudget={hireModalBudget}
      />

      <CVModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        lang={lang}
      />

      <PrintCV lang={lang} />

      {adminOpen && (
        <AdminDashboard
          lang={lang}
          onClose={() => setAdminOpen(false)}
        />
      )}

      <Footer
        lang={lang}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenHireModal={() => handleOpenHireModal()}
      />
    </div>
  )
}

export default App
