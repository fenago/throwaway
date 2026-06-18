import { useEffect, useState } from 'react'
import { BRAND, NAV_LINKS } from '../lib/brand'
import { BridgeMark, Phone, X, Arrow } from './shared/Icons'
import Button from './shared/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] transition-all duration-300 ${
        scrolled
          ? 'bg-navy/[0.96] shadow-lg backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-content items-center justify-between px-6 transition-all duration-300 sm:px-8 ${
          scrolled ? 'h-16' : 'h-[72px]'
        }`}
        aria-label="Primary"
      >
        {/* Logo */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white"
          aria-label={`${BRAND.name} — back to top`}
        >
          <BridgeMark className="h-9 w-9" />
          <span className="text-lg font-bold tracking-tight">
            Bridgepoint<span className="text-gold"> Capital</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-sm font-medium text-white/85 transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={BRAND.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-white/90 transition-colors hover:text-gold"
          >
            <Phone className="h-4 w-4" />
            {BRAND.phoneDisplay}
          </a>
          <Button href="#qualify" variant="primary" size="md" className="!min-h-[44px] !px-5 !py-2.5 text-sm">
            See If You Qualify
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 top-0 z-[999] lg:hidden ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-navy px-6 pb-8 pt-24 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-4 text-lg font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                  <Arrow className="h-5 w-5 text-gold" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto space-y-4">
            <a
              href={BRAND.phoneHref}
              className="flex items-center justify-center gap-2 text-base font-semibold text-white"
            >
              <Phone className="h-5 w-5 text-gold" />
              {BRAND.phoneDisplay}
            </a>
            {/* Persistent, thumb-reachable CTA */}
            <Button
              href="#qualify"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              See If You Qualify
              <Arrow className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
