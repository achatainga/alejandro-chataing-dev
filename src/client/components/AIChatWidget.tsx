import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, ChevronDown, RefreshCw, MessageCircle, ShieldAlert, Loader2, Mail } from 'lucide-react'
import type { Language } from '../types/client.types'
import { useAIChat } from '../hooks/useAIChat'

interface AIChatWidgetProps {
  lang: Language
  visitorHash: string
  onOpenHireModal: () => void
}

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent focus-visible:ring-offset-1 focus-visible:ring-offset-studio-card'

export function AIChatWidget({ lang, visitorHash, onOpenHireModal }: AIChatWidgetProps) {
  const isEs = lang === 'es'
  const [isOpen, setIsOpen] = useState(false)
  const [inputText, setInputText] = useState('')

  const { messages, isLoading, error, remainingMessages, sessionLimitReached, sendMessage, clearChat } = useAIChat(
    visitorHash,
    lang,
    onOpenHireModal
  )

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const quickQuestions = isEs
    ? [
        '¿Cuál es la disponibilidad y stack principal de Alejandro?',
        '¿Cómo funciona mcp-code-context y su ahorro de tokens?',
        '¿Cómo diseña automatizaciones con webhooks y Gemini?',
      ]
    : [
        "What is Alejandro's availability and core stack?",
        'How does mcp-code-context cut context token usage?',
        'How does he design webhook and Gemini automations?',
      ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim() || sessionLimitReached || remainingMessages <= 0) return
    sendMessage(inputText)
    setInputText('')
  }

  const isLocked = sessionLimitReached || remainingMessages <= 0

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label={isEs ? 'Asistente de IA de Alejandro' : "Alejandro's AI Assistant"}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="w-[92vw] sm:w-96 h-[500px] max-h-[75vh] bg-studio-card border border-studio-border rounded-2xl shadow-xl flex flex-col overflow-hidden mb-3"
          >
            <div className="bg-studio-surface px-4 py-3 border-b border-studio-border flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-studio-accentSoft text-studio-accent border border-studio-accentBorder flex items-center justify-center shrink-0">
                  <Bot size={16} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-studio-ink truncate">
                    {isEs ? 'Asistente de IA' : 'AI Assistant'}
                  </div>
                  <div className="text-[11px] text-studio-muted font-mono tabular-nums">
                    <span>Edge AI, </span>
                    <span className={remainingMessages <= 3 ? 'text-studio-warn font-semibold' : 'text-studio-muted'}>
                      {remainingMessages}/15 {isEs ? 'restantes' : 'left'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={clearChat}
                  aria-label={isEs ? 'Reiniciar conversación' : 'Reset chat'}
                  title={isEs ? 'Reiniciar conversación' : 'Reset chat'}
                  className={`p-1.5 rounded-lg text-studio-muted hover:text-studio-ink hover:bg-studio-card transition-colors ${focusRing}`}
                >
                  <RefreshCw size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false)
                    toggleButtonRef.current?.focus()
                  }}
                  aria-label={isEs ? 'Cerrar asistente' : 'Close assistant'}
                  title={isEs ? 'Cerrar' : 'Close'}
                  className={`p-1.5 rounded-lg text-studio-muted hover:text-studio-ink hover:bg-studio-card transition-colors ${focusRing}`}
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs bg-studio-card">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-studio-accent text-white font-medium rounded-tr-sm'
                        : 'bg-studio-surface text-studio-body rounded-tl-sm border border-studio-border'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-studio-surface text-studio-muted rounded-2xl rounded-tl-sm px-3.5 py-2 border border-studio-border text-[11px] inline-flex items-center gap-2">
                    <Loader2 size={13} className="animate-spin text-studio-accent" aria-hidden="true" />
                    <span>{isEs ? 'Procesando en Edge...' : 'Processing on Edge...'}</span>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="p-2.5 rounded-lg bg-studio-errSoft border border-studio-err/20 text-studio-err text-[11px] flex items-start gap-1.5"
                >
                  <ShieldAlert size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 2 && !isLocked && (
              <div className="px-3.5 py-2.5 bg-studio-surface/70 border-t border-studio-border flex flex-col gap-1">
                <span className="text-[10px] text-studio-muted font-mono uppercase tracking-wider">
                  {isEs ? 'Preguntas frecuentes' : 'Suggested questions'}
                </span>
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className={`text-left text-[11px] text-studio-accent hover:text-studio-accentHover truncate transition-colors py-0.5 rounded ${focusRing}`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {isLocked ? (
              <div className="p-3.5 bg-studio-surface border-t border-studio-border text-center space-y-2">
                <p className="text-[11px] text-studio-muted">
                  {isEs
                    ? 'Límite de demostración completado. Conecta directamente con Alejandro:'
                    : 'Demo limit reached. Connect directly with Alejandro:'}
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href="https://wa.me/584241668876?text=Hola%20Alejandro,%20estoy%20en%20tu%20web%20y%20quiero%20conversar%20sobre%20un%20proyecto"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2 px-3 rounded-lg bg-studio-ok text-white font-medium text-xs inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity ${focusRing}`}
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>WhatsApp (+58 424-166.88.76)</span>
                  </a>
                  <button
                    type="button"
                    onClick={onOpenHireModal}
                    className={`w-full py-2 px-3 rounded-lg bg-studio-accent text-white font-medium text-xs inline-flex items-center justify-center gap-2 hover:bg-studio-accentHover transition-colors ${focusRing}`}
                  >
                    <Mail size={14} aria-hidden="true" />
                    <span>{isEs ? 'Abrir formulario de contacto' : 'Open contact form'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-3 bg-studio-surface border-t border-studio-border">
                <input
                  type="text"
                  name="_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden opacity-0 pointer-events-none absolute w-0 h-0"
                  aria-hidden="true"
                />

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inputText}
                    maxLength={450}
                    onChange={(e) => setInputText(e.target.value)}
                    aria-label={isEs ? 'Escribe tu pregunta' : 'Type your question'}
                    placeholder={isEs ? 'Pregunta sobre experiencia o proyectos...' : 'Ask about experience or projects...'}
                    className="flex-1 bg-studio-card border border-studio-borderStrong rounded-xl px-3 py-2 text-xs text-studio-ink placeholder:text-studio-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent focus-visible:border-studio-accent"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !inputText.trim()}
                    aria-label={isEs ? 'Enviar mensaje' : 'Send message'}
                    className={`p-2 rounded-xl bg-studio-accent text-white disabled:opacity-50 hover:bg-studio-accentHover transition-colors shrink-0 ${focusRing}`}
                  >
                    <Send size={14} aria-hidden="true" />
                  </button>
                </div>
                {inputText.length > 350 && (
                  <div className="text-[10px] text-right text-studio-muted mt-1 font-mono tabular-nums">
                    {inputText.length}/450
                  </div>
                )}
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          ref={toggleButtonRef}
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={isEs ? 'Abrir asistente de IA' : 'Open AI assistant'}
          className={`flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-full bg-studio-accent text-white font-medium text-xs shadow-lg hover:bg-studio-accentHover transition-colors ${focusRing}`}
        >
          <Bot size={18} aria-hidden="true" />
          <span className="hidden sm:inline">{isEs ? 'Asistente IA' : 'AI Assistant'}</span>
        </motion.button>
      )}
    </div>
  )
}
