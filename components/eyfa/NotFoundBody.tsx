import Link from "next/link";

/** The 404 message and the most useful ways back, shared by the global 404 page and the site's not-found page. */
export function NotFoundBody() {
  return (
    <section className="e-phero nf">
      <div className="e-wrap">
        <span className="e-label">Error 404</span>
        <h1 className="e-h1">This page could not be found.</h1>
        <p className="e-lead">
          The link may be old or mistyped. Everything EYFA does is still a click away.
        </p>
        <div className="nf-actions">
          <Link href="/" className="y-pill">Go to the home page</Link>
          <Link href="/contact" className="y-link">Contact us ›</Link>
        </div>
        <ul className="nf-links">
          <li><Link href="/about">About EYFA</Link></li>
          <li><Link href="/get-involved">Get Involved</Link></li>
          <li><Link href="/get-involved/donate">Donate</Link></li>
          <li><a href="/geyfsp">GEYFSP 2027</a></li>
        </ul>
      </div>
    </section>
  );
}
