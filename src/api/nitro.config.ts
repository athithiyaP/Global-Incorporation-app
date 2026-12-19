import { defineNitroConfig } from 'nitropack/config'

// Nuxt's server engine (Nitro) running as a standalone API. On Vercel the preset is auto-detected
// (or set NITRO_PRESET=vercel). Dev runs on port 3001; the React dev server proxies /api to it.
export default defineNitroConfig({
  srcDir: 'server',
  compatibilityDate: '2024-11-01'
})
