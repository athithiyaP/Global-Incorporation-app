export default defineEventHandler((event) => {
  const o = process.env.ALLOWED_ORIGIN || '*'
  const handled = handleCors(event, {
    origin: o === '*' ? '*' : o.split(',').map((s) => s.trim()),
    methods: ['GET', 'POST', 'OPTIONS'],
    preflight: { statusCode: 204 }
  })
  if (handled) return
})
