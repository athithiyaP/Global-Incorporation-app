const BASE = import.meta.env.VITE_API_URL || ''

async function post(path, body) {
  const isForm = body instanceof FormData
  let res
  try {
    res = await fetch(BASE + path, { method: 'POST', headers: isForm ? undefined : { 'Content-Type': 'application/json' }, body: isForm ? body : JSON.stringify(body) })
  } catch {
    throw new Error('Cannot reach the server. Check your connection and try again.')
  }
  let data = {}
  try { data = await res.json() } catch { /* non-JSON error body */ }
  if (!res.ok) throw Object.assign(new Error(data.message || 'Something went wrong. Please try again.'), { fieldErrors: data.data?.errors })
  return data
}
export const registerCustomer = (payload) => post('/api/register/customer', payload)
export const registerProfessional = (formData) => post('/api/register/professional', formData)
export async function checkHealth() {
  try { const r = await fetch(BASE + '/api/health'); return r.ok } catch { return false }
}
