import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import { blogPosts } from '../data/blogPosts'

export default function Blog() {
  return (
    <>
      <Navbar />

      <main className="pt-[72px]">
        {/* Header */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-[800px] mx-auto">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[14px] text-ink-muted hover:text-ink transition-colors mb-8"
            >
              <ArrowLeft size={14} />
              Back to home
            </Link>
            <h1 className="font-serif text-[clamp(32px,5vw,56px)] leading-[1.1] tracking-[-0.02em] text-ink mb-4">
              Insights & Resources
            </h1>
            <p className="text-[17px] text-ink-light leading-relaxed max-w-[600px]">
              Our thinking on software acquisition, AI-driven growth,
              and building products for the long term.
            </p>
          </div>
        </section>

        {/* Articles */}
        <section className="pb-24 px-6">
          <div className="max-w-[800px] mx-auto flex flex-col gap-12">
            {[...blogPosts].sort((a, b) => b.dateISO.localeCompare(a.dateISO)).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex flex-col sm:flex-row gap-5 sm:gap-8"
              >
                <div className="sm:w-[280px] flex-shrink-0 aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden bg-[#f0ece7]">
                  <img
                    src={post.cover}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[12px] font-medium text-accent uppercase tracking-wider">
                      {post.tag}
                    </span>
                    <span className="text-[12px] text-ink-muted">
                      {post.date}
                    </span>
                    <span className="text-[12px] text-ink-muted">
                      · {post.readTime}
                    </span>
                  </div>
                  <h2 className="font-serif text-[22px] sm:text-[24px] text-ink leading-snug mb-2 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-[14px] sm:text-[15px] text-ink-light leading-relaxed mb-3">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[13px] font-medium text-accent">
                    Read article
                    <ArrowRight
                      size={13}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-line">
          <div className="max-w-[800px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-1.5">
              <img
                src="/images/vexai-logo.png"
                alt="VexAI"
                className="h-4 w-auto"
              />
              <span className="text-[16px] font-semibold text-ink">VexAI</span>
            </div>
            <div className="flex items-center gap-8 text-[13px] text-ink-muted">
              <Link to="/" className="hover:text-ink transition-colors">
                Home
              </Link>
              <Link to="/blog" className="hover:text-ink transition-colors">
                Blog
              </Link>
              <Link to="/contact" className="hover:text-ink transition-colors">
                Contact
              </Link>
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
