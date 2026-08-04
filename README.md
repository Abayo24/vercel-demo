# NguvuKE

A mobile-first ecommerce site for a Kenyan supplement brand. Customers browse and buy in KES; checkout hands off
to a pre-filled WhatsApp message instead of a card payment gateway. Built with Next.js 15 (App Router), TypeScript,
Tailwind CSS, React Hook Form + Zod, and a small admin dashboard for managing products and orders.

## Quick start

```bash
npm install
cp .env.example .env.local     # then edit the values, see below
npm run dev                    # http://localhost:3000
```

To try the admin dashboard: go to `/admin/login` and sign in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in
`.env.local`.

## Environment variables (`.env.local`)

| Variable | What it's for |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | International format, no `+` — e.g. `2547XXXXXXXX`. Every "Buy on WhatsApp" / checkout / consultation link uses this. **Currently a placeholder — set this before going live.** |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Login for `/admin`. Change these before deploying anywhere public. |
| `ADMIN_SESSION_SECRET` | Random string (32+ chars) used to sign the admin session cookie. Generate one with `openssl rand -base64 32`. |
| `NEXT_PUBLIC_SITE_URL` | Used for the sitemap, canonical URLs, and Open Graph tags. |

## How ordering works

There's no payment gateway. Checkout collects name, phone, email, county, town, address, and notes (validated with
Zod + React Hook Form), then:

1. Posts the order to `/api/orders`, which validates it again server-side and saves it to the data store.
2. Opens `https://wa.me/<number>?text=<encoded order message>` in a new tab so the customer can send it to you
   directly.
3. The order also shows up immediately in `/admin/orders`, where you can move it through
   pending → confirmed → delivered (or cancel it).

## Architecture notes

- **Data layer**: `lib/data/store.ts` is the *only* file that reads/writes data — everything else (pages, API
  routes) calls its functions rather than touching storage directly. It currently reads/writes `data/store.json`
  on disk, seeded from `lib/data/products.ts` (run `npm run seed` to reset it back to the original catalog).
  **To move to a real database** (Postgres, Supabase, etc.), you only need to rewrite the functions in this one
  file — nothing else changes.
- **Why a JSON file and not a database?** It keeps the project runnable with zero external setup. The trade-off:
  writing to disk only works in a persistent runtime (local dev, a VM, a Docker container). **Serverless hosts
  like Vercel have a read-only filesystem in production**, so admin edits won't persist there until you swap this
  for a real database — the data layer is intentionally isolated so that's a small, contained change.
- **Cart / wishlist / recently viewed** live in `localStorage` via React Context (`lib/cart-context.tsx`, etc.),
  since these should feel instant and survive a refresh without needing an account.
- **Client components that only have a `productId`** (cart page, sticky cart bar, recently viewed) fetch the live
  catalog once from `/api/products` and cache it in memory (`lib/hooks/use-product-catalog.ts`) — this is what
  makes admin-added/edited products show up across the site without a rebuild.
- **Auth**: admin sessions are a signed JWT (via `jose`) in an httpOnly cookie, checked in `middleware.ts` (redirects
  unauthenticated visitors) and again in the dashboard layout (defense in depth). There's no user-facing login —
  customers don't need accounts to order.
- **Rate limiting** (`lib/rate-limit.ts`) is a simple in-memory sliding window. Fine for a single instance; if you
  deploy across multiple serverless instances, swap it for something shared (Upstash Redis, etc.).
- **SEO**: uses the native Next.js Metadata API (`generateMetadata`, `app/sitemap.ts`, `app/robots.ts`) rather than
  `next-seo` — `next-seo` targets the older Pages Router; the App Router's built-in metadata API is the current
  recommended approach and covers everything in the brief (canonical URLs, Open Graph, Twitter cards, JSON-LD for
  Product/FAQ/Breadcrumb/BlogPosting schema).
- **Product images** are generated placeholder SVGs (`public/products/*.svg`) so the project runs with zero
  external image dependencies. Swap `images: [...]` in `lib/data/products.ts` (or the admin product form) for real
  photography — `next/image` and the remote-pattern config in `next.config.ts` are already set up for
  `images.unsplash.com` and `res.cloudinary.com` as examples.

## What's implemented vs. simplified

Implemented: all pages from the brief (home, shop, product detail, categories, about, FAQs, contact, blog, cart,
checkout, privacy policy, terms), search, category + sort + pagination, wishlist, recently viewed, stock
indicators, discount badges, WhatsApp buy buttons throughout, sticky mobile cart bar, dark/light mode, admin
dashboard (products CRUD + orders with status management), security headers, CSP, rate limiting, honeypot spam
protection, Zod validation client + server side, full SEO (sitemap/robots/JSON-LD/canonical/OG), accessibility
(skip link, focus states, ARIA labels, reduced-motion support).

Simplified, to keep this a runnable, non-bloated starting point rather than a sprawling framework:

- **Product comparison** and **infinite scroll** aren't wired up (pagination is). Both are straightforward
  additions on top of the existing `ProductGrid`/`shop` page if you want them.
- **CAPTCHA**: only a honeypot field is implemented (invisible field bots fill in, humans don't). Good first line
  of defense; add hCaptcha/Turnstile to the contact/newsletter routes if spam becomes an issue.
- **Promo codes / shipping calculator**: not implemented — the brief's WhatsApp-confirmation flow means pricing is
  finalized in conversation with the customer anyway, so this was left for whenever you add real payment.
- **Analytics dashboard / banner management / blog management / customer database / review moderation** in
  admin: the admin dashboard covers products and orders (the two things needed to actually run the shop day to
  day). The other admin sections from the brief are natural follow-ups once you're on a real database.

## Scripts

- `npm run dev` — local development
- `npm run build` / `npm run start` — production build and run
- `npm run seed` — reset `data/store.json` back to the original product catalog (keeps existing orders)
- `npm run lint` — ESLint

## Deploying

Any Node hosting works out of the box (`npm run build && npm run start`). If you deploy to a serverless platform
(Vercel, Netlify, etc.), remember the data-layer caveat above — admin product/order edits won't persist between
requests until `lib/data/store.ts` is backed by a real database instead of the local JSON file.
