import { motion, useReducedMotion } from 'framer-motion'
import Button from './shared/Button'
import { Arrow, Check } from './shared/Icons'
import DawnBridge from './DawnBridge'

const trustChips = ['No obligation', 'Soft check only', '3 months of statements']

export default function Hero() {
  const reduce = useReducedMotion()

  const fade = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
        }

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy pb-20 pt-28 lg:pt-32"
    >
      {/* Layered radial glows over Midnight Navy */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-royal/25 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-[460px] w-[460px] rounded-full bg-sunrise/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-teal/15 blur-[120px]" />
      </div>

      <div className="container-content relative z-10 grid items-center gap-14 lg:grid-cols-[56fr_44fr]">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.span
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-4 py-1.5 text-sm font-medium text-teal"
          >
            <span className="h-2 w-2 rounded-full bg-teal" />
            South Florida • $15K+/mo revenue
          </motion.span>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 font-serif text-[2.5rem] leading-[1.08] text-white sm:text-5xl lg:text-[3.75rem]"
          >
            Funded by Friday.
            <br />
            <span className="text-dawn">Not "maybe" in six weeks.</span>
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75 lg:mx-0"
          >
            We judge your business on your <strong className="text-white">deposits</strong>,
            not your tax returns. Send three months of statements from your phone, get a
            plain-English offer, and see funds in as little as 24 hours. No begging. No runaround.
          </motion.p>

          {/* Trust chips */}
          <motion.div
            {...fade(0.24)}
            className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 lg:justify-start"
          >
            {trustChips.map((c) => (
              <span key={c} className="flex items-center gap-1.5 text-sm font-medium text-white/70">
                <Check className="h-4 w-4 text-teal" />
                {c}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            {...fade(0.32)}
            className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
          >
            <Button href="#qualify" variant="primary" size="lg">
              See If You Qualify
              <Arrow className="h-5 w-5" />
            </Button>
            <Button href="#how-it-works" variant="ghostDark" size="lg">
              How It Works
            </Button>
          </motion.div>

          <motion.p {...fade(0.4)} className="mt-4 text-sm text-white/55">
            No obligation • Soft check • Funds in as little as 24 hours
          </motion.p>
        </div>

        {/* Visual */}
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 0.96 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] },
              })}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <DawnBridge className="w-full rounded-3xl shadow-2xl ring-1 ring-white/10" />

          {/* Floating transformation card */}
          <motion.div
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.7, delay: 0.6 },
                })}
            className="absolute -bottom-6 left-1/2 w-[88%] max-w-sm -translate-x-1/2 rounded-2xl border border-white/15 bg-white/95 p-4 shadow-2xl backdrop-blur sm:left-4 sm:-bottom-8 sm:translate-x-0"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate">
                  Friday payroll gap
                </p>
                <p className="tnum text-2xl font-bold text-error">−$6,000</p>
              </div>
              <Arrow className="h-6 w-6 shrink-0 text-sunrise" />
              <div className="text-right">
                <p className="text-xs font-medium uppercase tracking-wide text-slate">
                  With Bridgepoint
                </p>
                <p className="flex items-center justify-end gap-1 text-2xl font-bold text-success">
                  Funded <Check className="h-5 w-5" />
                </p>
              </div>
            </div>
            <p className="mt-3 border-t border-mist pt-3 text-xs text-slate">
              Statements sent Thursday. Funded before Friday.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
