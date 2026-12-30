import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
} from "@/lib/schema";
import { offers, site, type Faq , pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Forward-Deployed Engineering Services (From US$4,900)",
  description:
    "Embed a senior forward-deployed AI engineer with your team. GreenFDE maps real workflows, ships a production pilot (from US$4,900) and hands over clean code.",
  path: "/services/forward-deployed-engineering/",
});

const faqs: Faq[] = [
  {
    q: "How is a forward-deployed engineer different from an AI consultant?",
    a: "A consultant is usually paid for advice; a forward-deployed engineer is accountable for a working system. We sit with the people doing the work, build against real data, run the evaluation and stay through launch. If you need a strategy deck only, a good consultant may be cheaper.",
  },
  {
    q: "Will you work alongside our existing engineers?",
    a: "Yes, and we prefer it. Your team owns the business context, security requirements and long-term roadmap. We bring delivery capacity and AI engineering patterns, write code in your repository and pair closely so the knowledge does not leave with us.",
  },
  {
    q: "Do you need to be on-site?",
    a: "Not usually for the whole engagement. We start with shadowing sessions and map the workflow remotely; for a complex operational process, a few days on-site can pay for themselves. We agree the cadence before the pilot begins.",
  },
  {
    q: "What happens after the production pilot?",
    a: "You can take the code and run it yourself — the handover includes architecture notes, a runbook and a training session. If you want us to keep improving it, our Care & evolution plan starts at US$300/month. There is no lock-in requiring you to keep us.",
  },
  {
    q: "How much does a forward-deployed engagement cost?",
    a: "The AI Opportunity Sprint is US$490 and is credited toward a build. A focused production pilot starts at US$4,900. Embedded work starts at US$7,500 per month. The exact figure depends on integrations, data access and how many workflows are in scope; you get a fixed quote before committing.",
  },
];

export default function ForwardDeployedEngineeringPage() {
  const path = "/services/forward-deployed-engineering/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Forward-deployed engineering",
            description:
              "Embedded AI engineering for teams that need to move from AI ideas to a production system. Discovery, build, evaluation, deployment and handover.",
            path,
            serviceType: "Forward-deployed AI engineering",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "Forward-deployed engineering", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 01 / Forward-deployed engineering"
        title={
          <>
            A senior engineer in your room. <em>Not another deck across town.</em>
          </>
        }
        lede={
          <p>
            Forward-deployed engineers work where the problem is: inside your
            workflows, with your data and your team. We embed, build and hand over a
            working system.
          </p>
        }
        crumbs={[
          { name: "Services", href: "/services/" },
          { name: "Forward-deployed engineering" },
        ]}
        meta={["Remote + focused on-site", "Pilot from US$4,900", "You own the system"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Not sure where to start?</p>
            <p className="offer-mini-price">US$490</p>
            <p>
              <strong>AI Opportunity Sprint</strong>
              Five days to find one workflow worth building. Credited toward your
              production pilot. <Link href="/ai-opportunity-sprint/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>See the sprint →</Link>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">What an FDE is</p>
            <h2 className="content-aside-title">The job is the last mile.</h2>
            <p>
              A forward-deployed engineer is part builder, part translator and part
              owner. The role began in hard enterprise deployments and now fits AI
              teams trying to move past demos.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              A forward-deployed engineer is a software engineer who works inside the
              customer’s environment — mapping the workflow, building the smallest
              production system and staying until adoption.
            </p>
            <p>
              Most AI projects do not fail because the model is not clever enough. They
              fail because the real process has exceptions, the data is scattered, and
              nobody owns what happens on the first Monday after launch. A forward-deployed
              engineer is accountable for that gap.
            </p>
            <h3>What a GreenFDE engineer does</h3>
            <ul>
              <li>
                <strong>Shadows the work.</strong> We talk to the people who actually do
                the task, not only the people who bought the tool.
              </li>
              <li>
                <strong>Maps the system.</strong> Data sources, dependencies, approval
                paths, failure modes and the baseline cost of the current process.
              </li>
              <li>
                <strong>Builds narrowly.</strong> One workflow, one owner, one useful
                measure. We choose boring infrastructure where it reduces risk.
              </li>
              <li>
                <strong>Runs the evidence.</strong> An evaluation set, a rollback, a
                human check for high-risk steps, and logs that make behaviour explainable.
              </li>
              <li>
                <strong>Hands it over.</strong> Code in your repository, architecture
                notes, a runbook and training for the people who will run it.
              </li>
            </ul>
            <div className="callout">
              <span className="callout-label">What “forward-deployed” does not mean</span>
              <p>
                It does not mean a generic contractor who waits for tickets. It also does
                not mean a strategy deck followed by a hand-off to a separate delivery
                team. The same engineer stays close from diagnosis to launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Fit</p>
            <h2 className="content-aside-title">When we are the right call.</h2>
            <p>
              The best engagements start with a real workflow and a decision-maker who
              wants evidence, not theatre.
            </p>
          </aside>
          <div className="content-body two-col" style={{ gap: "32px" }}>
            <div>
              <h3 style={{ marginTop: 0 }}>Good fit</h3>
              <ul className="check-list">
                <li><CheckIcon /><span>AI strategy exists, but nothing is in production.</span></li>
                <li><CheckIcon /><span>You have a workflow with documents, tools and exceptions.</span></li>
                <li><CheckIcon /><span>CRM, ERP, helpdesk or data integration is the real blocker.</span></li>
                <li><CheckIcon /><span>You need evidence in a 4–8 week decision window.</span></li>
                <li><CheckIcon /><span>You want your team to own the system afterwards.</span></li>
              </ul>
            </div>
            <div>
              <h3 style={{ marginTop: 0 }}>Not a fit</h3>
              <ul className="check-list">
                <li><CheckIcon /><span>You only need extra bodies for a backlog someone else owns.</span></li>
                <li><CheckIcon /><span>You need a 24/7 managed operations desk.</span></li>
                <li><CheckIcon /><span>You want a promise of fully autonomous operations with no human checks.</span></li>
                <li><CheckIcon /><span>You need an on-prem GPU cluster procured and operated indefinitely.</span></li>
                <li><CheckIcon /><span>The decision is already made and you only need someone to agree.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Engagement shapes</p>
              <h2 className="section-title">Start small. Keep what works.</h2>
            </div>
            <p className="section-intro">
              You do not have to commit to a long retainer to get a real answer. Each
              step produces something you can use — even if you stop there.
            </p>
          </div>
          <div className="price-grid">
            <div className="price-card">
              <div className="price-card-top"><span>01 / Diagnose</span><span>5 days</span></div>
              <h3 className="price-card-title">AI Opportunity Sprint</h3>
              <p className="price-card-tagline">Find the workflow worth building and the evidence to decide.</p>
              <p className="price-amount"><span>US$</span>490</p>
              <p className="price-unit">Fixed fee · credited toward your build</p>
              <ul className="price-list">
                <li>Workflow mapping and scorecard</li>
                <li>ROI model and pilot architecture</li>
                <li>One go/no-go decision brief</li>
              </ul>
              <Link className="btn btn-outline" href="/ai-opportunity-sprint/">See the sprint</Link>
            </div>
            <div className="price-card price-card--featured">
              <div className="price-card-top"><span>02 / Prove</span><span>2–4 weeks</span></div>
              <h3 className="price-card-title">Production pilot</h3>
              <p className="price-card-tagline">One workflow, real data, real users, a measurable baseline.</p>
              <p className="price-amount"><span>from US$</span>4,900</p>
              <p className="price-unit">Fixed scope after discovery</p>
              <ul className="price-list">
                <li>Working agent or automation</li>
                <li>Eval set, guardrails and handover</li>
                <li>14 days of post-launch support</li>
              </ul>
              <Link className="btn btn-outline" href="/pricing/">See pricing</Link>
            </div>
            <div className="price-card">
              <div className="price-card-top"><span>03 / Embed</span><span>Monthly</span></div>
              <h3 className="price-card-title">Embedded FDE</h3>
              <p className="price-card-tagline">A senior engineer who keeps building and improving with your team.</p>
              <p className="price-amount"><span>from US$</span>7,500</p>
              <p className="price-unit">Per month</p>
              <ul className="price-list">
                <li>Ongoing product and AI delivery</li>
                <li>Evals, monitoring and tuning</li>
                <li>Priority working sessions</li>
              </ul>
              <Link className="btn btn-outline" href="/contact/">Check availability</Link>
            </div>
          </div>
          <p className="table-note" style={{ marginTop: "17px" }}>
            Prices are in USD. Scope, integrations and compliance requirements are agreed in writing. {site.name} is not a law firm or accounting firm.
          </p>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Compare the options</p>
            <h2 className="content-aside-title">FDE, consultancy or agency?</h2>
            <p>
              Different shapes solve different problems. A good consultant can save you
              months; an FDE is the right call when you need a system.
            </p>
          </aside>
          <div className="content-body">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Question</th>
                    <th>GreenFDE</th>
                    <th>Traditional consultancy</th>
                    <th>Automation agency</th>
                    <th>Staff augmentation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Who does the work?</td>
                    <td>A named senior engineer</td>
                    <td>Partners and analysts; delivery handed off</td>
                    <td>Implementation team</td>
                    <td>Engineers you manage</td>
                  </tr>
                  <tr>
                    <td>First thing you get</td>
                    <td>A working prototype on real data</td>
                    <td>A strategy deck</td>
                    <td>A configured workflow</td>
                    <td>Code against your backlog</td>
                  </tr>
                  <tr>
                    <td>Who owns production?</td>
                    <td>We do, then transfer it to you</td>
                    <td>Usually your team</td>
                    <td>Shared</td>
                    <td>You</td>
                  </tr>
                  <tr>
                    <td>Typical shape</td>
                    <td>Sprint → pilot → embedded</td>
                    <td>Advisory project</td>
                    <td>Fixed-scope build</td>
                    <td>Monthly seats</td>
                  </tr>
                  <tr>
                    <td>Best when</td>
                    <td>You need an outcome, not a slide.</td>
                    <td>You need board-level strategy.</td>
                    <td>The process is standard and tool-native.</td>
                    <td>You have a technical owner and a clear backlog.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="callout">
              <span className="callout-label">Our bias</span>
              <p>
                If a deterministic workflow, a better form or an off-the-shelf tool solves
                the problem for a tenth of the cost, we will say so. An FDE should reduce
                the amount of machinery between you and the outcome, not add more.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Before we get on a call.</h2>
            <p>
              Want to see whether your workflow is a fit? Send us the messy version.
              We will tell you what we think.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Start a conversation <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="fde-faq" />
        </div>
      </section>

      <CtaBand subject="Forward-deployed engineering enquiry" />
    </>
  );
}
