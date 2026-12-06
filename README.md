# Atelier Store

Next.js (App Router) + TypeScript + Tailwind CSS, with Better Auth, Drizzle ORM and Neon Postgres.

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in DATABASE_URL and BETTER_AUTH_SECRET
npm run dev
```

`DATABASE_URL` is required: `dev` and `build` fail fast without it.

## Layout

| Path | Purpose |
| --- | --- |
| `src/db/index.ts` | Drizzle client over Neon's HTTP driver |
| `src/db/schema.ts` | Schema entry point; re-export table modules here |
| `drizzle.config.ts` | drizzle-kit config; migrations go to `drizzle/` |
| `src/lib/auth.ts` | Better Auth server instance (Drizzle adapter) |
| `src/lib/auth-client.ts` | Better Auth React client |
| `src/app/api/auth/[...all]/route.ts` | Better Auth route handler |

## Scripts

| Script | Does |
| --- | --- |
| `npm run typecheck` | Generate Next route types, then `tsc --noEmit` |
| `npm run auth:generate` | Write Better Auth tables to `src/db/auth-schema.ts` |
| `npm run db:generate` | Create a SQL migration from the schema |
| `npm run db:migrate` | Apply migrations |
| `npm run db:push` | Push the schema directly (prototyping) |
| `npm run db:studio` | Open Drizzle Studio |

## Adding the auth tables

1. Enable a sign-in method in `src/lib/auth.ts`.
2. `npm run auth:generate`
3. Uncomment `export * from "./auth-schema"` in `src/db/schema.ts`.
4. `npm run db:generate && npm run db:migrate`
