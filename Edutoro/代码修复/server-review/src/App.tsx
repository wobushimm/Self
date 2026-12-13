import { lazy, Suspense, useEffect, useState } from 'react'
import { WritingAuthProvider } from './auth/WritingAuthContext'
import { WritingAuthModal } from './auth/WritingAuthModal'
import { ContactModal } from './components/ContactModal'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ResourcePackModal } from './components/ResourcePackModal'
import type { PageId } from './data/site'
import { ContactSection } from './sections/ContactSection'
import { Hero } from './sections/Hero'

import type { CoachingMode } from './sections/CoachingSection'

const CasesSection = lazy(() => import('./sections/CasesSection').then((module) => ({ default: module.CasesSection })))
const CoachingSection = lazy(() => import('./sections/CoachingSection').then((module) => ({ default: module.CoachingSection })))
const RecallsSection = lazy(() => import('./sections/RecallsSection').then((module) => ({ default: module.RecallsSection })))
const SpeakingSection = lazy(() => import('./sections/Speaking/SpeakingSection').then((module) => ({ default: module.SpeakingSection })))
const WritingReviewSection = lazy(() => import('./sections/WritingReviewSection').then((module) => ({ default: module.WritingReviewSection })))

const PAGE_IDS: PageId[] = ['hero', 'coaching', 'teachers', 'supervision', 'writing', 'speaking', 'recalls', 'cases', 'contact']

export default function App() {
  const [initialPage] = useState(() => {
    const page = window.location.hash.slice(1) as PageId
    return PAGE_IDS.includes(page) ? page : 'hero'
  })
  const [activePage, setActivePage] = useState<PageId>(
    initialPage === 'teachers' || initialPage === 'supervision' ? 'coaching' : initialPage,
  )
  const [contactMode, setContactMode] = useState<'community' | 'support' | null>(null)
  const [resourceOpen, setResourceOpen] = useState(false)
  const [featuredTeacherId, setFeaturedTeacherId] = useState<string | null>(null)
  const [coachingMode, setCoachingMode] = useState<CoachingMode>(initialPage === 'supervision' ? 'supervision' : 'teachers')

  useEffect(() => {
    if (initialPage === 'teachers' || initialPage === 'supervision') {
      window.history.replaceState(null, '', '#coaching')
    }
  }, [initialPage])

  const navigate = (page: PageId) => {
    const targetPage = page === 'teachers' || page === 'supervision' ? 'coaching' : page
    if (page === 'teachers' || page === 'supervision') setCoachingMode(page)
    setContactMode(null)
    setResourceOpen(false)
    setActivePage(targetPage)
    window.history.replaceState(null, '', `#${targetPage}`)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const openFeaturedTeacher = (teacherId: string) => {
    setFeaturedTeacherId(teacherId)
    navigate('teachers')
  }

  return (
    <WritingAuthProvider>
      <Navbar activePage={activePage} onNavigate={navigate} onContact={() => { setResourceOpen(false); setContactMode('support') }} />
      <main>
        <Suspense fallback={<div role="status" className="grid min-h-[60vh] place-items-center text-sm text-[var(--ink-3)]">页面加载中…</div>}>
          {activePage === 'hero' && <Hero onNavigate={navigate} onTeacher={openFeaturedTeacher} onResource={() => { setContactMode(null); setResourceOpen(true) }} onCommunity={() => { setResourceOpen(false); setContactMode('community') }} />}
          {activePage === 'coaching' && <CoachingSection mode={coachingMode} onModeChange={setCoachingMode} onContact={() => setContactMode('community')} initialTeacherId={featuredTeacherId} onInitialTeacherHandled={() => setFeaturedTeacherId(null)} />}
          {activePage === 'writing' && <WritingReviewSection />}
          {activePage === 'speaking' && <SpeakingSection />}
          {activePage === 'recalls' && <RecallsSection />}
          {activePage === 'cases' && <CasesSection />}
          {activePage === 'contact' && <ContactSection onContact={() => setContactMode('community')} />}
        </Suspense>
      </main>
      <Footer onNavigate={navigate} />
      <WritingAuthModal />
      <ContactModal open={Boolean(contactMode)} mode={contactMode || 'community'} onClose={() => setContactMode(null)} />
      <ResourcePackModal open={resourceOpen} onClose={() => setResourceOpen(false)} />
    </WritingAuthProvider>
  )
}
