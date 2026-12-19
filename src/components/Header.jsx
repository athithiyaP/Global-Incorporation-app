import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BRAND, NAV } from '../data/site.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const links = NAV.map(([label, to]) => (
    <Link key={label} to={to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-xs font-bold text-slate-600 hover:bg-chip hover:text-navy">{label}</Link>
  ))
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="leading-tight">
          <span className="block text-lg font-extrabold text-navy">{BRAND.name}</span>
          <span className="block text-[10px] text-slate-500">{BRAND.by}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links}
          <Link to="/register" className="btn ml-2">Get started</Link>
        </nav>
        <button type="button" className="btn-ghost md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col gap-1 border-t border-line bg-white px-4 py-3 md:hidden">
          {links}
          <Link to="/register" onClick={() => setOpen(false)} className="btn mt-1">Get started</Link>
        </nav>
      )}
    </header>
  )
}
