export default defineEventHandler(async (event) => {
  const b = (await readBody(event)) || {}
  const errors = checkCommon(b, ['full_name', 'email', 'mobile', 'password'])
  if (b.service_interest && !SERVICE_IDS.includes(b.service_interest)) errors.service_interest = 'Unknown service'
  if (Object.keys(errors).length) throw fail(errors)

  const db = useDb()
  const userId = await db.signUp(b.email, b.password, { role: 'customer', full_name: b.full_name.trim() })
  try {
    const id = await db.saveCustomer(userId, {
      full_name: b.full_name.trim(),
      email: b.email.trim().toLowerCase(),
      mobile: normalizeMobile(b.mobile),
      service_interest: b.service_interest || null
    })
    return { ok: true, registrationId: id }
  } catch {
    await db.rollback(userId)
    throw createError({ statusCode: 500, message: 'Could not save your registration. Please try again.' })
  }
})
