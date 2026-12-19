import { useEffect, useState } from 'react'
import RegistrationForm from '../components/RegistrationForm.jsx'
import PriceBreakdown from '../components/PriceBreakdown.jsx'
import { CUSTOMER_FIELDS, PRO_CATEGORIES } from '../data/forms.js'
import { SERVICES } from '../data/site.js'
import { quote, inr } from '../data/pricing.js'
import { checkHealth } from '../lib/api.js'

function Option({ title, desc, onClick }) {
  return (
    <button type="button" onClick={onClick} className="card p-5 text-left transition hover:border-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-navy/40">
      <h3 className="text-base font-extrabold text-navy">{title}</h3>
      <p className="mt-1 text-xs text-slate-600">{desc}</p>
      <span className="btn mt-4">Select</span>
    </button>
  )
}

function PricingPanel({ service, setService, expert, setExpert }) {
  return (
    <aside className="card h-fit p-5 lg:sticky lg:top-24" aria-label="Service pricing">
      <h2 className="text-base font-extrabold">Service pricing</h2>
      <p className="mt-1 text-[11px] text-slate-500">Charges for the business service you want, shown for reference. Separate from your account registration.</p>
      <label htmlFor="svc" className="mb-1 mt-3 block text-xs font-bold">Service</label>
      <select id="svc" className="input" value={service} onChange={(e) => setService(e.target.value)}>
        <option value="">Not sure yet</option>
        {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <div className="mt-3"><PriceBreakdown serviceId={service} expert={expert} onExpert={setExpert} /></div>
    </aside>
  )
}

const Social = () => (
  <div className="mt-6 text-center">
    <p className="text-xs text-slate-500">or continue with</p>
    <div className="mt-2 flex flex-wrap justify-center gap-2">
      {['Google', 'Microsoft', 'DigiLocker'].map((n) => <button key={n} type="button" disabled title="Not yet integrated" className="btn-ghost">{n} (coming soon)</button>)}
    </div>
  </div>
)

export default function Register() {
  const [stage, setStage] = useState('choose')
  const [cat, setCat] = useState(null)
  const [service, setService] = useState('gst')
  const [expert, setExpert] = useState(false)
  const [health, setHealth] = useState(null)
  useEffect(() => { checkHealth().then(setHealth) }, [])
  const pro = PRO_CATEGORIES.find((c) => c.code === cat)
  const svc = SERVICES.find((s) => s.id === service)

  const summary = (
    <div className="mt-5 rounded-lg bg-paper p-3 text-xs" aria-live="polite">
      <p className="font-bold text-ink">Fee summary (indicative)</p>
      <p className="mt-1 text-slate-600">{svc ? `${svc.name}: estimated total ${inr(quote(service, expert).total)}${expert ? ' including expert call' : ''}. Nothing is charged at registration.` : 'No service selected. Nothing is charged at registration.'}</p>
    </div>
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-extrabold text-navy">Sign in or register</h1>
      <p className="mt-1 text-sm text-slate-600">Create your Incorp account to track applications, documents and compliance in one place.</p>
      <p className="mt-1 text-[11px] text-slate-500" role="status">Registration service: {health === null ? 'checking...' : health ? <strong className="text-ok">connected</strong> : <strong className="text-bad">unavailable</strong>}</p>

      {stage === 'choose' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="grid gap-4 sm:grid-cols-2">
              <Option title="Customer Registration" desc="For businesses and individuals who need registrations and compliance services." onClick={() => setStage('customer')} />
              <Option title="Professional Registration" desc="For lawyers, law firms, auditors / CAs and audit firms who deliver the services." onClick={() => setStage('pro-cat')} />
            </div>
            <Social />
          </div>
          <div className="lg:col-span-2"><PricingPanel {...{ service, setService, expert, setExpert }} /></div>
        </div>
      )}

      {stage === 'customer' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <RegistrationForm title="Customer registration" kind="customer" fields={CUSTOMER_FIELDS} extra={{ service_interest: service }} summary={summary} onBack={() => setStage('choose')} />
          </div>
          <div className="lg:col-span-2"><PricingPanel {...{ service, setService, expert, setExpert }} /></div>
        </div>
      )}

      {stage === 'pro-cat' && (
        <div className="mt-6">
          <div className="mb-4 flex items-center justify-between"><h2 className="text-base font-extrabold">Select your category</h2><button type="button" className="btn-ghost" onClick={() => setStage('choose')}>Back</button></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {PRO_CATEGORIES.map((c) => <Option key={c.code} title={c.label} desc={c.desc} onClick={() => { setCat(c.code); setStage('pro-form') }} />)}
          </div>
        </div>
      )}

      {stage === 'pro-form' && pro && (
        <div className="mx-auto mt-6 max-w-2xl">
          <RegistrationForm key={pro.code} title={`${pro.label} registration`} kind="professional" category={pro.code} fields={pro.fields} onBack={() => setStage('pro-cat')} />
          <p className="mt-3 text-[11px] text-slate-500">Customer service pricing does not apply to professional account registration.</p>
        </div>
      )}
    </div>
  )
}
