import Reveal from './shared/Reveal'
import Button from './shared/Button'
import { Arrow, Phone } from './shared/Icons'
import { BRAND } from '../lib/brand'

const chips = ['Funds in as little as 24 hrs', 'Soft check only', 'No tax returns', 'Local team']

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-dawn py-24 sm:py-32">
      {/* warm morning wash for text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/30 via-transparent to-navy/20" />

      <div className="container-content relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl leading-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            Get your Friday back.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90 drop-shadow-sm sm:text-xl">
            See if you qualify in minutes. No obligation, no hard credit pull — just a straight
            answer from people who treat you like the business owner you are.
          </p>

          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href="#qualify" variant="navy" size="lg">
              See If You Qualify
              <Arrow className="h-5 w-5" />
            </Button>
            <Button href={BRAND.phoneHref} variant="ghostDark" size="lg">
              <Phone className="h-5 w-5" />
              Call {BRAND.phoneDisplay}
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium text-white/85">
            {chips.map((c, i) => (
              <span key={c} className="flex items-center gap-3">
                {i > 0 && <span className="text-white/40">·</span>}
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
