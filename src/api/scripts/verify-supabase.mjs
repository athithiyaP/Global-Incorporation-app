// Real-connection test. Read-only by default; add --write for a full end-to-end registration through the running API.
import { createClient } from '@supabase/supabase-js'

const e = process.env
const url = e.SUPABASE_URL || e.VITE_SUPABASE_URL
const anonKey = e.SUPABASE_ANON_KEY || e.SUPABASE_PUBLISHABLE_KEY || e.VITE_SUPABASE_ANON_KEY || e.VITE_SUPABASE_PUBLISHABLE_KEY
const serviceKey = e.SUPABASE_SERVICE_ROLE_KEY
const apiUrl = (e.API_URL || 'http://localhost:3001').replace(/\/$/, '')
const write = process.argv.includes('--write')
if (!url || !anonKey) {
  console.error('Set SUPABASE_URL and SUPABASE_ANON_KEY in api/.env first.')
  process.exit(1)
}
const opt = { auth: { persistSession: false, autoRefreshToken: false } }
const anon = createClient(url, anonKey, opt)
const admin = serviceKey ? createClient(url, serviceKey, opt) : null
let failed = 0
const check = (name, ok, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' - ' + detail : ''}`); if (!ok) failed++ }
const blocked = (r) => !!r.error || (Array.isArray(r.data) && r.data.length === 0)

try {
  const cats = await anon.from('professional_categories').select('code')
  check('Connect with URL + anon key; read professional_categories', !cats.error && cats.data?.length === 4, cats.error?.message || `${cats.data?.length} rows`)

  const fn = await anon.rpc('is_fresh_signup', { p_user_id: '00000000-0000-0000-0000-000000000000' })
  check('Migration 002 installed (registration functions)', !fn.error && fn.data === false, fn.error?.message)

  for (const t of ['customer_registrations', 'professional_registrations', 'registration_certificates']) {
    check(`RLS: anon cannot read ${t}`, blocked(await anon.from(t).select('id')))
  }
  const fakeId = '00000000-0000-0000-0000-000000000001'
  const i1 = await anon.from('customer_registrations').insert({ auth_user_id: fakeId, full_name: 'x y', email: 'x@example.com', mobile: '9876543210' })
  check('RLS: anon cannot insert customer_registrations directly', !!i1.error, i1.error?.message)
  const i2 = await anon.from('professional_registrations').insert({ auth_user_id: fakeId, category_code: 'law_firm', display_name: 'x', registration_number: '1', years_experience: 1, email: 'y@example.com', mobile: '9876543210' })
  check('RLS: anon cannot insert professional_registrations directly', !!i2.error, i2.error?.message)
  const rpc = await anon.rpc('register_customer', { p_user_id: fakeId, p_full_name: 'x y', p_email: 'x@example.com', p_mobile: '9876543210' })
  check('Registration function rejects a signup that does not exist', !!rpc.error, rpc.error?.message)

  if (admin) {
    const b = await admin.storage.getBucket('certificates')
    check('Storage bucket "certificates" exists and is private', !b.error && b.data?.public === false, b.error?.message)
  } else console.log('SKIP  Bucket privacy check (needs SUPABASE_SERVICE_ROLE_KEY)')

  if (write) {
    const email = e.VERIFY_EMAIL || `verify+${Date.now()}@example.com`
    let res, body = {}
    try {
      const h = await fetch(`${apiUrl}/api/health`)
      check('API /api/health reachable', h.ok, `${apiUrl} -> ${h.status}`)
      res = await fetch(`${apiUrl}/api/register/customer`, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: 'Verify Script', email, mobile: '9876543210', password: 'Verify1234', confirm_password: 'Verify1234', service_interest: 'gst' }) })
      body = await res.json().catch(() => ({}))
      check('End-to-end: API saved a customer registration in Supabase', res.ok && !!body.registrationId, res.ok ? `id ${body.registrationId}` : `${res.status} ${body.message || ''}`)
    } catch (err) {
      check('API reachable', false, `${apiUrl} (is "npm run dev:api" running?)`)
    }
    if (body.registrationId) {
      if (admin) {
        const row = await admin.from('customer_registrations').select('auth_user_id,email').eq('id', body.registrationId).single()
        check('Row exists in customer_registrations', !row.error && row.data?.email === email.toLowerCase(), row.error?.message)
        const del = row.data ? await admin.auth.admin.deleteUser(row.data.auth_user_id) : { error: { message: 'row not found' } }
        check('Cleaned up test user and row', !del.error, del.error?.message)
      } else console.log(`NOTE  Test registration ${body.registrationId} (${email}) was left in your project. Delete it in the dashboard (Authentication > Users).`)
    }
  } else console.log('INFO  Skipped the end-to-end write test. Run with --write to test a real registration through the API.')
} catch (err) {
  check('Unexpected error', false, err.message)
}
console.log(failed ? `\n${failed} check(s) FAILED` : '\nAll executed checks passed.')
process.exitCode = failed ? 1 : 0
