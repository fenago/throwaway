import Reveal from './shared/Reveal'
import { Lock, Shield, Handshake, MapPin, Check } from './shared/Icons'

const yourInfo = [
  { icon: Lock, text: 'Bank-level encryption on every uploaded document.' },
  { icon: Shield, text: 'We never sell your data.' },
  { icon: Check, text: 'Soft check only to see if you qualify — no hit to your credit.' },
  { icon: Handshake, text: 'A real human, local to South Florida, on the phone.' },
]

// Honest trust chips only — styled as placeholders until verified.
const chips = ['SSL Secured', 'Encrypted Upload', 'Local Team', 'Plain-Cost Promise']

const industries = [
  'HVAC',
  'Landscaping',
  'Restaurants',
  'Contractors',
  'Retail',
  'Trades',
]

export default function Trust() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-content">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Your information stays yours */}
          <Reveal>
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">
              Your information stays yours.
            </h2>
            <ul className="mt-7 space-y-5">
              {yourInfo.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.text} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="pt-2 text-lg text-slate">{item.text}</span>
                  </li>
                )
              })}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {chips.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate/20 bg-mist px-3.5 py-1.5 text-sm font-medium text-slate"
                >
                  <Check className="h-3.5 w-3.5 text-teal" />
                  {c}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Built for South Florida */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-mist bg-mist/40 p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sunrise/15 text-sunrise">
                  <MapPin className="h-6 w-6" />
                </span>
                <h2 className="font-serif text-2xl text-ink sm:text-3xl">Built for South Florida.</h2>
              </div>

              <p className="mt-6 text-lg text-slate">
                We serve operators across <strong className="text-ink">Miami-Dade, Broward,</strong>{' '}
                and <strong className="text-ink">Palm Beach</strong> — in your language, on your
                ground.
              </p>

              <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate">
                Industries we fund
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {industries.map((ind) => (
                  <span
                    key={ind}
                    className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
