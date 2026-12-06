import Image from "next/image";
import Link from "next/link";

import { formatPrice, stockState, totalStock, type Product } from "@/lib/catalog";

export function ProductCard({ product, sizes }: { product: Product; sizes: string }) {
  const soldOut = stockState(totalStock(product)) === "sold-out";
  const badge = soldOut ? "Sold out" : product.badge;

  return (
    <article className="group relative">
      <div className="media aspect-product">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.03]"
        />
        {badge && (
          <span
            className={`eyebrow absolute top-3 left-3 bg-paper px-2 py-1 ${soldOut ? "text-muted" : ""}`}
          >
            {badge}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="text-style-body">
          {/* Stretched link: the whole card is clickable, one tab stop. */}
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="price shrink-0">{formatPrice(product.price)}</p>
      </div>
      <p className="caption mt-0.5">
        {product.category.name}
        {product.colors > 1 && ` · ${product.colors} colours`}
      </p>
    </article>
  );
}
