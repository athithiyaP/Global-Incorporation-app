import { randomUUID } from 'node:crypto'

const MAX_BYTES = 4 * 1024 * 1024 // Vercel functions accept ~4.5 MB request bodies
const EXT: Record<string, string> = { 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png' }
const SPEC: Record<string, string[]> = {
  individual_lawyer: ['display_name', 'state_bar_council', 'registration_number'],
  law_firm: ['display_name', 'registration_number', 'contact_person'],
  individual_ca: ['display_name', 'qualification', 'registration_number'],
  audit_firm: ['display_name', 'registration_number', 'contact_person']
}

export default defineEventHandler(async (event) => {
  const parts = (await readMultipartFormData(event)) || []
  const f: Record<string, string> = {}
  let file: (typeof parts)[number] | undefined
  for (const p of parts) {
    if (p.name === 'certificate' && p.filename) file = p
    else if (p.name) f[p.name] = p.data.toString('utf8')
  }
  const spec = SPEC[f.category]
  if (!spec) throw createError({ statusCode: 422, message: 'Invalid professional category.' })

  const errors = checkCommon(f, ['email', 'mobile', 'years_experience', 'password', ...spec])
  const yrs = Number(f.years_experience)
  if (f.years_experience && (!Number.isInteger(yrs) || yrs < 0 || yrs > 60)) errors.years_experience = 'Enter a whole number from 0 to 60'
  if (f.qualification && !['CA', 'CS', 'CMA'].includes(f.qualification)) errors.qualification = 'Select CA, CS or CMA'
  if (f.website?.trim() && !/^https?:\/\/\S+\.\S+$/i.test(f.website.trim())) errors.website = 'Enter a valid URL starting with http(s)://'
  if (!file) errors.certificate = 'Upload your certificate'
  else if (!EXT[file.type || '']) errors.certificate = 'Only PDF, JPG or PNG files are allowed'
  else if (file.data.length > MAX_BYTES) errors.certificate = 'File must be 4 MB or smaller'
  if (Object.keys(errors).length) throw fail(errors)

  const db = useDb()
  const userId = await db.signUp(f.email, f.password, { role: 'professional', category: f.category })
  const path = `${userId}/${randomUUID()}.${EXT[file!.type!]}`
  try {
    await db.upload(path, file!.data, file!.type!)
    const id = await db.saveProfessional(
      userId,
      {
        category_code: f.category,
        display_name: f.display_name.trim(),
        contact_person: f.contact_person?.trim() || null,
        state_bar_council: f.state_bar_council?.trim() || null,
        qualification: f.qualification || null,
        registration_number: f.registration_number.trim(),
        years_experience: yrs,
        website: f.website?.trim() || null,
        email: f.email.trim().toLowerCase(),
        mobile: normalizeMobile(f.mobile)
      },
      { storage_path: path, file_name: (file!.filename || 'certificate').slice(0, 200), mime_type: file!.type, size_bytes: file!.data.length }
    )
    return { ok: true, registrationId: id }
  } catch {
    await db.rollback(userId, path)
    throw createError({ statusCode: 500, message: 'Could not save your registration. Please try again.' })
  }
})
