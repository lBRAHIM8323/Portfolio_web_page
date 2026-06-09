import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'
import { featuredProjects, otherProjects } from '../../data/projects'
import type { ArchNode } from '../../types'
import { openInNewTab } from '../../lib/utils'

const CATEGORY_COLORS: Record<string, string> = {
  violet: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  sky: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
}

const NODE_COLORS: Record<string, string> = {
  violet: 'border-violet-500/30 bg-violet-500/5 text-violet-300',
  sky: 'border-sky-500/30 bg-sky-500/5 text-sky-300',
  indigo: 'border-indigo-500/30 bg-indigo-500/5 text-indigo-300',
}

function ArchitectureFlow({ nodes }: { nodes: ArchNode[] }) {
  return (
    <div className="flex flex-col items-center gap-0">
      {nodes.map((node, i) => (
        <div key={i} className="flex flex-col items-center gap-0">
          <div
            className={`w-full max-w-[200px] px-3 py-2 rounded-lg border text-center ${
              NODE_COLORS[node.color ?? 'violet'] ?? NODE_COLORS['violet']
            }`}
          >
            <p className="text-xs font-semibold">{node.label}</p>
            {node.sublabel && (
              <p className="text-[10px] opacity-60 mt-0.5">{node.sublabel}</p>
            )}
          </div>
          {i < nodes.length - 1 && (
            <div className="flex flex-col items-center py-0.5">
              <div className="w-px h-3 bg-zinc-700" />
              <div className="text-zinc-600 text-[10px]">↓</div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function FeaturedProjectCard({ project, index }: { project: typeof featuredProjects[0]; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const isEven = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-zinc-900/60 border border-white/[0.06] rounded-2xl overflow-hidden hover:border-violet-500/20 transition-all duration-300"
    >
      {/* Top accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      <div className={`grid lg:grid-cols-5 gap-0 ${isEven ? '' : 'lg:grid-flow-col'}`}>
        {/* Architecture diagram */}
        {project.architecture && (
          <div
            className={`${
              isEven ? 'lg:col-span-2' : 'lg:col-span-2 lg:col-start-4'
            } flex items-center justify-center p-8 bg-zinc-950/40 border-b lg:border-b-0 ${
              isEven ? 'lg:border-r' : 'lg:border-l'
            } border-white/[0.04]`}
          >
            <ArchitectureFlow nodes={project.architecture} />
          </div>
        )}

        {/* Content */}
        <div
          className={`${project.architecture ? 'lg:col-span-3' : 'lg:col-span-5'} ${
            !isEven && project.architecture ? 'lg:col-start-1 lg:row-start-1' : ''
          } p-8 flex flex-col gap-5`}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <span
                className={`inline-block px-2.5 py-0.5 text-[11px] font-medium border rounded-full mb-3 ${
                  CATEGORY_COLORS[project.categoryColor] ?? CATEGORY_COLORS['violet']
                }`}
              >
                {project.category}
              </span>
              <h3 className="text-xl font-bold text-zinc-100">{project.title}</h3>
            </div>
            <div className="flex items-center gap-2">
              {project.github && (
                <button
                  onClick={() => openInNewTab(project.github!)}
                  className="p-2 text-zinc-600 hover:text-zinc-300 bg-white/5 hover:bg-white/10 rounded-lg border border-white/[0.06] transition-all"
                >
                  <Github size={15} />
                </button>
              )}
              {project.demo && (
                <button
                  onClick={() => openInNewTab(project.demo!)}
                  className="p-2 text-zinc-600 hover:text-zinc-300 bg-white/5 hover:bg-white/10 rounded-lg border border-white/[0.06] transition-all"
                >
                  <ExternalLink size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Problem / Solution */}
          <div className="space-y-3">
            <div>
              <span className="text-[11px] font-mono text-zinc-600 uppercase tracking-wider">Problem</span>
              <p className="mt-1 text-sm text-zinc-400 leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <span className="text-[11px] font-mono text-zinc-600 uppercase tracking-wider">Solution</span>
              <p className="mt-1 text-sm text-zinc-400 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Expand toggle */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-400 transition-colors self-start"
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {expanded ? 'Less details' : 'Impact & Stack'}
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden space-y-4"
              >
                <div>
                  <span className="text-[11px] font-mono text-zinc-600 uppercase tracking-wider">Impact</span>
                  <p className="mt-1 text-sm text-emerald-400 leading-relaxed">{project.impact}</p>
                </div>
                <div>
                  <span className="text-[11px] font-mono text-zinc-600 uppercase tracking-wider">Stack</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono text-zinc-400 bg-zinc-800 border border-white/[0.06] rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const displayedOther = showAll ? otherProjects : otherProjects.slice(0, 6)

  return (
    <section id="projects" className="section-padding">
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
            // production systems
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
            AI Systems Built
          </h2>
          <p className="text-zinc-500 max-w-xl">
            Each project addresses a real production problem — architecture, implementation, and measurable impact.
          </p>
        </motion.div>

        {/* Featured projects */}
        <div className="space-y-6 mb-16">
          {featuredProjects.map((project, i) => (
            <FeaturedProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Other projects grid */}
        <div>
          <h3 className="text-sm font-mono text-zinc-600 uppercase tracking-wider mb-6">
            More Projects
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {displayedOther.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group p-5 bg-zinc-900/40 border border-white/[0.06] rounded-xl hover:border-white/10 hover:bg-zinc-900/60 transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-medium border rounded-full ${
                        CATEGORY_COLORS[project.categoryColor] ?? CATEGORY_COLORS['violet']
                      }`}
                    >
                      {project.category}
                    </span>
                    {project.github && (
                      <button
                        onClick={() => openInNewTab(project.github!)}
                        className="text-zinc-700 hover:text-zinc-400 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Github size={14} />
                      </button>
                    )}
                  </div>
                  <h4 className="font-semibold text-zinc-200 mb-2 text-sm leading-snug">
                    {project.title}
                  </h4>
                  <p className="text-xs text-zinc-600 leading-relaxed line-clamp-3">
                    {project.solution}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 py-0.5 text-[10px] font-mono text-zinc-600 bg-zinc-800/80 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-mono text-zinc-700 bg-zinc-800/80 rounded">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {otherProjects.length > 6 && (
            <div className="flex justify-center mt-8 gap-3">
              <button
                onClick={() => setShowAll(!showAll)}
                className="flex items-center gap-2 px-5 py-2.5 text-sm text-zinc-400 hover:text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/[0.06] rounded-lg transition-all"
              >
                {showAll ? 'Show Less' : `Show ${otherProjects.length - 6} More`}
                <ChevronDown
                  size={16}
                  className={`transition-transform ${showAll ? 'rotate-180' : ''}`}
                />
              </button>
              <button
                onClick={() => openInNewTab('https://github.com/lBRAHIM8323?tab=repositories')}
                className="flex items-center gap-2 px-5 py-2.5 text-sm text-zinc-400 hover:text-zinc-200 bg-white/5 hover:bg-white/10 border border-white/[0.06] rounded-lg transition-all"
              >
                <Github size={16} />
                All Repos
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
