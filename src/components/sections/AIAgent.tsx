import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff, Radio, Cpu, Zap } from 'lucide-react'

const WAVE_BARS = 12

function VoiceWaveform({ active }: { active: boolean }) {
  return (
    <div className="flex items-center gap-1 h-10">
      {Array.from({ length: WAVE_BARS }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-violet-500"
          animate={
            active
              ? {
                  scaleY: [0.3, 1, 0.4, 0.9, 0.3],
                  opacity: [0.6, 1, 0.7, 1, 0.6],
                }
              : { scaleY: 0.2, opacity: 0.2 }
          }
          transition={
            active
              ? {
                  duration: 1.2,
                  repeat: Infinity,
                  delay: (i * 0.12) % 1.2,
                  ease: 'easeInOut',
                }
              : { duration: 0.3 }
          }
          style={{ transformOrigin: 'center' }}
        />
      ))}
    </div>
  )
}

export default function AIAgent() {
  const [hovered, setHovered] = useState(false)

  return (
    <section id="ai-agent" className="section-padding bg-zinc-950/60">
      <div className="container-width">
        <div className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-zinc-900/80 via-zinc-900/60 to-violet-950/20">
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(124,58,237,0.12), transparent)',
            }}
          />

          {/* Grid overlay */}
          <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

          <div className="relative px-8 py-14 sm:px-14 flex flex-col items-center text-center gap-8">
            {/* Coming soon badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-violet-400 bg-violet-500/10 border border-violet-500/20 rounded-full">
                <Radio size={12} className="animate-pulse" />
                LiveKit Voice Integration · Coming Soon
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <h2 className="text-4xl sm:text-5xl font-bold">
                <span className="text-gradient">Talk With My</span>
                <br />
                <span className="text-gradient-violet">AI Twin</span>
              </h2>
              <p className="text-zinc-500 max-w-md mx-auto">
                An AI agent trained on my projects, experience, and knowledge.
                Ask anything — it will respond like I would.
              </p>
            </motion.div>

            {/* Voice visualizer + button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center gap-6"
            >
              {/* Waveform */}
              <div className="flex flex-col items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-violet-500/5 blur-2xl" />
                  <VoiceWaveform active={hovered} />
                </div>
                <p className="text-xs text-zinc-700 font-mono">
                  {hovered ? 'initializing...' : 'offline'}
                </p>
              </div>

              {/* Mic button */}
              <div className="relative">
                {/* Pulse rings */}
                {hovered && (
                  <>
                    <motion.div
                      className="absolute inset-0 rounded-full border border-violet-500/30"
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-full border border-violet-500/20"
                      animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                    />
                  </>
                )}

                <button
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                  disabled
                  className="relative w-16 h-16 rounded-full bg-zinc-800 border border-white/[0.08] flex items-center justify-center cursor-not-allowed opacity-60 transition-all duration-300 hover:opacity-80"
                  title="Coming soon"
                >
                  {hovered ? (
                    <Mic size={22} className="text-violet-400" />
                  ) : (
                    <MicOff size={22} className="text-zinc-600" />
                  )}
                </button>
              </div>

              {/* Status */}
              <div className="flex items-center gap-6 text-xs text-zinc-700">
                <span className="flex items-center gap-1.5">
                  <Cpu size={12} />
                  GPT-4o · Whisper
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap size={12} />
                  &lt;300ms latency
                </span>
              </div>
            </motion.div>

            {/* Tech stack preview */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-2"
            >
              {['LiveKit', 'Deepgram', 'GPT-4o', 'Cartesia', 'FastAPI', 'WebRTC'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-[11px] font-mono text-zinc-600 bg-zinc-800/60 border border-white/[0.04] rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
