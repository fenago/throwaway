import { useEffect, useState } from 'react'
import { BRAND } from '../lib/brand'
import { Phone, Arrow } from './shared/Icons'

// Persistent, thumb-reachable conversion bar on mobile — appears after the hero.
export default function MobileCTABar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[900] flex gap-2 border-t border-white/10 bg-navy/95 p-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a
        href={BRAND.phoneHref}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 text-white"
        aria-label={`Call ${BRAND.phoneDisplay}`}
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href="#qualify"
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-sunrise font-semibold text-white shadow-brand active:scale-[0.985]"
      >
        See If You Qualify
        <Arrow className="h-5 w-5" />
      </a>
    </div>
  )
}
