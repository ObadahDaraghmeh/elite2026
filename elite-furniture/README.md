# Elite Furniture — Next‑Gen Website + Built‑In Admin System (2026-ready)

This repo is a modern furniture showroom + e‑commerce front end **with an in‑site admin panel** so you can:
- Log in as admin
- Add products (photos, descriptions, dimensions, pricing, variants like colors / chair counts)
- Create weekly promotions
- Apply **category discounts** (e.g., “10% off all Living Room”) with one toggle — **without changing every product’s stored price**
- Publish instantly to the public

It’s built with:
- **Next.js (App Router)** + TypeScript
- **Tailwind CSS** + Framer Motion animations
- **Supabase** (Auth + Postgres + Storage) for a clean, scalable “backed up system”

---

## 1) Quick Start

### A) Create Supabase project
1. Create a Supabase project
2. In Supabase: run `supabase/schema.sql` in the SQL Editor
3. Create a Storage bucket named: `products`
4. Add the Storage policies listed near the bottom of `supabase/schema.sql`

### B) Configure environment variables
Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
```

### C) Install + run
```bash
npm i
npm run dev
```

Open:
- Public site: http://localhost:3000
- Admin login: http://localhost:3000/admin

---

## 2) Make yourself an Admin (one-time)

1. Go to `/admin` and create/login a user using email + password
2. In Supabase SQL editor, set your role:

```sql
update public.profiles
set role = 'admin'
where email = 'you@example.com';
```

Now you can manage products + promotions inside the website.

---

## 3) What makes it “Elite” (Design + Conversion)

- A **gallery-grade** homepage (animated “Room Portals”, scroll reveals, ambient aurora background)
- “Affordable luxury” positioning: premium look, transparent value, financing CTA always visible
- Promotions system that makes sales fast: one-click category discounts + weekly specials carousel
- A built-in **lead engine**: sticky “Call/Text”, “Schedule Showroom Visit”, and “Save to Moodboard”
- Local SEO friendly sections: Locations, About, Policies

---

## 4) Deployment

Works well on Vercel or any Node hosting.
Remember to set the same env vars in your host dashboard.

---

## 5) Customization Hotspots

- Branding copy: `app/page.tsx`
- “ELITE stands for …”: `components/EliteMeaning.tsx`
- Locations: `app/locations/page.tsx` (or manage in Admin panel)
- Policies: `app/policies/page.tsx` (or manage in Admin panel)
- Theme + colors: `app/globals.css`
