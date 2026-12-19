import { useState } from 'react'
import { Link } from 'react-router-dom'
import { validate, MAX_FILE } from '../lib/validate.js'
import { registerCustomer, registerProfessional } from '../lib/api.js'

function Field({ f, value, error, onChange }) {
  const id = `f-${f.name}`
  const common = { id, name: f.name, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-err` : f.hint ? `${id}-hint` : undefined }
  let control
  if (f.type === 'select') {
    control = (
      <select {...common} className="input" value={value || ''} onChange={(e) => onChange(f.name, e.target.value)}>
        <option value="">Select...</option>
        {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    )
  } else if (f.type === 'file') {
    control = (
      <label htmlFor={id} className={`flex cursor-pointer flex-col rounded-lg border border-dashed bg-paper px-3 py-3 text-xs focus-within:ring-2 focus-within:ring-navy/30 ${error ? 'border-bad' : 'border-slate-300'}`}>
        <span className="font-bold text-navy">{value ? value.name : 'Choose a file'}</span>
        <span className="text-slate-500">{value ? `${(value.size / 1024).toFixed(0)} KB` : `PDF, JPG or PNG, up to ${MAX_FILE / 1024 / 1024} MB`}</span>
        <input {...common} type="file" accept=".pdf,.jpg,.jpeg,.png" className="sr-only" onChange={(e) => onChange(f.name, e.target.files?.[0] || null)} />
      </label>
    )
  } else {
    control = <input {...common} type={f.type} className="input" placeholder={f.placeholder} autoComplete={f.autoComplete} inputMode={f.type === 'tel' ? 'numeric' : undefined} min={f.type === 'number' ? 0 : undefined} max={f.type === 'number' ? 60 : undefined} value={value || ''} onChange={(e) => onChange(f.name, e.target.value)} />
  }
  return (
    <div className={f.type === 'file' ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="mb-1 block text-xs font-bold text-ink">{f.label}{f.required && <span className="text-bad"> *</span>}</label>
      {control}
      {error ? <p id={`${id}-err`} className="mt-1 text-[11px] font-semibold text-bad">{error}</p>
        : f.hint && <p id={`${id}-hint`} className="mt-1 text-[11px] text-slate-500">{f.hint}</p>}
    </div>
  )
}

export default function RegistrationForm({ title, fields, kind, category, extra, summary, onBack }) {
  const [v, setV] = useState({})
  const [errs, setErrs] = useState({})
  const [st, setSt] = useState({ s: 'idle', msg: '' })
  const [done, setDone] = useState(null)

  const set = (n, val) => { setV((p) => ({ ...p, [n]: val })); setErrs((p) => ({ ...p, [n]: undefined })) }

  async function submit(e) {
    e.preventDefault()
    const er = validate(fields, v)
    setErrs(er)
    if (Object.keys(er).length) {
      setSt({ s: 'error', msg: 'Please correct the highlighted fields.' })
      setTimeout(() => document.querySelector('[aria-invalid="true"]')?.focus(), 0)
      return
    }
    setSt({ s: 'loading', msg: '' })
    try {
      let res
      if (kind === 'customer') {
        res = await registerCustomer({ ...Object.fromEntries(fields.map((f) => [f.name, v[f.name] ?? ''])), ...extra })
      } else {
        const fd = new FormData()
        fd.append('category', category)
        fields.forEach((f) => { const x = v[f.name]; if (x != null && x !== '') fd.append(f.name, x) })
        res = await registerProfessional(fd)
      }
      setDone(res.registrationId)
    } catch (err) {
      if (err.fieldErrors) setErrs(err.fieldErrors)
      setSt({ s: 'error', msg: err.message })
    }
  }

  if (done) {
    return (
      <div className="card p-6 text-center" role="status">
        <span className="chip bg-emerald-100 text-ok">Submitted</span>
        <h2 className="mt-3 text-lg font-extrabold">Registration received</h2>
        <p className="mt-2 text-sm text-slate-600">Your details have been saved and are pending review. Your reference ID is <strong className="break-all">{done}</strong>.</p>
        <Link to="/" className="btn mt-5">Back to home</Link>
      </div>
    )
  }
  return (
    <form onSubmit={submit} noValidate className="card p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-extrabold">{title}</h2>
        <button type="button" className="btn-ghost" onClick={onBack}>Back</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => <Field key={f.name} f={f} value={v[f.name]} error={errs[f.name]} onChange={set} />)}
      </div>
      {summary}
      {st.s === 'error' && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-bad">{st.msg}</p>}
      <button type="submit" className="btn mt-5 w-full py-2.5 text-sm" disabled={st.s === 'loading'}>
        {st.s === 'loading' ? 'Submitting...' : 'Submit registration'}
      </button>
    </form>
  )
}
