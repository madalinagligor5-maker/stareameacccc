# Starea mea

PWA de wellness ADHD, în română. Fiecare sesiune pornește cu „Care e starea mea acum?" —
energie, focus, dispoziție — și restul aplicației se adaptează la răspuns.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui (Base UI) · Supabase
(Auth + Postgres) · Stripe · Zustand · PWA (manifest + service worker).

## Pornire locală

```bash
npm install
npm run dev
```

Aplicația pornește la [http://localhost:3000](http://localhost:3000). Fără niciun `.env.local`,
merge complet local: check-in-urile, task-urile, jurnalul și sesiunile de focus se salvează în
`localStorage` (vezi `lib/store.ts`), iar autentificarea/plățile arată un mesaj blând că nu sunt
încă conectate, în loc să crape.

## Conectarea Supabase (Auth + Bază de date)

1. Creează un proiect pe [supabase.com](https://supabase.com).
2. Rulează `supabase/schema.sql` în SQL Editor — creează `profiles`, `check_ins`, `tasks`,
   `journal_entries`, `focus_sessions`, toate cu Row Level Security.
3. Copiază `.env.local.example` în `.env.local` și completează `NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` din Project Settings → API.
4. Pentru login cu Google, activează providerul Google în Supabase Auth și adaugă
   `<domeniul-tău>/auth/callback` ca redirect URL.

> Notă: datele din aplicație (task-uri, check-in-uri etc.) folosesc momentan store-ul local
> (`lib/store.ts`), nu tabelele Supabase — schema e pregătită pentru următorul pas de conectare
> a CRUD-ului la Supabase în loc de `localStorage`.

## Conectarea Stripe (abonamente)

1. Creează 3 prețuri în Stripe: lunar (34 lei), anual (249 lei), lifetime (449 lei, plată unică).
2. Completează în `.env.local`: `STRIPE_SECRET_KEY`, `STRIPE_PRICE_LUNAR`, `STRIPE_PRICE_ANUAL`,
   `STRIPE_PRICE_LIFETIME`.
3. Pentru webhook-uri locale: `stripe listen --forward-to localhost:3000/api/stripe/webhook`,
   apoi pune secretul afișat în `STRIPE_WEBHOOK_SECRET`.
4. În development, poți testa ecranele Premium fără Stripe din Setări → „Mod testare Premium"
   (dispare automat în build-ul de producție).

## Structură

- `app/(marketing)` — landing page publică
- `app/(app)` — aplicația autentificată: Dashboard, Task-uri, Focus, Jurnal, Resurse, Setări
- `app/login`, `app/inregistrare` — autentificare
- `app/api/stripe` — checkout, portal de facturare, webhook
- `lib/store.ts` — starea aplicației (Zustand + persist)
- `lib/supabase/` — client browser/server + middleware de sesiune
- `supabase/schema.sql` — schema SQL cu RLS

## Deploy pe Vercel

```bash
vercel
```

Adaugă toate variabilele din `.env.local.example` în Environment Variables din Vercel, apoi
setează `NEXT_PUBLIC_SITE_URL` la domeniul de producție (folosit în redirect-urile Stripe).
