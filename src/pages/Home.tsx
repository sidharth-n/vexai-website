import { ChevronDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

const tools = [
  {
    name: 'Prism',
    desc: 'AI-powered business analysis & valuation',
    img: '/images/tool-prism.png',
  },
  {
    name: 'Pulse',
    desc: 'Real-time user analytics & retention tracking',
    img: '/images/tool-pulse.png',
  },
  {
    name: 'Forge',
    desc: 'Automated product improvement pipeline',
    img: '/images/tool-forge.png',
  },
  {
    name: 'Atlas',
    desc: 'Market intelligence & opportunity mapping',
    img: '/images/tool-atlas.png',
  },
]

const articles = [
  {
    slug: 'what-happens-after-acquisition',
    title: 'What Happens to Your App After an Acquisition?',
    excerpt: 'Most founders worry about what comes next. Here\'s how we approach transition, continuity, and long-term product investment.',
    date: 'Mar 2026',
    cover: '/images/blog-acquisition.png',
    tag: 'Insights',
  },
  {
    slug: 'how-we-value-software-businesses',
    title: 'How We Think About Valuing Software Businesses',
    excerpt: 'Revenue multiples are only part of the story. We look at product quality, user loyalty, and untapped potential.',
    date: 'Feb 2026',
    cover: '/images/blog-valuation.png',
    tag: 'Process',
  },
  {
    slug: 'ai-opportunity-undermonetized-apps',
    title: 'The AI Opportunity in Undermonetized Apps',
    excerpt: 'Thousands of well-built apps are leaving money on the table. AI can unlock growth that wasn\'t possible two years ago.',
    date: 'Jan 2026',
    cover: '/images/blog-ai.png',
    tag: 'Thesis',
  },
]

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ─── HERO ─── */}
      <section className="min-h-[100svh] flex flex-col items-center justify-center px-5 sm:px-6 pt-[72px] relative">
        <div className="max-w-[800px] mx-auto text-center">
          <h1 className="font-serif text-[clamp(32px,6vw,72px)] leading-[1.1] tracking-[-0.02em] text-ink mb-6 sm:mb-8">
            Transforming software companies{' '}
            <br className="hidden sm:block" />
            for an <em>AI-powered</em> future.
          </h1>

          <p className="text-[clamp(15px,2vw,19px)] text-ink-light leading-relaxed max-w-[560px] mx-auto mb-8 sm:mb-12">
            VexAI acquires exceptional apps and SaaS businesses, invests in their growth, and improves them for the long term.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Link
              to="/contact"
              className="w-full sm:w-auto text-center px-7 py-3.5 bg-accent text-white font-medium rounded-md hover:bg-accent-hover transition-colors text-[15px]"
            >
              Sell Your Business
            </Link>
            <a
              href="#what-we-do"
              className="text-[15px] text-ink-light hover:text-ink transition-colors font-medium flex items-center gap-1"
            >
              Learn more ↓
            </a>
          </div>
        </div>

        <a
          href="#what-we-do"
          className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 text-ink-muted hover:text-ink transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <ChevronDown size={24} />
        </a>
      </section>

      {/* ─── WHAT WE DO ─── */}
      <section id="what-we-do" className="py-20 md:py-[160px] px-5 sm:px-6">
        <div className="max-w-[640px] mx-auto text-center">
          <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] uppercase text-ink-muted mb-4 sm:mb-6 block">
            What We Do
          </span>
          <h2 className="font-serif text-[clamp(26px,4vw,44px)] leading-[1.15] text-ink mb-6 sm:mb-8">
            Long-term owners, hands-on operators.
          </h2>
          <p className="text-[15px] sm:text-[17px] text-ink-light leading-[1.7]">
            We acquire software businesses and deploy dedicated cross-functional teams — product, engineering, design, and growth — to work on multiple fronts simultaneously. We analyze, implement AI where it matters, and grow the business with speed and precision.
          </p>
        </div>
      </section>

      {/* ─── WHY FOUNDERS CHOOSE US ─── */}
      <section id="process" className="py-20 md:py-[160px] px-5 sm:px-6 bg-cream-dark/50">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-10 md:mb-20">
            <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] uppercase text-ink-muted mb-4 sm:mb-6 block">
              Why Founders Choose Us
            </span>
            <h2 className="font-serif text-[clamp(26px,4vw,44px)] leading-[1.15] text-ink mb-4 sm:mb-6">
              A home for what you've built.
            </h2>
            <p className="text-[15px] sm:text-[17px] text-ink-light max-w-[520px] mx-auto leading-relaxed">
              If you care about your product and your users, you want an owner who does too.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8">
            <div className="text-center md:text-left">
              <div className="text-accent font-serif text-[24px] sm:text-[28px] mb-3 sm:mb-4">01</div>
              <h3 className="text-[16px] sm:text-[18px] font-semibold text-ink mb-2 sm:mb-3">Straightforward Process</h3>
              <p className="text-[14px] sm:text-[15px] text-ink-light leading-relaxed">
                Clear communication and a transparent process from first conversation to close. No drawn-out timelines, no games.
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="text-accent font-serif text-[24px] sm:text-[28px] mb-3 sm:mb-4">02</div>
              <h3 className="text-[16px] sm:text-[18px] font-semibold text-ink mb-2 sm:mb-3">Respect for Your Work</h3>
              <p className="text-[14px] sm:text-[15px] text-ink-light leading-relaxed">
                We honor the product you built, the customers who trust it, and the team behind it. No strip-and-flip.
              </p>
            </div>
            <div className="text-center md:text-left">
              <div className="text-accent font-serif text-[24px] sm:text-[28px] mb-3 sm:mb-4">03</div>
              <h3 className="text-[16px] sm:text-[18px] font-semibold text-ink mb-2 sm:mb-3">Long-term Stewardship</h3>
              <p className="text-[14px] sm:text-[15px] text-ink-light leading-relaxed">
                Ongoing investment and care to help the business thrive for years to come. We buy to keep, not to flip.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROPRIETARY TECHNOLOGIES ─── */}
      <section className="py-16 md:py-[140px] px-4 sm:px-6 bg-[#0A0A0A]">
        <div className="max-w-[900px] mx-auto">
          <h2 className="font-serif text-[clamp(24px,4vw,40px)] leading-[1.15] text-white text-center mb-8 md:mb-16">
            Proprietary technologies
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="bg-[#111111] rounded-xl sm:rounded-2xl border border-white/[0.06] overflow-hidden hover:border-white/[0.12] transition-colors group"
              >
                <div className="px-3 pt-3 pb-1 sm:px-6 sm:pt-6 sm:pb-2">
                  <h3 className="font-serif text-[16px] sm:text-[22px] text-white italic">{tool.name}</h3>
                  <p className="text-[11px] sm:text-[13px] text-white/50 mt-0.5 sm:mt-1 leading-snug">{tool.desc}</p>
                </div>
                <div className="px-3 pb-3 sm:px-6 sm:pb-6">
                  <div className="aspect-square sm:aspect-[4/3] rounded-lg sm:rounded-xl overflow-hidden">
                    <img
                      src={tool.img}
                      alt={tool.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INSIGHTS & RESOURCES ─── */}
      <section className="py-20 md:py-[160px] px-5 sm:px-6">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 md:mb-16">
            <div>
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] uppercase text-ink-muted mb-4 sm:mb-6 block">
                Insights & Resources
              </span>
              <h2 className="font-serif text-[clamp(26px,4vw,44px)] leading-[1.15] text-ink">
                Knowledge &amp; News
              </h2>
            </div>
            <Link
              to="/blog"
              className="mt-3 md:mt-0 text-[14px] sm:text-[15px] text-ink-light hover:text-accent transition-colors font-medium flex items-center gap-1"
            >
              View all articles <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {articles.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="group block"
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-cream-dark">
                  <img
                    src={article.cover}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[12px] font-semibold tracking-wider uppercase text-accent">
                    {article.tag}
                  </span>
                  <span className="text-[12px] text-ink-muted">{article.date}</span>
                </div>
                <h3 className="text-[18px] font-semibold text-ink leading-snug mb-2 group-hover:text-accent transition-colors">
                  {article.title}
                </h3>
                <p className="text-[14px] text-ink-light leading-relaxed">
                  {article.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BAND ─── */}
      <section className="py-20 md:py-[160px] px-5 sm:px-6 bg-ink">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="font-serif text-[clamp(26px,4vw,44px)] leading-[1.15] text-white mb-4 sm:mb-6">
            Ready to explore what's next?
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#9A9A8A] leading-relaxed mb-8 sm:mb-10">
            Every conversation is confidential. No obligation.
          </p>
          <Link
            to="/contact"
            className="inline-block w-full sm:w-auto text-center px-7 py-3.5 bg-accent text-white font-medium rounded-md hover:bg-accent-hover transition-colors text-[15px]"
          >
            Start a Conversation →
          </Link>
          <p className="mt-5 sm:mt-6 text-[13px] sm:text-[14px] text-[#6A6A5A]">
            <a href="mailto:hello@vexai.app" className="hover:text-white transition-colors">hello@vexai.app</a>
            <span className="mx-2 sm:mx-3">·</span>
            Response within 24 hours
          </p>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-12 px-6 border-t border-line">
        <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-1.5">
            <img src="/images/vexai-logo.png" alt="VexAI" className="h-4 w-auto" />
            <span className="text-[16px] font-semibold text-ink">VexAI</span>
          </div>

          <div className="flex gap-6 text-[14px] text-ink-muted">
            <a href="#what-we-do" className="hover:text-ink transition-colors">What We Do</a>
            <a href="#process" className="hover:text-ink transition-colors">Process</a>
            <Link to="/blog" className="hover:text-ink transition-colors">Blog</Link>
            <a href="mailto:hello@vexai.app" className="hover:text-ink transition-colors">Contact</a>
          </div>

          <p className="text-[13px] text-ink-muted">
            © 2024–{new Date().getFullYear()} VexAI LLC
          </p>
        </div>
      </footer>
    </>
  )
}
