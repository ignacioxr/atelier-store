// Replaces all catalog data with the development seed.
// Run with `npm run db:seed` (after `npm run db:migrate`).
//
// Everything runs in one `db.batch`, which the neon-http driver executes as a
// single transaction, so a failed seed leaves the previous data in place.
// Foreign keys are resolved by slug inside the inserts, because ids generated
// earlier in the batch are not available to later statements.

import { sql } from "drizzle-orm";

import { db } from "./index";
import { categories, products, productStock } from "./schema";
import { seedCategories, seedProducts } from "./seed-data";

async function main() {
  const now = Date.now();

  const categoryId = (slug: string) => sql`(select ${categories.id} from ${categories} where ${categories.slug} = ${slug})`;
  const productId = (slug: string) => sql`(select ${products.id} from ${products} where ${products.slug} = ${slug})`;

  await db.batch([
    // product_stock rows go with their products (on delete cascade).
    db.delete(products),
    db.delete(categories),
    db.insert(categories).values(seedCategories),
    db.insert(products).values(
      seedProducts.map((p, i) => {
        // Newest first: one minute apart, in seed order.
        const createdAt = new Date(now - i * 60_000);
        return {
          slug: p.slug,
          categoryId: categoryId(p.categorySlug),
          name: p.name,
          description: p.description,
          details: p.details,
          priceCents: p.priceCents,
          colorName: p.colorName,
          colorCount: p.colorCount,
          badge: p.badge ?? null,
          image: p.image,
          gallery: p.gallery,
          createdAt,
          updatedAt: createdAt,
        };
      }),
    ),
    db.insert(productStock).values(
      seedProducts.flatMap((product) =>
        product.stock.map(({ size, quantity }, position) => ({
          productId: productId(product.slug),
          size,
          position,
          quantity,
        })),
      ),
    ),
  ]);

  const stockRows = seedProducts.reduce((sum, p) => sum + p.stock.length, 0);
  console.log(
    `Seeded ${seedCategories.length} categories, ${seedProducts.length} products, ${stockRows} stock rows.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
