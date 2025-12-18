import { NextRequest, NextResponse } from "next/server"
import { env } from "@/lib/env"
import { forwardToWebhook } from "@/lib/webhook"
import { trackFormSubmit } from "@/lib/analytics"

/**
 * Lead Submission API Route
 * 
 * Server-side handler that forwards lead data to webhook endpoint.
 * Never exposes webhook URL or secrets to client.
 * 
 * This is a dumb pipe: it does not score, enrich, or decide.
 * It only collects and forwards raw lead data.
 */
export async function POST(request: NextRequest) {
  try {
    // Validate webhook URL is configured
    if (!env.LEAD_WEBHOOK_URL) {
      console.error("[Lead API] LEAD_WEBHOOK_URL not configured")
      trackFormSubmit("lead-form", false)
      return NextResponse.json(
        { 
          success: false, 
          message: "Submission service not configured. Please contact support." 
        },
        { status: 500 }
      )
    }

    // Parse request body
    const payload = await request.json()

    // Basic validation
    if (!payload || typeof payload !== "object") {
      trackFormSubmit("lead-form", false)
      return NextResponse.json(
        { 
          success: false, 
          message: "Invalid request data" 
        },
        { status: 400 }
      )
    }

    // Forward to webhook
    const result = await forwardToWebhook(env.LEAD_WEBHOOK_URL, payload)

    // Track result
    trackFormSubmit("lead-form", result.success)

    // Return safe response
    if (result.success) {
      return NextResponse.json(
        { 
          success: true, 
          message: result.message 
        },
        { status: 200 }
      )
    } else {
      return NextResponse.json(
        { 
          success: false, 
          message: result.message 
        },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error("[Lead API] Exception:", error)
    trackFormSubmit("lead-form", false)
    return NextResponse.json(
      { 
        success: false, 
        message: "An error occurred processing your submission" 
      },
      { status: 500 }
    )
  }
}

