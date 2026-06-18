import Reveal from './shared/Reveal'
import { Star } from './shared/Icons'

// NOTE: Placeholder testimonials. Must be replaced with real, consented quotes before launch.
const testimonials = [
  {
    quote:
      'The bank had me waiting six weeks for a no. These guys looked at my deposits and had me funded before payroll. My crew never knew it was tight.',
    name: 'R. Delgado',
    trade: 'HVAC',
    city: 'Hialeah, FL',
  },
  {
    quote:
      'I needed to front materials for a five-figure job I couldn’t afford to lose. Sent my statements from the truck, had the cash the next morning.',
    name: 'M. Santos',
    trade: 'Landscaping',
    city: 'Hollywood, FL',
  },
  {
    quote:
      'What sold me was they showed the full cost up front. No riddles, no surprises. I knew exactly what I was paying and exactly what it saved me.',
    name: 'C. Okafor',
    trade: 'General Contractor',
    city: 'West Palm Beach, FL',
  },
]

const stats = [
  { value: '24 hrs', label: 'Typical time to funding' },
  { value: '$15K+', label: 'Minimum monthly revenue' },
  { value: '3 months', label: 'Of statements — no tax returns' },
  { value: 'Soft check', label: 'To see if you qualify' },
]

export default function Testimonials() {
  return (
    <section className="bg-navy py-20 sm:py-28">
      <div className="container-content">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            From operators like you
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-[2.5rem]">
            They handled it. Their crews never knew.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-white/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <span className="font-semibold text-white">{t.name}</span>
                  <span className="block text-sm text-white/55">
                    {t.trade} · {t.city}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Stats bar — verifiable/honest values only */}
        <Reveal delay={0.1} className="mt-12">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-navy px-6 py-7 text-center">
                <p className="font-serif text-3xl text-dawn">{s.value}</p>
                <p className="mt-1 text-sm text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
