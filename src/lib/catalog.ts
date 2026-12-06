// Storefront types and helpers, plus static editorial content.
// Products, categories and stock come from the database: see
// src/db/queries/catalog.ts. Photography: Unsplash (https://unsplash.com/license).

import type { Img } from "@/db/schema/catalog";

export type { Img };

/** Stock for one size (a `product_stock` row), not a product variant. */
export type Variant = { size: string; stock: number };

export type Product = {
  slug: string;
  name: string;
  category: { slug: string; name: string };
  /** Whole currency units (the database stores cents). */
  price: number;
  colors: number;
  colorName: string;
  /** Card / first gallery image. */
  image: Img;
  /** Additional gallery views shown on the product page. */
  gallery: Img[];
  description: string;
  details: string[];
  /** One entry per size; one-size items have a single "One size" variant. */
  variants: Variant[];
  badge?: string;
};

export type Collection = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  image: Img;
};

/** Homepage "Shop by category" tile (a department, not a `categories` row). */
export type CategoryTile = { slug: string; title: string; image: Img };

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export const hero = {
  eyebrow: "Autumn–Winter 2026",
  title: "The Quiet Season",
  description: "Deep reds, soft wool and considered tailoring for the colder months.",
  image: {
    src: unsplash("photo-1483985988355-763728e1935b"),
    alt: "Woman in a burgundy wool coat and sunglasses carrying shopping bags",
  },
} satisfies Omit<Collection, "slug">;

export const featuredCollections: Collection[] = [
  {
    slug: "city-outerwear",
    eyebrow: "Collection",
    title: "City Outerwear",
    description: "Check wool coats cut long and easy, made for walking.",
    image: {
      src: unsplash("photo-1485968579580-b6d095142e6e"),
      alt: "Woman in a long green check coat on a city street",
    },
  },
  {
    slug: "evening",
    eyebrow: "Collection",
    title: "After Hours",
    description: "Volume, tulle and soft colour for the evening.",
    image: {
      src: unsplash("photo-1581044777550-4cfa60707c03"),
      alt: "Woman in a pink off-the-shoulder tulle dress in a golden field",
    },
  },
];

/* --- Stock ---------------------------------------------------------- */

export const LOW_STOCK_THRESHOLD = 3;

export type StockState = "in-stock" | "low-stock" | "sold-out";

export const stockState = (units: number): StockState =>
  units <= 0 ? "sold-out" : units <= LOW_STOCK_THRESHOLD ? "low-stock" : "in-stock";

export const totalStock = (product: Product) => product.variants.reduce((sum, v) => sum + v.stock, 0);

export const isOneSize = (product: Product) => product.variants.length === 1 && product.variants[0].size === "One size";

export const categoryTiles: CategoryTile[] = [
  {
    slug: "women",
    title: "Women",
    image: { src: unsplash("photo-1475180098004-ca77a66827be"), alt: "Woman in a chevron knit sweater by a lake" },
  },
  {
    slug: "men",
    title: "Men",
    image: { src: unsplash("photo-1487222477894-8943e31ef7b2"), alt: "Man in a tan leather jacket and round sunglasses" },
  },
  {
    slug: "shoes",
    title: "Shoes",
    image: { src: unsplash("photo-1543163521-1bf539c55dd2"), alt: "Blue floral pointed pumps on a pale blue set" },
  },
  {
    slug: "jewellery",
    title: "Jewellery",
    image: { src: unsplash("photo-1535632066927-ab7c9ab60908"), alt: "Sapphire and crystal drop earrings on a monstera leaf" },
  },
];

export const editorial = {
  eyebrow: "The Atelier",
  title: "Made slowly, in small runs",
  description: "Every piece is cut and finished by hand in our workshop, a few dozen at a time.",
  image: {
    src: unsplash("photo-1445205170230-053b83016050"),
    alt: "Shop window lit at dusk with neutral coats and knitwear on rails",
  },
};

export const story = {
  eyebrow: "Journal",
  title: "Notes from the Riviera",
  description:
    "Printed silks, warm light and long lunches: a look at the resort pieces that travel well, and the coastline that inspired them.",
  image: {
    src: unsplash("photo-1496747611176-843222e1e57c"),
    alt: "Floral wrap dress moving in the wind beside the sea",
  },
};

export const services = [
  { title: "Complimentary shipping", body: "Free express delivery on every order." },
  { title: "Easy returns", body: "Return within 30 days, collected from your door." },
  { title: "Gift wrapping", body: "Every order arrives in our signature box." },
  { title: "Client services", body: "Advisors available seven days a week." },
];

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatPrice = (amount: number) => priceFormat.format(amount);
