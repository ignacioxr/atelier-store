import Link from "next/link";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
};

/** Eyebrow + serif headline, with an optional "View all" style link on the right. */
export function SectionHeading({ id, eyebrow, title, href, linkLabel }: Props) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 md:mb-12">
      <div>
        <p className="eyebrow text-muted">{eyebrow}</p>
        <h2 id={id} className="text-style-headline mt-3">
          {title}
        </h2>
      </div>
      {href && (
        <Link href={href} className="label link shrink-0">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
