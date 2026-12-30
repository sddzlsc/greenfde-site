import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import type { Faq } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "AI-Native Custom Software Development & MVPs — From US$4,900",
  description:
    "Focused web apps, internal tools, portals and AI-native MVPs built by senior engineers (TypeScript, Next.js, Python, Postgres). First production release from US$4,900.",
  path: "/services/custom-software-development/",
});

const faqs: Faq[] = [
  {
    q: "What kinds of software do you build?",
    a: "Focused web applications, internal operations tools, customer portals, data dashboards, AI features inside an existing product and MVP slices of a larger idea. We are not a fit for replacing a full ERP or for large-scale staff augmentation.",
  },
  {
    q: "What does a first release cost?",
    a: "A focused first production release starts at US$4,900. The final quote depends on the number of user journeys, integrations, permissions and migration work. We suggest a small first slice and a fixed price rather than a long estimate for everything.",
  },
  {
    q: "Can you work on an existing codebase?",
    a: "Often, yes. We start with a short code and architecture review, then propose a bounded slice. If the codebase is the real problem, we will tell you what a minimum cleanup would cost before adding features on top of it.",
  },
  {
    q: "Do you build native mobile apps?",
    a: "We build responsive web products and cross-platform apps when the use case calls for one. For a first release, a mobile-friendly web app is frequently the cheaper way to validate the workflow. We also build WeChat Mini Programs for the China market.",
  },
  {
    q: "Who owns the code and accounts?",
    a: "You do. We write in your repository where possible, under your accounts where feasible, and hand over the architecture notes and runbook at the end. The first production release includes 14 days of post-launch support.",
  },
  {
    q: "Do you provide ongoing maintenance?",
    a: "Yes. Our Care & evolution plan starts at US$300/month for monitoring, small fixes, dependency updates and a monthly improvement session. It is optional; the handover is complete enough for your own team to take over.",
  },
];

export default function CustomSoftwarePage() {
  const path = "/services/custom-software-development/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Custom software and MVP development",
            description:
              "Focused web applications, internal tools, portals, dashboards and AI-native MVPs built with a reliable TypeScript, Next.js, Python and Postgres stack.",
            path,
            serviceType: "Custom software development",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "Custom software development", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 05 / Custom software"
        title={
          <>
            Custom software for the work <em>off-the-shelf tools can’t reach.</em>
          </>
        }
        lede={
          <p>
            We design and ship focused web apps, internal tools and MVPs — AI-native
            where it helps, boringly reliable where it counts.
          </p>
        }
        crumbs={[{ name: "Services", href: "/services/" }, { name: "Custom software" }]}
        meta={["From US$4,900", "First usable release in weeks", "You own the repo"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Focused first release</p>
            <p className="offer-mini-price">from $4.9k</p>
            <p>
              <strong>One user journey, done properly.</strong>
              A small production slice you can put in front of users and learn from.
              No six-month roadmap required.
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">What we build</p>
            <h2 className="content-aside-title">Software shaped around one job.</h2>
            <p>
              We would rather ship a narrow tool people use than a broad platform
              nobody opens. The first release should answer a real question.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              The best custom software removes a specific friction: a handoff, a
              spreadsheet, a queue, a report that takes half a day. We start there and
              build outward only if the evidence supports it.
            </p>
            <h3>Common shapes</h3>
            <ul>
              <li><strong>Internal tools.</strong> Operations dashboards, approval flows, inventory or scheduling tools that fit how your team actually works.</li>
              <li><strong>Customer portals.</strong> A clean place for clients to submit, track and receive work — instead of another email thread.</li>
              <li><strong>AI-native web apps.</strong> A product where AI is a real feature, with the evaluation and guardrails to match.</li>
              <li><strong>MVPs and product add-ons.</strong> One workflow or feature that lets you test demand before committing to a larger build.</li>
              <li><strong>Data and reporting tools.</strong> Bring a few systems into one view, with the measures that drive a decision.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">When not to build custom software</span>
              <p>
                If a mature SaaS product covers 80% of the need at a sensible price,
                use it and automate around the gap. We will tell you if a custom build is
                not justified.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Our default stack</p>
            <h2 className="content-aside-title">Boring on purpose. Fast by consequence.</h2>
            <p>
              Our default choices are common on purpose: easier to hire for, easier to
              maintain, well supported by AI coding tools and unlikely to become a
              liability in eighteen months.
            </p>
          </aside>
          <div className="content-body">
            <div className="two-col" style={{ gap: "15px" }}>
              <div className="panel">
                <p className="panel-kicker">Front end</p>
                <h3 className="panel-title">TypeScript · React · Next.js</h3>
                <p>Server-rendered where SEO matters, static where it is cheaper, client-side only where interaction demands it. Accessible components and sensible state.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Back end</p>
                <h3 className="panel-title">Node · Python · Postgres</h3>
                <p>APIs, background jobs, webhooks and data pipelines. Postgres for most things; add vector search only when retrieval is genuinely part of the job.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Delivery</p>
                <h3 className="panel-title">Vercel · Cloudflare · AWS</h3>
                <p>Wherever your team can operate. Infrastructure as code where it earns its keep, preview environments for every meaningful change, logs you can actually find.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Commodities</p>
                <h3 className="panel-title">Auth · Payments · Analytics</h3>
                <p>Clerk or Auth.js, Stripe or your existing provider, PostHog or GA4. We do not rebuild login and billing from scratch unless there is a real reason.</p>
              </div>
            </div>
            <p style={{ marginTop: "24px" }}>
              We can work in your stack if it is different. These are defaults, not a
              religion. The constraint is always what your team can own and operate
              after we leave.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">How we scope</p>
            <h2 className="content-aside-title">Small enough to start. Real enough to learn.</h2>
            <p>
              We do not disappear for three months and return with a launch. You see
              working software early and often.
            </p>
          </aside>
          <div className="content-body">
            <ol>
              <li><strong>A one-page brief.</strong> The user, the job, the first measure of success and the constraints. We help write it if you do not have one.</li>
              <li><strong>A bounded first slice.</strong> Usually four to eight weeks. One journey, the necessary integrations and a fixed quote. We list what we are deliberately not doing.</li>
              <li><strong>Weekly working demos.</strong> Deployed to a preview environment where possible. Feedback goes into a visible list with an owner.</li>
              <li><strong>Launch and handover.</strong> Monitoring, backup, runbook and a walkthrough. The code and accounts are yours from the first commit if you prefer.</li>
            </ol>
            <p>
              If it turns out the first slice should be smaller, we will say so. It is
              cheaper to learn that in week one than in month four.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Boundaries</p>
            <h2 className="content-aside-title">What we are not.</h2>
            <p>
              Being clear about the boundary saves both of us a bad project.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              <li><span className="mono" style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: "0.7rem", paddingTop: "3px" }}>01</span><span><strong>Not a body shop.</strong> We do not sell developers by the seat for someone else’s backlog. We take ownership of an outcome.</span></li>
              <li><span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--green)", paddingTop: "3px" }}>02</span><span><strong>Not a huge ERP replacement.</strong> Multi-year, company-wide rollouts need a different firm. We stay focused on the workflow and the first release.</span></li>
              <li><span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--green)", paddingTop: "3px" }}>03</span><span><strong>Not a template reseller.</strong> We may start from proven building blocks, but we do not pass off a theme as bespoke work.</span></li>
              <li><span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--green)", paddingTop: "3px" }}>04</span><span><strong>Not a promise of 24/7 ops.</strong> We build production-ready systems and support a handover. If you need round-the-clock managed operations, we will help you plan for it rather than pretend we provide it.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">A few before you send the brief.</h2>
            <p>
              No formal RFP needed. A paragraph about the user, the problem and the
              deadline is enough to start a useful conversation.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Talk about a build <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="software-faq" />
        </div>
      </section>

      <CtaBand
        title="Have a user journey that deserves better than a spreadsheet?"
        body="Send us the before and after you want. We will tell you whether it is a two-week slice, a bigger product, or a problem you can solve with something you already pay for."
        subject="Custom software enquiry"
      />
    </>
  );
}
