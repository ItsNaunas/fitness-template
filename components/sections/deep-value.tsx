import Section from "@/components/section"
import Container from "@/components/container"
import CtaPrimary from "@/components/cta-primary"
import { CheckCircle2 } from "lucide-react"

/**
 * Deep Value Section
 * 
 * Uses PAS (Problem-Agitate-Solve) or AIDA structure.
 * Deeper value proposition that addresses core pain points.
 * Two-column layout: Problem (left) vs Solution (right).
 */
export default function DeepValue() {
  const solutions = [
    "Strategic content that attracts buyers, not just browsers",
    "Clear offer alignment with your ideal customer profile",
    "Nurture content that addresses objections and builds trust",
    "Direct path from video to sales conversation",
    "Authority positioning that pre-sells before the call",
  ]

  return (
    <Section id="deep-value" variant="subtle">
      <Container>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT COLUMN: Problem Side (40-45% width) */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Problem Headline */}
            <h2 className="mb-6 text-left leading-tight">
              Your YouTube Channel Has <span className="text-primary">Thousands of Views</span> But Zero <span className="text-primary">Booked Calls</span>: Here's Why Your Content Isn't Converting
            </h2>
            
            {/* Problem Description */}
            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed mb-8 text-left">
              <p>
                Most founders start YouTube with good intentions, then wonder why it never turns into booked calls.
              </p>
              <p>
                The problem is not content.
                It's that YouTube is treated like a branding platform instead of a sales system.
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: Solution Side (55-60% width) */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Solution Card - Dark Card with Green Accent */}
            <div className="rounded-lg border border-primary/20 bg-secondary/50 p-6 lg:p-8 backdrop-blur-sm shadow-sm relative mb-8 flex-1">
              {/* Subtle green accent glow */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-6 text-foreground">
                  What actually converts views into revenue:
                </h3>
                <ul className="space-y-4 mb-8">
                  {solutions.map((solution, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
                        <CheckCircle2 className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-foreground/90 leading-relaxed text-sm md:text-base">
                        {solution}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Contextual line above CTA */}
                <div className="pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    This is what the inbound system fixes—turning your YouTube channel into a predictable sales engine.
                  </p>
                  
                  {/* CTA */}
                  <div className="flex justify-start">
                    <CtaPrimary location="deep-value" text="Book a Free Strategy Call" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

