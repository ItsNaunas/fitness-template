# Architecture Documentation

System design and architectural decisions for the Naunas CRO Template.

## Core Principles

### 1. Simplicity First
- Boring, reliable patterns over clever abstractions
- No over-engineering
- Clear file structure
- Pragmatic TypeScript (not strict mode)

### 2. CRO-Driven Architecture
- Fixed section order optimised for conversion
- Single primary CTA pattern
- Mobile-first responsive design
- Forms as dumb pipes (no business logic)

### 3. Security by Default
- Server-side webhook forwarding (no client exposure)
- Environment variable validation
- Safe error messages (no secret leakage)
- No hardcoded credentials

### 4. Clean Separation of Concerns
- Components: presentation only
- API routes: server-side logic
- Lib: shared utilities
- Config: centralized configuration

## Directory Structure

```
app/                    # Next.js App Router
├── api/               # API routes (server-side)
├── layout.tsx         # Root layout
├── page.tsx           # Landing page orchestrator
└── globals.css        # Theme tokens + Tailwind

components/            # React components
├── ui/               # shadcn/ui primitives
├── sections/         # Landing page sections
├── forms/            # Form components + config
└── ...layout components

lib/                   # Shared utilities
├── env.ts            # Environment validation
├── analytics.ts      # Analytics hooks (protected)
├── webhook.ts        # Webhook forwarding
└── utils.ts          # General utilities
```

## Data Flow

### Form Submission Flow

```
User → LeadForm → /api/lead → Webhook (n8n) → CRM
         ↓                        ↓
    UTM Capture              Server logs
                                 ↓
                            Analytics
```

**Key Points:**
- Client never sees webhook URL
- All forwarding is server-side
- UTM parameters captured from URL
- Analytics tracks success/failure
- Safe error messages to user

### Theme System Flow

```
globals.css (tokens) → Tailwind config → shadcn/ui → Components
                            ↓
                    CSS variables (HSL)
                            ↓
                    Dark mode toggle
```

**Key Points:**
- OKLCH colour values in source
- CSS variables for runtime switching
- No hardcoded colours in components
- Dark mode via class toggle

## Component Architecture

### Protected Components

**CtaPrimary** (`components/cta-primary.tsx`)
- Canonical CTA implementation
- Built-in analytics tracking
- Consistent microcopy
- Used throughout landing page

**Why protected:** Ensures CTA consistency across all client implementations.

### Config-Driven Components

**LeadForm** (`components/forms/lead-form.tsx`)
- Renders based on config object
- No hardcoded fields
- Per-page overrides supported
- Pipeline field protection via comments

**Why config-driven:** Allows field customisation without changing component code.

### Layout Components

**Section** - Consistent spacing wrapper
**Container** - Max-width constraint
**TrustStrip** - Reusable trust signals

**Why separate:** Composition over inheritance. Easy to reuse.

## API Design

### POST /api/lead

**Input:**
```typescript
{
  name: string
  email: string
  [key: string]: string  // Additional fields
  utm_*?: string         // UTM parameters
  timestamp: string      // ISO 8601
}
```

**Output (Success):**
```typescript
{
  success: true
  message: string
}
```

**Output (Error):**
```typescript
{
  success: false
  message: string  // Safe message for user
}
```

**Design Decisions:**
- Accept any additional fields (flexibility)
- Validate required env vars
- Log errors server-side only
- Return safe messages (no secret leakage)
- 500 for config errors, 400 for validation

## Environment Strategy

### Server-side Only
- `LEAD_WEBHOOK_URL` - Never exposed to client
- Validated at runtime
- Safe error handling if missing

### Public (NEXT_PUBLIC_*)
- `NEXT_PUBLIC_SITE_NAME` - Metadata and copy
- `NEXT_PUBLIC_PRIMARY_CTA_TEXT` - Default CTA text

**Why separate:** Clear security boundary. Public vars can be safely used client-side.

## Styling Strategy

### Token-Based System

**Approach:**
- All colours via CSS variables
- OKLCH colour space (not hex)
- shadcn/ui maps to tokens
- No hardcoded values in components

**Benefits:**
- Easy theme swapping
- Dark mode support
- Consistent colour usage
- Client customisation via tokens only

### Mobile-First

**Approach:**
- Base styles for mobile
- Progressive enhancement for larger screens
- Tailwind breakpoints: sm, md, lg, xl

**Why:** Mobile traffic dominates. Ensure core experience works everywhere.

## CRO Architecture

### Section Order (Fixed)

1. **Hero** - Immediate value proposition
2. **Benefits** - Clear outcomes
3. **How It Works** - Process transparency
4. **Social Proof** - Trust building
5. **Deep Value** - PAS/AIDA framework
6. **FAQ** - Objection handling
7. **Final CTA** - Conversion point

**Why this order:** Proven conversion funnel. Builds trust before asking for action.

### CTA Strategy

**Pattern:** Single primary CTA repeated after each major section

**Why:**
- Consistency reduces cognitive load
- Multiple opportunities to convert
- Analytics per location
- Trust signals included

### Forms as Dumb Pipes

**Philosophy:** Forms collect and forward. No scoring, enrichment, or business logic.

**Why:**
- Keeps client code simple
- CRM/automation handles logic
- Easy to maintain
- Flexibility per client

**Implementation:**
- Config-driven field definitions
- Server-side forwarding only
- UTM capture automatic
- Protected field comments

## Analytics Strategy

### Stub Implementation

**Current:** Console logs in dev, no-op in prod

**Future:** Wire to provider (Plausible, PostHog, custom)

**Protected:** Function signatures must remain stable

**Events Tracked:**
- Form submissions (success/failure)
- CTA clicks (per location)
- Page views (manual)

**Why stub:** Allows client-specific provider without changing code structure.

## Type Safety

### Pragmatic TypeScript

**Approach:**
- Not strict mode
- Type where it helps
- Readable over perfect
- Props and config objects typed

**Why:**
- Balance safety with productivity
- Avoid type gymnastics
- Focus on real errors

## Security Considerations

### No Secrets in Client Code
- Webhook URLs server-side only
- Environment validation
- Safe error messages

### Form Security
- Server-side validation
- Rate limiting (TODO: implement if needed)
- CSRF protection (Next.js default)

### API Security
- POST only for lead endpoint
- Body parsing with validation
- Error logging server-side
- No stack traces to client

## Extensibility Points

### Per-Client Customisation

**Copy Changes:**
- Edit section files directly
- Follow CRO rules (word counts)
- Keep placeholder structure

**Form Fields:**
- Create new config object
- Add fields with pipeline reasons
- Pass to LeadForm component

**Theme:**
- Paste new tokens in globals.css
- No code changes needed

**Additional Sections:**
- Create new section component
- Add to page.tsx
- Follow Section/Container pattern

### Future Extensions

**Navigation:**
- Create navigation component
- Add to layout.tsx
- Link to section IDs

**Additional Pages:**
- Create new route in app/
- Reuse existing components
- Maintain design system

**Analytics Provider:**
- Update lib/analytics.ts
- Keep function signatures
- Test all tracking points

## Testing Strategy

**Current:** Manual testing via dev server

**Recommended:**
- Test form submissions end-to-end
- Verify webhook forwarding
- Check mobile responsive design
- Test UTM parameter capture
- Validate environment error handling

## Performance Considerations

### Next.js Optimisations
- App Router (React Server Components)
- Automatic code splitting
- Image optimization (if images added)
- Static generation where possible

### Component Optimisations
- Minimal client-side JS
- Server components by default
- Client components only where needed (forms, interactive)

### Future Optimisations
- Image lazy loading
- Font subsetting
- Route prefetching
- CDN integration

## Deployment

### Environment Requirements
- Node.js 18+
- Environment variables set
- Webhook endpoint accessible

### Build Process
```bash
npm run build  # Production build
npm start      # Production server
```

### Recommended Platforms
- Vercel (optimised for Next.js)
- Netlify
- Custom Node.js server

## Maintenance

### Protected Infrastructure

**Never remove without approval:**
- `components/cta-primary.tsx`
- `lib/analytics.ts`
- Theme token section in `globals.css`
- Form fields with `pipelineReason` comments

### Upgrade Strategy

**Next.js Updates:**
- Test thoroughly before upgrading
- Check breaking changes in App Router
- Verify API route compatibility

**Dependency Updates:**
- Keep shadcn/ui dependencies in sync
- Test theme tokens after updates
- Verify Tailwind compilation

## Decision Log

### Why Next.js App Router?
- Modern React patterns (Server Components)
- Better performance
- Simplified routing
- Built-in API routes

### Why shadcn/ui?
- Copy-paste components (no dependency)
- Full control over code
- Token-based theming
- Accessible by default

### Why Server-Side Webhook Forwarding?
- Security (no URL exposure)
- Flexibility (change webhook without client deploy)
- Error handling server-side
- Logging and monitoring

### Why Config-Driven Forms?
- Per-page customisation
- No component changes needed
- Pipeline field protection
- Easy to extend

### Why No Top Navigation?
- CRO best practice for landing pages
- Single goal focus
- Reduces distractions
- Easy to add later if needed

### Why Mobile-First?
- Mobile traffic dominates
- Progressive enhancement
- Better base experience
- Simpler development

## Glossary

**CRO** - Conversion Rate Optimization
**PAS** - Problem-Agitate-Solve copywriting framework
**AIDA** - Attention-Interest-Desire-Action framework
**UTM** - Urchin Tracking Module (URL parameters for attribution)
**OKLCH** - Colour space (Lightness, Chroma, Hue)
**shadcn/ui** - Component library with copy-paste approach

