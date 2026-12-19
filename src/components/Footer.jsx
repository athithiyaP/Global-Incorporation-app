import { Link } from 'react-router-dom'
import { BRAND, NAV } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2">
        <div>
          <p className="text-lg font-extrabold">{BRAND.name}</p>
          <p className="text-[11px] text-white/60">{BRAND.by} | {BRAND.tagline}</p>
          <p className="mt-3 max-w-sm text-xs text-white/70">Prices shown on this site are indicative and may change with state, applicant category, government fees and taxes.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap content-start gap-x-4 gap-y-2 text-xs sm:justify-end">
          {NAV.map(([l, to]) => <Link key={l} to={to} className="text-white/80 hover:text-white">{l}</Link>)}
          <Link to="/register" className="font-bold text-white">Register</Link>
        </nav>
      </div>
      <div className="border-t border-white/10 py-3 text-center text-[11px] text-white/60">&copy; {new Date().getFullYear()} {BRAND.name} {BRAND.by}. All rights reserved.</div>
    </footer>
  )
}
