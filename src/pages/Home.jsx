import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Faq from '../components/Faq.jsx'
import PriceBreakdown from '../components/PriceBreakdown.jsx'
import { BRAND, CONTACT, CATEGORIES_FILTER, SERVICES, FEATURES, FAQS } from '../data/site.js'
import { startingPrice, inr } from '../data/pricing.js'

const Section = ({ id, title, intro, children, tint }) => (
  <section id={id} className={tint ? 'bg-white' : ''}>
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-xl font-extrabold text-navy">{title}</h2>
      {intro && <p className="mt-1 max-w-2xl text-sm text-slate-600">{intro}</p>}
      <div className="mt-6">{children}</div>
    </div>
  </section>
)

function Preview() {
  return (
    <div className="card p-4" aria-hidden="true">
      <p className="text-[11px] text-slate-500">Sample dashboard preview</p>
      <p className="mt-1 text-sm font-extrabold">Welcome back, Aarav</p>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[['Active orders', '2', 'text-ink'], ['KYC complete', '75%', 'text-ok'], ['Compliance due', '1', 'text-bad']].map(([l, n, c]) => (
          <div key={l} className="rounded-lg border border-line p-2"><p className="text-[10px] text-slate-500">{l}</p><p className={`text-lg font-extrabold ${c}`}>{n}</p></div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-3 text-xs">
        <p className="font-bold">GST Registration <span className="chip ml-1">In progress</span></p>
        <p className="mt-1 text-slate-500">Status: Filed with authority</p>
      </div>
    </div>
  )
}

export default function Home() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [sel, setSel] = useState('gst')
  const list = useMemo(() => SERVICES.filter((s) => (cat === 'All' || s.cat === cat) && s.name.toLowerCase().includes(q.trim().toLowerCase())), [q, cat])
  const svc = SERVICES.find((s) => s.id === sel)
  const [expert, setExpert] = useState(false)
  const contactRows = [['Email', CONTACT.email], ['Phone', CONTACT.phone], ['Address', CONTACT.address], ['Hours', CONTACT.hours]].filter(([, v]) => v)

  const pick = (id) => { setSel(id); setExpert(false); setTimeout(() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' }), 0) }

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl">Register your business and stay compliant, in one place.</h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">{BRAND.name} {BRAND.by} helps you incorporate a company, register for GST, protect your brand and file taxes with verified professionals.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/register" className="btn px-5 py-2.5 text-sm">Get started</Link>
              <Link to="/#services" className="btn-ghost px-5 py-2.5 text-sm">Explore services</Link>
            </div>
          </div>
          <Preview />
        </div>
      </section>

      <Section id="about" title="About the platform" intro="Track applications, documents and compliance in one place.">
        <div className="grid gap-4 md:grid-cols-3">
          {FEATURES.map(([t, d]) => <div key={t} className="card p-4"><h3 className="text-sm font-extrabold">{t}</h3><p className="mt-1 text-xs leading-relaxed text-slate-600">{d}</p></div>)}
        </div>
      </Section>

      <Section id="services" title="Service catalogue" intro="Search or filter, then open a service for eligibility, documents, timeline and price." tint>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input aria-label="Search services" className="input sm:max-w-sm" placeholder="Search services..." value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES_FILTER.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-lg px-3 py-2 text-xs font-bold ${cat === c ? 'bg-navy text-white' : 'border border-line bg-white text-navy hover:bg-chip'}`}>{c}</button>
            ))}
          </div>
        </div>
        {list.length === 0 ? <p className="mt-6 text-sm text-slate-500">No services match your search. Try a different word or choose All.</p> : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s) => (
              <div key={s.id} className={`card p-4 ${sel === s.id ? 'border-navy' : ''}`}>
                <span className="chip">{s.cat}</span>
                <h3 className="mt-2 text-sm font-extrabold">{s.name}</h3>
                <p className="mt-1 text-xs text-slate-500">From {inr(startingPrice(s.id))} | {s.timeline}</p>
                <p className="mt-2 text-xs text-slate-600">{s.summary}</p>
                <button type="button" className="btn mt-3" onClick={() => pick(s.id)}>Details &amp; price</button>
              </div>
            ))}
          </div>
        )}
      </Section>

      {svc && (
        <Section id="details" title={svc.name}>
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="card p-4"><h3 className="text-sm font-extrabold">Eligibility</h3><ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600">{svc.eligibility.map((e) => <li key={e}>{e}</li>)}</ul>
              <h3 className="mt-4 text-sm font-extrabold">Processing time</h3><p className="mt-1 text-xs text-slate-600">{svc.timeline}</p></div>
            <div className="card p-4"><h3 className="text-sm font-extrabold">Required documents</h3><ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600">{svc.documents.map((d) => <li key={d}>{d}</li>)}</ul></div>
            <div className="card p-4"><h3 className="text-sm font-extrabold">Price breakdown</h3><div className="mt-2"><PriceBreakdown serviceId={svc.id} expert={expert} onExpert={setExpert} /></div>
              <Link to="/register" className="btn mt-4 w-full">Register to continue</Link></div>
          </div>
        </Section>
      )}

      <Section id="timelines" title="Processing timelines" intro="Indicative durations. Actual time depends on document readiness and authority processing." tint>
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead><tr className="border-b border-line text-slate-500"><th className="p-3">Service</th><th className="p-3">Category</th><th className="p-3">Timeline</th></tr></thead>
            <tbody>{SERVICES.map((s) => <tr key={s.id} className="border-b border-line last:border-0"><td className="p-3 font-bold">{s.name}</td><td className="p-3">{s.cat}</td><td className="p-3">{s.timeline}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>

      <Section id="faqs" title="Frequently asked questions"><div className="max-w-3xl"><Faq items={FAQS} /></div></Section>

      <Section id="contact" title="Contact" tint>
        {contactRows.length ? (
          <dl className="grid gap-3 sm:grid-cols-2">{contactRows.map(([k, v]) => <div key={k} className="card p-4"><dt className="text-[11px] text-slate-500">{k}</dt><dd className="text-sm font-bold">{v}</dd></div>)}</dl>
        ) : (
          <p className="card max-w-xl p-4 text-sm text-slate-600">Contact details will be published here once the company supplies them. Set them in <code className="rounded bg-chip px-1">web/src/data/site.js</code>.</p>
        )}
      </Section>

      <section className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-10 sm:flex-row sm:items-center">
          <div><h2 className="text-xl font-extrabold">Ready to get started?</h2><p className="mt-1 text-sm text-white/70">Create a customer or professional account in minutes.</p></div>
          <Link to="/register" className="inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-navy hover:bg-chip">Register now</Link>
        </div>
      </section>
    </>
  )
}
