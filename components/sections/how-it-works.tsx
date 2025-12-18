import Section from "@/components/section"
import Container from "@/components/container"
import CtaPrimary from "@/components/cta-primary"
import FeaturesSectionDemo from "@/components/ui/features-section-demo-2"

/**
 * How It Works Section
 * 
 * Step-by-step flow with clear visual hierarchy.
 * Simple, skimmable copy showing the process.
 * Ends with CTA repeat.
 */
export default function HowItWorks() {
  return (
    <Section id="how-it-works" variant="muted">
      <Container>
        <div className="flex flex-col items-center">
          {/* Section Header */}
          <div className="mb-16 text-center max-w-3xl">
            <h2 className="mb-6">
              The YouTube Inbound System
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground">
              A proven 6-step process to turn YouTube into your primary inbound sales channel.
            </p>
          </div>

          {/* Steps Grid */}
          <FeaturesSectionDemo />

          {/* CTA Repeat */}
          <div className="mt-8">
            <CtaPrimary location="how-it-works" text="Book a Free Strategy Call" />
          </div>
        </div>
      </Container>
    </Section>
  )
}

