import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema } from "@/lib/schema";
import { site , pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About GreenFDE — Senior Forward-Deployed AI Engineering Practice",
  description:
    "GreenFDE is a senior forward-deployed engineering practice working globally from UTC+8 (English & Chinese). We embed with teams to ship production AI systems.",
  path: "/about/",
});

const beliefs = [
  {
    n: "01",
    title: "Evidence before scale.",
    text: "A narrow pilot with real data and a baseline teaches more than a polished proof of concept with a fake dataset. We prefer to be wrong cheaply and early.",
  },
  {
    n: "02",
    title: "Build for Monday.",
    text: "The job is not the demo. It is the system that still makes sense when a real person uses it on a busy Monday morning with an edge case.",
  },
  {
    n: "03",
    title: "Handover, not lock-in.",
    text: "You should be able to leave with the code, the tests, the runbook and a team that understands it. If our value depends on keeping secrets, it is not good engineering.",
  },
  {
    n: "04",
    title: "The truth is part of the service.",
    text: "Sometimes the right answer is a rule, a better form, an off-the-shelf tool, or doing nothing. We would rather lose a build than sell a bad one.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      <PageHero
        eyebrow="About / a small practice with a bias to shipping"
        title={
          <>
            We are the people who show up <em>after the demo.</em>
          </>
        }
        lede={
          <p>
            GreenFDE is a small, senior forward-deployed engineering practice. We help
            teams turn AI ambition into systems that run in the real world — and leave
            the capability behind when we go.
          </p>
        }
        crumbs={[{ name: "About" }]}
        meta={["Working globally from UTC+8", "English · 中文", "Senior engineers only"]}
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Why we exist</p>
            <h2 className="content-aside-title">The last mile is the job.</h2>
            <p>
              We started GreenFDE because we kept seeing the same scene: an impressive
              demo, a budget, and then a system nobody used.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              We combine AI engineering, product engineering and a bias for working
              inside the real environment — with the real data, systems and people.
            </p>
            <p>
              Our team has delivered AI systems and custom software in manufacturing,
              finance, retail and professional-services settings, and built products
              across web, mobile and WeChat. We work from China (UTC+8) with customers
              around the world, and we keep overlapping hours with Europe and the
              Americas.
            </p>
            <p>
              We are deliberately small. The person who scopes your project is the
              person who builds it, and the person who answers your question a month
              after launch is likely the same person too. We do not have a bench of
              junior contractors or a separate sales team handing work across a wall.
            </p>
            <p>
              We publish our starting prices and a free ROI calculator because buyers
              deserve to know roughly what they are getting into before a call. We say
              “don’t build it” when that is the right answer. Those choices make us a
              little less conventional and, we think, a better partner.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we believe</p>
              <h2 className="section-title">Four rules we keep coming back to.</h2>
            </div>
            <p className="section-intro">
              They are not slogans for a wall. They change how we scope, what we
              recommend and when we walk away.
            </p>
          </div>
          <div className="two-col" style={{ gap: "15px" }}>
            {beliefs.map((belief) => (
              <div className="panel" key={belief.n} style={{ padding: "28px 30px" }}>
                <p className="panel-kicker">{belief.n} / Belief</p>
                <h3 className="panel-title">{belief.title}</h3>
                <p>{belief.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Open resources</p>
            <h2 className="content-aside-title">We give some of our thinking away.</h2>
            <p>
              A free field guide, a free calculator and a set of plain-language notes.
              If they help you decide not to hire us, that is okay.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              <li>
                <span style={{ fontFamily: "var(--mono)", color: "var(--green)", fontSize: "0.7rem", paddingTop: "3px" }}>01</span>
                <span>
                  <strong>FDE field guide (Chinese).</strong> A free, open-source guide
                  with an abilities map, labs and delivery checklists.{" "}
                  <a href={site.guide} target="_blank" rel="noreferrer">
                    Read it online <ArrowUpRight style={{ display: "inline", verticalAlign: "-3px" }} />
                  </a>
                </span>
              </li>
              <li>
                <span style={{ fontFamily: "var(--mono)", color: "var(--green)", fontSize: "0.7rem", paddingTop: "3px" }}>02</span>
                <span>
                  <strong>AI automation ROI calculator.</strong> A simple planning model,
                  no email required.{" "}
                  <Link href="/ai-automation-roi-calculator/">Open the calculator →</Link>
                </span>
              </li>
              <li>
                <span style={{ fontFamily: "var(--mono)", color: "var(--green)", fontSize: "0.7rem", paddingTop: "3px" }}>03</span>
                <span>
                  <strong>Field notes.</strong> Guides on FDEs, AI agent costs and
                  choosing the right kind of partner.{" "}
                  <Link href="/notes/">Read the notes →</Link>
                </span>
              </li>
            </ul>
            <div className="callout">
              <span className="callout-label">A note on names</span>
              <p>
                GreenFDE is the brand for our international practice. We also work
                through Chinese entities with local customers. Company and contracting
                details are stated in your proposal and any signed agreement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand subject="About GreenFDE — hello" />
    </>
  );
}
