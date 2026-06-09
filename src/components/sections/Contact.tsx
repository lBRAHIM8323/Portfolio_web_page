import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Phone, Send, CheckCircle, ExternalLink } from 'lucide-react'
import { openInNewTab } from '../../lib/utils'

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@mohammad-ibrahim.com',
    href: 'mailto:hello@mohammad-ibrahim.com',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/20',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'lBRAHIM8323',
    href: 'https://github.com/lBRAHIM8323',
    color: 'text-zinc-300',
    bg: 'bg-zinc-500/10 border-zinc-500/20',
    external: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'in/lbrahim',
    href: 'https://www.linkedin.com/in/lbrahim/',
    color: 'text-sky-400',
    bg: 'bg-sky-500/10 border-sky-500/20',
    external: true,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+971-563188995',
    href: 'tel:+971563188995',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
  },
]

type FormState = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('sending')
    try {
      const res = await fetch('https://formspree.io/f/xzzgzeje', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setFormState('sent')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="section-padding">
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
            // connect
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
            Get In Touch
          </h2>
          <p className="text-zinc-500 max-w-xl">
            Open for AI engineering roles, consulting, and collaboration on ambitious projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-3"
          >
            {CONTACT_LINKS.map((link, i) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group flex items-center gap-4 p-4 bg-zinc-900/40 border border-white/[0.06] rounded-xl hover:border-white/10 hover:bg-zinc-900/60 transition-all duration-200"
                >
                  <div className={`w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 ${link.bg}`}>
                    <Icon size={16} className={link.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-zinc-600">{link.label}</p>
                    <p className="text-sm text-zinc-300 truncate">{link.value}</p>
                  </div>
                  {link.external && (
                    <ExternalLink
                      size={14}
                      className="text-zinc-700 group-hover:text-zinc-500 transition-colors flex-shrink-0"
                    />
                  )}
                </motion.a>
              )
            })}

            {/* HuggingFace */}
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.32 }}
              onClick={() => openInNewTab('https://huggingface.co/Ibrahim-AI-dev')}
              className="group w-full flex items-center gap-4 p-4 bg-zinc-900/40 border border-white/[0.06] rounded-xl hover:border-white/10 hover:bg-zinc-900/60 transition-all duration-200 text-left"
            >
              <div className="w-9 h-9 rounded-lg border border-yellow-500/20 bg-yellow-500/10 flex items-center justify-center flex-shrink-0 text-lg">
                🤗
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-zinc-600">HuggingFace</p>
                <p className="text-sm text-zinc-300 truncate">Ibrahim-AI-dev</p>
              </div>
              <ExternalLink size={14} className="text-zinc-700 group-hover:text-zinc-500 transition-colors flex-shrink-0" />
            </motion.button>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="bg-zinc-900/50 border border-white/[0.06] rounded-2xl p-6 sm:p-8">
              {formState === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full py-12 gap-4 text-center"
                >
                  <CheckCircle size={48} className="text-emerald-400" />
                  <h3 className="text-xl font-semibold text-zinc-100">Message sent!</h3>
                  <p className="text-zinc-500">I'll get back to you as soon as possible.</p>
                  <button
                    onClick={() => setFormState('idle')}
                    className="mt-2 text-sm text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-semibold text-zinc-100 mb-6">Send a Message</h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="text-xs text-zinc-500 mb-1.5 block">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-800/60 border border-white/[0.06] hover:border-white/10 focus:border-violet-500/50 focus:outline-none rounded-lg text-zinc-200 placeholder-zinc-700 transition-colors"
                      />
                    </div>
                    {/* Email */}
                    <div>
                      <label className="text-xs text-zinc-500 mb-1.5 block">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-800/60 border border-white/[0.06] hover:border-white/10 focus:border-violet-500/50 focus:outline-none rounded-lg text-zinc-200 placeholder-zinc-700 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="text-xs text-zinc-500 mb-1.5 block">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="AI project discussion, job opportunity, collaboration..."
                      className="w-full px-3.5 py-2.5 text-sm bg-zinc-800/60 border border-white/[0.06] hover:border-white/10 focus:border-violet-500/50 focus:outline-none rounded-lg text-zinc-200 placeholder-zinc-700 transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-xs text-zinc-500 mb-1.5 block">Message</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-3.5 py-2.5 text-sm bg-zinc-800/60 border border-white/[0.06] hover:border-white/10 focus:border-violet-500/50 focus:outline-none rounded-lg text-zinc-200 placeholder-zinc-700 transition-colors resize-none"
                    />
                  </div>

                  {formState === 'error' && (
                    <p className="text-sm text-red-400">Something went wrong. Please try again.</p>
                  )}

                  <button
                    type="submit"
                    disabled={formState === 'sending'}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors duration-200"
                  >
                    <Send size={16} />
                    {formState === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
