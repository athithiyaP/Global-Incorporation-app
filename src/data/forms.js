import { EMAIL_HINT } from '../lib/validate.js'

const email = { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: EMAIL_HINT, autoComplete: 'email' }
const mobile = { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true, placeholder: '98765 43210', hint: '10-digit Indian mobile number', autoComplete: 'tel' }
const years = { name: 'years_experience', label: 'Years of Experience', type: 'number', required: true, placeholder: '0' }
const website = { name: 'website', label: 'Website (Optional)', type: 'url', required: false, placeholder: 'https://' }
const cert = { name: 'certificate', label: 'Certificate Upload', type: 'file', required: true }
const passwords = [
  { name: 'password', label: 'Password', type: 'password', required: true, hint: 'At least 8 characters with letters and numbers', autoComplete: 'new-password' },
  { name: 'confirm_password', label: 'Confirm Password', type: 'password', required: true, autoComplete: 'new-password' }
]
const text = (name, label, extra = {}) => ({ name, label, type: 'text', required: true, ...extra })

export const CUSTOMER_FIELDS = [text('full_name', 'Full Name', { autoComplete: 'name' }), email, mobile, ...passwords]

export const PRO_CATEGORIES = [
  { code: 'individual_lawyer', label: 'Individual Lawyer', desc: 'Advocates enrolled with a State Bar Council.',
    fields: [text('display_name', 'Full Name'), email, mobile, text('state_bar_council', 'State Bar Council', { placeholder: 'e.g. Bar Council of Maharashtra and Goa' }), text('registration_number', 'Bar Council Enrolment Number'), years, cert, ...passwords] },
  { code: 'law_firm', label: 'Law Firm', desc: 'Registered law firms and chambers.',
    fields: [text('display_name', 'Law Firm Name'), text('registration_number', 'Firm Registration Number'), text('contact_person', 'Authorized Contact Person'), email, mobile, years, website, cert, ...passwords] },
  { code: 'individual_ca', label: 'Individual Auditor / CA', desc: 'Chartered accountants, company secretaries and cost accountants.',
    fields: [text('display_name', 'Full Name'), email, mobile,
      { name: 'qualification', label: 'Professional Qualification', type: 'select', required: true, options: ['CA', 'CS', 'CMA'] },
      text('registration_number', 'Membership / Registration Number'), years, cert, ...passwords] },
  { code: 'audit_firm', label: 'Audit Firm', desc: 'Registered audit and chartered accountancy firms.',
    fields: [text('display_name', 'Audit Firm Name'), text('registration_number', 'Firm Registration Number'), text('contact_person', 'Authorized Contact Person'), email, mobile, years, website, cert, ...passwords] }
]
