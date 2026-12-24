import { useState, useEffect } from 'react'
import { Shield, Users, Key, ArrowLeft, RefreshCw, Video as VideoIcon, Share2, CheckCircle2, BookOpen } from 'lucide-react'
import type { Language } from '../types/client.types'
import type { LeadEntityDTO } from '../../server/dto/lead.dto'
import type { VideoItem } from './VideoShowcase'
import { AdminLeadsTab } from './admin/AdminLeadsTab'
import { AdminVideosTab } from './admin/AdminVideosTab'
import { AdminSocialsTab } from './admin/AdminSocialsTab'
import { AdminBlogTab } from './admin/AdminBlogTab'

interface AdminDashboardProps {
  lang: Language
  onClose: () => void
}

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent'

export function AdminDashboard({ lang, onClose }: AdminDashboardProps) {
  const isEs = lang === 'es'
  const [secret, setSecret] = useState(() => localStorage.getItem('alejandro_admin_secret') || '')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState<'leads' | 'videos' | 'socials' | 'blog'>('leads')
  const [metrics, setMetrics] = useState<{ leadsCount: number; downloadsCount: number; sessionsCount: number } | null>(null)
  const [leads, setLeads] = useState<LeadEntityDTO[]>([])
  const [videos, setVideos] = useState<VideoItem[]>([])
  const [socials, setSocials] = useState<Record<string, string>>({
    linkedin: 'https://www.linkedin.com/in/alejandro-chataing-81798a106/',
    github: 'https://github.com/achatainga',
    youtube: 'https://youtube.com/@alejandrochataing',
    whatsapp: 'https://wa.me/584241668876',
    email: 'mailto:chataing.alejandro@gmail.com',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  const fetchDashboardData = async (token: string) => {
    setLoading(true)
    setError(null)
    try {
      const headers = { Authorization: `Bearer ${token}` }
      const [metricsRes, leadsRes, videosRes, socialsRes] = await Promise.all([
        fetch('/api/admin/metrics', { headers }),
        fetch('/api/admin/leads', { headers }),
        fetch('/api/videos'),
        fetch('/api/videos/socials'),
      ])
      if (metricsRes.status === 401 || leadsRes.status === 401) {
        throw new Error(isEs ? 'Passkey inválida' : 'Invalid secret passkey')
      }
      const [metricsData, leadsData, videosData, socialsData] = await Promise.all([
        metricsRes.json() as Promise<{ success?: boolean; metrics?: { leadsCount: number; downloadsCount: number; sessionsCount: number } }>,
        leadsRes.json() as Promise<{ success?: boolean; leads?: LeadEntityDTO[] }>,
        videosRes.json() as Promise<{ success?: boolean; videos?: VideoItem[] }>,
        socialsRes.json() as Promise<{ success?: boolean; links?: Array<{ platform: string; url: string }> }>,
      ])
      if (metricsData.success && leadsData.success) {
        setMetrics(metricsData.metrics || null)
        setLeads(leadsData.leads || [])
        if (videosData.success && Array.isArray(videosData.videos)) setVideos(videosData.videos)
        if (socialsData.success && Array.isArray(socialsData.links)) {
          const map: Record<string, string> = {}
          for (const s of socialsData.links) map[s.platform] = s.url
          setSocials((prev) => ({ ...prev, ...map }))
        }
        setIsAuthenticated(true)
        localStorage.setItem('alejandro_admin_secret', token)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : (isEs ? 'Error de autenticación' : 'Authentication failed'))
      setIsAuthenticated(false)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { if (secret) fetchDashboardData(secret) }, [])
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!secret.trim()) return
    fetchDashboardData(secret.trim())
  }

  const handleSuccess = (msg: string) => {
    setSuccessMsg(msg)
    setTimeout(() => setSuccessMsg(null), 3000)
  }

  const tabs = [
    { id: 'leads' as const, label: isEs ? 'Leads y métricas' : 'Leads & metrics', Icon: Users },
    { id: 'videos' as const, label: isEs ? 'Videos y YouTube' : 'Videos & YouTube', Icon: VideoIcon },
    { id: 'socials' as const, label: isEs ? 'Redes sociales' : 'Social networks', Icon: Share2 },
    { id: 'blog' as const, label: isEs ? 'Edge Blog CMS' : 'Edge Blog CMS', Icon: BookOpen },
  ]

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-studio-ink/40 backdrop-blur-[2px]" onClick={onClose}>
        <div role="dialog" aria-modal="true" aria-labelledby="admin-login-title" className="w-full max-w-md bg-studio-card border border-studio-borderStrong rounded-2xl p-6 sm:p-8 relative" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-studio-accentSoft border border-studio-accentBorder text-studio-accent"><Key size={22} /></div>
            <div>
              <h2 id="admin-login-title" className="text-xl font-bold text-studio-ink">{isEs ? 'Portal de administración' : 'Admin portal'}</h2>
              <p className="text-xs text-studio-muted">{isEs ? 'Ingresa tu passkey para acceder' : 'Enter passkey to manage platform'}</p>
            </div>
          </div>
          {error && <div id="admin-login-error" role="alert" className="p-3 mb-4 rounded-xl bg-studio-errSoft border border-studio-border text-studio-err text-xs font-medium">{error}</div>}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-passkey" className="block text-xs font-semibold text-studio-ink mb-1.5">{isEs ? 'Passkey del servidor' : 'Server passkey'}</label>
              <input id="admin-passkey" type="password" value={secret} onChange={(e) => setSecret(e.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? 'admin-login-error' : undefined} placeholder="chataing-admin-..." className={`w-full px-4 py-2.5 rounded-xl bg-studio-bg border border-studio-borderStrong text-studio-ink text-sm focus:outline-none ${focusRing}`} required />
            </div>
            <div className="flex items-center gap-2 pt-2">
              <button type="submit" disabled={loading} className={`flex-1 py-2.5 rounded-xl bg-studio-accent text-white font-semibold text-sm hover:opacity-95 transition-opacity disabled:opacity-60 focus-visible:ring-offset-2 ${focusRing}`}>
                {loading ? (isEs ? 'Verificando...' : 'Verifying...') : isEs ? 'Ingresar' : 'Authenticate'}
              </button>
              <button type="button" onClick={onClose} className={`px-4 py-2.5 rounded-xl bg-studio-surface border border-studio-borderStrong text-studio-body hover:text-studio-ink text-sm font-medium transition-colors ${focusRing}`}>
                {isEs ? 'Cancelar' : 'Cancel'}
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-studio-ink/40 backdrop-blur-[2px]" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="admin-console-title" className="w-full max-w-5xl max-h-[92vh] bg-studio-card border border-studio-borderStrong rounded-2xl p-6 sm:p-8 overflow-y-auto relative text-studio-body" onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-wrap items-center justify-between pb-4 mb-6 border-b border-studio-border gap-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={onClose} className={`p-2 rounded-xl bg-studio-surface border border-studio-border text-studio-body hover:text-studio-ink transition-colors ${focusRing}`} aria-label={isEs ? 'Volver al portafolio' : 'Back to portfolio'}>
              <ArrowLeft size={18} />
            </button>
            <div>
              <h2 id="admin-console-title" className="text-xl font-bold text-studio-ink flex items-center gap-2">
                <Shield size={20} className="text-studio-accent" />
                <span>Alejandro Console</span>
              </h2>
              <p className="text-xs text-studio-muted">Cloudflare Edge & D1 Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => fetchDashboardData(secret)} className={`p-2 rounded-xl bg-studio-surface border border-studio-border text-studio-body hover:text-studio-accent transition-colors ${focusRing}`} aria-label={isEs ? 'Actualizar datos' : 'Refresh data'}>
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
            <button type="button" onClick={() => { localStorage.removeItem('alejandro_admin_secret'); setIsAuthenticated(false) }} className={`px-3.5 py-2 rounded-lg bg-studio-errSoft border border-studio-border text-studio-err text-xs font-semibold hover:opacity-90 ${focusRing}`}>
              {isEs ? 'Cerrar sesión' : 'Logout'}
            </button>
          </div>
        </div>

        {successMsg && (
          <div role="status" className="p-3 mb-4 rounded-xl bg-studio-okSoft border border-studio-border text-studio-ok text-xs font-medium flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        <div role="tablist" aria-label={isEs ? 'Secciones de administración' : 'Admin sections'} className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-studio-surface border border-studio-border mb-6">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors flex items-center gap-2 ${focusRing} ${
                activeTab === id ? 'bg-studio-accent text-white' : 'text-studio-body hover:text-studio-ink hover:bg-studio-card'
              }`}
            >
              <Icon size={14} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-studio-surface border border-studio-border p-4 sm:p-5">
          {activeTab === 'leads' && <AdminLeadsTab metrics={metrics} leads={leads} isEs={isEs} />}
          {activeTab === 'videos' && (
            <AdminVideosTab
              videos={videos}
              secret={secret}
              isEs={isEs}
              onVideoAdded={(v) => { setVideos((prev) => [v, ...prev]); handleSuccess(isEs ? 'Video agregado exitosamente' : 'Video published successfully') }}
              onVideoDeleted={(id) => { setVideos((prev) => prev.filter((v) => v.id !== id)); handleSuccess(isEs ? 'Video eliminado' : 'Video removed') }}
            />
          )}
          {activeTab === 'socials' && <AdminSocialsTab socials={socials} secret={secret} isEs={isEs} onSuccess={handleSuccess} />}
          {activeTab === 'blog' && <AdminBlogTab secret={secret} isEs={isEs} onSuccess={handleSuccess} />}
        </div>
      </div>
    </div>
  )
}
