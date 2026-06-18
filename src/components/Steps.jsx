import Reveal from './shared/Reveal'
import { Check, Upload, Arrow } from './shared/Icons'

// Mini-visuals are small, self-contained SVG-ish JSX panels per step.
function QualifyVisual() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-lg bg-mist px-4 py-3">
        <span className="text-sm font-medium text-slate">Avg. monthly revenue</span>
        <span className="tnum font-semibold text-ink">$32,000</span>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-mist px-4 py-3">
        <span className="text-sm font-medium text-slate">Months in business</span>
        <span className="tnum font-semibold text-ink">14</span>
      </div>
      <div className="flex items-center justify-center gap-2 rounded-lg bg-success/10 px-4 py-3 font-semibold text-success">
        <Check className="h-5 w-5" /> Looks like a yes
      </div>
    </div>
  )
}

function StatementsVisual() {
  return (
    <div className="space-y-2.5">
      {['March statement', 'April statement', 'May statement'].map((m) => (
        <div key={m} className="flex items-center justify-between rounded-lg border border-mist bg-white px-4 py-3">
          <span className="flex items-center gap-2 text-sm font-medium text-ink">
            <Upload className="h-4 w-4 text-royal" /> {m}
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success/15 text-success">
            <Check className="h-4 w-4" />
          </span>
        </div>
      ))}
    </div>
  )
}

function OfferVisual() {
  return (
    <div className="space-y-3">
      {[
        ['Advance amount', '$22,000'],
        ['Total payback', '$28,600'],
        ['Weekly remittance', '$665'],
      ].map(([k, v], i) => (
        <div key={k} className="flex items-center justify-between rounded-lg bg-mist px-4 py-3">
          <span className="text-sm font-medium text-slate">{k}</span>
          <span className={`tnum font-bold ${i === 0 ? 'text-royal' : 'text-ink'}`}>{v}</span>
        </div>
      ))}
      <div className="h-2 overflow-hidden rounded-full bg-mist">
        <div className="h-full w-2/3 rounded-full bg-dawn" />
      </div>
    </div>
  )
}

function FundedVisual() {
  return (
    <div className="flex items-center justify-center gap-4">
      <div className="rounded-xl bg-navy px-5 py-4 text-center">
        <p className="tnum text-3xl font-bold text-gold">24</p>
        <p className="text-xs font-medium text-white/70">hours</p>
      </div>
      <Arrow className="h-6 w-6 text-sunrise" />
      <div className="flex items-center gap-2 rounded-xl bg-success/10 px-5 py-4 font-semibold text-success">
        <Check className="h-6 w-6" /> Payroll covered
      </div>
    </div>
  )
}

const steps = [
  {
    n: '01',
    title: 'See if you qualify in minutes',
    body: 'Three quick questions — that’s it. $15K+/mo for three months and you’re likely a yes. No long form, no hard pull, no commitment. Nobody reads you your failures off a screen.',
    metric: '$15K+/mo · 3 months · soft check',
    Visual: QualifyVisual,
  },
  {
    n: '02',
    title: 'Send three months of statements',
    body: 'Snap them with your phone from wherever you are — even a parking lot. We read your deposits, not your write-offs. No tax returns, no folder of paperwork, no six-week wait.',
    metric: 'Upload from your phone',
    Visual: StatementsVisual,
  },
  {
    n: '03',
    title: 'Get a plain-English offer',
    body: 'Advance amount, total payback, and your daily or weekly remittance — shown in real numbers, side by side. No factor-rate riddles. The cost is on the table before you decide anything.',
    metric: 'Total cost shown up front',
    Visual: OfferVisual,
  },
  {
    n: '04',
    title: 'Funded in as little as 24 hours',
    body: 'Say yes and the money can hit your account the same or next day. Make payroll. Front the materials. Land the job. Your crew never has to know it was ever tight.',
    metric: 'As fast as 24 hours',
    Visual: FundedVisual,
  },
]

export default function Steps() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="container-content">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sunrise">
            How it works
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-[2.5rem]">
            From short on Friday to funded — in four steps.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-20 sm:space-y-24">
          {steps.map((s, i) => {
            const { Visual } = s
            const flip = i % 2 === 1
            return (
              <Reveal key={s.n}>
                <div className="grid items-center gap-10 md:grid-cols-2">
                  {/* Text */}
                  <div className={flip ? 'md:order-2' : ''}>
                    <span className="font-serif text-5xl text-mist" aria-hidden="true">
                      {s.n}
                    </span>
                    <h3 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">{s.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-slate">{s.body}</p>
                    <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal/10 px-4 py-2 text-sm font-semibold text-teal">
                      <Check className="h-4 w-4" />
                      {s.metric}
                    </p>
                  </div>

                  {/* Mini-visual */}
                  <div className={flip ? 'md:order-1' : ''}>
                    <div className="rounded-2xl border border-mist bg-mist/40 p-6 shadow-card">
                      <Visual />
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
