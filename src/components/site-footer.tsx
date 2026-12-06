import Link from "next/link";

const columns = [
  {
    title: "Client services",
    links: [
      { href: "/contact", label: "Contact us" },
      { href: "/shipping", label: "Shipping" },
      { href: "/returns", label: "Returns & exchanges" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "The house",
    links: [
      { href: "/about", label: "About Atelier" },
      { href: "/journal", label: "Journal" },
      { href: "/craft", label: "Craft & materials" },
      { href: "/careers", label: "Careers" },
    ],
  },
  {
    title: "Shop",
    links: [
      { href: "/women", label: "Women" },
      { href: "/men", label: "Men" },
      { href: "/shoes", label: "Shoes" },
      { href: "/jewellery", label: "Jewellery" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of sale" },
      { href: "/cookies", label: "Cookie settings" },
      { href: "/accessibility", label: "Accessibility" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-page py-section">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="eyebrow text-paper/60">{col.title}</h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-quiet text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          className="font-display mt-16 text-center text-[clamp(3rem,15vw,12rem)] leading-none tracking-[0.18em] uppercase md:mt-24"
          aria-hidden="true"
        >
          Atelier
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-paper/15 pt-6 text-xs text-paper/60 sm:flex-row sm:justify-between">
          <p>© 2026 Atelier. All rights reserved.</p>
          <p>United States · English · USD</p>
        </div>
      </div>
    </footer>
  );
}
