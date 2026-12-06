// Catalog reads for the storefront.
//
// The catalog is the same for every visitor, so each read is a cached function:
// pages that use them stay prerendered (Cache Components). Tags let a future
// admin or stock update refresh them with `revalidateTag` / `updateTag`:
//   "products"         every catalog read
//   "product:<slug>"   one product page

import { asc, desc, eq, ne, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/db";
import { categories, products, productStock } from "@/db/schema";
import type { Product } from "@/lib/catalog";

const withCategoryAndStock = {
  category: { columns: { slug: true, name: true } },
  stock: { columns: { size: true, quantity: true }, orderBy: asc(productStock.position) },
} as const;

type ProductRow = NonNullable<
  Awaited<ReturnType<typeof db.query.products.findFirst<{ with: typeof withCategoryAndStock }>>>
>;

/** Maps a database row to the shape the storefront components use. */
function toProduct(row: ProductRow): Product {
  return {
    slug: row.slug,
    name: row.name,
    category: row.category,
    price: row.priceCents / 100,
    colors: row.colorCount,
    colorName: row.colorName,
    image: row.image,
    gallery: row.gallery,
    description: row.description,
    details: row.details,
    variants: row.stock.map((s) => ({ size: s.size, stock: s.quantity })),
    badge: row.badge ?? undefined,
  };
}

export async function getProductSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");

  const rows = await db.select({ slug: products.slug }).from(products);
  return rows.map((row) => row.slug);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  "use cache";
  cacheTag("products", `product:${slug}`);
  cacheLife("hours");

  const row = await db.query.products.findFirst({
    where: eq(products.slug, slug),
    with: withCategoryAndStock,
  });
  return row ? toProduct(row) : undefined;
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");

  const rows = await db.query.products.findMany({
    with: withCategoryAndStock,
    orderBy: [desc(products.createdAt), desc(products.id)],
    limit,
  });
  return rows.map(toProduct);
}

/** Other products: same category first, then the newest of the rest. */
export async function getRelatedProducts(
  product: Pick<Product, "slug" | "category">,
  count = 4,
): Promise<Product[]> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");

  const categoryId = db
    .select({ id: categories.id })
    .from(categories)
    .where(eq(categories.slug, product.category.slug));

  const rows = await db.query.products.findMany({
    where: ne(products.slug, product.slug),
    with: withCategoryAndStock,
    orderBy: [
      desc(sql`${products.categoryId} = (${categoryId})`),
      desc(products.createdAt),
      desc(products.id),
    ],
    limit: count,
  });
  return rows.map(toProduct);
}
