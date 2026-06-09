import { motion } from 'framer-motion'
import { Github, Star, GitFork, ArrowRight } from 'lucide-react'
import { openInNewTab } from '../../lib/utils'

const MOCK_REPOS = [
  { name: 'voice-calling-agent', stars: 12, forks: 3, lang: 'Python', color: '#3776AB' },
  { name: 'ai-seo-platform', stars: 8, forks: 2, lang: 'Python', color: '#3776AB' },
  { name: 'llm-finetuning-pipeline', stars: 24, forks: 7, lang: 'Python', color: '#3776AB' },
  { name: 'rag-system', stars: 15, forks: 4, lang: 'Python', color: '#3776AB' },
]

function ContributionGrid() {
  const weeks = 52
  const days = 7
  const levels = [0, 1, 1, 2, 2, 3, 3, 2, 1, 2, 3, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 0, 1, 2, 3, 3, 2, 1, 1, 2, 3, 2, 1, 0, 1, 2, 2, 3, 3, 2, 1, 0, 1, 2, 3, 2, 1, 1, 2, 3, 3, 2]

  const cellColors = ['bg-zinc-800/60', 'bg-violet-900/60', 'bg-violet-700/70', 'bg-violet-500/80']

  return (
    <div className="flex gap-[3px] overflow-x-auto">
      {Array.from({ length: weeks }).map((_, w) => (
        <div key={w} className="flex flex-col gap-[3px]">
          {Array.from({ length: days }).map((_, d) => {
            const level = Math.abs(Math.sin(w * 7 + d) * 3.5 + (levels[w % levels.length] ?? 0)) % 4
            return (
              <div
                key={d}
                className={`w-2.5 h-2.5 rounded-[2px] ${cellColors[Math.floor(level)] ?? cellColors[0]}`}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default function GitHubActivity() {
  return (
    <section id="github" className="section-padding">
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
            // open source
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
            GitHub Activity
          </h2>
          <p className="text-zinc-500 max-w-xl">
            Building in public. Contributions, experiments, and production systems.
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Contribution graph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-900/50 border border-white/[0.06] rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Github size={16} className="text-zinc-400" />
                <span className="text-sm font-medium text-zinc-300">lBRAHIM8323</span>
                <span className="px-2 py-0.5 text-[10px] text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-full">
                  Live integration coming soon
                </span>
              </div>
              <button
                onClick={() => openInNewTab('https://github.com/lBRAHIM8323')}
                className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-300 transition-colors"
              >
                View Profile <ArrowRight size={12} />
              </button>
            </div>
            <ContributionGrid />
            <div className="flex items-center justify-end gap-2 mt-3">
              <span className="text-[11px] text-zinc-700">Less</span>
              {['bg-zinc-800/60', 'bg-violet-900/60', 'bg-violet-700/70', 'bg-violet-500/80'].map((c, i) => (
                <div key={i} className={`w-2.5 h-2.5 rounded-[2px] ${c}`} />
              ))}
              <span className="text-[11px] text-zinc-700">More</span>
            </div>
          </motion.div>

          {/* Recent repos */}
          <div className="grid sm:grid-cols-2 gap-4">
            {MOCK_REPOS.map((repo, i) => (
              <motion.button
                key={repo.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onClick={() => openInNewTab(`https://github.com/lBRAHIM8323/${repo.name}`)}
                className="group flex items-start gap-3 p-4 bg-zinc-900/40 border border-white/[0.06] rounded-xl hover:border-white/10 hover:bg-zinc-900/60 transition-all text-left"
              >
                <Github size={15} className="text-zinc-600 mt-0.5 flex-shrink-0 group-hover:text-zinc-400 transition-colors" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors truncate">
                    {repo.name}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-xs text-zinc-600">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: repo.color }}
                      />
                      {repo.lang}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-zinc-600">
                      <Star size={11} /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-zinc-600">
                      <GitFork size={11} /> {repo.forks}
                    </span>
                  </div>
                </div>
                <ArrowRight size={14} className="text-zinc-700 group-hover:text-zinc-400 group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1" />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
