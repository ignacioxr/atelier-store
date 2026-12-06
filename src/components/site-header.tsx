import Link from "next/link";

import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/icons";

const primaryNav = [
  { href: "/new-in", label: "New In" },
  { href: "/women", label: "Women" },
  { href: "/men", label: "Men" },
  { href: "/bags", label: "Bags" },
  { href: "/shoes", label: "Shoes" },
  { href: "/jewellery", label: "Jewellery" },
];

const secondaryNav = [
  { href: "/journal", label: "Journal" },
  { href: "/stores", label: "Store locator" },
  { href: "/client-services", label: "Client services" },
];

const MENU_ID = "mobile-menu";

export function SiteHeader() {
  return (
    <>
      <div className="bg-ink text-paper">
        <p className="container-page eyebrow flex h-8 items-center justify-center text-center">
          Complimentary express shipping &amp; returns
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b bg-paper">
        <div className="container-page grid h-header grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left: menu trigger (mobile) / primary nav (desktop) */}
          <div className="flex items-center">
            <button
              type="button"
              className="icon-btn -ml-3 xl:hidden"
              popoverTarget={MENU_ID}
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
            <nav aria-label="Primary" className="hidden xl:block">
              <ul className="flex gap-7">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="label link-quiet whitespace-nowrap">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Center: wordmark */}
          <Link
            href="/"
            className="font-display text-2xl tracking-[0.32em] uppercase md:text-[1.75rem]"
            aria-label="Atelier, home"
          >
            Atelier
          </Link>

          {/* Right: utilities */}
          <div className="-mr-3 flex items-center justify-end">
            <Link href="/search" className="icon-btn" aria-label="Search">
              <SearchIcon />
            </Link>
            <Link href="/account" className="icon-btn hidden sm:inline-flex" aria-label="Account">
              <UserIcon />
            </Link>
            <Link href="/wishlist" className="icon-btn hidden sm:inline-flex" aria-label="Wishlist">
              <HeartIcon />
            </Link>
            <Link href="/bag" className="icon-btn relative" aria-label="Shopping bag, 0 items">
              <BagIcon />
              <span className="absolute top-[0.95rem] left-1/2 -translate-x-1/2 text-[0.5625rem] leading-none font-medium tabular-nums">
                0
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile menu: native popover, no client JS needed. */}
      <div
        id={MENU_ID}
        popover="auto"
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-full max-w-sm -translate-x-full overflow-y-auto bg-paper p-0 text-ink transition-[translate,display,overlay] transition-discrete duration-300 ease-luxe backdrop:bg-overlay open:translate-x-0 starting:open:-translate-x-full"
      >
        <div className="flex h-header items-center justify-between border-b px-gutter">
          <span className="eyebrow">Menu</span>
          <button
            type="button"
            className="icon-btn -mr-3"
            popoverTarget={MENU_ID}
            popoverTargetAction="hide"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label="Mobile" className="px-gutter py-6">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href} className="border-b">
                <Link href={item.href} className="text-style-title flex py-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-4">
            {secondaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="label link-quiet text-muted">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="sm:hidden">
              <Link href="/account" className="label link-quiet text-muted">
                Account
              </Link>
            </li>
            <li className="sm:hidden">
              <Link href="/wishlist" className="label link-quiet text-muted">
                Wishlist
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
