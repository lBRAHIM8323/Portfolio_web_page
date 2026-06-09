import { useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Globe, ExternalLink, ChevronDown } from 'lucide-react'
import { experiences } from '../../data/experience'
import type { ExperienceItem } from '../../types'
import { openInNewTab } from '../../lib/utils'

const TYPE_CONFIG = {
  work: {
    icon: Briefcase,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    dot: 'bg-violet-500',
  },
  education: {
    icon: GraduationCap,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
    border: 'border-sky-500/20',
    dot: 'bg-sky-500',
  },
  volunteer: {
    icon: Globe,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    dot: 'bg-emerald-500',
  },
}

function TimelineItem({ item, index }: { item: ExperienceItem; index: number }) {
  const [expanded, setExpanded] = useState(index === 0)
  const config = TYPE_CONFIG[item.type]
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-8"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-5 flex flex-col items-center">
        <div
          className={`w-3 h-3 rounded-full border-2 border-zinc-950 ${config.dot} z-10`}
        />
      </div>

      {/* Card */}
      <div className="bg-zinc-900/50 border border-white/[0.06] rounded-xl overflow-hidden hover:border-white/10 transition-all duration-200">
        {/* Header */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-start gap-4 p-5 text-left"
        >
          <div className={`flex-shrink-0 w-9 h-9 rounded-lg ${config.bg} border ${config.border} flex items-center justify-center`}>
            <Icon size={16} className={config.color} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h3 className="font-semibold text-zinc-100 leading-snug">{item.role}</h3>
                <p className={`text-sm font-medium ${config.color}`}>{item.company}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {item.current && (
                  <span className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                    <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                    Current
                  </span>
                )}
                <span className="text-xs text-zinc-600 font-mono">{item.period}</span>
              </div>
            </div>
          </div>
          <ChevronDown
            size={16}
            className={`text-zinc-600 flex-shrink-0 mt-1 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Expandable content */}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-0 pl-[68px] space-y-4 border-t border-white/[0.04]">
              <p className="text-sm text-zinc-500 leading-relaxed pt-4">{item.description}</p>
              <ul className="space-y-1.5">
                {item.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className={`mt-2 w-1 h-1 rounded-full flex-shrink-0 ${config.dot}`} />
                    {highlight}
                  </li>
                ))}
              </ul>
              {(item.link || item.credentialLink) && (
                <div className="flex gap-2 pt-1">
                  {item.credentialLink && (
                    <button
                      onClick={() => openInNewTab(item.credentialLink!)}
                      className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      <ExternalLink size={12} /> View Credential
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const workItems = experiences.filter((e) => e.type === 'work' || e.type === 'volunteer')
  const eduItems = experiences.filter((e) => e.type === 'education')

  return (
    <section id="experience" className="section-padding">
      <div className="container-width">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-sm font-mono text-violet-400 tracking-wider uppercase mb-3">
            // journey
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
            Experience
          </h2>
          <p className="text-zinc-500 max-w-xl">
            Building AI systems in production — from research to deployment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Work & Roles */}
          <div className="lg:col-span-2 space-y-4 relative">
            {/* Timeline line */}
            <div className="absolute left-[5px] top-6 bottom-6 w-px bg-gradient-to-b from-violet-500/40 via-zinc-700/30 to-transparent" />

            <h3 className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-6 pl-8">
              Roles & Positions
            </h3>
            {workItems.map((item, i) => (
              <TimelineItem key={item.id} item={item} index={i} />
            ))}
          </div>

          {/* Education */}
          <div className="space-y-4 relative">
            <div className="absolute left-[5px] top-6 bottom-6 w-px bg-gradient-to-b from-sky-500/40 via-zinc-700/30 to-transparent" />

            <h3 className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-6 pl-8">
              Education
            </h3>
            {eduItems.map((item, i) => (
              <TimelineItem key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
