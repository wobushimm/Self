import { useEffect, useState } from 'react'
import { WritingAuthProvider } from './auth/WritingAuthContext'
import { WritingAuthModal } from './auth/WritingAuthModal'
import { ContactModal } from './components/ContactModal'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ResourcePackModal } from './components/ResourcePackModal'
import type { PageId } from './data/site'
import { ContactSection } from './sections/ContactSection'
import { CasesSection } from './sections/CasesSection'
import { CoachingSection, type CoachingMode } from './sections/CoachingSection'
import { Hero } from './sections/Hero'
import { RecallsSection } from './sections/RecallsSection'
import { SpeakingSection } from './sections/Speaking/SpeakingSection'
import { WritingReviewSection } from './sections/WritingReviewSection'

const PAGE_IDS: PageId[] = ['hero', 'coaching', 'teachers', 'supervision', 'writing', 'speaking', 'recalls', 'cases', 'contact']

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('hero')
  const [contactMode, setContactMode] = useState<'community' | 'support' | null>(null)
  const [resourceOpen, setResourceOpen] = useState(false)
  const [featuredTeacherId, setFeaturedTeacherId] = useState<string | null>(null)
  const [coachingMode, setCoachingMode] = useState<CoachingMode>('teachers')

  useEffect(() => {
    const pageFromHash = window.location.hash.replace('#', '') as PageId
    if (!PAGE_IDS.includes(pageFromHash)) return
    if (pageFromHash === 'teachers' || pageFromHash === 'supervision') {
      setCoachingMode(pageFromHash)
      setActivePage('coaching')
      window.history.replaceState(null, '', '#coaching')
      return
    }
    setActivePage(pageFromHash)
  }, [])

  const navigate = (page: PageId) => {
    const targetPage = page === 'teachers' || page === 'supervision' ? 'coaching' : page
    if (page === 'teachers' || page === 'supervision') setCoachingMode(page)
    setContactMode(null)
    setResourceOpen(false)
    setActivePage(targetPage)
    window.history.replaceState(null, '', `#${targetPage}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openFeaturedTeacher = (teacherId: string) => {
    setFeaturedTeacherId(teacherId)
    navigate('teachers')
  }

  return (
    <WritingAuthProvider>
      <Navbar activePage={activePage} onNavigate={navigate} onContact={() => { setResourceOpen(false); setContactMode('support') }} />
      <main>
        {activePage === 'hero' && <Hero onNavigate={navigate} onTeacher={openFeaturedTeacher} onResource={() => { setContactMode(null); setResourceOpen(true) }} onCommunity={() => { setResourceOpen(false); setContactMode('community') }} />}
        {activePage === 'coaching' && <CoachingSection mode={coachingMode} onModeChange={setCoachingMode} onContact={() => setContactMode('community')} initialTeacherId={featuredTeacherId} onInitialTeacherHandled={() => setFeaturedTeacherId(null)} />}
        {activePage === 'writing' && <WritingReviewSection />}
        {activePage === 'speaking' && <SpeakingSection />}
        {activePage === 'recalls' && <RecallsSection />}
        {activePage === 'cases' && <CasesSection />}
        {activePage === 'contact' && <ContactSection onContact={() => setContactMode('community')} />}
      </main>
      <Footer onNavigate={navigate} />
      <WritingAuthModal />
      <ContactModal open={Boolean(contactMode)} mode={contactMode || 'community'} onClose={() => setContactMode(null)} />
      <ResourcePackModal open={resourceOpen} onClose={() => setResourceOpen(false)} />
    </WritingAuthProvider>
  )
}
