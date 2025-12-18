/**
 * Sticky CTA Component (Stub)
 * 
 * Placeholder for mobile sticky CTA functionality.
 * Renders a fixed-position CTA at bottom of viewport on mobile.
 * 
 * Implementation is intentionally minimal - extend as needed per client.
 */

"use client"

import { useState, useEffect } from "react"
import CtaPrimary from "./cta-primary"

interface StickyCtaProps {
  showAfterScroll?: number
  ctaText?: string
  ctaHref?: string
  ctaOnClick?: () => void
}

export default function StickyCta({
  showAfterScroll = 300,
  ctaText,
  ctaHref,
  ctaOnClick
}: StickyCtaProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > showAfterScroll)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [showAfterScroll])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background p-4 shadow-lg md:hidden">
      <CtaPrimary 
        text={ctaText}
        href={ctaHref}
        onClick={ctaOnClick}
        location="sticky-mobile"
        size="lg"
        className="w-full"
      />
    </div>
  )
}

