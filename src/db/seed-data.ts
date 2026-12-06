// Development seed for the catalog tables (formerly the sample data in
// src/lib/catalog.ts). Photography: Unsplash (https://unsplash.com/license).
//
// Products are listed newest first; the seed gives them descending
// `created_at` values so "New arrivals" keeps this order.

import type { Img } from "./schema/catalog";

type SeedCategory = { slug: string; name: string };

type SeedProduct = {
  slug: string;
  categorySlug: string;
  name: string;
  priceCents: number;
  colorCount: number;
  colorName: string;
  badge?: string;
  image: Img;
  gallery: Img[];
  description: string;
  details: string[];
  /** In display order; one-size items have a single "One size" entry. */
  stock: { size: string; quantity: number }[];
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

/** Close-up of an Unsplash photo: 3:4 crop around a focal point (x/y 0–1, zoom ≥ 1). */
const detail = (id: string, x: number, y: number, zoom: number) =>
  `${unsplash(id)}?fit=crop&ar=3:4&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${zoom}`;

export const seedCategories: SeedCategory[] = [
  { slug: "t-shirts", name: "T-shirts" },
  { slug: "outerwear", name: "Outerwear" },
  { slug: "knitwear", name: "Knitwear" },
  { slug: "shirts", name: "Shirts" },
  { slug: "eyewear", name: "Eyewear" },
  { slug: "jewellery", name: "Jewellery" },
  { slug: "shoes", name: "Shoes" },
];

const TEE = "photo-1521572163474-6864f9cf17ab";
const BOMBER = "photo-1591047139829-d91aecb6caea";
const PONCHO = "photo-1434389677669-e08b4cac3105";
const SHIRT = "photo-1558171813-4c088753af8f";
const SUNGLASSES = "photo-1511499767150-a48a237f0083";
const HOOPS = "photo-1617038220319-276d3cfab638";
const BRACELET = "photo-1611591437281-460bfbe1220a";
const RUNNER = "photo-1560769629-975ec94e6a86";

export const seedProducts: SeedProduct[] = [
  {
    slug: "heavyweight-tee",
    categorySlug: "t-shirts",
    name: "Heavyweight cotton tee",
    priceCents: 39000,
    colorCount: 4,
    colorName: "Optic white",
    badge: "New",
    image: { src: unsplash(TEE), alt: "Model wearing a plain white crew-neck T-shirt" },
    gallery: [
      { src: detail(TEE, 0.5, 0.12, 2.4), alt: "Close-up of the ribbed crew neckline" },
      { src: detail(TEE, 0.45, 0.85, 2.2), alt: "Close-up of the straight hem in dense cotton jersey" },
    ],
    description:
      "A boxy crew-neck T-shirt in dense 300 g/m² cotton jersey that holds its shape wash after wash. Cut slightly long with dropped shoulders.",
    details: ["100% organic cotton", "Ribbed crew neck", "Relaxed fit, true to size", "Machine wash at 30°C", "Made in Portugal"],
    stock: [
      { size: "XS", quantity: 12 },
      { size: "S", quantity: 8 },
      { size: "M", quantity: 0 },
      { size: "L", quantity: 5 },
      { size: "XL", quantity: 2 },
    ],
  },
  {
    slug: "bomber-rust",
    categorySlug: "outerwear",
    name: "Technical bomber",
    priceCents: 139000,
    colorCount: 3,
    colorName: "Rust",
    image: { src: unsplash(BOMBER), alt: "Rust-coloured zip bomber jacket on a hanger" },
    gallery: [
      { src: detail(BOMBER, 0.5, 0.35, 2.5), alt: "Close-up of the ribbed collar and metal zip" },
      { src: detail(BOMBER, 0.78, 0.55, 3), alt: "Close-up of the zipped sleeve pocket" },
    ],
    description:
      "A lightweight bomber in water-repellent nylon twill with a soft sheen. Ribbed collar, cuffs and hem; utility pocket on the sleeve.",
    details: ["Shell: 100% recycled polyamide", "Lining: 100% cupro", "Two-way metal zip", "Regular fit", "Dry clean only", "Made in Italy"],
    stock: [
      { size: "44", quantity: 3 },
      { size: "46", quantity: 6 },
      { size: "48", quantity: 4 },
      { size: "50", quantity: 1 },
      { size: "52", quantity: 0 },
    ],
  },
  {
    slug: "crochet-poncho",
    categorySlug: "knitwear",
    name: "Hand-crochet poncho",
    priceCents: 98000,
    colorCount: 1,
    colorName: "Ivory",
    badge: "New",
    image: { src: unsplash(PONCHO), alt: "Ivory crochet poncho with fringed hem on a wooden hanger" },
    gallery: [
      { src: detail(PONCHO, 0.5, 0.5, 3), alt: "Close-up of the open crochet stitch" },
      { src: detail(PONCHO, 0.5, 0.88, 3), alt: "Close-up of the hand-knotted fringe" },
    ],
    description:
      "Crocheted by hand over three days in a soft cotton-linen yarn. A V-neck poncho with an open stitch and knotted fringe hem.",
    details: ["60% cotton, 40% linen", "Hand-crocheted", "One size fits most", "Hand wash cold, dry flat", "Made in Peru"],
    stock: [{ size: "One size", quantity: 2 }],
  },
  {
    slug: "chambray-shirt",
    categorySlug: "shirts",
    name: "Washed chambray shirt",
    priceCents: 52000,
    colorCount: 2,
    colorName: "Light indigo",
    image: { src: unsplash(SHIRT), alt: "Light blue chambray shirt draped over a folding stool" },
    gallery: [
      { src: detail(SHIRT, 0.4, 0.3, 3), alt: "Close-up of the washed chambray weave" },
      { src: detail(SHIRT, 0.45, 0.5, 2.6), alt: "The shirt draped over a stool, showing the curved hem" },
    ],
    description:
      "A relaxed shirt in garment-washed cotton chambray, broken in from the first wear. Point collar, single chest pocket and mother-of-pearl buttons.",
    details: ["100% cotton chambray", "Mother-of-pearl buttons", "Relaxed fit", "Machine wash at 30°C", "Made in Japan"],
    stock: [
      { size: "S", quantity: 7 },
      { size: "M", quantity: 9 },
      { size: "L", quantity: 6 },
      { size: "XL", quantity: 4 },
    ],
  },
  {
    slug: "round-sunglasses",
    categorySlug: "eyewear",
    name: "Round metal sunglasses",
    priceCents: 46000,
    colorCount: 3,
    colorName: "Gold / bottle green",
    image: { src: unsplash(SUNGLASSES), alt: "Gold round sunglasses with green lenses on marble" },
    gallery: [
      { src: detail(SUNGLASSES, 0.36, 0.5, 2.4), alt: "Close-up of the green mineral glass lens" },
      { src: detail(SUNGLASSES, 0.6, 0.47, 3), alt: "Close-up of the gold bridge and hinge" },
    ],
    description:
      "Round frames in lightweight gold-plated titanium with green mineral glass lenses. Adjustable nose pads and a slim temple.",
    details: ["Gold-plated titanium frame", "Mineral glass lenses, 100% UV protection", "Lens width 49 mm", "Includes leather case", "Made in Japan"],
    stock: [{ size: "One size", quantity: 14 }],
  },
  {
    slug: "twist-hoops",
    categorySlug: "jewellery",
    name: "Twisted hoop earrings",
    priceCents: 69000,
    colorCount: 1,
    colorName: "18k gold vermeil",
    badge: "New",
    image: { src: unsplash(HOOPS), alt: "Gold twisted hoop earrings beside a white stone" },
    gallery: [
      { src: detail(HOOPS, 0.47, 0.6, 2.4), alt: "Close-up of a twisted hoop catching the light" },
      { src: detail(HOOPS, 0.6, 0.78, 3), alt: "Close-up of the second hoop lying flat" },
    ],
    description:
      "Chunky rope-twist hoops in 18k gold vermeil over sterling silver. Hinged click closure, light enough for all-day wear.",
    details: ["18k gold vermeil on 925 silver", "Diameter 22 mm", "Hinged click closure", "Sold as a pair", "Made in Italy"],
    stock: [{ size: "One size", quantity: 3 }],
  },
  {
    slug: "pave-bracelet",
    categorySlug: "jewellery",
    name: "Pavé paisley bracelet",
    priceCents: 185000,
    colorCount: 1,
    colorName: "Rose gold",
    image: { src: unsplash(BRACELET), alt: "Rose gold bracelet set with small crystals" },
    gallery: [
      { src: detail(BRACELET, 0.5, 0.58, 2.4), alt: "Close-up of the pavé-set paisley links" },
      { src: detail(BRACELET, 0.28, 0.55, 3.2), alt: "Close-up of the crystal setting" },
    ],
    description:
      "Paisley links set edge to edge with hand-placed crystals, in rose-gold-plated brass. A rigid bangle that slips over the hand.",
    details: ["Rose-gold-plated brass", "Hand-set crystals", "Inner circumference 18 cm", "Avoid water and perfume", "Made in France"],
    stock: [
      { size: "S", quantity: 0 },
      { size: "M", quantity: 0 },
    ],
  },
  {
    slug: "panelled-runner",
    categorySlug: "shoes",
    name: "Panelled runner sneaker",
    priceCents: 89000,
    colorCount: 2,
    colorName: "Multicolour",
    image: { src: unsplash(RUNNER), alt: "Multicolour panelled sneakers with red laces on a white plinth" },
    gallery: [
      { src: detail(RUNNER, 0.3, 0.3, 2.4), alt: "Close-up of the suede and mesh panels" },
      { src: detail(RUNNER, 0.7, 0.72, 2.4), alt: "Close-up of the chunky sole and red laces" },
    ],
    description:
      "A chunky runner built from layered suede, leather and mesh panels in a pastel colourway, on a sculpted rubber sole.",
    details: ["Suede, leather and technical mesh upper", "Leather lining", "Rubber sole", "Fits true to size", "Made in Italy"],
    stock: [
      { size: "EU 36", quantity: 2 },
      { size: "EU 37", quantity: 5 },
      { size: "EU 38", quantity: 0 },
      { size: "EU 39", quantity: 7 },
      { size: "EU 40", quantity: 4 },
      { size: "EU 41", quantity: 0 },
      { size: "EU 42", quantity: 3 },
    ],
  },
];
