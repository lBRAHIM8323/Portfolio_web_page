import { motion } from 'framer-motion'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { scrollToSection } from '../../lib/utils'

const DOTS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'github', label: 'GitHub' },
  { id: 'ai-agent', label: 'AI Agent' },
  { id: 'contact', label: 'Contact' },
]

interface SectionProgressProps {
  sectionIds: string[]
}

export default function SectionProgress({ sectionIds }: SectionProgressProps) {
  const activeId = useScrollSpy(sectionIds)

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2.5">
      {DOTS.map((dot) => {
        const isActive = activeId === dot.id
        return (
          <button
            key={dot.id}
            onClick={() => scrollToSection(dot.id)}
            title={dot.label}
            className="group relative flex items-center justify-end"
          >
            {/* Tooltip */}
            <span className="absolute right-6 px-2 py-1 text-xs text-zinc-300 bg-zinc-800 border border-white/[0.08] rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {dot.label}
            </span>

            <motion.div
              animate={{
                width: isActive ? 20 : 6,
                backgroundColor: isActive ? 'rgb(167, 139, 250)' : 'rgb(63, 63, 70)',
              }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="h-1.5 rounded-full"
            />
          </button>
        )
      })}
    </div>
  )
}
