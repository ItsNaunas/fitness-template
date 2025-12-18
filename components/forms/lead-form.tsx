"use client"

import { useState, useEffect, FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { LeadFormConfig, defaultLeadFormConfig, utmFieldNames } from "./lead-form.config"
import { trackFormSubmit } from "@/lib/analytics"
import { ArrowRight } from "lucide-react"

interface LeadFormProps {
  config?: LeadFormConfig
  className?: string
  onSuccess?: () => void
}

/**
 * Lead Form Component
 * 
 * Config-driven form component that submits to webhook via API route.
 * This is a dumb pipe: it does not score, enrich, or decide.
 * It only collects and submits raw lead data.
 * 
 * Features:
 * - Automatic UTM parameter capture from URL
 * - Client-side validation
 * - Loading and error states
 * - Accessible form labels and ARIA
 */
export default function LeadForm({ 
  config = defaultLeadFormConfig,
  className = "",
  onSuccess 
}: LeadFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [utmData, setUtmData] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  // Capture UTM parameters from URL on mount
  useEffect(() => {
    if (config.includeUtmFields && typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      const utm: Record<string, string> = {}
      
      utmFieldNames.forEach(field => {
        const value = params.get(field)
        if (value) {
          utm[field] = value
        }
      })
      
      setUtmData(utm)
    }
  }, [config.includeUtmFields])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    setErrorMessage("")

    try {
      // Combine form data with UTM data
      const payload = {
        ...formData,
        ...utmData,
        timestamp: new Date().toISOString(),
      }

      const response = await fetch(config.submitEndpoint || "/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setSubmitStatus("success")
        trackFormSubmit("lead-form", true)
        setFormData({}) // Reset form
        if (onSuccess) {
          onSuccess()
        }
      } else {
        setSubmitStatus("error")
        setErrorMessage(result.message || config.errorMessage || "Submission failed")
        trackFormSubmit("lead-form", false)
      }
    } catch (error) {
      console.error("[LeadForm] Submission error:", error)
      setSubmitStatus("error")
      setErrorMessage(config.errorMessage || "An error occurred. Please try again.")
      trackFormSubmit("lead-form", false)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (submitStatus === "success") {
    return (
      <div className={`rounded-lg border border-border bg-muted/50 p-6 text-center ${className}`}>
        <p className="text-lg font-medium text-foreground">
          {config.successMessage || "Thank you! Check your email for next steps."}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
      {config.fields.map(field => {
        if (field.type === "hidden") {
          return (
            <input
              key={field.name}
              type="hidden"
              name={field.name}
              value={formData[field.name] || ""}
            />
          )
        }

        if (field.type === "textarea") {
          return (
            <div key={field.name}>
              <label 
                htmlFor={field.name}
                className="block text-sm font-medium text-foreground mb-2"
              >
                {field.label}
                {field.required && <span className="text-destructive ml-1">*</span>}
              </label>
              <textarea
                id={field.name}
                name={field.name}
                placeholder={field.placeholder}
                required={field.required}
                value={formData[field.name] || ""}
                onChange={handleChange}
                rows={4}
                className="w-full rounded-md border border-foreground/20 bg-background px-3 py-2 text-sm text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
          )
        }

        return (
          <div key={field.name}>
            <label 
              htmlFor={field.name}
              className="block text-sm font-medium text-foreground mb-2"
            >
              {field.label}
              {field.required && <span className="text-destructive ml-1">*</span>}
            </label>
            <input
              id={field.name}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              value={formData[field.name] || ""}
              onChange={handleChange}
              className="w-full rounded-md border border-foreground/20 bg-background px-3 py-2 text-sm text-foreground ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        )
      })}

      {submitStatus === "error" && (
        <div className="rounded-md border border-destructive bg-destructive/10 p-4 text-sm text-destructive">
          {errorMessage}
        </div>
      )}

      <Button 
        type="submit" 
        size="lg"
        disabled={isSubmitting}
        className="w-full rounded-full h-12 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-medium group"
      >
        <span className="flex items-center gap-2 justify-center w-full">
          {!isSubmitting && (
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20">
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          )}
          {isSubmitting ? "Submitting..." : "Submit"}
        </span>
      </Button>

      <p className="text-xs text-center text-muted-foreground">
        By submitting, you agree to our privacy policy. No spam, ever.
      </p>
    </form>
  )
}

