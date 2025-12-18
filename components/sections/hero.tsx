"use client"

import { useState } from "react"
import Section from "@/components/section"
import Container from "@/components/container"
import TrustStrip from "@/components/trust-strip"
import { Button } from "@/components/ui/button"
import { Spotlight } from "@/components/ui/spotlight-new"
import { ArrowRight, Play } from "lucide-react"

/**
 * Hero Section
 * 
 * First section of the landing page.
 * Contains headline, subheadline, primary CTA, and trust signals.
 * 
 * CRO Rules:
 * - Headline ≤ 12 words
 * - Subheadline ≤ 20 words
 * - Single primary CTA
 * - Trust signals visible
 */
export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const videoId = "j7C94ZcyarA"

  return (
    <Section id="hero" variant="default" className="relative pt-20 md:pt-28 lg:pt-32 overflow-hidden">
      {/* Spotlight Background Effect - Green Theme */}
      <div className="absolute inset-0 w-full h-full">
        <Spotlight 
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(120, 100%, 85%, .08) 0, hsla(120, 100%, 55%, .02) 50%, hsla(120, 100%, 45%, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(120, 100%, 85%, .06) 0, hsla(120, 100%, 55%, .02) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(120, 100%, 85%, .04) 0, hsla(120, 100%, 45%, .02) 80%, transparent 100%)"
        />
      </div>

      <Container className="relative z-10">
        {/* Main Hero Content - Left/Right Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Left Side - Text Content */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight mb-6">
              WE TURN YOUR YOUTUBE
              <br />
              INTO A SALES MACHINE
            </h1>
            
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
              I help B2B founders turn YouTube into a predictable inbound sales channel
              without chasing views, posting daily, or running ads.
            </p>

            <div>
              <Button 
                size="lg"
                className="rounded-full h-12 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-medium group"
                asChild
              >
                <a href="#final-cta" className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  LET'S TALK NOW
                </a>
              </Button>
            </div>
          </div>

          {/* Right Side - Video */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl">
            {!isVideoPlaying ? (
              <>
                {/* YouTube Thumbnail */}
                <img
                  src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                  alt="YouTube Video Thumbnail"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Play Button Overlay */}
                <button
                  onClick={() => setIsVideoPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center group cursor-pointer z-10"
                  aria-label="Play video"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/90 backdrop-blur-sm transition-all group-hover:scale-110 group-hover:bg-primary shadow-2xl">
                    <Play className="h-8 w-8 text-primary-foreground ml-1" fill="currentColor" />
                  </div>
                </button>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              </>
            ) : (
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            )}
          </div>
        </div>

        {/* Trust Signals */}
        <div className="mt-4">
          <TrustStrip />
        </div>
      </Container>
    </Section>
  )
}

