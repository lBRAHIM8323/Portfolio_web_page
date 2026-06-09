import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const METRICS = [
  { value: 15, suffix: '+', label: 'Projects Built', description: 'From research to production' },
  { value: 35, suffix: '+', label: 'Technologies', description: 'Across AI/ML stack' },
  { value: 8, suffix: '', label: 'AI Domains', description: 'LLM, Vision, NLP, Voice…' },
  { value: 1, suffix: '.5+', label: 'Years Experience', description: 'Production AI systems' },
]

function AnimatedCounter({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    const duration = 1200
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [start, target])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function Metrics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <section className="border-y border-white/[0.06] bg-zinc-900/30">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04] rounded-2xl overflow-hidden border border-white/[0.04]">
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-zinc-950/80 px-6 py-8 flex flex-col gap-1"
            >
              <p className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient-violet">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} start={isInView} />
              </p>
              <p className="text-sm font-medium text-zinc-200 mt-1">{metric.label}</p>
              <p className="text-xs text-zinc-600">{metric.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
