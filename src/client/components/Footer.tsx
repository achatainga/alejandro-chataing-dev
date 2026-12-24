import { Github, Linkedin, Package, Shield, Send, Mail, Phone, Download } from 'lucide-react'
import type { Language } from '../types/client.types'

interface FooterProps {
  lang: Language
  onOpenAdmin: () => void
  onOpenHireModal: () => void
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent focus-visible:ring-offset-2 focus-visible:ring-offset-studio-surface'

export function Footer({ lang, onOpenAdmin, onOpenHireModal }: FooterProps) {
  const isEs = lang === 'es'

  return (
    <footer className="border-t border-studio-border bg-studio-surface pt-12 pb-20 md:pb-12 text-studio-muted text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="space-y-3">
            <div>
              <div className="font-semibold text-sm text-studio-ink tracking-tight">
                Alejandro Chataing Avila
              </div>
              <p className="text-xs text-studio-muted max-w-md mt-1 leading-relaxed">
                {isEs
                  ? 'Senior Full-Stack Engineer & AI Systems Lead. APIs, automatización y Gemini en producción.'
                  : 'Senior Full-Stack Engineer & AI Systems Lead. APIs, automation and Gemini in production.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <a
                href="mailto:chataing.alejandro@gmail.com"
                className={`inline-flex items-center gap-1.5 text-studio-body hover:text-studio-accent transition-colors rounded ${focusRing}`}
              >
                <Mail size={13} className="text-studio-muted" aria-hidden="true" />
                <span>chataing.alejandro@gmail.com</span>
              </a>
              <a
                href="mailto:a.chataing.a@gmail.com"
                className={`inline-flex items-center gap-1.5 text-studio-body hover:text-studio-accent transition-colors rounded ${focusRing}`}
              >
                <Mail size={13} className="text-studio-muted" aria-hidden="true" />
                <span>a.chataing.a@gmail.com</span>
              </a>
              <a
                href="https://wa.me/584241668876"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 text-studio-body hover:text-studio-ok transition-colors rounded ${focusRing}`}
              >
                <Phone size={13} className="text-studio-muted" aria-hidden="true" />
                <span className="tabular-nums">+58 424-166.88.76</span>
              </a>
              <a
                href="/cv/Alejandro_Chataing_CV.pdf"
                download="Alejandro_Chataing_CV.pdf"
                className={`inline-flex items-center gap-1.5 font-medium text-studio-accent hover:text-studio-accentHover transition-colors rounded ${focusRing}`}
              >
                <Download size={13} aria-hidden="true" />
                <span>CV (PDF)</span>
              </a>
              <button
                type="button"
                onClick={onOpenHireModal}
                className={`inline-flex items-center gap-1.5 font-medium text-studio-accent hover:text-studio-accentHover transition-colors rounded ${focusRing}`}
              >
                <Send size={13} aria-hidden="true" />
                <span>{isEs ? 'Contacto' : 'Contact'}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="https://github.com/achatainga"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className={`p-2.5 rounded-lg bg-studio-card border border-studio-border text-studio-body hover:text-studio-ink hover:border-studio-borderStrong transition-colors ${focusRing}`}
            >
              <Github size={16} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/alejandro-chataing-81798a106/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className={`p-2.5 rounded-lg bg-studio-card border border-studio-border text-studio-body hover:text-studio-ink hover:border-studio-borderStrong transition-colors ${focusRing}`}
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a
              href="https://www.npmjs.com/~achatainga"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NPM Packages"
              title="NPM Packages"
              className={`p-2.5 rounded-lg bg-studio-card border border-studio-border text-studio-body hover:text-studio-ink hover:border-studio-borderStrong transition-colors ${focusRing}`}
            >
              <Package size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label={isEs ? 'Consola de administración' : 'Admin console'}
              title={isEs ? 'Consola de administración' : 'Admin console'}
              className={`p-2.5 rounded-lg bg-studio-card border border-studio-border text-studio-body hover:text-studio-ink hover:border-studio-borderStrong transition-colors ${focusRing}`}
            >
              <Shield size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-studio-border text-[11px] text-studio-muted">
          {isEs
            ? '© 2026 Alejandro Chataing Avila. Caracas, Venezuela. Desplegado en Cloudflare Pages.'
            : '© 2026 Alejandro Chataing Avila. Caracas, Venezuela. Deployed on Cloudflare Pages.'}
        </div>
      </div>
    </footer>
  )
}
