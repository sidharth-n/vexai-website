import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Store, MessageSquare, ArrowRight, CheckCircle } from 'lucide-react'
import Navbar from '../components/Navbar'

const inquiryTypes = [
  {
    id: 'sell',
    icon: Store,
    title: 'Sell your business',
    desc: 'Send a short overview of your business',
  },
  {
    id: 'general',
    icon: MessageSquare,
    title: 'General message',
    desc: 'Partnerships, portfolio support, or introductions',
  },
] as const

type InquiryType = (typeof inquiryTypes)[number]['id']

export default function Contact() {
  const [selected, setSelected] = useState<InquiryType>('sell')
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const subject =
      selected === 'sell'
        ? `Business Inquiry from ${form.name} — ${form.company}`
        : `Message from ${form.name}`

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company ? `Company / Product: ${form.company}` : '',
      `Type: ${selected === 'sell' ? 'Sell your business' : 'General message'}`,
      '',
      form.message,
    ]
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:hello@vexai.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <>
      <Navbar />

      <main className="pt-[72px]">
        {/* Header */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-[640px] mx-auto">
            <h1 className="font-serif text-[clamp(32px,5vw,52px)] leading-[1.1] tracking-[-0.02em] text-ink mb-4">
              Get in touch
            </h1>
            <p className="text-[17px] text-ink-light leading-relaxed max-w-[500px]">
              Whether you're exploring a sale or just want to say hello,
              we'd love to hear from you.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="pb-24 px-6">
          <div className="max-w-[640px] mx-auto">
            {/* Inquiry type selector */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {inquiryTypes.map((type) => {
                const Icon = type.icon
                const isActive = selected === type.id
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelected(type.id)}
                    className={`
                      text-left p-5 rounded-xl border-2 transition-all duration-200
                      ${
                        isActive
                          ? 'border-accent bg-accent/5'
                          : 'border-line hover:border-ink-muted/30 bg-transparent'
                      }
                    `}
                  >
                    <Icon
                      size={22}
                      className={`mb-3 ${isActive ? 'text-accent' : 'text-ink-muted'}`}
                    />
                    <div
                      className={`text-[15px] font-semibold mb-0.5 ${isActive ? 'text-ink' : 'text-ink'}`}
                    >
                      {type.title}
                    </div>
                    <div className="text-[13px] text-ink-muted leading-snug">
                      {type.desc}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Form fields */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[14px] font-medium text-ink mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-lg border border-line bg-white text-[15px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-ink mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-lg border border-line bg-white text-[15px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors"
                  />
                </div>
              </div>

              {selected === 'sell' && (
                <div>
                  <label className="block text-[14px] font-medium text-ink mb-1.5">
                    Company / Product Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your company or product"
                    value={form.company}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, company: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-lg border border-line bg-white text-[15px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="block text-[14px] font-medium text-ink mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder={
                    selected === 'sell'
                      ? 'Tell us about your business: what it is, revenue or monetization model, users or customers, and what you\'re looking for next...'
                      : 'How can we help?'
                  }
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-line bg-white text-[15px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors resize-y min-h-[120px]"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-accent text-white text-[15px] font-medium px-7 py-3 rounded-full hover:bg-accent/90 active:scale-[0.98] transition-all duration-200"
                >
                  {sent ? (
                    <>
                      <CheckCircle size={16} />
                      Opening mail client…
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
                <p className="text-[12px] text-ink-muted mt-3">
                  Every message goes directly to our team. We typically respond
                  within 24 hours. All conversations are confidential.
                </p>
              </div>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-line">
          <div className="max-w-[640px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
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
