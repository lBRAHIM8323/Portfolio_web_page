import { motion } from 'framer-motion'

interface FlowNode {
  label: string
  sublabel: string
  color: string
  icon: string
}

interface Diagram {
  title: string
  description: string
  tag: string
  tagColor: string
  nodes: FlowNode[]
}

const DIAGRAMS: Diagram[] = [
  {
    title: 'Voice Agent Pipeline',
    description: 'Real-time <300ms round-trip streaming for inbound/outbound calling agents',
    tag: 'Voice AI',
    tagColor: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
    nodes: [
      { label: 'Phone Call', sublabel: 'Twilio PSTN', color: 'sky', icon: '📞' },
      { label: 'Media Transport', sublabel: 'LiveKit WebRTC', color: 'violet', icon: '🔗' },
      { label: 'Speech → Text', sublabel: 'Deepgram Streaming', color: 'indigo', icon: '🎙' },
      { label: 'LLM Reasoning', sublabel: 'OpenAI GPT-4o', color: 'violet', icon: '🧠' },
      { label: 'Text → Speech', sublabel: 'Cartesia Sonic', color: 'indigo', icon: '🔊' },
      { label: 'Audio Response', sublabel: 'Real-time output', color: 'sky', icon: '📢' },
    ],
  },
  {
    title: 'RAG System Architecture',
    description: 'Retrieval-Augmented Generation with metadata service layer and UID resolution',
    tag: 'LLM Systems',
    tagColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    nodes: [
      { label: 'Documents', sublabel: 'PDF / Text / HTML', color: 'sky', icon: '📄' },
      { label: 'Chunker', sublabel: 'Semantic splitting', color: 'indigo', icon: '✂️' },
      { label: 'Embeddings', sublabel: 'Vector encoding', color: 'violet', icon: '🔢' },
      { label: 'Vector Store', sublabel: 'pgvector / Qdrant', color: 'indigo', icon: '🗄' },
      { label: 'Retriever', sublabel: 'Top-k similarity', color: 'sky', icon: '🔍' },
      { label: 'LLM + Context', sublabel: 'Grounded generation', color: 'violet', icon: '💬' },
    ],
  },
]

const NODE_STYLES: Record<string, string> = {
  violet: 'bg-violet-500/8 border-violet-500/25 text-violet-300',
  sky: 'bg-sky-500/8 border-sky-500/25 text-sky-300',
  indigo: 'bg-indigo-500/8 border-indigo-500/25 text-indigo-300',
}

function DiagramCard({ diagram, index }: { diagram: Diagram; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="bg-zinc-900/50 border border-white/[0.06] rounded-2xl overflow-hidden"
    >
      {/* Top bar */}
      <div className="px-6 pt-6 pb-4 border-b border-white/[0.04]">
        <span className={`inline-block px-2.5 py-0.5 text-[11px] font-medium border rounded-full mb-3 ${diagram.tagColor}`}>
          {diagram.tag}
        </span>
        <h3 className="text-lg font-bold text-zinc-100 mb-1">{diagram.title}</h3>
        <p className="text-sm text-zinc-500">{diagram.description}</p>
      </div>

      {/* Diagram */}
      <div className="p-6 flex justify-center">
        <div className="flex flex-col items-center gap-0 w-full max-w-xs">
          {diagram.nodes.map((node, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 + i * 0.08 }}
              className="w-full flex flex-col items-center"
            >
              <div
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border ${
                  NODE_STYLES[node.color] ?? NODE_STYLES['violet']
                }`}
              >
                <span className="text-base flex-shrink-0">{node.icon}</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-tight">{node.label}</p>
                  <p className="text-[11px] opacity-60 truncate">{node.sublabel}</p>
                </div>
              </div>
              {i < diagram.nodes.length - 1 && (
                <div className="flex flex-col items-center py-1">
                  <div className="w-px h-3 bg-zinc-700/60" />
                  <svg width="10" height="6" viewBox="0 0 10 6" className="text-zinc-700">
                    <path d="M0 0L5 6L10 0" fill="currentColor" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Architecture() {
  return (
    <section id="architecture" className="section-padding bg-zinc-950/60">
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
            // system design
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
            System Architecture
          </h2>
          <p className="text-zinc-500 max-w-xl">
            How the AI systems are designed end-to-end — from data in to intelligence out.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {DIAGRAMS.map((diagram, i) => (
            <DiagramCard key={diagram.title} diagram={diagram} index={i} />
          ))}
        </div>

        {/* Code snippet teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 bg-zinc-900/50 border border-white/[0.06] rounded-2xl p-6 overflow-hidden"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
            <span className="ml-2 text-xs text-zinc-600 font-mono">voice_agent.py</span>
          </div>
          <pre className="text-xs sm:text-sm font-mono text-zinc-400 leading-relaxed overflow-x-auto">
            <code>{`async def entrypoint(ctx: JobContext):
    await ctx.connect()

    agent = VoicePipelineAgent(
        vad=silero.VAD.load(),
        stt=deepgram.STT(model="nova-2"),
        llm=openai.LLM(model="gpt-4o"),
        tts=cartesia.TTS(voice="sonic-english"),
        turn_detector=MultilingualModel(),
    )

    agent.start(ctx.room, participant)
    await asyncio.sleep(300)  # 5-min session`}</code>
          </pre>
        </motion.div>
      </div>
    </section>
  )
}
