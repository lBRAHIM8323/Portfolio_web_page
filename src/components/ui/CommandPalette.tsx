import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, FolderOpen, FileText, Github, Linkedin,
  Mail, Mic, X, ArrowRight,
} from 'lucide-react'
import { scrollToSection, openInNewTab } from '../../lib/utils'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

interface Command {
  id: string
  label: string
  description: string
  icon: React.ReactNode
  group: string
  action: () => void
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands: Command[] = [
    {
      id: 'projects',
      label: 'View Projects',
      description: 'Production AI Systems showcase',
      icon: <FolderOpen size={16} />,
      group: 'Navigate',
      action: () => { scrollToSection('projects'); onClose() },
    },
    {
      id: 'experience',
      label: 'Experience',
      description: 'Professional timeline & history',
      icon: <ArrowRight size={16} />,
      group: 'Navigate',
      action: () => { scrollToSection('experience'); onClose() },
    },
    {
      id: 'skills',
      label: 'Skills & Technologies',
      description: 'AI systems, vision, backend, cloud',
      icon: <ArrowRight size={16} />,
      group: 'Navigate',
      action: () => { scrollToSection('skills'); onClose() },
    },
    {
      id: 'contact',
      label: 'Contact',
      description: 'Get in touch',
      icon: <Mail size={16} />,
      group: 'Navigate',
      action: () => { scrollToSection('contact'); onClose() },
    },
    {
      id: 'ai-agent',
      label: 'Talk To My AI Twin',
      description: 'Voice agent — coming soon',
      icon: <Mic size={16} />,
      group: 'Navigate',
      action: () => { scrollToSection('ai-agent'); onClose() },
    },
    {
      id: 'resume',
      label: 'Download Resume',
      description: 'Open PDF resume',
      icon: <FileText size={16} />,
      group: 'Links',
      action: () => { onClose() },
    },
    {
      id: 'github',
      label: 'GitHub Profile',
      description: 'github.com/lBRAHIM8323',
      icon: <Github size={16} />,
      group: 'Links',
      action: () => { openInNewTab('https://github.com/lBRAHIM8323'); onClose() },
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      description: 'linkedin.com/in/lbrahim',
      icon: <Linkedin size={16} />,
      group: 'Links',
      action: () => { openInNewTab('https://www.linkedin.com/in/lbrahim/'); onClose() },
    },
    {
      id: 'email',
      label: 'Send Email',
      description: 'hello@mohammad-ibrahim.com',
      icon: <Mail size={16} />,
      group: 'Links',
      action: () => { window.location.href = 'mailto:hello@mohammad-ibrahim.com'; onClose() },
    },
  ]

  const filtered = query.trim()
    ? commands.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.description.toLowerCase().includes(query.toLowerCase()),
      )
    : commands

  const groups = [...new Set(filtered.map((c) => c.group))]

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((i) => Math.max(i - 1, 0))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        filtered[selectedIndex]?.action()
      }
    },
    [filtered, selectedIndex],
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="w-full max-w-xl bg-zinc-900 border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden pointer-events-auto"
            >
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.06]">
                <Search size={16} className="text-zinc-500 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-sm text-zinc-200 placeholder-zinc-600 outline-none"
                />
                <button onClick={onClose} className="text-zinc-600 hover:text-zinc-400 transition-colors">
                  <X size={16} />
                </button>
              </div>

              {/* Commands */}
              <div className="max-h-80 overflow-y-auto py-2">
                {groups.map((group) => (
                  <div key={group}>
                    <p className="px-4 py-1.5 text-[11px] font-medium text-zinc-600 uppercase tracking-wider">
                      {group}
                    </p>
                    {filtered
                      .filter((c) => c.group === group)
                      .map((command) => {
                        const globalIdx = filtered.indexOf(command)
                        return (
                          <button
                            key={command.id}
                            onClick={command.action}
                            onMouseEnter={() => setSelectedIndex(globalIdx)}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                              globalIdx === selectedIndex
                                ? 'bg-violet-500/10 text-zinc-100'
                                : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                            }`}
                          >
                            <span
                              className={`flex-shrink-0 ${
                                globalIdx === selectedIndex ? 'text-violet-400' : 'text-zinc-600'
                              }`}
                            >
                              {command.icon}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">{command.label}</p>
                              <p className="text-xs text-zinc-600 truncate">{command.description}</p>
                            </div>
                            {globalIdx === selectedIndex && (
                              <kbd className="hidden sm:flex items-center gap-0.5 text-[10px] text-zinc-600">
                                <span className="px-1 py-0.5 bg-zinc-800 rounded text-[10px]">↵</span>
                              </kbd>
                            )}
                          </button>
                        )
                      })}
                  </div>
                ))}
                {filtered.length === 0 && (
                  <p className="px-4 py-8 text-center text-sm text-zinc-600">
                    No results for "{query}"
                  </p>
                )}
              </div>

              {/* Footer hint */}
              <div className="flex items-center gap-4 px-4 py-2.5 border-t border-white/[0.06]">
                <span className="text-[11px] text-zinc-700 flex items-center gap-1.5">
                  <kbd className="px-1 py-0.5 bg-zinc-800 rounded text-[10px]">↑↓</kbd> navigate
                </span>
                <span className="text-[11px] text-zinc-700 flex items-center gap-1.5">
                  <kbd className="px-1 py-0.5 bg-zinc-800 rounded text-[10px]">↵</kbd> select
                </span>
                <span className="text-[11px] text-zinc-700 flex items-center gap-1.5">
                  <kbd className="px-1 py-0.5 bg-zinc-800 rounded text-[10px]">esc</kbd> close
                </span>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
