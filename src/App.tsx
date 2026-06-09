import { useState, useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CommandPalette from './components/ui/CommandPalette'
import SectionProgress from './components/ui/SectionProgress'
import Hero from './components/sections/Hero'
import Metrics from './components/sections/Metrics'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Architecture from './components/sections/Architecture'
import Skills from './components/sections/Skills'
import Certifications from './components/sections/Certifications'
import GitHubActivity from './components/sections/GitHubActivity'
import AIAgent from './components/sections/AIAgent'
import Contact from './components/sections/Contact'

export const SECTION_IDS = [
  'home', 'projects', 'experience', 'architecture',
  'skills', 'certifications', 'github', 'ai-agent', 'contact',
]

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
      }
      if (e.key === 'Escape') {
        setCmdOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="bg-zinc-950 text-zinc-50 min-h-screen antialiased overflow-x-hidden">
      <CommandPalette isOpen={cmdOpen} onClose={() => setCmdOpen(false)} />
      <SectionProgress sectionIds={SECTION_IDS} />
      <Navbar onCmdK={() => setCmdOpen(true)} />
      <main>
        <Hero />
        <Metrics />
        <Projects />
        <Experience />
        <Architecture />
        <Skills />
        <Certifications />
        <GitHubActivity />
        <AIAgent />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
