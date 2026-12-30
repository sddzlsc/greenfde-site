import type { ReactNode } from "react";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/whatsapp-link";

type TocItem = { id: string; label: string };

export function ArticleShell({
  slug,
  title,
  schemaTitle,
  description,
  date,
  readTime,
  tag,
  toc,
  children,
  ctaTitle,
  ctaBody,
  ctaSubject,
}: {
  slug: string;
  title: ReactNode;
  schemaTitle: string;
  description: string;
  date: string;
  readTime: string;
  tag: string;
  toc: TocItem[];
  children: ReactNode;
  ctaTitle?: string;
  ctaBody?: string;
  ctaSubject?: string;
}) {
  const path = `/notes/${slug}/`;
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: schemaTitle,
            description,
            path,
            datePublished: date,
            dateModified: date,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Field notes", path: "/notes/" },
            { name: schemaTitle, path },
          ]),
        ]}
      />
      <header className="article-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/notes/">Field notes</Link>
            <span aria-hidden="true">/</span>
            <span>{tag}</span>
          </nav>
          <p className="eyebrow">{tag} / Field note</p>
          <h1 className="page-title">{title}</h1>
          <p className="page-lede">{description}</p>
          <div className="article-meta">
            <span>By {site.name}</span>
            <span>{date}</span>
            <span>{readTime}</span>
            <span>No gate · no email</span>
          </div>
        </div>
      </header>

      <div className="wrap article-layout">
        <article className="article-body">{children}</article>
        <aside className="article-aside" aria-label="Article sidebar">
          <div className="panel panel--green">
            <p className="panel-kicker">Skip to the practical part</p>
            <h2 className="panel-title">Want a decision, not more reading?</h2>
            <p>
              The five-day AI Opportunity Sprint turns your workflow into one scored,
              costed recommendation — for US$490, credited toward a build.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "18px" }}>
              <Link href="/ai-opportunity-sprint/" className="btn btn-lime">
                See the Sprint
              </Link>
              <WhatsAppLink
                location="article_sidebar"
                className="btn btn-ghost-light"
                text={`Hi GreenFDE, I just read "${title}" and have a question about our workflow.`}
              >
                <WhatsAppIcon /> WhatsApp
              </WhatsAppLink>
            </div>
          </div>
          {toc.length > 0 && (
            <nav className="toc" aria-label="On this page">
              <p className="toc-label">On this page</p>
              <ul>
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      <CtaBand
        title={ctaTitle || "Bring us the workflow you keep talking about."}
        body={
          ctaBody ||
          "A paragraph about the trigger, the people and where it goes wrong is enough to start. We will reply within one business day with a useful next step."
        }
        subject={ctaSubject || "Question from a Field note"}
      />
    </>
  );
}
