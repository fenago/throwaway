import { useState } from 'react'
import Reveal from './shared/Reveal'

const faqs = [
  {
    q: 'How fast can I really get funded?',
    a: 'Once we have your three months of bank statements and you accept an offer, funds can hit your account in as little as 24 hours — often the same or next business day.',
  },
  {
    q: 'Do I need good credit?',
    a: 'We qualify you with a soft check that doesn’t impact your personal credit. We care far more about your deposits — the real revenue moving through your business — than a credit score that dipped.',
  },
  {
    q: 'Why no tax returns?',
    a: 'Because your tax returns are built to show as little net income as possible — that’s what your accountant is for. Your bank statements show what the business is actually doing. We fund on reality, not on paperwork.',
  },
  {
    q: 'What do I need to apply?',
    a: 'A business doing $15,000+/month in revenue for at least three months, and your last three months of bank statements. You can snap and upload them right from your phone.',
  },
  {
    q: 'Is there any obligation to take the offer?',
    a: 'None. Seeing if you qualify and getting an offer costs you nothing and commits you to nothing. You see the full cost up front and decide from there.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We’re focused on South Florida operators — Miami-Dade, Broward, and Palm Beach counties — across trades, restaurants, retail, and service businesses.',
  },
]

function Item({ faq, open, onToggle, id }) {
  return (
    <div className="border-b border-mist">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`faq-panel-${id}`}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-lg font-semibold text-ink">{faq.q}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-ink transition-transform duration-300 ${
            open ? 'rotate-45' : ''
          }`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div
        id={`faq-panel-${id}`}
        className={`grid transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          open ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-base leading-relaxed text-slate">{faq.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="container-content">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sunrise">
            Straight answers
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-[2.5rem]">
            Questions, answered plainly.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-[820px]">
          <div className="rounded-2xl border border-mist bg-white px-6 shadow-card sm:px-8">
            {faqs.map((faq, i) => (
              <Item
                key={faq.q}
                id={i}
                faq={faq}
                open={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
