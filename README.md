# Subscription API Template

Generic Turborepo scaffold for subscription-style API workflows: Next.js web app, Node/Fastify API, Prisma + PostgreSQL data layer, Stripe integration surface, and a TypeScript SDK with embeddable web components for checkout, paywall, and subscription management.

## Status

Public reference architecture. Mock endpoints; not production-deployed. Designed as a starting point for multi-tenant subscription billing.

The repository ships with placeholder configuration only. No real customer data, no real Stripe keys, no production database URLs, no live deployment details.

## What it does

This template demonstrates a working monorepo separation for a typical subscription-billing product:

- A Next.js web app that consumes the SDK.
- A Fastify API that owns persistence (Prisma + Postgres) and the Stripe integration surface.
- A TypeScript SDK that wraps the API for third-party consumers and ships with embeddable web components.
- A shared UI package and a Zod-based config package for validated tenant configuration.

## Architecture

```
apps/
├── web/          # Next.js App Router (TypeScript, Tailwind, shadcn/ui-style)
└── api/          # Node/Fastify + Prisma + Postgres

packages/
├── ui/           # Shared React components
├── sdk/          # TypeScript SDK + embeddable web components (checkout, manage-subscription, paywall)
└── config/       # Zod schemas + tenant configuration
```

## Tech stack

- **Build**: Turborepo monorepo with npm workspaces
- **Web**: Next.js (App Router) + TypeScript + Tailwind CSS
- **API**: Fastify + TypeScript
- **Data**: Prisma ORM + PostgreSQL
- **Payments**: Stripe SDK + webhook handling
- **SDK**: tsup-built dual-output (ESM + web component)
- **Validation**: Zod throughout
- **Email**: Resend
- **Auth**: JWT-based

## Setup

```bash
git clone https://github.com/<your-user>/subscription-api-template.git
cd subscription-api-template
npm install

cp .env.example .env                          # then edit with your local values
npm run db:setup                              # if you have a local Postgres ready
npm run dev                                   # starts web + api in parallel via Turbo
```

See `setup-local.md` for the mock-endpoint setup that lets you run the stack with fake environment values.

## Environment variables

See `.env.example` for the full list. The relevant fields are:

- `DATABASE_URL` - PostgreSQL connection string
- `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET` - Stripe payment integration
- `RESEND_API_KEY` - Transactional email
- `AUTH_SECRET` - JWT signing key
- `SENTRY_DSN` - Optional error tracking
- `NODE_ENV`, `PORT`, `API_PORT`, `CORS_ORIGIN` - Runtime configuration

## Example workflow

```bash
# 1. Edit .env with placeholder values (or real ones if running for real).
# 2. Start dev servers:
npm run dev
# Web:  http://localhost:3000
# API:  http://localhost:3001
# Docs: http://localhost:3001/docs
```

The API returns mock data for `/api/subscriptions` and `/api/users` when the database connection is missing, so the web app renders without a working DB during exploration.

## What is not included

- A real `.env` - only `.env.example` ships, with placeholder values.
- A real database. The Prisma schema is defined; you bring your own Postgres.
- A real Stripe account. `.env.example` ships with neutral `CHANGEME` placeholder values so the template can be cloned and run locally without any real provider credentials.
- Any customer data, real subscription records, or production logs.
- Deployment configuration for any specific cloud account.

## Notes on design

- **Monorepo separation**: web and API are independent apps under `apps/`; shared TypeScript libraries live in `packages/`. The SDK exports both a TypeScript-native API and an embeddable web component, so the same code can ship in React apps or as a `<subscription-checkout>` tag in any HTML page.
- **Validated config**: `packages/config/src/index.ts` defines the env-var schema with Zod. The schema enforces format-specific checks on provider keys (Stripe and Resend prefixes) and a minimum `AUTH_SECRET` length. Misconfigured environments fail at boot. The `.env.example` file uses neutral `CHANGEME` placeholders that developers replace with real values in their local `.env`.
- **Type-safe SDK**: every API call in `packages/sdk/src/sdk.ts` is typed end-to-end via the shared `types/` definitions, so the web app and any third-party consumer see the same interface.

## License

MIT
