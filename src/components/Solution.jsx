import Reveal from './shared/Reveal'
import { Check, X, Arrow } from './shared/Icons'

const bankWay = [
  '4–6 weeks of waiting',
  'Tax returns that "don’t show enough"',
  'A hard credit pull',
  'A "no" after all of it',
]

const ourWay = [
  'Qualify in minutes',
  '3 months of bank statements',
  'Soft check on your deposits',
  'Funds in as little as 24 hours',
]

export default function Solution() {
  return (
    <section
      id="who-qualifies"
      className="relative py-20 sm:py-28"
      style={{
        background: 'linear-gradient(180deg, #102449 0%, #1f3a6b 38%, #d98a4e 78%, #FBF3EA 100%)',
      }}
    >
      <div className="container-content relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            The dawn breaks
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-[2.5rem]">
            Funding built for the operator, not the bank’s checklist.
          </h2>
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl space-y-5 text-center text-lg leading-relaxed text-white/85">
          <Reveal delay={0.05}>
            <p>
              We’re not a bank, and we don’t pretend to be one. No script. No purgatory.
              Just a real person who talks to you like a business owner.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              We turn the revenue you’ve <strong className="text-white">already earned</strong> into
              cash now — judged on your deposits, not your write-offs.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-white">Days, not weeks. Sent from your phone, in the field.</p>
          </Reveal>
        </div>

        {/* Before / After compare */}
        <Reveal delay={0.1} className="mx-auto mt-14 max-w-4xl">
          <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            {/* Bank's way */}
            <div className="rounded-2xl border border-error/30 bg-white/95 p-7 shadow-card">
              <h3 className="text-lg font-semibold text-ink">The bank’s way</h3>
              <ul className="mt-5 space-y-3.5">
                {bankWay.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-error/10 text-error">
                      <X className="h-4 w-4" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Arrow */}
            <div className="flex items-center justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sunrise text-white shadow-brand md:rotate-0">
                <Arrow className="h-6 w-6" />
              </div>
            </div>

            {/* Bridgepoint way */}
            <div className="rounded-2xl border border-success/40 bg-white p-7 shadow-card ring-2 ring-success/20">
              <h3 className="text-lg font-semibold text-ink">The Bridgepoint way</h3>
              <ul className="mt-5 space-y-3.5">
                {ourWay.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* UVP callout */}
        <Reveal delay={0.15} className="mx-auto mt-10 max-w-3xl">
          <div className="rounded-2xl bg-navy p-7 text-center shadow-xl sm:p-9">
            <p className="text-xl font-medium leading-relaxed text-white sm:text-2xl">
              We look at your <span className="text-dawn font-semibold">deposits</span>, not your{' '}
              <span className="text-white/60 line-through decoration-error/70">tax returns</span>.
              <br className="hidden sm:block" /> If the business is working, you qualify.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
