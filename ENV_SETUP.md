# Environment Variable Setup

Since `.env.example` is git-ignored, manually create a `.env.local` file in the project root with these variables:

## Required Variables

### Server-side (Never Expose to Client)

```bash
# Webhook URL for lead submissions (required for form submission to work)
# Example: https://your-n8n-instance.com/webhook/leads
LEAD_WEBHOOK_URL=
```

### Public Variables (Safe to Expose to Client)

```bash
# Site name used in metadata and copy
NEXT_PUBLIC_SITE_NAME=

# Default CTA button text (can be overridden per component)
# Use {{asset}} as placeholder for lead magnet name
# Example: "Get My Free Audit"
NEXT_PUBLIC_PRIMARY_CTA_TEXT=Get My Free {{asset}}
```

## Example .env.local File

Create a file named `.env.local` in the project root:

```bash
# Server-side environment variables (NEVER expose to client)
LEAD_WEBHOOK_URL=https://your-n8n-instance.com/webhook/leads

# Public environment variables (safe to expose to client)
NEXT_PUBLIC_SITE_NAME=Your Site Name
NEXT_PUBLIC_PRIMARY_CTA_TEXT=Get My Free Audit
```

## Important Notes

- Variables prefixed with `NEXT_PUBLIC_` are exposed to the client (browser)
- Variables without this prefix are server-side only
- Never commit `.env.local` to version control
- Use `.env.example` pattern for documentation only
- Restart dev server after changing environment variables

