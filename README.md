# NEMESIS ESPORTS — Command Deck

> India's most technically credible esports organization. Built on Next.js 14 with Supabase and Brevo.

## Stack
- **Framework:** Next.js 14 (App Router, TypeScript)
- **Database:** Supabase (PostgreSQL + Realtime)
- **Email:** Brevo (Transactional via API)
- **Styling:** Vanilla CSS Modules

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.local` and fill in your keys:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `BREVO_API_KEY`
3. Run the SQL schema in Supabase SQL Editor (`supabase-schema.sql`)
4. Start dev server: `npm run dev`

## Deploy
Deploy on [Vercel](https://vercel.com) — connect this GitHub repo and add the env variables in the Vercel dashboard.
