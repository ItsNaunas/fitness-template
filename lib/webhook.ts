/**
 * Webhook Forwarding Utility
 * 
 * Server-side utility for forwarding lead data to webhook endpoints.
 * Handles errors gracefully and provides safe error messages.
 */

export interface WebhookPayload {
  [key: string]: unknown
}

export interface WebhookResponse {
  success: boolean
  message: string
  error?: string
}

/**
 * Forward data to webhook endpoint
 * 
 * @param url - Webhook URL from environment
 * @param payload - Data to forward
 * @returns Response object with success status
 */
export async function forwardToWebhook(
  url: string,
  payload: WebhookPayload
): Promise<WebhookResponse> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      console.error("[Webhook] Error:", response.status, response.statusText)
      return {
        success: false,
        message: "Failed to process submission",
        error: `Webhook returned ${response.status}`,
      }
    }

    return {
      success: true,
      message: "Submission processed successfully",
    }
  } catch (error) {
    console.error("[Webhook] Exception:", error)
    return {
      success: false,
      message: "Failed to process submission",
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

