import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe, Menu, X, Key, Mail } from 'lucide-react'
import type { Language } from '../types/client.types'

interface NavbarProps {
  lang: Language
  onToggleLang: () => void
  onOpenHireModal: (interest?: string) => void
  onOpenCVModal: () => void
  onOpenAdmin?: () => void
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent focus-visible:ring-offset-2 focus-visible:ring-offset-studio-bg'

export function Navbar({ lang, onToggleLang, onOpenHireModal, onOpenCVModal, onOpenAdmin }: NavbarProps) {
  const isEs = lang === 'es'
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const navLinks = [
    { href: '#projects', label: isEs ? 'Proyectos' : 'Projects' },
    { href: '#experience', label: isEs ? 'Experiencia' : 'Experience' },
    { href: '#demo', label: 'Demo' },
    { href: '#skills', label: 'Skills' },
    { href: '#services', label: isEs ? 'Servicios' : 'Services' },
    { href: '#blog', label: 'Blog' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 bg-studio-bg/[0.92] backdrop-blur-sm border-b ${
        scrolled ? 'border-studio-border py-2.5' : 'border-transparent py-3.5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <a href="#" className={`flex items-center gap-2.5 rounded-lg shrink-0 ${focusRing}`}>
          <img
            src="/AlejandroChataing.png"
            alt="Alejandro Chataing"
            width={36}
            height={36}
            className="w-9 h-9 rounded-lg object-cover object-top border border-studio-border bg-studio-surface shrink-0"
          />
          <div className="leading-tight">
            <div className="font-semibold text-sm tracking-tight text-studio-ink">
              Alejandro Chataing
            </div>
            <div className="text-[11px] text-studio-muted">
              {isEs ? 'Ingeniero Full-Stack Senior' : 'Senior Full-Stack Engineer'}
            </div>
          </div>
        </a>

        <nav
          aria-label={isEs ? 'Navegación principal' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-4 xl:gap-5 whitespace-nowrap"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[13px] font-medium text-studio-body hover:text-studio-accent transition-colors py-1 rounded ${focusRing}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/cv/Alejandro_Chataing_CV.pdf"
            download="Alejandro_Chataing_CV.pdf"
            className={`text-[13px] font-medium text-studio-accent hover:text-studio-accentHover transition-colors py-1 rounded border-b border-studio-accentBorder ${focusRing}`}
          >
            CV (PDF)
          </a>
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={isEs ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-studio-border bg-studio-card text-xs font-mono font-semibold text-studio-body hover:text-studio-ink hover:border-studio-borderStrong transition-colors ${focusRing}`}
          >
            <Globe size={13} className="text-studio-muted" aria-hidden="true" />
            <span>{isEs ? 'EN' : 'ES'}</span>
          </button>

          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label={isEs ? 'Abrir portal de administración' : 'Open admin portal'}
              title={isEs ? 'Portal de administración' : 'Admin portal'}
              className={`p-2 rounded-lg border border-studio-border bg-studio-card text-studio-muted hover:text-studio-ink hover:border-studio-borderStrong transition-colors ${focusRing}`}
            >
              <Key size={14} aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenHireModal()}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-studio-accent text-white font-medium text-[13px] hover:bg-studio-accentHover transition-colors whitespace-nowrap ${focusRing}`}
          >
            <Mail size={13} aria-hidden="true" />
            <span>{isEs ? 'Contactar' : 'Get in touch'}</span>
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={isEs ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'}
            className={`px-2.5 py-1.5 rounded-lg border border-studio-border bg-studio-card text-xs font-mono font-semibold text-studio-body hover:text-studio-ink ${focusRing}`}
          >
            {isEs ? 'EN' : 'ES'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={isEs ? 'Abrir menú de navegación' : 'Toggle navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className={`p-2 rounded-lg border border-studio-border bg-studio-card text-studio-ink hover:border-studio-borderStrong ${focusRing}`}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden bg-studio-card border-b border-studio-border overflow-hidden"
          >
            <div className="px-5 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block text-sm font-medium text-studio-body hover:text-studio-accent py-2 rounded ${focusRing}`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/cv/Alejandro_Chataing_CV.pdf"
                download="Alejandro_Chataing_CV.pdf"
                onClick={() => setMobileOpen(false)}
                className={`block text-sm font-medium text-studio-accent hover:text-studio-accentHover py-2 rounded ${focusRing}`}
              >
                CV (PDF)
              </a>

              <div className="pt-3 mt-2 border-t border-studio-border flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenCVModal()
                  }}
                  className={`w-full py-2 text-xs font-medium text-studio-body border border-studio-borderStrong rounded-lg hover:text-studio-ink hover:border-studio-accent transition-colors ${focusRing}`}
                >
                  {isEs ? 'Vista previa CV' : 'Preview CV'}
                </button>
                {onOpenAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenAdmin()
                    }}
                    className={`w-full flex items-center justify-center gap-2 py-2 text-xs font-medium text-studio-muted border border-studio-border rounded-lg hover:text-studio-ink ${focusRing}`}
                  >
                    <Key size={13} aria-hidden="true" />
                    <span>{isEs ? 'Portal de administración' : 'Admin portal'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenHireModal()
                  }}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-studio-accent text-white font-medium text-xs hover:bg-studio-accentHover transition-colors ${focusRing}`}
                >
                  <Mail size={13} aria-hidden="true" />
                  <span>{isEs ? 'Contactar' : 'Get in touch'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
