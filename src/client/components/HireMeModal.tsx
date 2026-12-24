import { useState, useEffect } from 'react'
import { X, Send, CheckCircle2, MessageCircle } from 'lucide-react'
import type { Language } from '../types/client.types'

interface HireMeModalProps {
  isOpen: boolean
  onClose: () => void
  lang: Language
  initialServiceInterest?: string
  initialBudget?: string
}

const inputCls = 'w-full bg-studio-bg border border-studio-borderStrong rounded-xl px-3.5 py-2.5 text-sm text-studio-ink placeholder:text-studio-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent'
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent'

export function HireMeModal({ isOpen, onClose, lang, initialServiceInterest, initialBudget }: HireMeModalProps) {
  const isEs = lang === 'es'
  const [formData, setFormData] = useState({
    name: '', email: '', company: '', phone: '',
    serviceInterest: initialServiceInterest || 'staff_lead',
    budgetRange: initialBudget || (isEs ? 'Tiempo completo remoto' : 'Full-time remote'),
    timeline: 'Within 2 weeks', message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (initialServiceInterest) {
      setFormData((prev) => ({ ...prev, serviceInterest: initialServiceInterest, budgetRange: initialBudget || prev.budgetRange }))
    }
  }, [initialServiceInterest, initialBudget])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData),
      })
      const data: { success?: boolean; error?: string } = await res.json()
      if (!res.ok || !data.success) throw new Error(data.error || (isEs ? 'No se pudo enviar la solicitud' : 'Failed to submit inquiry'))
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : (isEs ? 'Error al enviar la solicitud' : 'Error sending inquiry'))
    } finally {
      setSubmitting(false)
    }
  }

  const whatsappDirectUrl = `https://wa.me/584241668876?text=${encodeURIComponent(
    `Hello Alejandro, I just sent an inquiry from alejandro-chataing.dev. My name is ${formData.name || 'a visitor'} and I am interested in ${formData.serviceInterest}.`
  )}`
  const errRef = error ? 'hire-form-error' : undefined

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-studio-ink/40 backdrop-blur-[2px]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hire-modal-title"
        className="w-full max-w-lg bg-studio-card border border-studio-borderStrong rounded-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className={`absolute top-5 right-5 p-2 rounded-lg text-studio-muted hover:text-studio-ink hover:bg-studio-surface transition-colors ${focusRing}`}
          aria-label={isEs ? 'Cerrar ventana de contacto' : 'Close contact modal'}
        >
          <X size={18} />
        </button>

        {success ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-studio-okSoft text-studio-ok mx-auto flex items-center justify-center">
              <CheckCircle2 size={30} />
            </div>
            <h2 id="hire-modal-title" className="text-xl font-bold text-studio-ink">
              {isEs ? 'Solicitud recibida' : 'Inquiry received'}
            </h2>
            <p className="text-sm text-studio-body max-w-sm mx-auto leading-relaxed">
              {isEs
                ? 'Tu mensaje quedó registrado y Alejandro responderá en menos de 24 horas. Si deseas escribirle directo por WhatsApp, usa el botón de abajo.'
                : 'Your message has been logged and Alejandro will respond within 24 hours. If you prefer to message him directly on WhatsApp, use the button below.'}
            </p>
            <div className="space-y-2.5 pt-2">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-3 px-4 rounded-xl bg-studio-accent text-white font-semibold text-sm inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity focus-visible:ring-offset-2 ${focusRing}`}
              >
                <MessageCircle size={16} />
                <span>{isEs ? 'Abrir chat en WhatsApp' : 'Open WhatsApp chat'}</span>
              </a>
              <button type="button" onClick={onClose} className={`w-full py-2.5 text-xs font-medium text-studio-muted hover:text-studio-ink transition-colors rounded-lg ${focusRing}`}>
                {isEs ? 'Cerrar ventana' : 'Close window'}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 pr-8">
              <div className="text-xs font-mono font-semibold text-studio-accent mb-1">{isEs ? 'Contacto directo' : 'Direct inquiry'}</div>
              <h2 id="hire-modal-title" className="text-2xl font-bold text-studio-ink tracking-tight">
                {isEs ? 'Trabaja con Alejandro Chataing' : 'Work with Alejandro Chataing'}
              </h2>
              <p className="text-xs text-studio-body mt-1 leading-relaxed">
                {isEs ? 'Cuéntame sobre el rol, proyecto o arquitectura que necesitas evaluar.' : 'Share details about the role, project, or architecture you want to discuss.'}
              </p>
            </div>

            {error && (
              <div id="hire-form-error" role="alert" className="p-3 mb-4 rounded-xl bg-studio-errSoft border border-studio-border text-studio-err text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs" aria-describedby={errRef}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hire-name" className="block font-semibold text-studio-ink mb-1.5">{isEs ? 'Nombre completo *' : 'Full name *'}</label>
                  <input id="hire-name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} aria-invalid={Boolean(error)} aria-describedby={errRef} className={inputCls} placeholder={isEs ? 'Ej. María López' : 'e.g. Alex Morgan'} />
                </div>
                <div>
                  <label htmlFor="hire-email" className="block font-semibold text-studio-ink mb-1.5">{isEs ? 'Correo electrónico *' : 'Email address *'}</label>
                  <input id="hire-email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} aria-invalid={Boolean(error)} aria-describedby={errRef} className={inputCls} placeholder="name@company.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hire-company" className="block font-semibold text-studio-ink mb-1.5">{isEs ? 'Empresa / equipo' : 'Company / team'}</label>
                  <input id="hire-company" type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className={inputCls} placeholder="e.g. Acme Labs" />
                </div>
                <div>
                  <label htmlFor="hire-phone" className="block font-semibold text-studio-ink mb-1.5">{isEs ? 'Teléfono / WhatsApp' : 'Phone / WhatsApp'}</label>
                  <input id="hire-phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputCls} placeholder="+1 555 0192" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hire-service" className="block font-semibold text-studio-ink mb-1.5">{isEs ? 'Tipo de colaboración' : 'Collaboration type'}</label>
                  <select id="hire-service" value={formData.serviceInterest} onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })} className={inputCls}>
                    <option value="staff_lead">{isEs ? 'Rol Senior / Tech Lead' : 'Senior / Tech Lead role'}</option>
                    <option value="hourly_contract">{isEs ? 'Contrato o consultoría por horas' : 'Hourly contract or consulting'}</option>
                    <option value="custom_mcp">{isEs ? 'Arquitectura IA / MCP / automatización' : 'AI / MCP / automation architecture'}</option>
                    <option value="ai_saas">{isEs ? 'Agente omnicanal / SinVisto' : 'Omnichannel agent / SinVisto'}</option>
                    <option value="consulting">{isEs ? 'Auditoría técnica y rendimiento' : 'Technical & performance audit'}</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="hire-budget" className="block font-semibold text-studio-ink mb-1.5">{isEs ? 'Modalidad de colaboración' : 'Engagement model'}</label>
                  <select id="hire-budget" value={formData.budgetRange} onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })} className={inputCls}>
                    <option value="Tiempo completo remoto">{isEs ? 'Tiempo completo remoto' : 'Full-time remote'}</option>
                    <option value="Medio tiempo / retainer">{isEs ? 'Medio tiempo o retainer' : 'Part-time or retainer'}</option>
                    <option value="Proyecto de automatización">{isEs ? 'Proyecto de automatización' : 'Automation project'}</option>
                    <option value="Consultoría puntual">{isEs ? 'Consultoría o auditoría puntual' : 'Focused advisory or audit'}</option>
                    <option value="A definir en llamada">{isEs ? 'A definir en llamada' : 'To discuss on a call'}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="hire-message" className="block font-semibold text-studio-ink mb-1.5">{isEs ? 'Mensaje o alcance *' : 'Message or scope *'}</label>
                <textarea id="hire-message" required rows={3} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} aria-invalid={Boolean(error)} aria-describedby={errRef} placeholder={isEs ? 'Describe brevemente el rol, problema u objetivo...' : 'Briefly describe the role, challenge, or goal...'} className={inputCls} />
              </div>

              <button type="submit" disabled={submitting} className={`w-full py-3 px-4 rounded-xl bg-studio-accent text-white font-semibold text-sm inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity disabled:opacity-60 focus-visible:ring-offset-2 ${focusRing}`}>
                <Send size={14} />
                <span>{submitting ? (isEs ? 'Enviando...' : 'Submitting...') : (isEs ? 'Enviar solicitud' : 'Send inquiry')}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
