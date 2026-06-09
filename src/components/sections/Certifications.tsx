import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, X, ExternalLink, ZoomIn } from 'lucide-react'
import { certifications } from '../../data/certifications'
import type { Certification } from '../../types'
import { openInNewTab } from '../../lib/utils'

function isImageLink(link: string) {
  return /\.(jpe?g|png|gif|webp)$/i.test(link)
}

function CertModal({ cert, onClose }: { cert: Certification; onClose: () => void }) {
  const isImage = isImageLink(cert.link)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-zinc-900 border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 p-5 border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
                <Award size={16} className="text-violet-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-100 leading-snug">{cert.title}</h3>
                <p className="text-xs text-zinc-500 mt-0.5">{cert.issuer} · {cert.date}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-zinc-600 hover:text-zinc-300 transition-colors flex-shrink-0 p-1"
            >
              <X size={18} />
            </button>
          </div>

          {/* Content */}
          {isImage ? (
            <div className="p-4 bg-zinc-950/60 flex items-center justify-center min-h-[300px]">
              <img
                src={cert.link}
                alt={cert.title}
                className="max-w-full max-h-[60vh] object-contain rounded-lg"
              />
            </div>
          ) : (
            <div className="p-6 space-y-4">
              <p className="text-sm text-zinc-400">
                This credential is hosted on an external platform. Click below to view the
                verified certificate.
              </p>
              <div className="p-4 bg-zinc-800/40 border border-white/[0.06] rounded-xl">
                <p className="text-xs font-mono text-zinc-600 break-all">{cert.link}</p>
              </div>
            </div>
          )}

          {/* Skills */}
          <div className="px-5 py-4 border-t border-white/[0.06] space-y-3">
            <p className="text-[11px] font-mono text-zinc-600 uppercase tracking-wider">Skills Covered</p>
            <div className="flex flex-wrap gap-1.5">
              {cert.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 text-[11px] font-mono text-zinc-400 bg-zinc-800 border border-white/[0.06] rounded"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-between px-5 py-4 border-t border-white/[0.06] bg-zinc-950/40">
            <button
              onClick={onClose}
              className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => openInNewTab(cert.link)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/20 rounded-lg transition-colors"
            >
              <ExternalLink size={14} />
              Open in New Tab
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null)

  return (
    <section id="certifications" className="section-padding bg-zinc-950/60">
      <div className="container-width">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-sm font-mono text-violet-400 tracking-wider uppercase mb-3">
            // credentials
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
            Certifications
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <motion.button
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedCert(cert)}
              className="group flex flex-col gap-4 p-5 bg-zinc-900/40 border border-white/[0.06] rounded-xl hover:border-violet-500/20 hover:bg-zinc-900/60 transition-all duration-200 text-left cursor-pointer"
            >
              {/* Icon + date */}
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                  <Award size={16} className="text-violet-400" />
                </div>
                <span className="text-xs text-zinc-600 font-mono">{cert.date}</span>
              </div>

              {/* Title & issuer */}
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-zinc-200 leading-snug mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs text-zinc-500">{cert.issuer}</p>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1">
                {cert.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 text-[10px] font-mono text-zinc-600 bg-zinc-800/80 rounded"
                  >
                    {skill}
                  </span>
                ))}
                {cert.skills.length > 4 && (
                  <span className="px-2 py-0.5 text-[10px] font-mono text-zinc-700 bg-zinc-800/80 rounded">
                    +{cert.skills.length - 4}
                  </span>
                )}
              </div>

              {/* Hover hint */}
              <div className="flex items-center gap-1.5 text-xs text-zinc-600 group-hover:text-violet-400 transition-colors opacity-0 group-hover:opacity-100">
                <ZoomIn size={12} />
                View Credential
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedCert && (
        <CertModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </section>
  )
}
