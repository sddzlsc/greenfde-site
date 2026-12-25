import Link from "next/link";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="simple-page">
      <div className="wrap">
        <p className="eyebrow">404 / Off the map</p>
        <h1 className="simple-page-title">
          This page isn’t in the <em>field notes.</em>
        </h1>
        <p className="prose-small">
          The link may be old, or we may have moved something. Try the services, the
          calculator, or tell us what you were looking for.
        </p>
        <div className="actions" style={{ marginTop: "30px" }}>
          <Link className="btn btn-ink" href="/">
            Back to home
          </Link>
          <Link className="btn btn-outline" href="/services/">
            Explore services
          </Link>
          <Link className="btn btn-outline" href="/contact/">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
