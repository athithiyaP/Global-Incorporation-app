export const BRAND = { name: 'Incorp', by: 'by iGenius', tagline: 'Business registrations & compliance' }

export const NAV = [
  ['Home', '/'],
  ['About', '/#about'],
  ['Services', '/#services'],
  ['Timelines', '/#timelines'],
  ['FAQs', '/#faqs'],
  ['Contact', '/#contact']
]

// Contact details are intentionally blank: add the company's real details here (they are never invented).
export const CONTACT = { email: '', phone: '', address: '', hours: '' }

export const CATEGORIES_FILTER = ['All', 'GST', 'Company', 'IP', 'Tax']

export const SERVICES = [
  {
    id: 'gst', cat: 'GST', name: 'GST Registration', timeline: '3-5 days',
    summary: 'Register for GST with professional assistance. The government filing itself is free.',
    eligibility: ['Businesses with turnover above Rs.20L (Rs.40L for goods)', 'Mandatory for inter-state supply of goods or services'],
    documents: ['PAN', 'Aadhaar', 'Address proof', 'Bank statement']
  },
  {
    id: 'pvt', cat: 'Company', name: 'Private Ltd Incorporation', timeline: '10-14 days',
    summary: 'Incorporate a private limited company with a separate legal identity.',
    eligibility: ['Minimum 2 directors and 2 shareholders', 'At least one director resident in India'],
    documents: ['PAN and Aadhaar of directors', 'Passport-size photographs', 'Address proof of directors', 'Registered office proof and owner NOC']
  },
  {
    id: 'llp', cat: 'Company', name: 'LLP Registration', timeline: '7-10 days',
    summary: 'Set up a Limited Liability Partnership with flexible management.',
    eligibility: ['Minimum 2 designated partners', 'At least one designated partner resident in India'],
    documents: ['PAN and Aadhaar of partners', 'Passport-size photographs', 'Address proof of partners', 'Registered office proof and owner NOC']
  },
  {
    id: 'opc', cat: 'Company', name: 'One Person Company (OPC)', timeline: '7-10 days (indicative)',
    summary: 'Run a company as a single owner with limited liability.',
    eligibility: ['One director who is also the sole member', 'A nominee must be named'],
    documents: ['PAN and Aadhaar of the director and nominee', 'Passport-size photograph', 'Address proof', 'Registered office proof and owner NOC']
  },
  {
    id: 'trademark', cat: 'IP', name: 'Trademark Filing', timeline: '5-7 days',
    summary: 'File an application to protect your brand name or logo.',
    eligibility: ['Individuals, companies, LLPs and startups can apply', 'Brand name or logo should be distinctive'],
    documents: ['Applicant PAN and Aadhaar or incorporation proof', 'Logo or brand name', 'Power of attorney (provided during filing)']
  },
  {
    id: 'itr', cat: 'Tax', name: 'Income Tax Return', timeline: '2 days',
    summary: 'Have your income tax return prepared and filed by a professional.',
    eligibility: ['Individuals, firms and companies earning taxable income', 'Also useful for claiming refunds'],
    documents: ['PAN', 'Aadhaar', 'Form 16 or income statements', 'Bank statements']
  }
]

export const FEATURES = [
  ['Track applications', 'Follow every order from placement to completion with a clear status timeline.'],
  ['Documents and KYC', 'Upload documents once, see verification progress and keep versions in one vault.'],
  ['Compliance calendar', 'See due dates for GST, ROC and tax filings and get reminders on your preferred channel.']
]

export const FAQS = [
  ['Is GST registration mandatory?', 'Yes, if your turnover is above the threshold (Rs.20L, or Rs.40L for goods) or you supply goods or services between states. Thresholds can vary by business type and state.'],
  ['What is the difference between government and professional charges?', 'Government charges are fees paid to the authority, and stamp duty depends on the state. Professional charges pay for the expert who prepares and files your application. GST registration filing is free; you pay only for assistance.'],
  ['How long does a registration take?', 'Timelines shown are indicative. The final duration depends on document readiness and processing at the relevant authority.'],
  ['Which documents do I need?', 'Each service lists its required documents. A professional reviews them after you submit, and you are told if anything is missing.'],
  ['Are the prices final?', 'No. Prices shown are indicative and can vary by state, applicant category, government fees and applicable taxes. A final fee summary is shown before you proceed.'],
  ['How do lawyers, CAs and firms join?', 'Choose Professional Registration, pick your category (individual lawyer, law firm, individual auditor / CA or audit firm), fill in the form and upload your certificate.']
]
