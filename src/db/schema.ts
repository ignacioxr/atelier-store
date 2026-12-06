// Drizzle schema entry point.
//
// Re-export every table module from here so both the app (`src/db/index.ts`)
// and drizzle-kit (`drizzle.config.ts`) see it.

export * from "./schema/catalog";

// Better Auth tables: run `npm run auth:generate`, then uncomment:
// export * from "./auth-schema";
