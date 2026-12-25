import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { name: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  meta,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
  crumbs?: Crumb[];
  meta?: string[];
  aside?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((crumb) => (
              <span key={crumb.name}>
                <span aria-hidden="true">/</span>
                {crumb.href ? <Link href={crumb.href}>{crumb.name}</Link> : <span>{crumb.name}</span>}
              </span>
            ))}
          </nav>
        )}
        <div className={aside ? "page-hero-grid" : undefined}>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="page-title">{title}</h1>
            <div className="page-lede">{lede}</div>
            {meta && (
              <ul className="page-meta" aria-label="At a glance">
                {meta.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
          {aside && <div className="page-hero-aside">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
