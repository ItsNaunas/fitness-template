import Section from "@/components/section"
import Container from "@/components/container"
import CtaPrimary from "@/components/cta-primary"
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials"

/**
 * Social Proof Section
 * 
 * Testimonials, metrics, or trust signals.
 * Builds credibility and reduces buyer hesitation.
 * Ends with CTA repeat.
 */
export default function SocialProof() {
  const testimonials = [
    {
      quote: "We generated over $50,000 in revenue within just 90 days, all from YouTube inbound leads. Before this, we struggled to find consistent client acquisition channels. After implementing the YouTube strategy, qualified inquiries started coming directly from people who found our content. Every dollar came from YouTube - no cold outreach, no paid ads, just pure inbound leads.",
      name: "Cold Email Agency",
      designation: "Client Success Story",
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3",
    },
    {
      quote: "We achieved $30,000 in new client lifetime value from just 4 YouTube videos created in 60 days. Each video addressed specific pain points our ideal clients face. Within weeks, we started getting inbound calls from agency owners who had watched our content. These weren't cold leads - they were warm prospects who already understood our approach.",
      name: "Paid Ads Agency",
      designation: "Client Success Story",
      src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3",
    },
    {
      quote: "We grew from 0 to over 100+ paying members in our Skool community, with our YouTube channel generating over 2 million views. The content strategy created a community of engaged followers genuinely interested in what we were building. Each video brought in new members who had already seen our approach. YouTube gave us credibility we couldn't achieve through any other channel.",
      name: "Skool Community",
      designation: "Client Success Story",
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=3541&auto=format&fit=crop&ixlib=rb-4.0.3",
    },
  ]

  return (
    <Section id="social-proof" variant="default">
      <Container>
        <div className="flex flex-col items-center">
          {/* Section Header */}
          <div className="mb-16 text-center max-w-3xl">
            <h2 className="mb-6">
              Real Results From YouTube
            </h2>
            
            <p className="text-lg text-muted-foreground">
              Proven results from real clients who transformed their YouTube presence into a sales engine.
            </p>
          </div>

          {/* Animated Testimonials */}
          <div className="mb-12 w-full">
            <AnimatedTestimonials testimonials={testimonials} autoplay={false} />
          </div>

          {/* CTA Repeat */}
          <CtaPrimary location="social-proof" text="Book a Free Strategy Call" />
        </div>
      </Container>
    </Section>
  )
}

