# Bridgepoint Capital — Landing Page

Front-end-only React landing page for **Bridgepoint Capital**, a merchant cash advance (MCA)
offer for South Florida businesses doing $15K+/month. Built from the brand & product dossier
for the Problem-Aware avatar "Hector Alvarez."

> "Bridgepoint Capital" is a working brand name. Swap in your real brand (e.g. MFunding.com)
> via global find-and-replace — most copy/contact details live in `src/lib/brand.js`.

## Stack

- **React 18** + **Vite**
- **Tailwind CSS** (brand tokens in `tailwind.config.js`)
- **Framer Motion** (scroll reveals, hero motion) — honors `prefers-reduced-motion`

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## The "night → dawn" narrative

The page is a structural translation of the avatar's emotional arc, taken from the diary:

| Section | Mood | Background |
| --- | --- | --- |
| Hero | 11:48 PM dread | Midnight navy |
| Pain | Still night | Darker navy |
| Solution | Dawn breaking | Navy → cream gradient |
| Steps / Estimator | Full daylight | White / mist |
| Final CTA | Full dawn | Signature brand gradient |

## Structure

```
src/
  App.jsx                 # section composition (the narrative order)
  lib/brand.js            # brand constants + estimator math (swap on launch)
  components/
    Navbar, Hero, Pain, Solution, Steps, FundingEstimator,
    Testimonials, CostTransparency, Trust, Qualify, FAQ,
    FinalCTA, Footer, MobileCTABar, DawnBridge
    shared/               # Button, Reveal, Icons, AnimatedNumber
```

## Before launch (compliance gate)

This is a front-end mockup. Before going live:

- Have the footer disclaimer, "soft check" language, and all cost examples **reviewed by counsel**.
- Replace placeholder **testimonials** with real, consented ones (or remove the section).
- Remove any trust chip/badge the business does not actually hold.
- Wire the qualification form (`Qualify.jsx`) to your CRM over a **secure, encrypted** channel —
  it currently only simulates submission client-side. Never transmit bank statements over
  insecure channels or URL params.
- Replace the placeholder phone number and legal entity name.
- All estimator/cost figures are **illustrative only** — tune with real underwriting.
