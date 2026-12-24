import { Github, Linkedin, Package, Shield, Send, Mail, Phone, Download } from 'lucide-react'
import type { Language } from '../types/client.types'

interface FooterProps {
  lang: Language
  onOpenAdmin: () => void
  onOpenHireModal: () => void
}

export function Footer({ lang, onOpenAdmin, onOpenHireModal }: FooterProps) {
  const isEs = lang === 'es'

  return (
    <footer className="border-t border-cyber-border/70 bg-cyber-bg/90 pt-12 pb-20 md:pb-12 relative text-cyber-muted text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="font-bold text-white text-sm tracking-tight mb-1">
            Alejandro Chataing Avila
          </div>
          <p className="text-[11px] text-cyber-muted max-w-sm mb-2">
            {isEs
              ? 'Desarrollo Full-Stack, APIs, automatización y Gemini en producción · Caracas, Venezuela (100% Remoto).'
              : 'Full-Stack Engineering, APIs, automation, and Gemini in production · Caracas, Venezuela (100% Remote).'}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px]">
            <a href="mailto:chataing.alejandro@gmail.com" className="inline-flex items-center gap-1 text-cyber-text hover:text-cyber-primary">
              <Mail size={12} className="text-cyber-primary" />
              <span>chataing.alejandro@gmail.com</span>
            </a>
            <a href="mailto:a.chataing.a@gmail.com" className="inline-flex items-center gap-1 text-cyber-text hover:text-cyber-primary">
              <Mail size={12} className="text-cyber-primary" />
              <span>a.chataing.a@gmail.com</span>
            </a>
            <a href="https://wa.me/584241668876" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-cyber-text hover:text-cyber-emerald">
              <Phone size={12} className="text-cyber-emerald" />
              <span>+58 424-166.88.76</span>
            </a>
            <a href="/cv/Alejandro_Chataing_CV.pdf" download="Alejandro_Chataing_CV.pdf" className="inline-flex items-center gap-1 text-cyber-accent hover:underline font-semibold">
              <Download size={12} />
              <span>CV (PDF)</span>
            </a>
            <button
              type="button"
              onClick={onOpenHireModal}
              className="inline-flex items-center gap-1 font-semibold text-cyber-primary hover:underline"
            >
              <Send size={12} />
              <span>{isEs ? 'Consulta / Contratar' : 'Hire / Consult'}</span>
            </button>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/achatainga"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-primary hover:text-white transition-colors"
            title="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/alejandro-chataing-81798a106/"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-primary hover:text-white transition-colors"
            title="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="https://www.npmjs.com/package/mcp-code-context"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-primary hover:text-white transition-colors"
            title="NPM Package"
          >
            <Package size={16} />
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="p-2 rounded-lg bg-cyber-surface border border-cyber-border hover:border-cyber-primary hover:text-white transition-colors"
            title="Admin Console"
          >
            <Shield size={16} />
          </button>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right text-[11px]">
          <div>
            © {new Date().getFullYear()} Alejandro Chataing • Hosted on Cloudflare Edge
          </div>
          <div className="text-cyber-muted/60 mt-0.5">
            {isEs ? 'Hecho para la excelencia' : 'Engineered for Excellence'}
          </div>
        </div>
      </div>
    </footer>
  )
}
