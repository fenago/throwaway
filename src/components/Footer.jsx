import { BRAND } from '../lib/brand'
import { BridgeMark, Phone } from './shared/Icons'

const columns = [
  {
    title: 'Funding',
    links: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Who Qualifies', href: '#who-qualifies' },
      { label: 'What It Costs', href: '#what-it-costs' },
      { label: 'Apply', href: '#qualify' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Contact', href: '#' },
      { label: BRAND.phoneDisplay, href: BRAND.phoneHref },
      { label: 'Careers', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Disclosures', href: '#' },
      { label: 'Do Not Sell My Info', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer id="footer" className="bg-navy text-white/70">
      <div className="container-content pb-9 pt-[70px]">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 text-white">
              <BridgeMark className="h-9 w-9" />
              <span className="text-lg font-bold tracking-tight">
                Bridgepoint<span className="text-gold"> Capital</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">{BRAND.tagline}</p>
            <a
              href={BRAND.phoneHref}
              className="mt-5 inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-gold"
            >
              <Phone className="h-4 w-4 text-gold" />
              {BRAND.phoneDisplay}
            </a>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="transition-colors hover:text-gold">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Compliance disclaimer — DRAFT, must be reviewed by counsel before launch. */}
        <div className="mt-12 rounded-xl border border-white/10 bg-white/[0.03] p-6 text-xs leading-relaxed text-white/55">
          <p className="mb-2 font-semibold text-white/70">Important disclosures</p>
          <p>
            {BRAND.name} arranges merchant cash advances — the purchase of a business’s future
            receivables at a discount. A merchant cash advance is <strong>not</strong> a loan, line
            of credit, or security, and nothing on this page is an offer or solicitation of a loan.
            All figures shown (advance amounts, factor rates, terms, remittances, and timelines) are
            illustrative examples only and are <strong>not</strong> an offer, approval, or commitment
            to fund. Actual terms vary, require a full review of your bank statements, and are
            subject to approval. Funding timelines are estimates and not guaranteed. Products are
            available to qualifying businesses only and are not consumer financial products. “Soft
            check” means there is no impact to your personal credit. This is draft language pending
            review by legal counsel.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Serving Miami-Dade · Broward · Palm Beach</p>
        </div>
      </div>
    </footer>
  )
}
