// Catalog tables: categories ──< products ──< product_stock.
//
// Stock is tracked per size, but a stock row is only a count: it has no SKU,
// price or colour of its own (those would make it a product variant).

import { relations, sql } from "drizzle-orm";
import { check, index, integer, jsonb, pgTable, text, timestamp, unique } from "drizzle-orm/pg-core";

export type Img = { src: string; alt: string };

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

/** Product types (T-shirts, Outerwear…), not departments like Women/Men. */
export const categories = pgTable("categories", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  ...timestamps,
});

export const products = pgTable(
  "products",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    slug: text("slug").notNull().unique(),
    categoryId: integer("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "restrict" }),
    name: text("name").notNull(),
    description: text("description").notNull(),
    details: text("details").array().notNull().default(sql`'{}'::text[]`),
    /** Integer cents: 39000 = $390. */
    priceCents: integer("price_cents").notNull(),
    colorName: text("color_name").notNull(),
    /** Display only ("4 colours"); colours are not separate products yet. */
    colorCount: integer("color_count").notNull().default(1),
    badge: text("badge"),
    /** Card image and first gallery image. */
    image: jsonb("image").$type<Img>().notNull(),
    /** Additional views shown on the product page. */
    gallery: jsonb("gallery").$type<Img[]>().notNull().default([]),
    ...timestamps,
  },
  (t) => [
    index("products_category_id_idx").on(t.categoryId),
    index("products_created_at_idx").on(t.createdAt),
    check("products_price_cents_nonnegative", sql`${t.priceCents} >= 0`),
    check("products_color_count_positive", sql`${t.colorCount} >= 1`),
  ],
);

export const productStock = pgTable(
  "product_stock",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    productId: integer("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    /** "M", "EU 38" or "One size". */
    size: text("size").notNull(),
    /** Display order of the sizes within a product. */
    position: integer("position").notNull(),
    quantity: integer("quantity").notNull().default(0),
    ...timestamps,
  },
  (t) => [
    unique("product_stock_product_id_size_unique").on(t.productId, t.size),
    check("product_stock_quantity_nonnegative", sql`${t.quantity} >= 0`),
  ],
);

export const categoriesRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  category: one(categories, { fields: [products.categoryId], references: [categories.id] }),
  stock: many(productStock),
}));

export const productStockRelations = relations(productStock, ({ one }) => ({
  product: one(products, { fields: [productStock.productId], references: [products.id] }),
}));
