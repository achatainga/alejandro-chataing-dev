import { useState, useEffect } from 'react'
import { Play, Youtube, ExternalLink, PlusCircle, Video as VideoIcon, X } from 'lucide-react'
import type { Language } from '../types/client.types'

export interface VideoItem {
  id: string
  title: string
  youtubeUrl: string
  embedId: string
  description: string
  category: string
  featured: boolean
}

interface VideoShowcaseProps {
  lang: Language
  onOpenAdmin?: () => void
}

export function VideoShowcase({ lang, onOpenAdmin }: VideoShowcaseProps) {
  const isEs = lang === 'es'
  const [videos, setVideos] = useState<VideoItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null)

  useEffect(() => {
    async function fetchVideos() {
      try {
        const res = await fetch('/api/videos')
        const data: { success?: boolean; videos?: VideoItem[] } = await res.json()
        if (data.success && Array.isArray(data.videos)) {
          setVideos(data.videos)
        }
      } catch {
        setVideos([])
      } finally {
        setLoading(false)
      }
    }
    fetchVideos()
  }, [])

  useEffect(() => {
    if (!activeVideo) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeVideo])

  const categories = ['all', ...Array.from(new Set(videos.map((v) => v.category)))]
  const filtered = selectedCategory === 'all' ? videos : videos.filter((v) => v.category === selectedCategory)

  return (
    <section id="videos" className="py-20 sm:py-24 bg-studio-bg border-t border-studio-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-studio-errSoft border border-studio-border text-xs font-mono text-studio-err mb-4">
              <Youtube size={14} />
              <span>{isEs ? 'Demostraciones en video' : 'Video demos'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-studio-ink tracking-tight">
              {isEs ? 'Recorridos en video y explicaciones prácticas' : 'Video walkthroughs and practical demos'}
            </h2>
            <p className="text-sm sm:text-base text-studio-body mt-2 max-w-2xl leading-relaxed">
              {isEs
                ? 'Explicaciones visuales de arquitectura, flujos de automatización e integraciones en producción.'
                : 'Visual walkthroughs of architecture, automation pipelines, and production integrations.'}
            </p>
          </div>

          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="px-3.5 py-2 rounded-lg bg-studio-surface border border-studio-borderStrong hover:bg-studio-card text-xs font-semibold text-studio-ink transition-colors inline-flex items-center gap-1.5 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
            >
              <PlusCircle size={14} className="text-studio-accent" />
              <span>{isEs ? 'Gestionar videos' : 'Manage videos'}</span>
            </button>
          )}
        </div>

        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label={isEs ? 'Filtrar por categoría' : 'Filter by category'}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent ${
                  selectedCategory === cat
                    ? 'bg-studio-accent text-white border-studio-accent'
                    : 'bg-studio-surface border-studio-border text-studio-body hover:text-studio-ink hover:border-studio-borderStrong'
                }`}
              >
                {cat === 'all' ? (isEs ? 'Todos los videos' : 'All videos') : cat}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-72 rounded-2xl bg-studio-surface border border-studio-border animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center rounded-2xl bg-studio-surface border border-studio-border text-studio-muted text-sm">
            {isEs ? 'No hay videos disponibles en esta categoría.' : 'No videos found in this category.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((video) => (
              <article
                key={video.id}
                className="group rounded-2xl bg-studio-card border border-studio-border hover:border-studio-borderStrong overflow-hidden flex flex-col transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`${isEs ? 'Reproducir' : 'Play'} ${video.title}`}
                  className="relative aspect-video w-full bg-studio-surface overflow-hidden flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-studio-accent"
                >
                  <img
                    src={`https://img.youtube.com/vi/${video.embedId}/hqdefault.jpg`}
                    alt={video.title}
                    width={480}
                    height={360}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute w-12 h-12 rounded-full bg-studio-accent text-white flex items-center justify-center border-2 border-white">
                    <Play size={18} className="ml-0.5 fill-white" />
                  </span>
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-mono font-medium text-studio-ink bg-studio-card/95 border border-studio-border px-2 py-0.5 rounded">
                    {video.category}
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-studio-ink text-base leading-snug line-clamp-2 mb-2">
                      {video.title}
                    </h3>
                    <p className="text-xs text-studio-body line-clamp-3 leading-relaxed">
                      {video.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-studio-border flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="font-semibold text-studio-accent hover:text-studio-ink inline-flex items-center gap-1.5 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
                    >
                      <VideoIcon size={14} />
                      <span>{isEs ? 'Reproducir demo' : 'Play walkthrough'}</span>
                    </button>

                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-studio-muted hover:text-studio-ink inline-flex items-center gap-1 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
                    >
                      <ExternalLink size={13} />
                      <span>YouTube</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeVideo && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-studio-ink/40 backdrop-blur-[2px]"
            onClick={() => setActiveVideo(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="video-modal-title"
              className="w-full max-w-4xl bg-studio-card border border-studio-borderStrong rounded-2xl overflow-hidden relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-studio-border bg-studio-surface gap-3">
                <h2 id="video-modal-title" className="font-bold text-studio-ink text-sm truncate">
                  {activeVideo.title}
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-studio-card border border-studio-borderStrong text-studio-ink hover:bg-studio-bg inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
                  aria-label={isEs ? 'Cerrar video' : 'Close video'}
                >
                  <X size={14} />
                  <span>{isEs ? 'Cerrar' : 'Close'}</span>
                </button>
              </div>
              <div className="aspect-video w-full bg-studio-ink">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.embedId}?autoplay=1`}
                  title={activeVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
