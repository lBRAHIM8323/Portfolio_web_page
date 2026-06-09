import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-[10px] font-bold text-violet-400">
              MI
            </span>
            <span className="text-sm text-zinc-500">
              Mohammad Ibrahim · AI/ML Engineer
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/lBRAHIM8323"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 hover:text-zinc-300 transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/lbrahim/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 hover:text-zinc-300 transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:hello@mohammad-ibrahim.com"
              className="text-zinc-600 hover:text-zinc-300 transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>

          <p className="text-xs text-zinc-700">
            © 2025 · Built with React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
