/**
 * Lead Form Configuration
 * 
 * Defines form fields and payload structure.
 * This config-driven approach allows per-page overrides without
 * changing the core form component.
 * 
 * Protected fields are marked with comments explaining why they exist.
 */

export type FieldType = "text" | "email" | "tel" | "textarea" | "hidden"

export interface FormField {
  name: string
  type: FieldType
  label?: string
  placeholder?: string
  required: boolean
  // Pipeline reason: if this field exists for CRM/automation reasons, explain why
  pipelineReason?: string
}

export interface LeadFormConfig {
  fields: FormField[]
  // UTM fields are always included as hidden fields for attribution
  includeUtmFields: boolean
  // Custom submit endpoint (defaults to /api/lead)
  submitEndpoint?: string
  // Success message shown after submission
  successMessage?: string
  // Error message shown on failure
  errorMessage?: string
}

/**
 * Default Lead Form Configuration
 * 
 * Minimal fields: name and email only.
 * Extend this config per page/use-case as needed.
 */
export const defaultLeadFormConfig: LeadFormConfig = {
  fields: [
    {
      name: "name",
      type: "text",
      label: "Full Name",
      placeholder: "John Smith",
      required: true,
      // Pipeline reason: Used for personalised email sequences in n8n
      pipelineReason: "Required for CRM personalisation",
    },
    {
      name: "email",
      type: "email",
      label: "Email Address",
      placeholder: "john@example.com",
      required: true,
      // Pipeline reason: Primary identifier for lead in CRM
      pipelineReason: "Primary CRM identifier",
    },
  ],
  includeUtmFields: true,
  submitEndpoint: "/api/lead",
  successMessage: "Thank you! Check your email for next steps.",
  errorMessage: "Something went wrong. Please try again or contact support.",
}

/**
 * Extended Lead Form Configuration Example
 * 
 * Use this pattern to add more fields for specific pages.
 * Uncomment and modify as needed.
 */
export const extendedLeadFormConfig: LeadFormConfig = {
  fields: [
    {
      name: "name",
      type: "text",
      label: "Full Name",
      placeholder: "John Smith",
      required: true,
      pipelineReason: "Required for CRM personalisation",
    },
    {
      name: "email",
      type: "email",
      label: "Email Address",
      placeholder: "john@example.com",
      required: true,
      pipelineReason: "Primary CRM identifier",
    },
    {
      name: "phone",
      type: "tel",
      label: "Phone Number",
      placeholder: "+44 7700 900000",
      required: false,
      pipelineReason: "Optional: enables SMS follow-up sequences",
    },
    {
      name: "company",
      type: "text",
      label: "Company Name",
      placeholder: "Acme Ltd",
      required: false,
      pipelineReason: "Optional: used for B2B lead scoring",
    },
    {
      name: "message",
      type: "textarea",
      label: "Message",
      placeholder: "Tell us about your needs...",
      required: false,
    },
  ],
  includeUtmFields: true,
  submitEndpoint: "/api/lead",
  successMessage: "Thank you! We'll be in touch within 24 hours.",
  errorMessage: "Something went wrong. Please try again or contact support.",
}

/**
 * UTM Field Names
 * 
 * These fields are automatically captured from URL parameters
 * and included in form submissions for attribution tracking.
 */
export const utmFieldNames = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const

