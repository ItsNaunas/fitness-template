// @CRITICAL: DO NOT REMOVE
// This is the canonical primary CTA component.
// All CTAs on the landing page should use this component for consistency.
// Do not delete, rename, or change the core functionality without approval.

"use client"

import { Button } from "@/components/ui/button"
import { trackCtaClick } from "@/lib/analytics"
import { env } from "@/lib/env"
import { ArrowRight } from "lucide-react"

interface CtaPrimaryProps {
  text?: string
  href?: string
  onClick?: () => void
  location?: string
  className?: string
  size?: "default" | "sm" | "lg" | "xl"
}

/**
 * Primary CTA Component (Protected)
 * 
 * Canonical call-to-action button used throughout the landing page.
 * Includes built-in analytics tracking and trust microcopy.
 * 
 * @param text - CTA button text (defaults to env var or "Get My Free {{asset}}")
 * @param href - Optional link destination (if not using onClick)
 * @param onClick - Optional click handler
 * @param location - Analytics location identifier (e.g., "hero", "benefits")
 * @param size - Button size variant
 */
export default function CtaPrimary({ 
  text, 
  href,
  onClick,
  location = "unknown",
  className = "",
  size = "lg"
}: CtaPrimaryProps) {
  const ctaText = text || env.NEXT_PUBLIC_PRIMARY_CTA_TEXT || "Get My Free {{asset}}"
  
  const handleClick = () => {
    trackCtaClick(location, ctaText)
    if (onClick) {
      onClick()
    }
  }

  const buttonElement = (
    <Button
      size={size}
      onClick={handleClick}
      className={`w-full rounded-full h-12 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-medium group ${className}`}
      asChild={!!href}
    >
      {href ? (
        <a href={href} className="flex items-center justify-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20">
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          {ctaText}
        </a>
      ) : (
        <span className="flex items-center justify-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20">
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          {ctaText}
        </span>
      )}
    </Button>
  )

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {buttonElement}
      <p className="text-sm text-muted-foreground text-center">
        No card required · Takes under 60 seconds
      </p>
    </div>
  )
}

