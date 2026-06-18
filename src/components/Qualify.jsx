import { useState } from 'react'
import Reveal from './shared/Reveal'
import Button from './shared/Button'
import { Check, Arrow, Phone } from './shared/Icons'
import { BRAND } from '../lib/brand'

const revenueOptions = [
  'Under $15,000',
  '$15,000 – $30,000',
  '$30,000 – $75,000',
  '$75,000 – $150,000',
  '$150,000+',
]
const tenureOptions = ['Under 3 months', '3 – 6 months', '6 – 12 months', '1 – 3 years', '3+ years']
const industryOptions = [
  'HVAC / Refrigeration',
  'Landscaping',
  'Restaurant / Food',
  'Contractor / Construction',
  'Retail',
  'Trucking / Logistics',
  'Other trade or service',
]

const inputBase =
  'w-full rounded-lg border border-slate/25 bg-white px-4 py-3 text-base text-ink transition-all duration-200 placeholder:text-slate/60 focus:border-royal focus:ring-4 focus:ring-royal/15 focus:outline-none'

export default function Qualify() {
  const [form, setForm] = useState({
    business: '',
    owner: '',
    phone: '',
    email: '',
    revenue: '',
    tenure: '',
    industry: '',
    consent: false,
  })
  const [status, setStatus] = useState('idle') // idle | loading | done
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!form.business.trim()) er.business = 'Business name is required.'
    if (!form.owner.trim()) er.owner = 'Your name is required.'
    if (!/^[\d\s().+-]{7,}$/.test(form.phone)) er.phone = 'Enter a valid phone number.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      er.email = 'Enter a valid email.'
    if (!form.revenue) er.revenue = 'Select your monthly revenue.'
    if (!form.consent) er.consent = 'Please agree to continue.'
    return er
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) return
    setStatus('loading')
    // Front-end only: simulate the calm "offer generation" moment, then confirm.
    // On a real build, route this lead to the CRM (e.g. GoHighLevel) over a secure channel.
    setTimeout(() => setStatus('done'), 1600)
  }

  const likelyYes = form.revenue && form.revenue !== 'Under $15,000' && form.tenure !== 'Under 3 months'

  return (
    <section id="qualify" className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-sunrise/15 blur-[120px]" />
        <div className="absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-teal/15 blur-[120px]" />
      </div>

      <div className="container-content relative grid items-center gap-12 lg:grid-cols-[44fr_56fr]">
        {/* Copy */}
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            See if you qualify
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-[2.75rem]">
            A straight answer in minutes.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            No obligation. No hard credit pull. Just tell us about the business and we’ll tell you
            where you stand — like the operator you are, not a risk to be screened.
          </p>
          <ul className="mt-8 space-y-3">
            {['Soft check only', 'No tax returns', 'Funds in as little as 24 hours', 'Local South Florida team'].map(
              (t) => (
                <li key={t} className="flex items-center gap-3 text-white/85">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal/20 text-teal">
                    <Check className="h-4 w-4" />
                  </span>
                  {t}
                </li>
              ),
            )}
          </ul>
          <a
            href={BRAND.phoneHref}
            className="mt-8 inline-flex items-center gap-2 text-lg font-semibold text-white transition-colors hover:text-gold"
          >
            <Phone className="h-5 w-5 text-gold" />
            Prefer to talk? {BRAND.phoneDisplay}
          </a>
        </Reveal>

        {/* Form / success */}
        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            {status === 'done' ? (
              <div className="flex flex-col items-center py-10 text-center">
                {/* the "knot loosening" — restrained gold→teal pulse + checkmark */}
                <div className="relative flex h-20 w-20 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-teal/30 animate-pulse-ring" />
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold to-teal text-white">
                    <Check className="h-10 w-10" />
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-3xl text-ink">
                  {likelyYes ? 'Looks like a yes.' : 'Thanks — let’s talk.'}
                </h3>
                <p className="mt-3 max-w-sm text-slate">
                  {likelyYes
                    ? 'Based on what you told us, you’re a strong fit. A real person from our South Florida team will reach out shortly with your next step.'
                    : 'We’d like to learn more about your business. A member of our team will reach out shortly to talk it through.'}
                </p>
                <a
                  href={BRAND.phoneHref}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-royal hover:text-sunrise"
                >
                  <Phone className="h-5 w-5" />
                  Or call us now: {BRAND.phoneDisplay}
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <h3 className="text-xl font-semibold text-ink">Tell us about the business</h3>
                <p className="mt-1 text-sm text-slate">Takes about 60 seconds.</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Group label="Business name" error={errors.business} className="sm:col-span-2">
                    <input
                      className={inputBase}
                      value={form.business}
                      onChange={set('business')}
                      placeholder="Alvarez Cooling & Refrigeration"
                      autoComplete="organization"
                    />
                  </Group>

                  <Group label="Your name" error={errors.owner}>
                    <input
                      className={inputBase}
                      value={form.owner}
                      onChange={set('owner')}
                      placeholder="Hector Alvarez"
                      autoComplete="name"
                    />
                  </Group>

                  <Group label="Mobile phone" error={errors.phone}>
                    <input
                      className={inputBase}
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      placeholder="(305) 555-0100"
                      autoComplete="tel"
                    />
                  </Group>

                  <Group label="Business email" error={errors.email} className="sm:col-span-2" optional>
                    <input
                      className={inputBase}
                      type="email"
                      inputMode="email"
                      value={form.email}
                      onChange={set('email')}
                      placeholder="you@yourbusiness.com"
                      autoComplete="email"
                    />
                  </Group>

                  <Group label="Avg. monthly revenue" error={errors.revenue}>
                    <select className={inputBase} value={form.revenue} onChange={set('revenue')}>
                      <option value="">Select…</option>
                      {revenueOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Group>

                  <Group label="Time in business">
                    <select className={inputBase} value={form.tenure} onChange={set('tenure')}>
                      <option value="">Select…</option>
                      {tenureOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Group>

                  <Group label="Industry" className="sm:col-span-2">
                    <select className={inputBase} value={form.industry} onChange={set('industry')}>
                      <option value="">Select…</option>
                      {industryOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </Group>
                </div>

                <label className="mt-5 flex items-start gap-3 text-sm text-slate">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={set('consent')}
                    className="mt-1 h-5 w-5 shrink-0 rounded border-slate/40 text-sunrise focus:ring-royal"
                  />
                  <span>
                    I agree to be contacted about funding and have read the{' '}
                    <a href="#footer" className="font-medium text-royal underline">
                      privacy policy & disclosures
                    </a>
                    . This is a soft check only — no impact to my personal credit.
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-1 text-sm text-error">{errors.consent}</p>
                )}

                <Button
                  as="button"
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="mt-6 w-full"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <span className="flex items-center gap-3">
                      {/* calm shimmer, never a frantic spinner */}
                      <span className="h-5 w-5 overflow-hidden rounded-full">
                        <span className="block h-full w-full rounded-full shimmer bg-white/30" />
                      </span>
                      Checking…
                    </span>
                  ) : (
                    <>
                      See If You Qualify
                      <Arrow className="h-5 w-5" />
                    </>
                  )}
                </Button>
                <p className="mt-3 text-center text-xs text-slate">
                  No obligation • Soft check only • Your statements stay encrypted
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Group({ label, error, children, className = '', optional }) {
  return (
    <div className={className}>
      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-ink">
        {label}
        {optional && <span className="text-xs font-normal text-slate">(optional)</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  )
}
