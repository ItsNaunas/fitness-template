import { cn } from "@/lib/utils"

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
  variant?: "default" | "muted" | "subtle" | "gradient"
}

/**
 * Section Component
 * 
 * Wrapper for landing page sections.
 * Provides consistent spacing and optional background variants.
 */
export default function Section({ 
  children, 
  className,
  id,
  variant = "default"
}: SectionProps) {
  const variantClass = {
    default: "bg-background",
    muted: "bg-muted/20",
    subtle: "bg-gradient-to-b from-background via-background to-muted/10",
    gradient: "bg-gradient-to-b from-muted/15 via-background to-background",
  }[variant]

  return (
    <section 
      id={id}
      className={cn(
        "py-12 sm:py-16 md:py-20 lg:py-24",
        variantClass,
        className
      )}
    >
      {children}
    </section>
  )
}

