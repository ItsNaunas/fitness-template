# Naunas CRO Template

A production-ready Next.js template for conversion-optimised landing pages with CRM integration.

## Overview

This is the canonical base template for building client landing pages. It implements proven CRO principles, clean architecture, and safe defaults designed for easy customisation per client.

**Key Features:**
- Next.js 14+ (App Router) with TypeScript
- shadcn/ui component system
- Token-based theming (no hardcoded colours)
- Server-side webhook forwarding (secure)
- CRO-optimised section structure
- Mobile-first responsive design
- Protected infrastructure markers

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the environment template and add your values:

```bash
# Note: .env.example cannot be copied automatically
# Create a .env.local file manually with these variables:
```

Required variables:
```
LEAD_WEBHOOK_URL=https://your-n8n-instance.com/webhook/leads
NEXT_PUBLIC_SITE_NAME=Your Site Name
NEXT_PUBLIC_PRIMARY_CTA_TEXT=Get My Free {{asset}}
```

See `.env.example` section below for full documentation.

### 3. Integrate Theme Tokens

Open `app/globals.css` and paste your full Naunas theme tokens into the designated slot:

```css
:root {
  /* PASTE THEME TOKENS HERE */
  --background: ...;
  --foreground: ...;
  /* etc */
}

.dark {
  /* PASTE DARK MODE TOKENS HERE */
}
```

**Important:** Do not rename tokens. Do not add new colour variables. Do not convert OKLCH to hex.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your landing page.

## Project Structure

```
template/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Landing page (section orchestrator)
│   ├── globals.css             # Theme tokens + Tailwind base
│   └── api/
│       └── lead/
│           └── route.ts        # Webhook forwarding handler
├── components/
│   ├── ui/
│   │   └── button.tsx          # shadcn Button component
│   ├── cta-primary.tsx         # [PROTECTED] Canonical CTA
│   ├── section.tsx             # Section wrapper
│   ├── container.tsx           # Max-width container
│   ├── trust-strip.tsx         # Trust signals
│   ├── sticky-cta.tsx          # Mobile sticky CTA (stub)
│   ├── sections/               # Landing page sections
│   │   ├── hero.tsx
│   │   ├── benefits.tsx
│   │   ├── how-it-works.tsx
│   │   ├── social-proof.tsx
│   │   ├── deep-value.tsx
│   │   ├── faq.tsx
│   │   └── final-cta.tsx
│   └── forms/
│       ├── lead-form.tsx       # Config-driven form
│       └── lead-form.config.ts # Form field definitions
├── lib/
│   ├── env.ts                  # Environment validation
│   ├── analytics.ts            # [PROTECTED] Analytics hooks
│   ├── webhook.ts              # Webhook forwarding utility
│   └── utils.ts                # shadcn utilities
└── ...config files
```

## Customisation Guide

### Per-Client Copy Changes

To customise copy for a client:

1. **Headlines and subheadlines:** Edit directly in section files (`components/sections/*.tsx`)
2. **CTA text:** Set in `.env.local` via `NEXT_PUBLIC_PRIMARY_CTA_TEXT`
3. **Benefits/features:** Edit the arrays in `components/sections/benefits.tsx`
4. **Testimonials:** Edit the arrays in `components/sections/social-proof.tsx`
5. **FAQ:** Edit the arrays in `components/sections/faq.tsx`

**Rules:**
- Keep headlines ≤ 12 words
- Keep subheadlines ≤ 20 words
- Focus on benefits, not features
- Use short sentences and bullet points

### Override Form Fields

The default form collects name and email only. To add more fields:

1. Open `components/forms/lead-form.config.ts`
2. Create a new config object based on `extendedLeadFormConfig`
3. Add your fields (phone, company, message, etc.)
4. Add `pipelineReason` comments to explain why each field exists
5. Import your config in the section that needs it
6. Pass it to `<LeadForm config={yourConfig} />`

Example:
```typescript
export const contactFormConfig: LeadFormConfig = {
  fields: [
    {
      name: "name",
      type: "text",
      label: "Full Name",
      required: true,
      pipelineReason: "Required for CRM personalisation",
    },
    {
      name: "email",
      type: "email",
      label: "Email",
      required: true,
      pipelineReason: "Primary CRM identifier",
    },
    {
      name: "phone",
      type: "tel",
      label: "Phone",
      required: false,
      pipelineReason: "Enables SMS follow-up sequences",
    },
  ],
  includeUtmFields: true,
  submitEndpoint: "/api/lead",
}
```

### Webhook Integration (n8n/Make/Zapier)

Forms submit to `/api/lead` which forwards to your webhook URL server-side.

**Setup:**
1. Create a webhook in your automation platform (n8n, Make, Zapier)
2. Copy the webhook URL
3. Set `LEAD_WEBHOOK_URL` in `.env.local`
4. Test form submission

**Payload Structure:**
```json
{
  "name": "John Smith",
  "email": "john@example.com",
  "utm_source": "google",
  "utm_medium": "cpc",
  "timestamp": "2025-12-17T10:30:00.000Z"
}
```

All form fields plus UTM parameters (if present in URL) are forwarded.

**Security:**
- Webhook URL is never exposed to the client
- All forwarding happens server-side
- Safe error messages (no secret leakage)

### Add Navigation (Future Extension)

This template ships without top navigation (CRO best practice for landing pages).

To add navigation later:
1. Create `components/navigation.tsx`
2. Import in `app/layout.tsx`
3. Render above `{children}`
4. Link to section IDs or new pages

### Add Additional Pages

To add pages beyond the landing page:
1. Create new route: `app/about/page.tsx`
2. Reuse existing components (`Container`, `Section`)
3. Add navigation (see above)

## Environment Variables

### Server-side (Never Exposed to Client)

**`LEAD_WEBHOOK_URL`** (required)
- Webhook URL for lead submissions
- Example: `https://your-n8n.com/webhook/leads`
- Used by: `app/api/lead/route.ts`

### Public (Safe to Expose to Client)

**`NEXT_PUBLIC_SITE_NAME`**
- Site name used in metadata and copy
- Example: `Acme Consulting`
- Used by: `app/layout.tsx`

**`NEXT_PUBLIC_PRIMARY_CTA_TEXT`**
- Default CTA button text
- Use `{{asset}}` as placeholder for lead magnet name
- Example: `Get My Free Audit`
- Default: `Get My Free {{asset}}`
- Used by: `components/cta-primary.tsx`

### Creating .env.local

Create a `.env.local` file in the project root:

```bash
# Server-side variables
LEAD_WEBHOOK_URL=https://your-n8n-instance.com/webhook/leads

# Public variables
NEXT_PUBLIC_SITE_NAME=Your Site Name
NEXT_PUBLIC_PRIMARY_CTA_TEXT=Get My Free Audit
```

## Protected Infrastructure

The following files and sections are marked as protected and must not be deleted or renamed without approval:

### Files
- `components/cta-primary.tsx` - Canonical CTA component
- `lib/analytics.ts` - Analytics tracking hooks
- Theme token section in `app/globals.css`

### Comments
Look for `// @CRITICAL: DO NOT REMOVE` comments in code.

### Form Fields
Form fields with `pipelineReason` comments are protected. These exist for CRM/automation reasons and should not be removed without understanding the impact.

**What this means:**
- Do not delete these files
- Do not rename these components
- Do not change core functionality
- Do not remove protected form fields

**If you need to change protected infrastructure:**
Stop and document why. Discuss before proceeding.

## CRO Rules (Mandatory)

This template implements strict CRO principles:

### Section Order (Fixed)
1. Hero
2. Benefits
3. How It Works
4. Social Proof
5. Deep Value (PAS/AIDA)
6. FAQ
7. Final CTA

Do not reorder sections without testing impact on conversion rates.

### Global Rules
- **Single primary CTA** - Only `<CtaPrimary />` component used
- **No top navigation** - Landing page has no nav by default
- **CTA repetition** - CTA appears after each major section
- **Headline limits** - Headlines ≤ 12 words, subheadlines ≤ 20 words
- **Skimmable copy** - Bullets, short sentences, clear outcomes
- **Benefits > features** - Focus on outcomes, not implementation
- **Trust signals** - Privacy, time, no-spam guarantees near CTAs
- **Mobile-first** - All components use mobile-first breakpoints

### Forms are Dumb Pipes
Forms do not score, enrich, or decide. They only collect and submit raw lead data. All logic lives in your CRM/automation platform.

## Styling Rules

### Token-Only Styling
- **No hardcoded colours** (no hex, no `bg-pink-500`)
- **Use CSS variables only** from `app/globals.css`
- **shadcn/ui components** automatically use token system
- **Dark mode** via class toggling (`.dark` class on `<html>`)

### Adding Custom Colours
Don't. Use the existing token system. If you need a new colour, add it to the theme tokens in `globals.css` following the existing pattern.

## Analytics Integration

The template includes analytics hook placeholders in `lib/analytics.ts`.

**Current behaviour:**
- Development: logs to console
- Production: no-op (until wired)

**To integrate your analytics provider:**

Edit `lib/analytics.ts` and uncomment/modify the TODO section:

```typescript
export function track(eventName: string, payload?: Record<string, unknown>): void {
  // Wire to your provider (Plausible, PostHog, custom)
  if (typeof window !== "undefined" && window.plausible) {
    window.plausible(eventName, { props: payload })
  }
}
```

**Protected:** Do not remove the `track` function signature or the `@CRITICAL` comment.

## Build & Deploy

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Vercel

```bash
npx vercel
```

Set environment variables in Vercel dashboard before deploying.

## TypeScript Configuration

This template uses **pragmatic TypeScript** (not strict mode).

- Type safety where it helps
- No strict mode enforcement
- Readable over perfect types

## Troubleshooting

### Form submissions failing

**Check:**
1. Is `LEAD_WEBHOOK_URL` set in `.env.local`?
2. Is the webhook URL accessible from your server?
3. Check server logs for error details
4. Test webhook URL with curl/Postman

### Styling not working

**Check:**
1. Are theme tokens pasted in `app/globals.css`?
2. Are you using token classes (not hardcoded colours)?
3. Is Tailwind config pointing to correct files?

### TypeScript errors

**Check:**
1. Run `npm install` to ensure all dependencies installed
2. Delete `.next` folder and rebuild
3. Check `tsconfig.json` paths configuration

## Contributing

This is the canonical template. Changes should be:
- Backwards compatible
- Well documented
- Tested across clients
- Approved before merging

Do not add client-specific customisations to the base template.

## License

Proprietary - Naunas Limited

## Support

For questions or issues with this template, contact the development team.

