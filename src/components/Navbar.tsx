import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-md border-b border-line">
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-5 h-5 bg-accent rounded-[4px] rotate-45 group-hover:rotate-[135deg] transition-transform duration-300" />
          <span className="text-[22px] font-semibold tracking-tight text-ink">VexAI</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#what-we-do" className="text-[15px] text-ink-light hover:text-ink transition-colors">What We Do</a>
          <a href="#process" className="text-[15px] text-ink-light hover:text-ink transition-colors">Process</a>
          <Link to="/blog" className="text-[15px] text-ink-light hover:text-ink transition-colors">Blog</Link>
          <Link
            to="/contact"
            className="px-5 py-2.5 bg-accent text-white text-[14px] font-medium rounded-md hover:bg-accent-hover transition-colors"
          >
            Sell Your Business
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-ink" aria-label="Menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cream border-t border-line px-6 py-6 flex flex-col gap-5">
          <a href="#what-we-do" onClick={() => setOpen(false)} className="text-[16px] text-ink-light">What We Do</a>
          <a href="#process" onClick={() => setOpen(false)} className="text-[16px] text-ink-light">Process</a>
          <Link to="/blog" onClick={() => setOpen(false)} className="text-[16px] text-ink-light">Blog</Link>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="w-full text-center px-5 py-3 bg-accent text-white font-medium rounded-md mt-2"
          >
            Sell Your Business
          </Link>
        </div>
      )}
    </nav>
  )
}
