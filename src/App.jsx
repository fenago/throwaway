import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Pain from './components/Pain'
import Solution from './components/Solution'
import Steps from './components/Steps'
import FundingEstimator from './components/FundingEstimator'
import Testimonials from './components/Testimonials'
import CostTransparency from './components/CostTransparency'
import Trust from './components/Trust'
import Qualify from './components/Qualify'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import MobileCTABar from './components/MobileCTABar'

export default function App() {
  return (
    <>
      <a
        href="#qualify"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy"
      >
        Skip to qualification form
      </a>
      <Navbar />
      <main>
        {/* Night → dawn → daylight narrative arc */}
        <Hero />
        <Pain />
        <Solution />
        <Steps />
        <FundingEstimator />
        <Testimonials />
        <CostTransparency />
        <Trust />
        <Qualify />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTABar />
    </>
  )
}
