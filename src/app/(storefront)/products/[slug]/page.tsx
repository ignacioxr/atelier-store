import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { SectionHeading } from "@/components/section-heading";
import { getProduct, getProductSlugs, getRelatedProducts } from "@/db/queries/catalog";
import { formatPrice, isOneSize, stockState, totalStock } from "@/lib/catalog";

// Cache Components requires at least one param; every product in the database
// at build time is prerendered.
export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: `${product.image.src}?w=1200&q=80&auto=format`, alt: product.image.alt }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const images = [product.image, ...product.gallery];
  const related = await getRelatedProducts({ slug: product.slug, category: product.category });
  const categoryHref = `/${product.category.slug}`;
  const soldOut = stockState(totalStock(product)) === "sold-out";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: images.map((image) => image.src),
    category: product.category.name,
    color: product.colorName,
    brand: { "@type": "Brand", name: "Atelier" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <nav aria-label="Breadcrumb" className="container-page py-4 lg:py-6">
        <ol className="caption flex flex-wrap items-center gap-x-2">
          <li>
            <Link href="/" className="link-quiet">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={categoryHref} className="link-quiet">
              {product.category.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="lg:container-page lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-12 xl:gap-x-20">
        <ProductGallery images={images} />

        <div className="container-page pt-8 pb-section lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start lg:px-0 lg:pt-0">
          <p className="eyebrow text-muted">
            <Link href={categoryHref} className="link-quiet">
              {product.category.name}
            </Link>
            {product.badge && !soldOut && <> · {product.badge}</>}
          </p>
          <h1 className="text-style-headline mt-3">{product.name}</h1>
          <p className="price mt-4 text-base">{formatPrice(product.price)}</p>
          <p className="caption mt-1">Duties and taxes included</p>

          <div className="mt-8 border-t pt-6">
            <p className="text-sm">
              <span className="text-muted">Colour:</span> {product.colorName}
            </p>
            {product.colors > 1 && (
              <p className="caption mt-1">
                Also available in {product.colors - 1} other {product.colors - 1 === 1 ? "colour" : "colours"}
              </p>
            )}
          </div>

          <div className="mt-6">
            <PurchasePanel productName={product.name} variants={product.variants} oneSize={isOneSize(product)} />
          </div>

          <ul className="caption mt-8 space-y-1.5">
            <li>Complimentary express shipping</li>
            <li>Free returns within 30 days</li>
            <li>Arrives in our signature gift box</li>
          </ul>

          <div className="mt-8 border-t">
            <Accordion title="Description & details" defaultOpen>
              <p className="text-ink">{product.description}</p>
              <ul className="mt-4 list-disc space-y-1 pl-4 marker:text-subtle">
                {product.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Delivery & returns">
              <p>
                Express delivery in 1–2 business days, free on every order. Returns are free within 30 days: book a
                collection from your account and we&apos;ll pick it up from your door.
              </p>
            </Accordion>
            <Accordion title="Need help?">
              <p>
                Our client advisors can help with sizing, styling and availability.{" "}
                <Link href="/client-services" className="link text-ink">
                  Contact client services
                </Link>
                .
              </p>
            </Accordion>
          </div>
        </div>
      </div>

      <section aria-labelledby="related" className="section container-page border-t">
        <SectionHeading id="related" eyebrow="Explore" title="You may also like" />
        {/* 4 items fill 2- and 4-column rows; show 3 while the grid is 3 columns. */}
        <div className="product-grid lg:max-xl:[&>*:nth-child(n+4)]:hidden">
          {related.map((item) => (
            <ProductCard
              key={item.slug}
              product={item}
              sizes="(min-width: 80rem) 25vw, (min-width: 64rem) 33vw, 50vw"
            />
          ))}
        </div>
      </section>
    </>
  );
}

function Accordion({
  title,
  defaultOpen,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-b" open={defaultOpen}>
      <summary className="label flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="text-base leading-none font-normal transition-transform duration-300 ease-luxe group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-6 text-sm text-muted">{children}</div>
    </details>
  );
}
