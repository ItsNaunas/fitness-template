import { cn } from "@/lib/utils"

interface ContainerProps {
  children: React.ReactNode
  className?: string
}

/**
 * Container Component
 * 
 * Single unified container with consistent max-width and responsive padding.
 * Used to constrain content width across all sections.
 * 
 * Max-width: 1800px (custom)
 * Padding: mobile 1rem (16px), tablet 1.5rem (24px), desktop 2rem (32px), xl 2rem (32px), 2xl 2.5rem (40px)
 */
export default function Container({ 
  children, 
  className
}: ContainerProps) {
  return (
    <div className={cn(
      "mx-auto w-full max-w-[1800px] px-4 md:px-6 lg:px-8 xl:px-8 2xl:px-10",
      className
    )}>
      {children}
    </div>
  )
}

