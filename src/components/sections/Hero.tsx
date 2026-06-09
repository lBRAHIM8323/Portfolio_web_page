import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mic, Download } from 'lucide-react'
import { scrollToSection, openInNewTab } from '../../lib/utils'

const CYCLING_WORDS = ['Think.', 'Speak.', 'Act.']

const TRUST_BADGES = [
  { label: 'LLM Systems', color: 'violet' },
  { label: 'Voice AI', color: 'rose' },
  { label: 'AI Agents', color: 'sky' },
  { label: 'RAG', color: 'emerald' },
  { label: 'Computer Vision', color: 'amber' },
  { label: 'Fine-Tuning', color: 'indigo' },
]

const BADGE_COLORS: Record<string, string> = {
  violet: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  sky: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((i) => (i + 1) % CYCLING_WORDS.length)
    }, 2200)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-grid"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(124, 58, 237, 0.18), transparent)',
        }}
      />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(167, 139, 250, 0.06), transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            {/* Status badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to opportunities · UAE & Remote
              </span>
            </motion.div>

            {/* Name */}
            <motion.p variants={itemVariants} className="text-sm font-mono text-zinc-500 tracking-widest uppercase">
              Mohammad Ibrahim
            </motion.p>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
            >
              <span className="text-gradient">Building AI Systems</span>
              <br />
              <span className="text-zinc-300">That{' '}</span>
              <span className="inline-block min-w-[180px] sm:min-w-[220px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={CYCLING_WORDS[wordIndex]}
                    initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="inline-block text-gradient-violet"
                  >
                    {CYCLING_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-zinc-400 leading-relaxed max-w-xl"
            >
              AI/ML Engineer at PharynxAI — specializing in LLM systems, voice agents,
              RAG pipelines, and production computer vision. Global AI Delegate to the UAE.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection('projects')}
                className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-lg transition-colors duration-200 group"
              >
                View Projects
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              <a
                href="#"
                className="flex items-center gap-2 px-5 py-2.5 text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/[0.08] hover:border-white/20 font-medium rounded-lg transition-all duration-200"
              >
                <Download size={16} />
                Resume
              </a>
              <button
                onClick={() => scrollToSection('ai-agent')}
                className="flex items-center gap-2 px-5 py-2.5 text-zinc-500 bg-white/[0.03] hover:bg-white/5 border border-white/[0.05] hover:border-white/10 font-medium rounded-lg transition-all duration-200"
              >
                <Mic size={16} />
                <span>Talk To My AI</span>
                <span className="text-[10px] px-1.5 py-0.5 bg-zinc-800 text-zinc-500 rounded font-mono">
                  soon
                </span>
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 pt-2">
              <button
                onClick={() => openInNewTab('https://github.com/lBRAHIM8323')}
                className="text-zinc-600 hover:text-zinc-300 transition-colors"
              >
                <Github size={18} />
              </button>
              <button
                onClick={() => openInNewTab('https://www.linkedin.com/in/lbrahim/')}
                className="text-zinc-600 hover:text-zinc-300 transition-colors"
              >
                <Linkedin size={18} />
              </button>
              <button
                onClick={() => openInNewTab('https://huggingface.co/Ibrahim-AI-dev')}
                className="text-zinc-600 hover:text-zinc-300 transition-colors text-lg leading-none"
                title="HuggingFace"
              >
                🤗
              </button>
              <div className="h-4 w-px bg-zinc-800" />
              <span className="text-xs text-zinc-700 font-mono">
                hello@mohammad-ibrahim.com
              </span>
            </motion.div>
          </motion.div>

          {/* Right: Profile + badges */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-8"
          >
            {/* Profile image */}
            <div className="relative">
              <div
                className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-violet-500/30 animate-glow-pulse"
                style={{
                  boxShadow: '0 0 0 1px rgba(167,139,250,0.1), 0 0 60px rgba(167,139,250,0.15)',
                }}
              >
                <img
                  src="assets/profile.png"
                  alt="Mohammad Ibrahim"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      parent.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-zinc-800 text-6xl">🤖</div>'
                    }
                  }}
                />
              </div>
              {/* Ring decoration */}
              <div className="absolute -inset-3 rounded-full border border-violet-500/10 animate-float" />
              <div className="absolute -inset-6 rounded-full border border-violet-500/5" />

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-2 -right-4 px-2.5 py-1 bg-zinc-900 border border-white/[0.08] rounded-lg text-xs text-zinc-400 shadow-xl flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                AI/ML Engineer
              </motion.div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-2 max-w-xs">
              {TRUST_BADGES.map((badge, i) => (
                <motion.span
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.08, duration: 0.4, ease: 'easeOut' }}
                  className={`px-3 py-1 text-xs font-medium border rounded-full ${BADGE_COLORS[badge.color]}`}
                >
                  {badge.label}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-zinc-600 to-transparent"
          />
          <span className="text-[11px] text-zinc-700 tracking-widest uppercase">Scroll</span>
        </motion.div>
      </div>
    </section>
  )
}
