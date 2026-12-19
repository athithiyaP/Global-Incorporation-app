const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MOBILE = /^(?:\+91|91|0)?([6-9]\d{9})$/

export const SERVICE_IDS = ['pvt', 'llp', 'opc', 'gst', 'trademark', 'itr']
export const normalizeMobile = (m: string) => m.replace(/[\s-]/g, '').match(MOBILE)?.[1] ?? ''

export function checkCommon(b: Record<string, string>, required: string[]) {
  const errors: Record<string, string> = {}
  for (const k of required) if (!String(b[k] ?? '').trim()) errors[k] = 'This field is required'
  if (b.email && !EMAIL.test(b.email.trim())) errors.email = 'Enter a valid email address'
  if (b.mobile && !normalizeMobile(b.mobile)) errors.mobile = 'Enter a valid 10-digit Indian mobile number'
  if (b.password) {
    if (b.password.length < 8 || !/[A-Za-z]/.test(b.password) || !/\d/.test(b.password)) {
      errors.password = 'Use at least 8 characters with letters and numbers'
    }
    if (b.password !== b.confirm_password) errors.confirm_password = 'Passwords do not match'
  }
  return errors
}

export const fail = (errors: Record<string, string>) =>
  createError({ statusCode: 422, message: 'Please correct the highlighted fields.', data: { errors } })
