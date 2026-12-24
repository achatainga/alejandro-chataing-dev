import { useState, useEffect, useMemo } from 'react'
import { BookOpen, ArrowRight, X } from 'lucide-react'
import { marked } from 'marked'
import type { Language } from '../types/client.types'
import type { BlogPostDTO } from '../../server/dto/blog.dto'
import { sanitizeHtml } from '../utils/sanitizeHtml'

interface BlogSectionProps {
  lang: Language
}

export function BlogSection({ lang }: BlogSectionProps) {
  const isEs = lang === 'es'
  const [posts, setPosts] = useState<BlogPostDTO[]>([])
  const [activePost, setActivePost] = useState<BlogPostDTO | null>(null)
  const [loading, setLoading] = useState(true)

  const renderedContent = useMemo(() => {
    if (!activePost?.contentMarkdown) return ''
    const rawHtml = marked.parse(activePost.contentMarkdown, { gfm: true, breaks: true }) as string
    return sanitizeHtml(rawHtml)
  }, [activePost?.contentMarkdown])

  useEffect(() => {
    fetch('/api/blog')
      .then((res) => res.json())
      .then((data: { success?: boolean; posts?: BlogPostDTO[] }) => {
        if (data.success && Array.isArray(data.posts)) {
          setPosts(data.posts)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!activePost) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activePost])

  if (loading && posts.length === 0) return null
  if (!loading && posts.length === 0) return null

  return (
    <section id="blog" className="py-20 sm:py-24 bg-studio-surface border-t border-studio-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-studio-accentSoft border border-studio-accentBorder text-studio-accent text-xs font-mono mb-4">
            <BookOpen size={13} />
            <span>{isEs ? 'Blog y notas técnicas' : 'Engineering blog'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-studio-ink tracking-tight mb-3">
            {isEs ? 'Artículos y notas de desarrollo' : 'Articles and engineering notes'}
          </h2>
          <p className="text-sm sm:text-base text-studio-body leading-relaxed">
            {isEs
              ? 'Publicaciones y lecciones prácticas sobre desarrollo full-stack, arquitectura de software y aplicación real de IA.'
              : 'Practical lessons and case studies on full-stack development, cloud architecture, and real-world AI systems.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl p-6 bg-studio-card border border-studio-border hover:border-studio-borderStrong flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-mono text-studio-accent bg-studio-accentSoft border border-studio-accentBorder"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-lg font-bold text-studio-ink mb-2 leading-snug">{post.title}</h3>
                <p className="text-sm text-studio-body leading-relaxed mb-5">{post.summary}</p>
              </div>

              <div className="pt-4 border-t border-studio-border flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-studio-muted">
                  {new Date(post.publishedAt).toLocaleDateString(isEs ? 'es-ES' : 'en-US')}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="text-xs font-semibold text-studio-accent hover:text-studio-ink inline-flex items-center gap-1 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
                >
                  <span>{isEs ? 'Leer artículo' : 'Read article'}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-studio-ink/40 backdrop-blur-[2px]"
          onClick={() => setActivePost(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
            className="w-full max-w-2xl max-h-[86vh] bg-studio-card border border-studio-borderStrong rounded-2xl p-6 sm:p-8 overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              className="absolute top-5 right-5 p-2 rounded-lg text-studio-muted hover:text-studio-ink hover:bg-studio-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-accent"
              aria-label={isEs ? 'Cerrar artículo' : 'Close article'}
            >
              <X size={20} />
            </button>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {activePost.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-[11px] font-mono text-studio-accent bg-studio-accentSoft border border-studio-accentBorder"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h2 id="blog-modal-title" className="text-2xl font-bold text-studio-ink mb-5 pr-8 leading-tight">
              {activePost.title}
            </h2>

            <div
              className="font-sans text-sm leading-relaxed text-studio-body [&_h1]:text-xl [&_h1]:font-bold [&_h1]:text-studio-ink [&_h1]:mt-6 [&_h1]:mb-3 [&_h1]:pb-2 [&_h1]:border-b [&_h1]:border-studio-border [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-studio-ink [&_h2]:mt-5 [&_h2]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-studio-ink [&_h3]:mt-4 [&_h3]:mb-2 [&_p]:my-3 [&_strong]:font-semibold [&_strong]:text-studio-ink [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-3 [&_li]:my-1 [&_a]:text-studio-accent [&_a]:underline [&_code]:font-mono [&_code]:text-xs [&_code]:bg-studio-surface [&_code]:text-studio-ink [&_code]:border [&_code]:border-studio-border [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_pre]:bg-studio-surface [&_pre]:border [&_pre]:border-studio-border [&_pre]:rounded-xl [&_pre]:p-4 [&_pre]:overflow-x-auto [&_pre]:my-4 [&_pre_code]:border-0 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_blockquote]:border [&_blockquote]:border-studio-border [&_blockquote]:bg-studio-surface [&_blockquote]:rounded-lg [&_blockquote]:px-4 [&_blockquote]:py-3 [&_blockquote]:my-4 [&_blockquote]:text-studio-ink [&_hr]:border-studio-border [&_hr]:my-6"
              dangerouslySetInnerHTML={{ __html: renderedContent }}
            />
          </div>
        </div>
      )}
    </section>
  )
}
