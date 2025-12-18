import Section from "@/components/section"
import Container from "@/components/container"
import LeadForm from "@/components/forms/lead-form"
import { defaultLeadFormConfig } from "@/components/forms/lead-form.config"

/**
 * Final CTA Section
 * 
 * Strongest CTA placement with lead capture form.
 * No additional CTA after this (this is the conversion point).
 * Designed to match the dark, system-focused design language.
 */
export default function FinalCta() {
  return (
    <Section id="final-cta" variant="gradient" className="relative">
      <Container>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT COLUMN: Value Proposition (40-45% width) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Headline */}
            <h2 className="mb-6 text-left leading-tight">
              If You Want YouTube to Book Calls, Not Just Views
            </h2>
            
            {/* Description */}
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 text-left">
              Let's audit your current setup and see exactly where opportunities are being lost.
            </p>

          </div>

          {/* RIGHT COLUMN: Form (55-60% width) */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Form Card - Dark Card with Green Accent */}
            <div className="rounded-lg border border-primary/20 bg-secondary/50 p-6 lg:p-8 backdrop-blur-sm shadow-sm relative">
              {/* Subtle green accent glow */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative z-10">
                <LeadForm config={defaultLeadFormConfig} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

