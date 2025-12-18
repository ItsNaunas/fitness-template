import Section from "@/components/section"
import Container from "@/components/container"
import CtaPrimary from "@/components/cta-primary"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

/**
 * Benefits Section
 * 
 * Focuses on outcomes and benefits (not features).
 * Uses bullet points for scannability.
 * Ends with CTA repeat.
 */
export default function Benefits() {
  const benefits = [
    {
      title: "Pre-sell prospects before calls",
      description: "Your content does the heavy lifting, so sales conversations start with qualified, warm leads.",
    },
    {
      title: "Filter out low-quality leads",
      description: "Attract the right people and repel the wrong ones through strategic positioning.",
    },
    {
      title: "Build trust at scale",
      description: "Show your expertise and authority before prospects even book a call.",
    },
    {
      title: "Shorten sales cycles",
      description: "Prospects arrive pre-educated and ready to buy, not just browse.",
    },
  ]

  return (
    <Section id="benefits" variant="muted">
      <Container>
        <div className="flex flex-col items-center">
          {/* Section Header */}
          <div className="mb-16 text-center max-w-3xl">
            <h2 className="mb-6">
              I've Been Doing This Since I Was 15
            </h2>
            
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                I started on YouTube interviewing entrepreneurs I respected.
              </p>
              <p>
                That turned into growing channels for friends.
                That turned into clients.
                That turned into six-figure inbound revenue built purely on organic content.
              </p>
              <p className="text-foreground font-semibold pt-4">
                Today, I help B2B founders build YouTube systems that:
              </p>
            </div>
          </div>

          {/* Benefits Grid with Cards */}
          <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 w-full">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">
                    {benefit.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Final Statement */}
          <div className="mb-12 text-center max-w-2xl">
            <p className="text-xl font-semibold text-foreground">
              The formula is simple: A strong offer + the right YouTube strategy.
            </p>
          </div>

          {/* CTA Repeat */}
          <CtaPrimary location="benefits" text="Book a Free Strategy Call" />
        </div>
      </Container>
    </Section>
  )
}

