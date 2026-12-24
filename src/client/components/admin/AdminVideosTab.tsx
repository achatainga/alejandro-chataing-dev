import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import type { VideoItem } from '../VideoShowcase'

interface AdminVideosTabProps {
  videos: VideoItem[]
  secret: string
  isEs: boolean
  onVideoAdded: (video: VideoItem) => void
  onVideoDeleted: (id: string) => void
}

export function AdminVideosTab({ videos, secret, isEs, onVideoAdded, onVideoDeleted }: AdminVideosTabProps) {
  const [videoTitle, setVideoTitle] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [videoCategory, setVideoCategory] = useState('AI & AST Architecture')
  const [videoDesc, setVideoDesc] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!videoTitle || !videoUrl || !videoDesc) return
    setLoading(true)
    try {
      const res = await fetch('/api/videos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secret}`,
        },
        body: JSON.stringify({
          title: videoTitle,
          youtubeUrl: videoUrl,
          category: videoCategory,
          description: videoDesc,
        }),
      })
      const data = await res.json()
      if (data.success && data.video) {
        onVideoAdded(data.video)
        setVideoTitle('')
        setVideoUrl('')
        setVideoDesc('')
      }
    } catch (err: any) {
      alert(err?.message || 'Failed to add video')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm(isEs ? '¿Eliminar este video?' : 'Delete this video?')) return
    try {
      const res = await fetch(`/api/videos/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${secret}` },
      })
      const data = await res.json()
      if (data.success) {
        onVideoDeleted(id)
      }
    } catch (err: any) {
      alert(err?.message || 'Failed to delete')
    }
  }

  return (
    <div>
      <form onSubmit={handleAddVideo} className="p-4 rounded-xl bg-studio-card border border-studio-border mb-6 space-y-3">
        <div className="text-sm font-semibold text-studio-ink flex items-center gap-2">
          <Plus size={16} className="text-studio-accent" />
          <span>{isEs ? 'Agregar Nuevo Video al Portfolio' : 'Publish New Showcase Video'}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            aria-label={isEs ? 'Título del Video' : 'Video Title'}
            placeholder={isEs ? 'Título del Video' : 'Video Title'}
            value={videoTitle}
            onChange={(e) => setVideoTitle(e.target.value)}
            className="px-3 py-2 rounded-lg bg-studio-bg border border-studio-borderStrong text-xs text-studio-ink placeholder:text-studio-muted/70 focus:border-studio-accent outline-none"
            required
          />
          <input
            type="url"
            aria-label="YouTube URL"
            placeholder="https://www.youtube.com/watch?v=..."
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="px-3 py-2 rounded-lg bg-studio-bg border border-studio-borderStrong text-xs text-studio-ink placeholder:text-studio-muted/70 focus:border-studio-accent outline-none"
            required
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            aria-label={isEs ? 'Categoría' : 'Category'}
            placeholder={isEs ? 'Categoría (ej: AI & AST Architecture)' : 'Category (e.g. Serverless & Edge)'}
            value={videoCategory}
            onChange={(e) => setVideoCategory(e.target.value)}
            className="px-3 py-2 rounded-lg bg-studio-bg border border-studio-borderStrong text-xs text-studio-ink placeholder:text-studio-muted/70 focus:border-studio-accent outline-none"
            required
          />
          <input
            type="text"
            aria-label={isEs ? 'Descripción del video' : 'Video description'}
            placeholder={isEs ? 'Descripción del video' : 'Video description'}
            value={videoDesc}
            onChange={(e) => setVideoDesc(e.target.value)}
            className="px-3 py-2 rounded-lg bg-studio-bg border border-studio-borderStrong text-xs text-studio-ink placeholder:text-studio-muted/70 focus:border-studio-accent outline-none"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-studio-accent hover:bg-studio-accentHover text-white font-semibold text-xs transition-colors disabled:opacity-60 flex items-center gap-1.5"
        >
          <Plus size={14} />
          <span>{loading ? (isEs ? 'Publicando...' : 'Publishing...') : isEs ? 'Publicar Video' : 'Publish Video'}</span>
        </button>
      </form>

      <div className="space-y-3">
        <div className="text-xs font-semibold text-studio-muted uppercase font-mono">
          {isEs ? 'Videos Publicados' : 'Published Videos'} ({videos.length})
        </div>
        {videos.map((v) => (
          <div key={v.id} className="p-3 rounded-xl bg-studio-card border border-studio-border flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={`https://img.youtube.com/vi/${v.embedId}/hqdefault.jpg`}
                alt=""
                width={64}
                height={40}
                loading="lazy"
                className="w-16 h-10 object-cover rounded border border-studio-border shrink-0"
              />
              <div className="min-w-0">
                <div className="font-semibold text-xs text-studio-ink truncate">{v.title}</div>
                <div className="text-[11px] text-studio-muted truncate">
                  {v.category} · {v.youtubeUrl}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(v.id)}
              aria-label={`${isEs ? 'Eliminar' : 'Delete'} ${v.title}`}
              className="p-2 rounded-lg text-studio-err hover:bg-studio-errSoft border border-transparent hover:border-studio-err/20 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
