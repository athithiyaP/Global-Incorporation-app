// Centralised, configurable pricing. ALL VALUES ARE INDICATIVE PROPOSALS, not confirmed company prices.
// Starting prices reproduce the prototype catalogue (GST 2,949 / Pvt Ltd 12,029 / LLP 9,669 / Trademark 9,809 / ITR 1,179).
// OPC is not in the prototype: its figures are a placeholder proposal. Replace with approved pricing when supplied.
// kind: 'government' | 'stamp' (never taxed here) | 'professional' (taxable at GST_RATE).
export const GST_RATE = 0.18
export const EXPERT_CALL = 499
export const PRICING_DISCLAIMER =
  'Indicative prices, configurable and not yet confirmed. Final charges may vary by state, applicant category, government fees and applicable taxes.'

export const PRICING = {
  pvt: [
    { label: 'Platform fee', kind: 'professional', amount: 1999 },
    { label: 'Professional fee', kind: 'professional', amount: 6500 },
    { label: 'Government filing fees (MCA)', kind: 'government', amount: 1000 },
    { label: 'Stamp duty (varies by state)', kind: 'stamp', amount: 1000 }
  ],
  llp: [
    { label: 'Platform fee', kind: 'professional', amount: 999 },
    { label: 'Professional fee', kind: 'professional', amount: 5924 },
    { label: 'Government filing fees (MCA)', kind: 'government', amount: 500 },
    { label: 'Stamp duty (varies by state)', kind: 'stamp', amount: 1000 }
  ],
  opc: [
    { label: 'Platform fee', kind: 'professional', amount: 999 },
    { label: 'Professional fee', kind: 'professional', amount: 5500 },
    { label: 'Government filing fees (MCA)', kind: 'government', amount: 500 },
    { label: 'Stamp duty (varies by state)', kind: 'stamp', amount: 1000 }
  ],
  gst: [
    { label: 'Platform fee', kind: 'professional', amount: 999 },
    { label: 'Professional assistance fee', kind: 'professional', amount: 1500 },
    { label: 'Government fee (GST filing is free)', kind: 'government', amount: 0 }
  ],
  trademark: [
    { label: 'Platform fee', kind: 'professional', amount: 999 },
    { label: 'Professional fee', kind: 'professional', amount: 3500 },
    { label: 'Government filing fee (per class)', kind: 'government', amount: 4500 }
  ],
  itr: [
    { label: 'Platform fee', kind: 'professional', amount: 499 },
    { label: 'Professional fee', kind: 'professional', amount: 500 },
    { label: 'Government fee (none for return filing)', kind: 'government', amount: 0 }
  ]
}

export const inr = (n) => 'Rs.' + Math.round(n).toLocaleString('en-IN')

export function quote(id, withExpert = false) {
  const items = PRICING[id] || []
  const sum = (k) => items.filter((i) => i.kind === k).reduce((a, i) => a + i.amount, 0)
  const professional = sum('professional'), government = sum('government'), stamp = sum('stamp')
  const expert = withExpert ? EXPERT_CALL : 0
  const taxable = professional + expert
  const tax = Math.round(taxable * GST_RATE)
  return { items, professional, government, stamp, expert, taxable, tax, total: government + stamp + taxable + tax }
}
export const startingPrice = (id) => quote(id, false).total
