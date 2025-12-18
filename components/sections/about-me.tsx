import Section from "@/components/section"
import Container from "@/components/container"
import Image from "next/image"
import whoIAmImage from "@/assets/who-i-am.png"

/**
 * About Me Section
 * 
 * Personal introduction section with direct, authentic tone.
 * Establishes credibility and connection with the visitor.
 */
export default function AboutMe() {
  return (
    <Section id="about-me" variant="default">
      <Container>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* LEFT COLUMN: Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-muted">
              <Image
                src={whoIAmImage}
                alt="Profile"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>

          {/* RIGHT COLUMN: Content */}
          <div className="lg:col-span-7">
            {/* Heading */}
            <h2 className="mb-8 text-left leading-tight">
              WHO I AM.
            </h2>

            {/* Bio Content - Optimized for readability */}
            <div className="max-w-2xl">
              {/* Lead Statement - Highlighted */}
              <div className="mb-10 pb-8 border-b-2 border-primary/20">
                <p className="text-foreground font-bold text-xl md:text-2xl leading-snug">
                  I'm not here to sell you magic pills or overnight transformations.
                </p>
              </div>
              
              {/* Main Content - Better spacing and hierarchy */}
              <div className="space-y-8 text-base md:text-lg leading-relaxed">
                <p className="text-foreground/90">
                  I've spent years in the trenches. Building discipline, pushing limits, and discovering what actually works when everything else fails.
                </p>
                
                <p className="text-foreground/90">
                  This isn't theory from a textbook. <span className="text-foreground font-semibold">It's lived experience.</span> Every principle I teach, I've tested on myself first.
                </p>
                
                <p className="text-foreground/90">
                  I've worked with hundreds of people who were tired of empty promises and ready to do the real work. The ones who showed up, trusted the process, and committed got results.
                </p>
                
                {/* Call-out Box */}
                <div className="mt-10 pt-8 border-t-2 border-border space-y-4">
                  <p className="text-foreground font-bold text-lg md:text-xl">
                    If you're looking for the easy way out, this isn't for you.
                  </p>
                  
                  <p className="text-foreground font-bold text-lg md:text-xl">
                    But if you're ready to build something real, let's talk.
                  </p>
                </div>
              </div>

              {/* Accent Line */}
              <div className="mt-10 h-1 w-24 bg-primary" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

