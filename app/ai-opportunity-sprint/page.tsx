import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowRight, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, faqSchema, offerSchema } from "@/lib/schema";
import { mailto, site, type Faq , pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "AI Opportunity Sprint — 5-Day Fixed-Scope AI Audit (US$490)",
  description:
    "Fixed-scope 5-day AI Opportunity Sprint for US$490 (credited toward a build). Get a workflow map, scored opportunity list, ROI model, pilot blueprint and go/no-go memo.",
  path: "/ai-opportunity-sprint/",
});

const faqs: Faq[] = [
  {
    q: "What exactly do I get at the end of the five days?",
    a: "A concise decision brief with five parts: a map of the current workflow, a scorecard of up to six opportunities, an ROI model using your own numbers, a pilot architecture and evaluation plan, and a clear recommendation with a fixed quote if you decide to build.",
  },
  {
    q: "Is this just a sales call in a workshop costume?",
    a: "No. It is a paid, fixed-scope engagement and the deliverable is yours whether you continue with us or not. If the evidence says do not build, that is the recommendation you get. We would rather be the team that told you the truth.",
  },
  {
    q: "How much time do we need to give you?",
    a: "About two hours from a decision-maker and a process owner during the week, plus access to a small sample of real documents, screenshots or workflow examples. We do the analysis and writing. If you cannot spare two hours, the Sprint is unlikely to be useful.",
  },
  {
    q: "What do you need before we start?",
    a: "A paragraph on the process that is causing pain, the people involved and the systems used today. After a 20-minute fit call we send a short information request list and a payment link or invoice. We only start when the scope and fee are agreed.",
  },
  {
    q: "What if we decide to build afterwards?",
    a: "The US$490 is credited toward a production pilot if you proceed within 30 days. The brief includes a fixed scope and price, so you already know the next step. You are also free to take the brief to another team or implement it internally.",
  },
  {
    q: "Is a five-day Sprint enough for a complex enterprise process?",
    a: "It is enough to make a good first decision, not to deliver the final system. For a multi-team process we scope the first workflow narrowly. If the honest answer is that a longer discovery is needed before anyone can decide, we will tell you instead of pretending one week is sufficient.",
  },
];

const deliverables = [
  {
    n: "01",
    title: "Workflow map",
    text: "How the work actually happens today: triggers, people, systems, handoffs, exceptions and where time and trust leak. Based on real examples, not a template.",
  },
  {
    n: "02",
    title: "Opportunity scorecard",
    text: "Up to six candidate workflows scored on impact, frequency, data readiness, integration effort, risk and your ability to adopt the result.",
  },
  {
    n: "03",
    title: "ROI model",
    text: "A simple model with your numbers: hours, volume, loaded cost, realistic automation share, build cost and running cost. Conservative, base and upside cases.",
  },
  {
    n: "04",
    title: "Pilot blueprint",
    text: "The narrow first release, the data and integrations it needs, the evaluation plan, human checkpoints and the major risks. A design someone can actually build.",
  },
  {
    n: "05",
    title: "Decision memo",
    text: "A written recommendation — go, no-go, or fix something simpler first — with a fixed quote and timeline for the recommended next step.",
  },
];

export default function SprintPage() {
  return (
    <>
      <JsonLd
        data={[
          offerSchema(),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "AI Opportunity Sprint", path: "/ai-opportunity-sprint/" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="The first step / AI Opportunity Sprint"
        title={
          <>
            Find the AI project worth doing — <em>in five days.</em>
          </>
        }
        lede={
          <p>
            Turn a vague AI ambition into one costed, evidence-backed decision. No
            40-page strategy deck. No six-week discovery invoice.
          </p>
        }
        crumbs={[{ name: "AI Opportunity Sprint" }]}
        meta={["US$490 fixed", "5 business days", "Credited toward a build"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Launch price · fixed fee</p>
            <p className="offer-mini-price">US$490</p>
            <p>
              <strong>Five days. One decision.</strong>
              Start with a 20-minute fit call. If we are not the right team for the
              problem, we will tell you then.
              <a href={mailto("Reserve an AI Opportunity Sprint")} style={{ display: "inline-block", marginTop: "8px", textDecoration: "underline", textUnderlineOffset: "3px" }}>Reserve a sprint →</a>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Why this exists</p>
            <h2 className="content-aside-title">The problem with starting with a model.</h2>
            <p>
              “Let’s use AI” is not a brief. The valuable question is which workflow is
              worth changing, how much it costs today, and what evidence would prove
              the change worked.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              The AI Opportunity Sprint is a five-day, fixed-scope engagement that turns
              AI ambition into one costed, evidence-backed decision: build this narrow
              thing next, or do not build it.
            </p>
            <p>
              Most teams skip this step and go straight to a demo. The demo is exciting,
              the budget gets approved, and six weeks later someone asks what problem it
              solved. We ask the boring questions first: where does the time go, who does
              the work today, which data exists, and what would have to be true for this
              to pay for itself?
            </p>
            <p>
              By the end of the week you have a decision you can defend to your team or
              board — and a written plan you could hand to any competent builder.
            </p>
            <div className="callout callout--lime">
              <span className="callout-label">The deal</span>
              <p>
                US$490, fixed. Five business days. Two working sessions with your team.
                Credited toward a build if you move forward within 30 days. If the honest
                answer is “don’t build”, that is what the memo says.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What you get</p>
              <h2 className="section-title">Five artefacts. One clear recommendation.</h2>
            </div>
            <p className="section-intro">
              Short, useful documents with your numbers and your workflow. Not a generic
              AI landscape report.
            </p>
          </div>
          <div className="two-col" style={{ gap: "15px" }}>
            {deliverables.map((item) => (
              <div className="panel" key={item.n} style={{ padding: "27px 30px" }}>
                <p className="panel-kicker">{item.n} / Deliverable</p>
                <h3 className="panel-title">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The five days</p>
              <h2 className="section-title">A working week, not a workshop week.</h2>
            </div>
            <p className="section-intro">
              We do the analysis between sessions. You get the thinking, not a wall of
              sticky notes.
            </p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="step-top"><span>Day 1</span></div>
              <h3 className="step-title">Recon session</h3>
              <p className="step-text">A 45-minute working session with the decision-maker and process owner. We map the process, listen for exceptions and agree on the questions that matter.</p>
              <p className="step-foot">45–60 min</p>
            </article>
            <article className="step">
              <div className="step-top"><span>Days 2–3</span></div>
              <h3 className="step-title">Evidence</h3>
              <p className="step-text">We review a small sample of real documents, screens and reports. We size the work, check data readiness and score the opportunities against agreed criteria.</p>
              <p className="step-foot">We do the work · ~1 hr from you</p>
            </article>
            <article className="step">
              <div className="step-top"><span>Day 4</span></div>
              <h3 className="step-title">Pressure-test</h3>
              <p className="step-text">A second 40-minute session to test assumptions, check the ROI numbers with your team and agree what “good” would look like in the first release.</p>
              <p className="step-foot">40 min</p>
            </article>
            <article className="step">
              <div className="step-top"><span>Day 5</span></div>
              <h3 className="step-title">Decision brief</h3>
              <p className="step-text">You receive the written brief and a walkthrough. The recommendation is explicit: go, no-go, or fix something simpler first. If go, it includes a fixed quote.</p>
              <p className="step-foot">30 min readout</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Fit</p>
            <h2 className="content-aside-title">This is for you if…</h2>
            <p>
              The Sprint is not a replacement for a large enterprise discovery. It is
              best when one team has a real workflow and can make a decision.
            </p>
          </aside>
          <div className="content-body two-col" style={{ gap: "32px" }}>
            <div>
              <h3 style={{ marginTop: 0 }}>Good fit</h3>
              <ul className="check-list">
                <li><CheckIcon /><span>You have a real process with a cost or delay you can describe.</span></li>
                <li><CheckIcon /><span>You can give us access to two or three people and a sample of real work.</span></li>
                <li><CheckIcon /><span>You need a decision in weeks, not a transformation programme.</span></li>
                <li><CheckIcon /><span>You want an actionable brief your own team or another vendor could execute.</span></li>
                <li><CheckIcon /><span>You are open to the answer being “don’t build”.</span></li>
              </ul>
            </div>
            <div>
              <h3 style={{ marginTop: 0 }}>Not a fit</h3>
              <ul className="check-list">
                <li><CheckIcon /><span>You only need a demo to win budget and have no workflow in mind.</span></li>
                <li><CheckIcon /><span>You need a multi-year roadmap across five departments.</span></li>
                <li><CheckIcon /><span>Data access is blocked and will not be available in the next 30 days.</span></li>
                <li><CheckIcon /><span>You want someone to hand you a ready-made AI product to resell.</span></li>
                <li><CheckIcon /><span>The decision has already been made and you only need a validation stamp.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">After the sprint</p>
            <h2 className="content-aside-title">Three possible outcomes.</h2>
            <p>
              All three are useful. We only get paid for the next step if you choose to
              take it — and if the evidence supports it.
            </p>
          </aside>
          <div className="content-body">
            <div className="stack">
              <div className="panel">
                <p className="panel-kicker">Outcome A</p>
                <h3 className="panel-title">Don’t build it.</h3>
                <p>
                  The numbers do not close, the data is not ready, or a simpler fix will
                  do. You leave with a reason and a cheaper path. The US$490 is not a
                  waste; it saved you a failed pilot.
                </p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Outcome B</p>
                <h3 className="panel-title">Run a production pilot.</h3>
                <p>
                  The brief includes a fixed price from US$4,900 for one workflow, two to
                  four weeks. Your US$490 Sprint fee is credited if you proceed within 30
                  days.
                </p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Outcome C</p>
                <h3 className="panel-title">Embed an engineer.</h3>
                <p>
                  You have a stream of related work and want a senior engineer to keep
                  going with your team. Embedded engagements start at US$7,500/month.
                </p>
              </div>
            </div>
            <p style={{ marginTop: "25px" }}>
              Want to talk it through first? <Link href="/contact/">Send a paragraph about the workflow</Link> or{" "}
              <a href={mailto("20-minute fit call")}>book a 20-minute fit call</a>. If a
              Sprint is not sensible, we will say so on that call.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Before you reserve a week.</h2>
            <p>
              We only accept a small number of Sprint slots at a time so the week can
              get our full attention.
            </p>
            <p style={{ marginTop: "18px" }}>
              <a className="text-link" href={mailto("Reserve an AI Opportunity Sprint")}>
                Reserve a Sprint <ArrowRight />
              </a>
            </p>
          </div>
          <FaqList items={faqs} id="sprint-faq" />
        </div>
      </section>

      <CtaBand
        title="A week from now, you could have a decision worth acting on."
        body="Tell us the process, who does it today and what a bad day looks like. We will reply within one business day with available Sprint dates — or a honest referral if another approach fits better."
        subject="Reserve an AI Opportunity Sprint"
      />
    </>
  );
}
