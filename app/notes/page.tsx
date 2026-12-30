import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { ArrowUpRight } from "@/components/icons";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { notes } from "@/lib/notes";

export const metadata: Metadata = pageMeta({
  title: "Field Notes — Forward-Deployed Engineering & AI Delivery Guides",
  description:
    "Plain-English guides to forward-deployed engineering, AI consultant vs FDE comparisons, and real-world AI agent cost models. No email gate.",
  path: "/notes/",
});

export default function NotesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Field notes", path: "/notes/" },
        ])}
      />
      <PageHero
        eyebrow="Field notes / no paywalls"
        title={
          <>
            What we’ve learned about shipping AI — <em>written down.</em>
          </>
        }
        lede={
          <p>
            Short, practical guides for people deciding what to build, who to hire
            and how to tell whether an AI project is real. No gated PDFs. No “book a
            demo to read the rest”.
          </p>
        }
        crumbs={[{ name: "Field notes" }]}
        meta={["Written by practitioners", "Updated December 2026", "No signup"]}
      />

      <section className="section" style={{ paddingTop: "clamp(42px, 6vw, 70px)" }}>
        <div className="wrap">
          <div className="notes-grid">
            {notes.map((note) => (
              <Link className="note-card" href={`/notes/${note.slug}/`} key={note.slug}>
                <div className="note-meta">
                  <span>{note.tag}</span>
                  <span>{note.readTime}</span>
                </div>
                <h2 className="note-title">{note.title}</h2>
                <p className="note-excerpt">{note.description}</p>
                <span className="note-arrow">
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
          <div className="callout" style={{ marginTop: "clamp(38px, 5vw, 58px)", maxWidth: "760px" }}>
            <span className="callout-label">Something specific you want explained?</span>
            <p>
              Send the question. If it is useful to more than one person, we may write
              the answer here — with no sales gate.
              <Link href="/contact/"> Ask it →</Link>
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Reading is cheap. Testing is cheaper than a failed build."
        body="If a workflow in your team is already costing you time, the five-day AI Opportunity Sprint can tell you whether it is worth automating — before you commit to building."
        subject="Question from Field notes"
      />
    </>
  );
}
