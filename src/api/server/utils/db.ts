import { createClient } from '@supabase/supabase-js'

const OPTS = { auth: { persistSession: false, autoRefreshToken: false } }

// Accepts the server names, and falls back to the VITE_* names if those are what you already configured.
export function supabaseEnv() {
  const e = process.env
  return {
    url: e.SUPABASE_URL || e.VITE_SUPABASE_URL,
    anon: e.SUPABASE_ANON_KEY || e.SUPABASE_PUBLISHABLE_KEY || e.VITE_SUPABASE_ANON_KEY || e.VITE_SUPABASE_PUBLISHABLE_KEY,
    service: e.SUPABASE_SERVICE_ROLE_KEY
  }
}

export function anonClient() {
  const { url, anon } = supabaseEnv()
  if (!url || !anon) throw createError({ statusCode: 500, message: 'Server is not configured: set SUPABASE_URL and SUPABASE_ANON_KEY.' })
  return createClient(url, anon, OPTS)
}

const dup = () => createError({ statusCode: 409, message: 'This email is already registered.' })
function signUpError(e: any) {
  if (/already/i.test(e?.message || '') || ['email_exists', 'user_already_exists'].includes(e?.code)) return dup()
  if (e?.status === 429 || e?.code === 'over_email_send_rate_limit') return createError({ statusCode: 429, message: 'Too many sign-up attempts. Please wait a few minutes and try again.' })
  return createError({ statusCode: 500, message: 'Could not create the account. Please try again.' })
}

// One interface, two modes:
//  - service-role (SUPABASE_SERVICE_ROLE_KEY set): direct inserts, full rollback on failure.
//  - anon-rpc (anon key only): Auth signUp + SECURITY DEFINER functions from 002_anon_registration.sql.
export function useDb() {
  const { url, service } = supabaseEnv()
  const admin = !!(service && url)
  const sb: any = admin ? createClient(url!, service!, OPTS) : anonClient()
  return {
    mode: admin ? 'service-role' : 'anon-rpc',
    async signUp(email: string, password: string, meta: Record<string, string>) {
      const em = email.trim().toLowerCase()
      if (admin) {
        const { data, error } = await sb.auth.admin.createUser({ email: em, password, email_confirm: false, user_metadata: meta })
        if (error) throw signUpError(error)
        return data.user.id as string
      }
      const { data, error } = await sb.auth.signUp({ email: em, password, options: { data: meta } })
      if (error) throw signUpError(error)
      if (!data.user) throw signUpError(null)
      if (data.user.identities?.length === 0) throw dup() // Supabase hides duplicates when email confirmation is on
      return data.user.id as string
    },
    async upload(path: string, data: Buffer, type: string) {
      const r = await sb.storage.from('certificates').upload(path, data, { contentType: type, upsert: false })
      if (r.error) throw r.error
    },
    async saveCustomer(userId: string, r: any) {
      if (admin) {
        const { data, error } = await sb.from('customer_registrations').insert({ auth_user_id: userId, ...r }).select('id').single()
        if (error) throw error
        return data.id as string
      }
      const { data, error } = await sb.rpc('register_customer', { p_user_id: userId, p_full_name: r.full_name, p_email: r.email, p_mobile: r.mobile, p_service_interest: r.service_interest })
      if (error) throw error
      return data as string
    },
    async saveProfessional(userId: string, r: any, c: any) {
      if (admin) {
        const { data, error } = await sb.from('professional_registrations').insert({ auth_user_id: userId, ...r }).select('id').single()
        if (error) throw error
        const m = await sb.from('registration_certificates').insert({ professional_registration_id: data.id, ...c })
        if (m.error) throw m.error
        return data.id as string
      }
      const { data, error } = await sb.rpc('register_professional', {
        p_user_id: userId, p_category: r.category_code, p_display_name: r.display_name, p_contact_person: r.contact_person,
        p_state_bar_council: r.state_bar_council, p_qualification: r.qualification, p_registration_number: r.registration_number,
        p_years: r.years_experience, p_website: r.website, p_email: r.email, p_mobile: r.mobile,
        p_storage_path: c.storage_path, p_file_name: c.file_name, p_mime_type: c.mime_type, p_size: c.size_bytes
      })
      if (error) throw error
      return data as string
    },
    // Only possible with the service-role key; in anon mode an unfinished signup is left unconfirmed (see README).
    async rollback(userId: string, path?: string) {
      if (!admin) return
      if (path) await sb.storage.from('certificates').remove([path])
      await sb.auth.admin.deleteUser(userId)
    }
  }
}
