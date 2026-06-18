import Reveal from './shared/Reveal'

const costRows = [
  ['You receive (advance)', '$20,000'],
  ['Factor rate (sample)', '1.30'],
  ['Total you repay', '$26,000'],
  ['Estimated term', '~10 months'],
  ['Remittance', '$650 / week'],
]

const pricingFaqs = [
  {
    q: 'Is this a loan?',
    a: 'No. A merchant cash advance is not a loan — it’s the purchase of a set amount of your future revenue at a discount. There’s no APR and no interest in the traditional sense.',
  },
  {
    q: 'What does the factor rate mean?',
    a: 'The factor rate is a simple multiplier. A 1.30 factor on a $20,000 advance means you repay $26,000 total — and that total never changes. Multiply the advance by the factor and you have your full cost.',
  },
  {
    q: 'Are there hidden fees?',
    a: 'No. The total you repay is the total you repay. There’s no balloon, no surprise line at the end. Remittance is tied to your revenue and moves with the business.',
  },
  {
    q: 'What if I already have an advance?',
    a: 'That’s common, and it doesn’t automatically disqualify you. Tell us about it up front — we’ll look at your deposits and be straight with you about what’s possible.',
  },
]

export default function CostTransparency() {
  return (
    <section id="what-it-costs" className="bg-mist py-20 sm:py-28">
      <div className="container-content">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sunrise">
            No traps. No riddles.
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-[2.5rem]">
            What it actually costs.
          </h2>
          <p className="mt-5 text-lg text-slate">
            A merchant cash advance is <strong className="text-ink">not a loan</strong> — it’s the
            purchase of a set amount of your future revenue at a discount. Here’s a worked example,
            in plain numbers.
          </p>
        </Reveal>

        {/* Sample-cost card */}
        <Reveal delay={0.1} className="mx-auto mt-12 max-w-[820px]">
          <div className="overflow-hidden rounded-2xl border border-slate/15 bg-white shadow-card">
            <div className="flex items-center justify-between bg-navy px-6 py-4 sm:px-8">
              <h3 className="text-lg font-semibold text-white">Sample cost</h3>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70">
                Illustrative example
              </span>
            </div>
            <dl>
              {costRows.map(([label, value], i) => {
                const isTotal = label === 'Total you repay'
                return (
                  <div
                    key={label}
                    className={`flex items-center justify-between px-6 py-4 sm:px-8 ${
                      i !== costRows.length - 1 ? 'border-b border-mist' : ''
                    } ${isTotal ? 'bg-royal/5' : ''}`}
                  >
                    <dt className={`text-base ${isTotal ? 'font-semibold text-ink' : 'text-slate'}`}>
                      {label}
                    </dt>
                    <dd
                      className={`tnum text-lg font-bold ${
                        isTotal ? 'text-royal' : 'text-ink'
                      }`}
                    >
                      {value}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>

          <p className="mt-5 rounded-xl bg-success/10 px-5 py-4 text-center text-sm font-medium text-[#15803d]">
            No hidden fees — the total you repay is the total you repay. Remittance is tied to your
            revenue and moves with the business.
          </p>
        </Reveal>

        {/* Pricing FAQ */}
        <Reveal delay={0.15} className="mx-auto mt-14 max-w-[820px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {pricingFaqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate/15 bg-white p-6">
                <h4 className="text-base font-semibold text-ink">{f.q}</h4>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{f.a}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <p className="mx-auto mt-8 max-w-[820px] text-center text-xs text-slate">
          All figures shown are illustrative examples only and not an offer of credit or funding.
          Final terms are subject to a full review of your bank statements and approval.
        </p>
      </div>
    </section>
  )
}
