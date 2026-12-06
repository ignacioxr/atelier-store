import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section container-narrow max-w-xl text-center">
      <p className="eyebrow text-muted">404</p>
      <h1 className="text-style-headline mt-4">This page could not be found</h1>
      <p className="mt-4 text-muted">The piece you were looking for may have moved or is no longer available.</p>
      <Link href="/" className="btn btn-primary mt-10">
        Return to the homepage
      </Link>
    </section>
  );
}
