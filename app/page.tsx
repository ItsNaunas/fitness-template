import Hero from "@/components/sections/hero"
import AboutApproach from "@/components/sections/about-approach"
import HowItWorks from "@/components/sections/how-it-works"
import SocialProof from "@/components/sections/social-proof"
import DeepValue from "@/components/sections/deep-value"
import Faq from "@/components/sections/faq"
import FinalCta from "@/components/sections/final-cta"

/**
 * Landing Page
 * 
 * This website is for a B2B YouTube inbound lead generation consultant.
 * Tone: confident, direct, authority-led.
 * Goal: booked strategy calls.
 * Avoid generic agency language.
 * Focus on results, process, and proof.
 * 
 * CRO-optimized single-page structure with fixed section order.
 * Each section (except final CTA) is followed by a CTA repeat.
 * 
 * Section order is mandatory and should not be changed without
 * testing impact on conversion rates.
 */
export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <AboutApproach />
      <HowItWorks />
      <SocialProof />
      <DeepValue />
      <Faq />
      <FinalCta />
    </main>
  )
}

