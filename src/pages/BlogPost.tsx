import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import { blogPosts } from '../data/blogPosts'

/* ── tiny markdown-ish renderer ── */
function renderMarkdown(md: string) {
  const blocks = md.trim().split(/\n{2,}/)
  return blocks.map((block, i) => {
    const trimmed = block.trim()
    if (!trimmed) return null

    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={i} className="font-serif text-[28px] sm:text-[32px] text-ink leading-snug mt-12 mb-4">
          {trimmed.replace('## ', '')}
        </h2>
      )
    }
    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={i} className="font-serif text-[22px] sm:text-[24px] text-ink leading-snug mt-8 mb-3">
          {trimmed.replace('### ', '')}
        </h3>
      )
    }

    if (trimmed === '---') {
      return <hr key={i} className="my-10 border-line" />
    }

    // Table
    if (trimmed.includes('|') && trimmed.split('\n').length > 2) {
      const rows = trimmed.split('\n').filter((r) => !r.match(/^\|[-\s|]+\|$/))
      const headers = rows[0]?.split('|').filter(Boolean).map((h) => h.trim())
      const body = rows.slice(1).map((r) => r.split('|').filter(Boolean).map((c) => c.trim()))
      return (
        <div key={i} className="overflow-x-auto my-8">
          <table className="w-full text-[14px] sm:text-[15px] text-ink border-collapse">
            <thead>
              <tr className="border-b-2 border-line">
                {headers?.map((h, j) => (
                  <th key={j} className="text-left py-3 px-4 font-semibold text-ink">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, j) => (
                <tr key={j} className="border-b border-line/60">
                  {row.map((cell, k) => (
                    <td key={k} className="py-3 px-4 text-ink-light">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }

    // Bold line (standalone bold paragraph)
    if (trimmed.startsWith('**') && trimmed.includes('.**')) {
      const html = trimmed
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-accent hover:underline">$1</a>')
      return (
        <p key={i} className="text-[16px] sm:text-[17px] text-ink-light leading-[1.8] mb-1" dangerouslySetInnerHTML={{ __html: html }} />
      )
    }

    // Unordered list
    if (trimmed.match(/^[-*] /m)) {
      const items = trimmed.split('\n').filter((l) => l.match(/^[-*] /))
      return (
        <ul key={i} className="my-4 ml-1 flex flex-col gap-2">
          {items.map((item, j) => {
            const text = item.replace(/^[-*] /, '')
            const html = text
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              .replace(/\*(.*?)\*/g, '<em>$1</em>')
              .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-accent hover:underline">$1</a>')
            return (
              <li key={j} className="text-[16px] sm:text-[17px] text-ink-light leading-[1.8] pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[13px] before:w-1.5 before:h-1.5 before:bg-accent/40 before:rounded-full" dangerouslySetInnerHTML={{ __html: html }} />
            )
          })}
        </ul>
      )
    }

    // Ordered list
    if (trimmed.match(/^\d+\./m)) {
      const items = trimmed.split('\n').filter((l) => l.match(/^\d+\./))
      return (
        <ol key={i} className="my-4 ml-1 flex flex-col gap-2">
          {items.map((item, j) => {
            const text = item.replace(/^\d+\.\s*/, '')
            const html = text
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              .replace(/\*(.*?)\*/g, '<em>$1</em>')
              .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-accent hover:underline">$1</a>')
            return (
              <li key={j} className="text-[16px] sm:text-[17px] text-ink-light leading-[1.8] pl-5 relative before:content-[attr(data-num)] before:absolute before:left-0 before:text-accent/60 before:font-semibold before:text-[14px]" data-num={`${j + 1}.`} dangerouslySetInnerHTML={{ __html: html }} />
            )
          })}
        </ol>
      )
    }

    // Regular paragraph
    const html = trimmed
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-accent hover:underline">$1</a>')
    return (
      <p key={i} className="text-[16px] sm:text-[17px] text-ink-light leading-[1.8] mb-1" dangerouslySetInnerHTML={{ __html: html }} />
    )
  })
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = blogPosts.find((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!post) return <Navigate to="/blog" replace />

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 2)

  return (
    <>
      <Navbar />

      <main className="pt-[72px]">
        <article className="py-12 md:py-20 px-6">
          <div className="max-w-[680px] mx-auto">
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-[14px] text-ink-muted hover:text-ink transition-colors mb-8">
              <ArrowLeft size={14} />
              All articles
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-[12px] font-medium text-accent uppercase tracking-wider">{post.tag}</span>
              <span className="text-[13px] text-ink-muted">{post.date}</span>
              <span className="text-[13px] text-ink-muted">· {post.readTime}</span>
            </div>

            <h1 className="font-serif text-[clamp(28px,5vw,48px)] leading-[1.15] tracking-[-0.02em] text-ink mb-6">
              {post.title}
            </h1>

            <p className="text-[17px] sm:text-[18px] text-ink-light leading-relaxed mb-10">
              {post.excerpt}
            </p>

            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#f0ece7] mb-12">
              <img src={post.cover} alt={post.title} className="w-full h-full object-cover" />
            </div>

            <div className="prose-vexai">{renderMarkdown(post.content)}</div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="py-16 px-6 border-t border-line bg-[#FAF7F2]">
            <div className="max-w-[680px] mx-auto">
              <h2 className="font-serif text-[24px] text-ink mb-8">Continue reading</h2>
              <div className="flex flex-col sm:flex-row gap-6">
                {related.map((r) => (
                  <Link key={r.slug} to={`/blog/${r.slug}`} className="group flex-1">
                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#f0ece7] mb-4">
                      <img src={r.cover} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <span className="text-[12px] font-medium text-accent uppercase tracking-wider">{r.tag}</span>
                    <h3 className="font-serif text-[18px] text-ink leading-snug mt-1 group-hover:text-accent transition-colors">{r.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <footer className="py-12 px-6 border-t border-line">
          <div className="max-w-[680px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-1.5">
              <img src="/images/vexai-logo.png" alt="VexAI" className="h-4 w-auto" />
              <span className="text-[16px] font-semibold text-ink">VexAI</span>
            </div>
            <div className="flex items-center gap-8 text-[13px] text-ink-muted">
              <Link to="/" className="hover:text-ink transition-colors">Home</Link>
              <Link to="/blog" className="hover:text-ink transition-colors">Blog</Link>
              <Link to="/contact" className="hover:text-ink transition-colors">Contact</Link>
            </div>
            <p className="text-[12px] text-ink-muted text-center md:text-right leading-snug">
              VexAI LLC · 2218 Jackson Blvd, Suite 5, Rapid City, SD 57702
            </p>
          </div>
        </footer>
      </main>
    </>
  )
}
