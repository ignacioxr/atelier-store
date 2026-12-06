import Image from "next/image";
import Link from "next/link";

import { NewsletterForm } from "@/components/newsletter-form";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { getNewArrivals } from "@/db/queries/catalog";
import { categoryTiles, editorial, featuredCollections, hero, services, story } from "@/lib/catalog";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <NewArrivals />
      <EditorialBanner />
      <ShopByCategory />
      <Story />
      <Services />
      <Newsletter />
    </>
  );
}

/* Full-bleed campaign image with the headline anchored bottom-centre. */
function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate h-[calc(100svh-var(--header-h)-2rem)] max-h-[64rem] min-h-[34rem] overflow-hidden bg-surface"
    >
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover object-[68%_30%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/60 via-black/15 to-transparent" />

      <div className="container-page flex h-full flex-col items-center justify-end pb-14 text-center text-paper md:pb-20">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title" className="text-style-display mt-4">
          {hero.title}
        </h1>
        <p className="mt-5 max-w-md text-base text-paper/85">{hero.description}</p>
        <div className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
          <Link href="/collections/autumn-winter" className="btn btn-inverse">
            Discover the collection
          </Link>
          <Link href="/new-in" className="label link">
            Shop new in
          </Link>
        </div>
      </div>
    </section>
  );
}

/* Two large editorial tiles, copy set beneath the image. */
function FeaturedCollections() {
  return (
    <section aria-label="Featured collections" className="pt-(--grid-gap-x)">
      <div className="split">
        {featuredCollections.map((collection) => (
          <article key={collection.slug} className="group relative">
            <div className="media aspect-portrait">
              <Image
                src={collection.image.src}
                alt={collection.image.alt}
                fill
                sizes="(min-width: 48rem) 50vw, 100vw"
                className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.02]"
              />
            </div>
            <div className="px-gutter pt-6 pb-2 text-center">
              <p className="eyebrow text-muted">{collection.eyebrow}</p>
              <h2 className="text-style-headline mt-3">{collection.title}</h2>
              <p className="mx-auto mt-3 max-w-sm text-muted">{collection.description}</p>
              <Link
                href={`/collections/${collection.slug}`}
                className="label link mt-5 inline-block after:absolute after:inset-0"
              >
                Shop the collection
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

async function NewArrivals() {
  const newArrivals = await getNewArrivals(8);

  return (
    <section aria-labelledby="new-arrivals" className="section container-page">
      <SectionHeading id="new-arrivals" eyebrow="Just in" title="New arrivals" href="/new-in" linkLabel="View all" />
      {/* 8 items fill 2- and 4-column rows; show 6 while the grid is 3 columns. */}
      <div className="product-grid lg:max-xl:[&>*:nth-child(n+7)]:hidden">
        {newArrivals.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
            sizes="(min-width: 80rem) 25vw, (min-width: 64rem) 33vw, 50vw"
          />
        ))}
      </div>
    </section>
  );
}

/* Full-bleed image with centred overlay copy. */
function EditorialBanner() {
  return (
    <section
      aria-labelledby="editorial-title"
      className="relative isolate flex min-h-[32rem] items-center justify-center overflow-hidden bg-surface md:aspect-banner md:min-h-0"
    >
      <Image
        src={editorial.image.src}
        alt={editorial.image.alt}
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-black/35" />
      <div className="container-narrow py-section text-center text-paper">
        <p className="eyebrow">{editorial.eyebrow}</p>
        <h2 id="editorial-title" className="text-style-display mt-4">
          {editorial.title}
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base text-paper/85">{editorial.description}</p>
        <Link href="/craft" className="btn btn-inverse mt-8">
          Inside the workshop
        </Link>
      </div>
    </section>
  );
}

/* Swipeable rail on small screens, four-up grid on desktop. */
function ShopByCategory() {
  return (
    <section aria-labelledby="categories" className="section">
      <div className="container-page">
        <SectionHeading id="categories" eyebrow="Explore" title="Shop by category" />
      </div>
      <ul className="scroller container-page scroll-px-gutter gap-(--grid-gap-x) lg:grid lg:grid-cols-4">
        {categoryTiles.map((category) => (
          <li key={category.slug} className="group relative w-[72%] sm:w-[42%] lg:w-auto">
            <div className="media aspect-portrait">
              <Image
                src={category.image.src}
                alt={category.image.alt}
                fill
                sizes="(min-width: 64rem) 25vw, (min-width: 40rem) 42vw, 72vw"
                className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.03]"
              />
            </div>
            <Link
              href={`/${category.slug}`}
              className="label link-quiet mt-4 inline-block after:absolute after:inset-0 group-hover:decoration-current"
            >
              {category.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* Image + copy split; copy panel sits on the surface tone. */
function Story() {
  return (
    <section aria-labelledby="story-title" className="split">
      <div className="media aspect-portrait md:aspect-auto md:min-h-[40rem]">
        <Image
          src={story.image.src}
          alt={story.image.alt}
          fill
          sizes="(min-width: 48rem) 50vw, 100vw"
          className="object-cover object-[30%_center]"
        />
      </div>
      <div className="flex items-center bg-surface px-gutter py-section">
        <div className="mx-auto max-w-md">
          <p className="eyebrow text-muted">{story.eyebrow}</p>
          <h2 id="story-title" className="text-style-headline mt-4">
            {story.title}
          </h2>
          <p className="mt-5 text-base text-muted">{story.description}</p>
          <Link href="/journal/riviera" className="label link mt-8 inline-block">
            Read the story
          </Link>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section aria-label="Our services" className="section container-page">
      <ul className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
        {services.map((service) => (
          <li key={service.title} className="border-t pt-5">
            <h3 className="label">{service.title}</h3>
            <p className="caption mt-2">{service.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="section border-t">
      <div className="container-narrow max-w-xl text-center">
        <p className="eyebrow text-muted">Newsletter</p>
        <h2 id="newsletter-title" className="text-style-headline mt-4">
          First to know
        </h2>
        <p className="mt-4 text-muted">
          New collections, private appointments and stories from the workshop, a few times a season.
        </p>
        <NewsletterForm />
        <p className="caption mt-5">
          By subscribing you agree to our{" "}
          <Link href="/privacy" className="link">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
