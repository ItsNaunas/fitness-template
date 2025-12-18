# Installation Guide

Quick start guide for setting up the Naunas CRO Template.

## Prerequisites

- Node.js 18.0.0 or higher
- npm, yarn, or pnpm

## Step-by-Step Installation

### 1. Install Dependencies

```bash
npm install
```

This will install:
- Next.js 14+ (App Router)
- React 18+
- TypeScript
- Tailwind CSS
- shadcn/ui dependencies
- Utility libraries

### 2. Create Environment Variables

Create a `.env.local` file in the project root:

```bash
# Copy this structure into .env.local

# Server-side (required for form submissions)
LEAD_WEBHOOK_URL=https://your-n8n-instance.com/webhook/leads

# Public variables
NEXT_PUBLIC_SITE_NAME=Your Site Name
NEXT_PUBLIC_PRIMARY_CTA_TEXT=Get My Free Audit
```

See `ENV_SETUP.md` for detailed documentation.

### 3. Integrate Theme Tokens

Open `app/globals.css` and locate the theme token slot:

```css
:root {
  /* ============================================
     THEME TOKENS SLOT - PASTE FULL THEME HERE
     ============================================ */
}
```

Paste your complete Naunas theme tokens (OKLCH colour values) into this section.

**Important:**
- Do not convert OKLCH to hex
- Do not rename tokens
- Include both `:root` and `.dark` tokens

### 4. Verify Installation

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see:
- Hero section with headline and CTA
- All 7 landing page sections
- Mobile-responsive layout
- No console errors

### 5. Test Form Submission

If you configured `LEAD_WEBHOOK_URL`:
1. Scroll to the final CTA section
2. Fill out the form (name + email)
3. Submit
4. Check your webhook endpoint received the data

If webhook URL is not set, you'll see a configuration error message.

## Common Issues

### "Module not found" errors

**Solution:** Delete node_modules and reinstall

```bash
rm -rf node_modules package-lock.json
npm install
```

### Styling not working

**Solution:** Check theme tokens are pasted in `app/globals.css`

### Form not submitting

**Solution:** Check `LEAD_WEBHOOK_URL` is set in `.env.local`

### TypeScript errors

**Solution:** Rebuild the project

```bash
rm -rf .next
npm run dev
```

## Next Steps

After successful installation:

1. **Customise copy** - Edit section files in `components/sections/`
2. **Test on mobile** - Use browser dev tools responsive mode
3. **Integrate analytics** - Wire up `lib/analytics.ts` to your provider
4. **Deploy** - Push to Vercel or your hosting platform

See `README.md` for complete documentation.

