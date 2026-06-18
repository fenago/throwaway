import { useMemo, useState } from 'react'
import Reveal from './shared/Reveal'
import AnimatedNumber from './shared/AnimatedNumber'
import Button from './shared/Button'
import { Arrow, Warning } from './shared/Icons'
import { estimateAdvance, fmtCurrency } from '../lib/brand'

const urgencyLabels = ['This week', 'Within a month', 'Just exploring']

function Field({ label, value, children }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="text-sm font-semibold text-ink">{label}</label>
        <span className="tnum text-base font-bold text-royal">{value}</span>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  )
}

export default function FundingEstimator() {
  const [revenue, setRevenue] = useState(32000)
  const [months, setMonths] = useState(14)
  const [urgency, setUrgency] = useState(0)

  const r = useMemo(() => estimateAdvance(revenue, months), [revenue, months])

  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container-content">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sunrise">
            Funding estimator
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-[2.5rem]">
            See your range in real numbers.
          </h2>
          <p className="mt-4 text-lg text-slate">
            Move the sliders. No email, no credit pull, no commitment — just an honest preview.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-[940px]">
          <div className="grid overflow-hidden rounded-3xl shadow-card md:grid-cols-2">
            {/* Inputs */}
            <div className="space-y-8 bg-white p-7 sm:p-9">
              <Field label="Average monthly revenue" value={fmtCurrency(revenue)}>
                <input
                  type="range"
                  min={15000}
                  max={250000}
                  step={1000}
                  value={revenue}
                  onChange={(e) => setRevenue(Number(e.target.value))}
                  aria-label="Average monthly revenue"
                />
                <div className="mt-1 flex justify-between text-xs text-slate">
                  <span>$15K</span>
                  <span>$250K</span>
                </div>
              </Field>

              <Field label="Months in business" value={`${months} mo`}>
                <input
                  type="range"
                  min={1}
                  max={60}
                  step={1}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  aria-label="Months in business"
                />
                <div className="mt-1 flex justify-between text-xs text-slate">
                  <span>1</span>
                  <span>60</span>
                </div>
              </Field>

              <Field label="How soon do you need it?" value={urgencyLabels[urgency]}>
                <input
                  type="range"
                  min={0}
                  max={2}
                  step={1}
                  value={urgency}
                  onChange={(e) => setUrgency(Number(e.target.value))}
                  aria-label="Urgency"
                />
                <div className="mt-1 flex justify-between text-xs text-slate">
                  {urgencyLabels.map((u) => (
                    <span key={u}>{u}</span>
                  ))}
                </div>
              </Field>

              {!r.meetsMinTenure && (
                <div className="flex items-start gap-3 rounded-xl bg-warning/10 p-4 text-sm text-[#92600a]">
                  <Warning className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
                  <span>
                    Funding generally needs at least <strong>3 months</strong> in business. Here’s an
                    estimate anyway — reach out and we’ll talk it through.
                  </span>
                </div>
              )}
            </div>

            {/* Results */}
            <div className="flex flex-col justify-between bg-navy p-7 text-white sm:p-9">
              <div>
                <p className="text-sm font-medium uppercase tracking-wide text-white/60">
                  Estimated advance range
                </p>
                <p className="mt-2 font-serif text-4xl leading-none text-gold sm:text-[3.25rem]">
                  <AnimatedNumber value={r.advanceLow} format={(n) => fmtCurrency(n)} />
                  <span className="px-2 text-white/40">–</span>
                  <AnimatedNumber value={r.advanceHigh} format={(n) => fmtCurrency(n)} />
                </p>

                <div className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Illustrative total payback</span>
                    <span className="tnum font-semibold">
                      {fmtCurrency(r.paybackLow)} – {fmtCurrency(r.paybackHigh)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Sample factor rate</span>
                    <span className="tnum font-semibold">{r.factor.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60">Est. weekly remittance</span>
                    <span className="tnum font-semibold">
                      {fmtCurrency(r.weeklyLow)} – {fmtCurrency(r.weeklyHigh)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <Button href="#qualify" variant="primary" size="lg" className="w-full">
                  Get my real numbers
                  <Arrow className="h-5 w-5" />
                </Button>
                <p className="mt-4 text-xs leading-relaxed text-white/50">
                  Illustrative only. Not an offer of credit or funding. Actual amount, factor rate,
                  term, and remittance depend on your business and a full review of your bank
                  statements.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
