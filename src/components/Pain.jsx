import Reveal from './shared/Reveal'
import { Clock, Runaround, Warning } from './shared/Icons'

const pains = [
  {
    icon: Clock,
    title: 'The Slow Money',
    body: 'Your receivables are stuck in net-60 limbo. The money is yours — you earned it — but you can’t touch it when payroll is Friday.',
    support: 'The job pays when it pays. Friday doesn’t wait.',
  },
  {
    icon: Runaround,
    title: 'The Runaround',
    body: 'Six weeks of paperwork, tax returns, a hard credit pull — then a "no" from someone younger than your apprentice.',
    support: 'Banks can take 6+ weeks to decide — then still pass.',
  },
  {
    icon: Warning,
    title: 'The Squeeze',
    body: 'The supply house won’t release materials until the balance is paid. So the money you need to make money is the money you don’t have.',
    support: 'Drowning ten feet from the dock.',
  },
]

export default function Pain() {
  return (
    <section className="relative bg-navy-deep py-20 sm:py-28">
      {/* still night — subtle top glow only */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy to-transparent" />

      <div className="container-content relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sunrise">
            11:48 PM at the kitchen table
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-[2.5rem]">
            Still waiting on a bank that was never built for you?
          </h2>
          <p className="mt-5 text-lg text-white/65">
            You built something real — jobs, trucks, families fed. And then your own bank
            treated you like a stranger. Here’s the loop you’re stuck in.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pains.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal key={p.title} delay={i * 0.1}>
                <article className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors hover:border-amber/40">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber/15 text-amber">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/65">{p.body}</p>
                  <p className="mt-5 border-t border-white/10 pt-4 text-[0.95rem] font-medium text-gold">
                    {p.support}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
