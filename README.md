# Nebro Company — Next.js reconstruction

A Next.js App Router implementation of the Nebro healthcare technology website. It retains the existing visual system and responsive behavior while authoring public pages in TSX and local TypeScript data modules.

## Run locally
- Node.js 20.9+
- `npm install`
- `npm run dev` then open http://localhost:3000
- `npm run build` for a production build

## Routes
`/`, `/about`, `/products`, `/industries`, `/case-studies`, `/resources`, `/contact`, `/admin`, `/login`.

Public marketing copy, navigation, service descriptions, products, industries, and case studies are maintained in `app/`, `components/`, and `data/`. Public pages do not read content from the legacy `content/` directory or from the Supabase CMS. Supabase remains in use for authentication, admin operations, contact inquiries, and the interactive assistant. Local vendor assets and Supabase migrations/Edge Functions remain under `public/`.

## Backend configuration
Review `public/supabase-config.js` and provide your own Supabase project URL and anon key through environment variables before deployment. Never expose service-role keys in browser code. Apply the SQL migrations in order and deploy the Edge Functions separately. Changes made through the admin content editor do not replace public marketing copy, which is project-owned in TSX and `data/`.

## Follow-up hardening
The admin UI and existing scripts were designed for a static-site runtime. Before production, migrate admin data operations to authenticated server actions/API routes, enforce authorization with Supabase RLS, and replace any demo/in-memory data paths. Review all HTML-injected markup and browser scripts for accessibility and security as part of that migration.
