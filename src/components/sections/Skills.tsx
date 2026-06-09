import { useState } from 'react'
import { motion } from 'framer-motion'
import { skillGroups } from '../../data/skills'

const ACCENT_STYLES: Record<string, { bg: string; border: string; text: string; tag: string; glow: string }> = {
  violet: {
    bg: 'bg-violet-500/8',
    border: 'border-violet-500/20',
    text: 'text-violet-400',
    tag: 'bg-violet-500/10 text-violet-300 border-violet-500/15 hover:border-violet-500/40 hover:bg-violet-500/20',
    glow: 'group-hover:shadow-violet-500/10',
  },
  sky: {
    bg: 'bg-sky-500/8',
    border: 'border-sky-500/20',
    text: 'text-sky-400',
    tag: 'bg-sky-500/10 text-sky-300 border-sky-500/15 hover:border-sky-500/40 hover:bg-sky-500/20',
    glow: 'group-hover:shadow-sky-500/10',
  },
  emerald: {
    bg: 'bg-emerald-500/8',
    border: 'border-emerald-500/20',
    text: 'text-emerald-400',
    tag: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/15 hover:border-emerald-500/40 hover:bg-emerald-500/20',
    glow: 'group-hover:shadow-emerald-500/10',
  },
  amber: {
    bg: 'bg-amber-500/8',
    border: 'border-amber-500/20',
    text: 'text-amber-400',
    tag: 'bg-amber-500/10 text-amber-300 border-amber-500/15 hover:border-amber-500/40 hover:bg-amber-500/20',
    glow: 'group-hover:shadow-amber-500/10',
  },
  rose: {
    bg: 'bg-rose-500/8',
    border: 'border-rose-500/20',
    text: 'text-rose-400',
    tag: 'bg-rose-500/10 text-rose-300 border-rose-500/15 hover:border-rose-500/40 hover:bg-rose-500/20',
    glow: 'group-hover:shadow-rose-500/10',
  },
  cyan: {
    bg: 'bg-cyan-500/8',
    border: 'border-cyan-500/20',
    text: 'text-cyan-400',
    tag: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/15 hover:border-cyan-500/40 hover:bg-cyan-500/20',
    glow: 'group-hover:shadow-cyan-500/10',
  },
}

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section id="skills" className="section-padding">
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
            // capabilities
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
            Skills & Stack
          </h2>
          <p className="text-zinc-500 max-w-xl">
            Tools and technologies I work with to build production AI systems.
          </p>
        </motion.div>

        {/* Skill groups grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, groupIndex) => {
            const styles = ACCENT_STYLES[group.accent] ?? ACCENT_STYLES['violet']
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: groupIndex * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group p-5 rounded-2xl border ${styles.border} ${styles.bg} hover:shadow-xl ${styles.glow} transition-all duration-300`}
              >
                {/* Group header */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{group.icon}</span>
                  <div>
                    <h3 className={`text-sm font-semibold ${styles.text}`}>{group.title}</h3>
                    <p className="text-[11px] text-zinc-600 mt-0.5">{group.description}</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: groupIndex * 0.06 + i * 0.03 }}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`px-2.5 py-1 text-[11px] font-medium border rounded-lg cursor-default transition-all duration-200 ${styles.tag} ${
                        hoveredSkill === skill ? 'scale-105' : ''
                      }`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
