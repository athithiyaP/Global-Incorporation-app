import { SERVICES } from '../data/site.js'
import { quote, inr, EXPERT_CALL, GST_RATE, PRICING_DISCLAIMER } from '../data/pricing.js'

const GROUPS = [['professional', 'Professional service charges'], ['government', 'Government charges'], ['stamp', 'Stamp duty']]

export default function PriceBreakdown({ serviceId, expert, onExpert }) {
  const svc = SERVICES.find((s) => s.id === serviceId)
  if (!svc) return <p className="text-sm text-slate-500">Select a service to see its price breakdown.</p>
  const q = quote(serviceId, expert)
  return (
    <div>
      <h3 className="text-sm font-extrabold text-ink">{svc.name}</h3>
      <table className="mt-2 w-full text-xs">
        <tbody>
          {GROUPS.map(([kind, title]) => {
            const rows = q.items.filter((i) => i.kind === kind)
            if (!rows.length) return null
            return [
              <tr key={kind}><th colSpan="2" className="pt-3 text-left text-[11px] font-bold text-slate-500">{title}</th></tr>,
              ...rows.map((r) => (
                <tr key={r.label} className="border-b border-line"><td className="py-1.5 pr-2 text-slate-600">{r.label}</td><td className="py-1.5 text-right font-semibold">{inr(r.amount)}</td></tr>
              ))
            ]
          })}
          {expert && <tr className="border-b border-line"><td className="py-1.5 text-slate-600">Expert call</td><td className="py-1.5 text-right font-semibold">{inr(EXPERT_CALL)}</td></tr>}
          <tr className="border-b border-line"><td className="py-1.5 text-slate-600">GST {GST_RATE * 100}% (on professional charges)</td><td className="py-1.5 text-right font-semibold">{inr(q.tax)}</td></tr>
          <tr><td className="pt-2 text-sm font-extrabold">Estimated total</td><td className="pt-2 text-right text-sm font-extrabold">{inr(q.total)}</td></tr>
        </tbody>
      </table>
      <label className="mt-3 flex items-center gap-2 text-xs text-slate-600">
        <input type="checkbox" checked={expert} onChange={(e) => onExpert(e.target.checked)} className="h-4 w-4 accent-navy" />
        Add expert call ({inr(EXPERT_CALL)})
      </label>
      <p className="mt-3 text-[11px] leading-relaxed text-slate-500">{PRICING_DISCLAIMER}</p>
    </div>
  )
}
