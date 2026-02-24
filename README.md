# REMAIN

REMAIN is a time-awareness landing experience that helps people visualize how much of the year has passed and how many days remain.

The site combines a circular year-progress ring, insight cards, feature highlights, pricing tiers, and a final conversion CTA to communicate the product clearly.

## Product Highlights

- Circular year progress visualization with remaining-day emphasis
- Animated, section-based storytelling for product positioning
- Responsive marketing layout with reusable UI primitives
- Clean Next.js App Router setup for fast production builds

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- shadcn-style UI components
- Framer Motion
- Lucide icons

## Project Structure

- `app/` - root layout, global styles, and page entry
- `components/landing/` - marketing page sections
- `components/ui/` - shared UI primitives
- `lib/` - utility helpers
- `public/` - static assets

## Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the dev server:

   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000`.

## Production Checks

Run these before pushing:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deployment

This project can be deployed to Vercel or any Node.js host that supports Next.js.

- Build: `npm run build`
- Start: `npm run start`

## GitHub Push Checklist

- Ensure `.env` files are not committed
- Ensure build artifacts (`.next`, `node_modules`) are ignored
- Run lint + type check + production build
- Push only source and project configuration files
