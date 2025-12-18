/**
 * Environment Variable Validation
 * 
 * Provides type-safe access to environment variables with validation.
 * Throws clear errors if required variables are missing.
 */

function getEnvVar(key: string, required: boolean = false): string | undefined {
  const value = process.env[key]
  
  if (required && !value) {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  
  return value
}

export const env = {
  // Server-side only (never exposed to client)
  LEAD_WEBHOOK_URL: getEnvVar("LEAD_WEBHOOK_URL"),
  
  // Public variables (safe to expose to client)
  NEXT_PUBLIC_SITE_NAME: getEnvVar("NEXT_PUBLIC_SITE_NAME"),
  NEXT_PUBLIC_PRIMARY_CTA_TEXT: getEnvVar("NEXT_PUBLIC_PRIMARY_CTA_TEXT") || "Get My Free {{asset}}",
} as const

/**
 * Validate required environment variables at build time
 * Comment out or customize based on deployment needs
 */
export function validateRequiredEnv() {
  if (!env.LEAD_WEBHOOK_URL) {
    console.warn("Warning: LEAD_WEBHOOK_URL is not set. Form submissions will fail.")
  }
}

