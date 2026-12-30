import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { site , pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms of Use",
  description:
    "Terms for using the GreenFDE website and published information.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms/" },
        ])}
      />
      <section className="simple-page">
        <div className="wrap">
          <p className="eyebrow">Legal / plain language</p>
          <h1 className="simple-page-title">Terms of use</h1>
          <p className="prose-small">Last updated: {site.updated}</p>
          <div className="content-body">
            <p>
              These terms apply to your use of this website. A paid engagement is
              governed by a separate written proposal or agreement; if that agreement
              conflicts with this page, the signed agreement governs.
            </p>

            <h2>Information on this site</h2>
            <p>
              We try to keep the content accurate and useful, but it is general
              information, not legal, tax, security or financial advice. Examples,
              planning ranges, timelines and calculators are estimates. They are not a
              promise of a particular result. Your circumstances may differ.
            </p>

            <h2>No client relationship by browsing</h2>
            <p>
              Sending an email or booking a call does not create a client relationship.
              We only begin paid work after a written scope or agreement is accepted by
              both sides.
            </p>

            <h2>Pricing and availability</h2>
            <p>
              Prices shown are starting points in US dollars unless stated otherwise.
              Availability can change. The exact scope, deliverables, fees, assumptions
              and exclusions are set out in your proposal. Third-party fees and taxes may
              apply.
            </p>

            <h2>Our content</h2>
            <p>
              Unless otherwise stated, the text, design and original graphics on this
              site are owned by or licensed to GreenFDE. You may quote short passages
              with a link and attribution. You may not copy the site wholesale or
              present our work as your own. Open-source materials linked from this site
              are covered by their own licences.
            </p>

            <h2>Third-party links</h2>
            <p>
              We link to external sites, tools and open resources. We do not control
              them and are not responsible for their content, availability or privacy
              practices. A link is not an endorsement unless we say so.
            </p>

            <h2>Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, we are not liable for any indirect
              or consequential loss arising from reliance on general information on this
              website. Nothing here excludes liability that cannot lawfully be excluded.
            </p>

            <h2>Governing terms</h2>
            <p>
              Any governing law, dispute resolution or liability terms for paid work will
              be stated in the signed agreement. Questions about this page can be sent
              to <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
