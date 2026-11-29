# SnackBasket

An independent educational fullstack e-commerce storefront built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 5.8 (`strict`)**, **Tailwind CSS v4**, **Sequelize**, and **MySQL / TiDB Cloud**.

---

## Key Features

- **Storefront & Catalog**: Server-rendered home, shop, category filtering, search, sorting, and statically generated product detail pages (`generateStaticParams`).
- **Basket & Wishlist**: Client-persisted cart and wishlist (`localStorage`) with validated quantity limits, live stock checks, and responsive mobile layouts.
- **Authentication**: Account registration, sign-in, and sign-out using `bcryptjs` password hashing and `HS256` JWT sessions (`jose`) stored in `HttpOnly` cookies.
- **Transactional Checkout**: Server-side price and stock recalculation inside Sequelize transactions with `SELECT ... FOR UPDATE` row locks (ordered by `productId`) and UUID `idempotencyKey` deduplication.
- **Preview & Database Modes**: Automatically runs in **Preview Mode** using bundled sample catalog data when database credentials are absent, and switches to **Database Mode** when connected to MySQL 8+ or TiDB Cloud over TLS 1.2+.
- **Editorial & Informational Pages**: Blog index and statically generated article pages, brand story, contact form persistence, and sample shipping/privacy notices.

---

## Educational Scope & Limitations

> **Important:** This project is an independent learning application and is **not** a production-ready merchant store.

- No real payments are processed, no card details are collected, and no physical goods are shipped.
- Pricing is in USD with a \$4.99 flat sample shipping fee (waived at \$45.00+ subtotal); taxes are not calculated.
- Product images are original local SVGs, and nutritional/ingredient claims are sample placeholders.
- Password reset, email verification/sending, cross-device cart sync, admin dashboards, and OAuth/social sign-in are intentionally omitted.
- Rate limiting is in-memory for single-instance learning environments; production deployments require distributed rate limiting, security audits, backups, and legal policies.
- Use fictional personal details and test-only credentials during testing.

---

## Architecture

The codebase follows a **Feature-Based Flat Layered Architecture** with strict separation between UI, state orchestration, network requests, pure schemas/helpers, and backend layers:

```text
snackbasket/
├── app/
│   ├── layout.tsx                      # Root Server Component & next/font/google setup
│   ├── globals.css                     # Tailwind CSS v4 @theme tokens & base rules
│   ├── page.tsx                        # Server Component home + Client Island
│   ├── shop/                           # Catalog page (<Suspense>) & SSG [slug] detail
│   ├── blog/                           # Journal index & SSG [slug] article pages
│   ├── cart/, wishlist/, checkout/     # Shopping flow routes
│   ├── account/, contact/              # Auth/order history & contact routes
│   ├── about/, shipping/, privacy/     # Static informational routes
│   └── api/
│       ├── health/route.ts             # GET  /api/health
│       ├── products/route.ts           # GET  /api/products
│       ├── auth/{me,register,login,logout}/route.ts
│       ├── orders/route.ts             # GET, POST /api/orders
│       ├── contact/route.ts            # POST /api/contact
│       └── [...path]/route.ts          # 404 JSON fallback for unknown API paths
├── components/
│   ├── providers/                      # StoreProvider (context + GlobalAlert mount)
│   ├── layout/                         # AnnouncementBar, Header, ModeBanner, Footer, AppShell
│   ├── ui/                             # GlobalAlert, ToastRegion, PageIntro, EmptyState, NoticeBanner
│   ├── home/, blog/, catalog/          # Server & client storefront presentation components
│   └── shop/, cart/, wishlist/, checkout/, account/, contact/
├── hooks/
│   ├── useStore.ts                     # StoreContext consumer hook
│   ├── useSubmitLock.ts                # Synchronous ref-backed double-submit lock
│   ├── useGlobalAlert.ts               # Observable subscription for GlobalAlert
│   └── {feature}/                      # Feature state, effects, and mutation orchestration
├── services/
│   ├── requestDedup.ts                 # In-flight mutating request deduplication
│   ├── apiClient.ts                    # Typed getJson / postJson fetch wrappers
│   └── {feature}/                      # Feature API & localStorage persistence modules
├── helpers/
│   ├── alerts.ts                       # withLoading (400ms/300ms) & declarative dialogs
│   └── {feature}/                      # Zod v4 schemas, seed data, formatters, Tailwind maps
├── types/
│   └── domain.ts                       # Shared domain interfaces
├── server/
│   ├── models/                         # Pure Sequelize schemas & central index.ts associations
│   ├── services/                       # Domain business logic & transactional order service
│   ├── middleware/                     # Origin check, 16KB JSON guard, rate limit, auth, errors
│   └── utils/                          # AppError, no-store JSON helper, JWT cookie utilities
├── scripts/                            # TypeScript DB CLI scripts (check, migrate, seed)
├── tests/                              # Unit tests (*.test.ts) & Playwright E2E (*.spec.mjs)
└── public/                             # Local SVG product & editorial illustrations
```

---

## Getting Started

### Prerequisites

- **Node.js 22+** (verified on Node.js 24) and **npm**
- **MySQL 8+** or **TiDB Cloud** (verified on `8.0.11-TiDB-v8.5.3-serverless`) — optional if running in Preview Mode

### Quick Start (Preview Mode)

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without a `.env` file, the storefront runs in Preview Mode using sample catalog data.

### Database Setup (Fullstack Mode)

1. Create `.env` at the project root (never commit `.env` to version control).
2. Configure the following environment variables:

| Variable | Purpose | Example |
|---|---|---|
| `DB_HOST` | MySQL / TiDB hostname | `gateway01.eu-central-1.prod.aws.tidbcloud.com` |
| `DB_PORT` | Database port (`4000` for TiDB Cloud) | `4000` |
| `DB_NAME` | Dedicated empty schema name | `snackbasket_pilot` |
| `DB_USER` | SQL user | `your_sql_user` |
| `DB_PASSWORD` | SQL user password | `••••••••` |
| `DB_SSL` | Enable TLS 1.2+ (`true` for TiDB Cloud) | `true` |
| `DB_SSL_CA` | Optional custom CA PEM (escape newlines as `\n`) | — |
| `AUTH_SECRET` | Unique random secret (minimum 32 characters) | `openssl rand -hex 32` |
| `APP_ORIGIN` | Exact application origin for CSRF origin checks | `http://localhost:3000` |

3. Create a dedicated empty database schema:

```sql
CREATE DATABASE snackbasket_pilot CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
```

4. Verify connectivity, run the initial migration, seed sample products, and start the dev server:

```bash
npm run db:check
npm run db:migrate
npm run db:seed
npm run dev
```

#### Database & TiDB Notes

- `npm run db:check` verifies connectivity without modifying data.
- `npm run db:migrate` is an **initial migration only**: it aborts immediately if any table exists in the target schema and never runs `force` or `alter` drops. Subsequent schema changes require separate migrations.
- `npm run db:seed` inserts missing sample products only (`findOrCreate`) and never overwrites existing records.
- **TiDB Cloud**: Uses Sequelize's MySQL dialect (`mysql2`) with TLS 1.2+ and `rejectUnauthorized: true`. Foreign keys require TiDB `v8.5.0+`. For production use, provision a least-privilege SQL user restricted to the project schema.

---

## Quality Checks & Testing

```bash
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm test            # Node native unit test runner (tests/*.test.ts)
npm run build       # Production Next.js build
npm run test:e2e    # Playwright E2E storefront & mobile overflow tests
```

- **Playwright Browser Detection**: `playwright.config.mjs` automatically detects Google Chrome on Linux (`/usr/bin/google-chrome`) and Windows (`C:\Program Files\Google\Chrome\Application\chrome.exe`), or falls back to Playwright's installed Chromium (`npx playwright install chromium`).
- **Optional Database E2E Suite**: Runs account registration, transactional checkout, idempotency replay, order history, and logout against a connected database (creates fictional records in the configured schema only; ensure `APP_ORIGIN=http://127.0.0.1:3000`):

```bash
RUN_DB_TESTS=true npm run test:e2e
```

---

## Security & Dependency Notes

- **Security Headers**: Configured in `next.config.mjs` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`).
- **Mutation Protection**: Mutating endpoints validate `Origin` against `APP_ORIGIN`, enforce `application/json`, cap payloads at 16 KB, and rate-limit per IP.
- **Dependencies**: `package.json` includes a `uuid` override (`^11.1.0`) under `sequelize` to avoid older vulnerable transitive releases.
