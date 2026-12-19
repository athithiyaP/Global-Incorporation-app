import { createClient } from '@supabase/supabase-js'

// GET /api/health - proves the URL + anon key work, the schema exists and the registration functions are installed.
export default defineEventHandler(async () => {
  const { url, anon, service } = supabaseEnv()
  if (!url || !anon) throw createError({ statusCode: 500, message: 'Missing SUPABASE_URL or SUPABASE_ANON_KEY.' })
  const sb = createClient(url, anon, { auth: { persistSession: false, autoRefreshToken: false } })
  const cats = await sb.from('professional_categories').select('code', { count: 'exact', head: true })
  if (cats.error) throw createError({ statusCode: 503, message: 'Cannot read Supabase. Check the URL, key and that 001_schema.sql was run.' })
  const fn = await sb.rpc('is_fresh_signup', { p_user_id: '00000000-0000-0000-0000-000000000000' })
  return {
    ok: true,
    database: 'connected',
    categories: cats.count,
    registrationFunctions: !fn.error,
    writeMode: service ? 'service-role' : 'anon-rpc'
  }
})
