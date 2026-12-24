import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe, Menu, X, Sparkles, Send, Key } from 'lucide-react'
import type { Language } from '../types/client.types'

interface NavbarProps {
  lang: Language
  onToggleLang: () => void
  onOpenHireModal: (interest?: string) => void
  onOpenCVModal: () => void
  onOpenAdmin?: () => void
}

export function Navbar({ lang, onToggleLang, onOpenHireModal, onOpenCVModal, onOpenAdmin }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#projects', label: lang === 'es' ? 'Proyectos' : 'Projects' },
    { href: '#experience', label: lang === 'es' ? 'Experiencia' : 'Experience' },
    { href: '#skills', label: lang === 'es' ? 'Skills & MCP' : 'Skills Hub' },
    { href: '#services', label: lang === 'es' ? 'Servicios' : 'Services' },
    { href: '#saas', label: lang === 'es' ? 'SaaS Demo' : 'SaaS Demo' },
    { href: '#blog', label: lang === 'es' ? 'Blog' : 'Blog' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cyber-bg/85 backdrop-blur-md border-b border-cyber-border/70 py-3 shadow-lg' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-cyber-primary to-cyber-accent p-0.5 shadow-md shadow-cyber-primary/20 group-hover:shadow-cyber-primary/40 transition-all">
            <img
              src="/AlejandroChataing.png"
              alt="Alejandro Chataing"
              className="w-full h-full rounded-[10px] object-cover"
            />
          </div>
          <div>
            <div className="font-bold text-sm tracking-tight text-white group-hover:text-cyber-primary transition-colors">
              Alejandro Chataing
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-cyber-muted">
              <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-pulse" />
              <span>{lang === 'es' ? 'Disponible para Contratos' : 'Available for Contracts'}</span>
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 whitespace-nowrap">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-cyber-muted hover:text-cyber-primary transition-colors py-1"
            >
              {link.label}
            </a>
          ))}

          <a
            href="/cv/Alejandro_Chataing_CV.pdf"
            download="Alejandro_Chataing_CV.pdf"
            className="text-xs font-medium text-cyber-accent hover:text-white transition-colors py-1 border-b border-cyber-accent/30"
          >
            {lang === 'es' ? 'CV (PDF)' : 'Resume (PDF)'}
          </a>
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-cyber-border text-xs text-cyber-muted hover:text-cyber-text hover:border-cyber-primary/40 transition-colors"
            title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
          >
            <Globe size={13} className="text-cyber-primary" />
            <span className="font-mono font-semibold uppercase">{lang === 'es' ? '🇺🇸 EN' : '🇻🇪 ES'}</span>
          </button>

          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="p-2 rounded-lg border border-cyber-border text-cyber-muted hover:text-cyber-primary hover:border-cyber-primary/40 transition-colors"
              title={lang === 'es' ? 'Portal de Administración' : 'Admin Portal'}
            >
              <Key size={14} />
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenHireModal()}
            className="relative inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyber-primary text-cyber-bg font-semibold text-xs shadow-md shadow-cyber-primary/25 hover:bg-cyan-300 transition-all transform hover:-translate-y-0.5"
          >
            <Send size={13} />
            <span>{lang === 'es' ? 'Contratar a Alejandro' : 'Hire Alejandro'}</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="px-2 py-1.5 text-cyber-muted hover:text-cyber-text rounded-lg border border-cyber-border text-xs font-mono font-bold"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-cyber-muted hover:text-cyber-text"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cyber-surface border-b border-cyber-border px-6 py-4 space-y-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm text-cyber-muted hover:text-cyber-primary py-1"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-cyber-border flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenCVModal()
                }}
                className="w-full text-center py-2 text-xs font-semibold text-cyber-accent border border-cyber-accent/30 rounded-lg"
              >
                {lang === 'es' ? 'Ver CV (PDF)' : 'Resume (PDF)'}
              </button>
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenAdmin()
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-cyber-muted border border-cyber-border rounded-lg"
                >
                  <Key size={14} />
                  <span>{lang === 'es' ? 'Portal de Administración' : 'Admin Portal'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenHireModal()
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-cyber-primary text-cyber-bg font-semibold text-xs shadow-md"
              >
                <Sparkles size={14} />
                <span>{lang === 'es' ? 'Contratar a Alejandro' : 'Hire Alejandro'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
