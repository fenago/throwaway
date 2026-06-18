// Central brand constants. Swap these placeholders for the real brand on launch.
export const BRAND = {
  name: 'Bridgepoint Capital',
  phoneDisplay: '(305) 555-0100',
  phoneHref: 'tel:+13055550100',
  tagline:
    'Working capital for South Florida operators — judged on deposits, funded in days, with the cost on the table.',
}

export const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Who Qualifies', href: '#who-qualifies' },
  { label: 'What It Costs', href: '#what-it-costs' },
  { label: 'FAQ', href: '#faq' },
]

// Illustrative estimator math — replace FACTOR/TERM with real underwriting on launch.
export const estimateAdvance = (monthlyRevenue, monthsInBusiness) => {
  const FACTOR = 1.3 // sample factor rate
  const TERM_WEEKS = 43 // ~10 months
  const low = monthlyRevenue * 0.5
  const high = monthlyRevenue * 1.0
  return {
    advanceLow: low,
    advanceHigh: high,
    paybackLow: low * FACTOR,
    paybackHigh: high * FACTOR,
    weeklyLow: (low * FACTOR) / TERM_WEEKS,
    weeklyHigh: (high * FACTOR) / TERM_WEEKS,
    factor: FACTOR,
    termWeeks: TERM_WEEKS,
    meetsMinTenure: monthsInBusiness >= 3,
  }
}

export const fmtCurrency = (n, decimals = 0) =>
  n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
