import Section from "@/components/section"
import Container from "@/components/container"
import { CheckCircle2, Filter, Users, Clock } from "lucide-react"

/**
 * About Approach Section
 * 
 * Displays the 4 key benefits of the service.
 */
export default function AboutApproach() {
  const approaches = [
    {
      icon: CheckCircle2,
      title: "BENEFIT ONE",
      paragraphTitle: "Pre-sell prospects before calls",
      paragraphText: "Your content does the heavy lifting, so sales conversations start with qualified, warm leads. By the time prospects reach out, they already understand your value proposition, trust your expertise, and are ready to have a meaningful conversation about working together. This transforms your sales process from cold outreach to warm inbound conversations.",
    },
    {
      icon: Filter,
      title: "BENEFIT TWO",
      paragraphTitle: "Filter out low-quality leads",
      paragraphText: "Attract the right people and repel the wrong ones through strategic positioning. Your content acts as a qualifying mechanism, naturally filtering out tire-kickers and attracting decision-makers who are serious about solving their problems. This means you spend less time on discovery calls that go nowhere and more time closing deals with ideal clients who are the perfect fit for your services.",
    },
    {
      icon: Users,
      title: "BENEFIT THREE",
      paragraphTitle: "Build trust at scale",
      paragraphText: "Show your expertise and authority before prospects even book a call. Through strategic content that demonstrates your deep understanding of their challenges and showcases your unique methodology, you establish credibility with thousands of potential clients simultaneously. This positions you as the obvious choice in your market, making the sales conversation a natural next step rather than a hard pitch.",
    },
    {
      icon: Clock,
      title: "BENEFIT FOUR",
      paragraphTitle: "Shorten sales cycles",
      paragraphText: "Prospects arrive pre-educated and ready to buy, not just browse. They've already consumed your content, understand your process, and know how you're different from competitors. This eliminates the need for lengthy education phases in your sales process. Instead of spending weeks nurturing cold leads, you're having conversations with people who are ready to move forward quickly.",
    },
  ]

  return (
    <Section id="about-approach" variant="subtle">
      <Container>
        <div className="flex flex-col">
          {/* Section Heading */}
          <div className="mb-16 text-center">
            <h2 className="leading-tight">
              I've Been Doing This
              <br />
              <span className="text-primary">Since I Was 15</span>
            </h2>
          </div>

          {/* Four Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {approaches.map((approach, index) => {
              const IconComponent = approach.icon
              return (
                <div key={index} className="flex flex-col">
                  {/* Icon */}
                  <div className="mb-6 flex h-12 w-12 items-center justify-center border-2 border-foreground/20 rounded-sm relative">
                    <IconComponent className="h-6 w-6 text-foreground" />
                  </div>

                  {/* Title */}
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-foreground">
                    {approach.title}
                  </h3>

                  {/* Horizontal Line */}
                  <div className="mb-4 h-px w-full bg-primary" />

                  {/* Paragraph Title */}
                  <h4 className="mb-3 text-lg font-semibold text-foreground">
                    {approach.paragraphTitle}
                  </h4>

                  {/* Paragraph Text */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {approach.paragraphText}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Bottom Line */}
          <div className="mt-12 h-px w-full bg-border" />
        </div>
      </Container>
    </Section>
  )
}

