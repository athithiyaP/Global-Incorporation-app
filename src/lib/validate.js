export const EMAIL_HINT = 'you@example.com'
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const MOBILE_RE = /^(?:\+91|91|0)?([6-9]\d{9})$/
export const MAX_FILE = 4 * 1024 * 1024
export const FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png']

export function validate(fields, v) {
  const e = {}
  for (const f of fields) {
    const val = v[f.name]
    if (f.type === 'file') {
      if (!val) { if (f.required) e[f.name] = `${f.label} is required` }
      else if (!FILE_TYPES.includes(val.type)) e[f.name] = 'Only PDF, JPG or PNG files are allowed'
      else if (val.size > MAX_FILE) e[f.name] = 'File must be 4 MB or smaller'
      continue
    }
    const s = String(val ?? '').trim()
    if (!s) { if (f.required) e[f.name] = `${f.label} is required`; continue }
    if (f.type === 'email' && !EMAIL_RE.test(s)) e[f.name] = 'Enter a valid email address'
    if (f.type === 'tel' && !MOBILE_RE.test(s.replace(/[\s-]/g, ''))) e[f.name] = 'Enter a valid 10-digit Indian mobile number'
    if (f.type === 'number' && !(Number.isInteger(Number(s)) && Number(s) >= 0 && Number(s) <= 60)) e[f.name] = 'Enter a whole number from 0 to 60'
    if (f.type === 'url' && !/^https?:\/\/\S+\.\S+$/i.test(s)) e[f.name] = 'Enter a valid URL starting with http(s)://'
    if (f.name === 'password' && (s.length < 8 || !/[A-Za-z]/.test(s) || !/\d/.test(s))) e[f.name] = 'Use at least 8 characters with letters and numbers'
    if (f.name === 'confirm_password' && s !== String(v.password ?? '')) e[f.name] = 'Passwords do not match'
  }
  return e
}
