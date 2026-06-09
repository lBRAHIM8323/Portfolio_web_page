import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Command, Menu, X } from 'lucide-react'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { scrollToSection } from '../../lib/utils'
import { SECTION_IDS } from '../../App'

const NAV_LINKS = [
  { label: 'Projects', href: 'projects' },
  { label: 'Experience', href: 'experience' },
  { label: 'Skills', href: 'skills' },
  { label: 'Certs', href: 'certifications' },
  { label: 'Contact', href: 'contact' },
]

interface NavbarProps {
  onCmdK: () => void
}

export default function Navbar({ onCmdK }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useScrollSpy(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href: string) => {
    scrollToSection(href)
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass border-b border-white/[0.06] shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2 group"
            >
              <span className="w-7 h-7 rounded-lg bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-xs font-bold text-violet-400">
                MI
              </span>
              <span className="font-semibold text-zinc-200 group-hover:text-white transition-colors">
                Mohammad Ibrahim
              </span>
            </button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-all duration-200 ${
                    activeSection === link.href
                      ? 'text-violet-400 bg-violet-500/10'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <button
                onClick={onCmdK}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs text-zinc-500 bg-white/5 hover:bg-white/10 border border-white/[0.06] hover:border-white/10 rounded-lg transition-all duration-200 group"
              >
                <Command size={12} className="group-hover:text-zinc-300" />
                <span className="group-hover:text-zinc-300 font-mono">K</span>
              </button>

              <a
                href="#"
                className="hidden sm:flex items-center px-4 py-1.5 text-sm font-medium bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-colors duration-200"
              >
                Resume
              </a>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-white/[0.06] md:hidden"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className={`text-left px-4 py-3 text-sm rounded-lg transition-colors ${
                    activeSection === link.href
                      ? 'text-violet-400 bg-violet-500/10'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="flex gap-2 pt-2 border-t border-white/[0.06] mt-2">
                <button
                  onClick={() => { onCmdK(); setMobileOpen(false) }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm text-zinc-400 bg-white/5 border border-white/[0.06] rounded-lg"
                >
                  <Command size={14} /> Command Palette
                </button>
                <a
                  href="#"
                  className="flex-1 text-center px-4 py-2 text-sm font-medium bg-violet-600 text-white rounded-lg"
                >
                  Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
