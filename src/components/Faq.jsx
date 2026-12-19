import { useState } from 'react'

export default function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="card divide-y divide-line">
      {items.map(([q, a], i) => (
        <div key={q}>
          <h3>
            <button type="button" id={`faq-btn-${i}`} aria-expanded={open === i} aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-bold text-ink hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-navy/40">
              {q}<span aria-hidden="true" className="text-navy">{open === i ? '-' : '+'}</span>
            </button>
          </h3>
          {open === i && <p id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} className="px-4 pb-4 text-sm leading-relaxed text-slate-600">{a}</p>}
        </div>
      ))}
    </div>
  )
}
