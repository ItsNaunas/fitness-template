import { Shield, Clock, Mail } from "lucide-react"

/**
 * Trust Strip Component
 * 
 * Displays trust signals near CTAs to reduce friction.
 * Shows privacy, time commitment, and no-spam guarantees.
 */
export default function TrustStrip() {
  const signals = [
    {
      icon: Shield,
      text: "Your data is secure",
    },
    {
      icon: Clock,
      text: "Takes under 60 seconds",
    },
    {
      icon: Mail,
      text: "No spam, ever",
    },
  ]

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
      {signals.map((signal, index) => {
        const Icon = signal.icon
        return (
          <div key={index} className="flex items-center gap-2">
            <Icon className="h-4 w-4" />
            <span>{signal.text}</span>
          </div>
        )
      })}
    </div>
  )
}

