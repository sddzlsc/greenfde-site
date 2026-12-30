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
  title: "AI Workflow Automation Services — Production Pilots From US$4,900",
  description:
    "Process-first AI workflow automation for document-heavy, high-handoff operations. Deterministic rules where stable, AI where it earns its place. Pilots from US$4,900.",
  path: "/services/ai-automation/",
});

const faqs: Faq[] = [
  {
    q: "What kind of process is a good first automation?",
    a: "High-volume, well-defined, and annoying. Good candidates include lead intake, invoice or document processing, onboarding cheques, recurring reporting and CRM updates. If exceptions require judgment, keep a human on those; automate the rest. The first version should be narrow enough to launch in weeks.",
  },
  {
    q: "Do you use n8n, Make, Zapier or custom code?",
    a: "Whichever is the least fragile fit. No-code tools are excellent for connecting SaaS products and keeping logic visible to your team. When you need custom validation, queues or heavier data work, we use TypeScript or Python services. We do not resell any of these platforms.",
  },
  {
    q: "How is this different from an AI agent?",
    a: "Automation is shaped around a process: triggers, rules and defined steps. An agent adds model-driven decisions and tool use in the ambiguous parts. Many good systems combine both: deterministic steps for the repeatable majority and an agent for the messy exceptions. We pick the simplest architecture that works.",
  },
  {
    q: "What will it cost?",
    a: "A focused automation pilot starts at US$4,900. Monthly running costs include your tools, hosting and model usage; we design so those are visible and proportionate. Our five-day AI Opportunity Sprint is the best way to price a specific case before committing.",
  },
  {
    q: "Can you fix an automation someone else built?",
    a: "Usually. We start by mapping what exists, where it fails and what monitoring is missing. Sometimes the right answer is to simplify the workflow rather than rebuild the automation. We will be direct about which one is likely to be cheaper.",
  },
];

const stages = [
  {
    n: "01",
    name: "Trigger",
    text: "A new email, file, form, ticket or scheduled job starts the flow.",
  },
  {
    n: "02",
    name: "Rules",
    text: "Validate, deduplicate and normalize. Reject or route early where a rule is enough.",
  },
  {
    n: "03",
    name: "AI step",
    text: "Extract, classify, summarize or draft only where the input is ambiguous.",
  },
  {
    n: "04",
    name: "Human check",
    text: "Approval for high-risk actions; straight-through for low-risk, well-tested cases.",
  },
  {
    n: "05",
    name: "Act",
    text: "Update the CRM, reply, create the record or open the next task — with a log.",
  },
];

export default function AiAutomationPage() {
  const path = "/services/ai-automation/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "AI workflow automation",
            description:
              "Process-first automation for lead intake, document processing, onboarding, reporting and CRM operations, combining deterministic rules with AI where useful.",
            path,
            serviceType: "AI workflow automation",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "AI workflow automation", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 03 / AI workflow automation"
        title={
          <>
            Automate the handoffs, <em>not just the typing.</em>
          </>
        }
        lede={
          <p>
            We map the manual glue between your systems, remove the busywork and put
            AI only where it earns its place. Deterministic where possible. Intelligent
            where it helps.
          </p>
        }
        crumbs={[{ name: "Services", href: "/services/" }, { name: "AI workflow automation" }]}
        meta={["Pilot from US$4,900", "Process-first", "Built on your stack"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Before you automate</p>
            <p className="offer-mini-price">US$490</p>
            <p>
              <strong>Find the right first process.</strong>
              The five-day Sprint scores the candidates, estimates the economics and
              defines the pilot. <Link href="/ai-opportunity-sprint/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>See the sprint →</Link>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">The principle</p>
            <h2 className="content-aside-title">Start with the process, not the model.</h2>
            <p>
              A lot of “AI automation” is an expensive way to reproduce a rule. We look
              for the handoff where time and trust are leaking.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              AI automation is worth doing when the work is frequent, well-understood
              and expensive to keep doing by hand. The first win is usually removing a
              handoff, not replacing a person.
            </p>
            <p>
              We begin with a process map: who touches the work, what systems are
              involved, where the delays and errors come from, and what “good” looks
              like today. Then we remove steps. Some need a better form or an API call.
              Some need a rule. Some genuinely benefit from a language model.
            </p>
            <h3>Where we usually find the time</h3>
            <ul>
              <li><strong>Lead intake and routing.</strong> Enrich, score, assign and acknowledge without four tabs and a spreadsheet.</li>
              <li><strong>Invoice and document handling.</strong> Extract fields, match against the system of record and queue only exceptions.</li>
              <li><strong>Customer onboarding.</strong> Collect missing details, verify documents and trigger the right internal tasks.</li>
              <li><strong>Reporting and research.</strong> Pull numbers from multiple systems, summarize changes and draft the commentary for a human to approve.</li>
              <li><strong>CRM hygiene.</strong> Turn call notes, emails and meetings into structured updates — with a review step before anything is overwritten.</li>
            </ul>
            <div className="callout callout--lime">
              <span className="callout-label">Try the numbers first</span>
              <p>
                Our free <Link href="/ai-automation-roi-calculator/">AI automation ROI calculator</Link> gives you a first-order estimate of annual capacity value and payback. It takes about two minutes and asks for no email.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Reference design</p>
              <h2 className="section-title">Deterministic first. AI where it helps.</h2>
            </div>
            <p className="section-intro">
              A typical flow has five stages. Not every stage needs AI, and that is the
              point. We add a model where a rule would be brittle, not by default.
            </p>
          </div>
          <div className="flow">
            {stages.map((stage) => (
              <div className="flow-step" key={stage.n}>
                <span className="flow-num">{stage.n}</span>
                <h3 className="flow-name">{stage.name}</h3>
                <p className="flow-text">{stage.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">An example pattern</p>
            <h2 className="content-aside-title">An RFP lands. Then what?</h2>
            <p>
              This is a reference design we use to explain the approach, not a claim
              about a specific client result.
            </p>
          </aside>
          <div className="content-body">
            <p>
              A professional-services team receives a long RFP or tender by email. The
              same three people hunt for the right facts, copy them into a document and
              chase approvals. The useful automation does not write the final bid. It
              removes the scavenger hunt.
            </p>
            <p>
              The flow: classify the email as an RFP → extract deadlines, requirements
              and mandatory attachments → retrieve approved company evidence → draft a
              requirement-by-requirement response skeleton → flag gaps and open a review
              task for the bid lead. Everything remains in the existing document system
              and shared inbox.
            </p>
            <p>
              Success is measured by turnaround time and missing requirements, not by
              “number of prompts”. A human owns the bid. The system makes the first draft
              less painful and measurably more complete.
            </p>
            <div className="callout">
              <span className="callout-label">What makes it work</span>
              <p>
                Structured outputs, source citations for every extracted requirement,
                permissions that follow the original document set, and a review step
                before anything is sent externally.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">The toolbox</p>
            <h2 className="content-aside-title">Boring tools, chosen on purpose.</h2>
            <p>
              We are not tied to a platform. We can work inside your existing automation
              stack or build small services you own outright.
            </p>
          </aside>
          <div className="content-body">
            <div className="two-col" style={{ gap: "15px" }}>
              <div className="panel">
                <p className="panel-kicker">Orchestration</p>
                <h3 className="panel-title">n8n, Make, Zapier or code</h3>
                <p>
                  Visual tools when your team should see and edit the logic. TypeScript
                  or Python workers when you need real tests, queues, retries or custom
                  data handling.
                </p>
              </div>
              <div className="panel">
                <p className="panel-kicker">AI layer</p>
                <h3 className="panel-title">Hosted or private models</h3>
                <p>
                  Provider-agnostic across OpenAI, Anthropic, Google and open-weight
                  models. Structured outputs, retrieval and confidence checks before a
                  model is allowed to decide anything that matters.
                </p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Systems</p>
                <h3 className="panel-title">The tools you already use</h3>
                <p>
                  CRMs, helpdesks, spreadsheets, drive folders, document stores, ERP
                  endpoints and internal APIs. Integration is usually the larger half of
                  the work.
                </p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Dependability</p>
                <h3 className="panel-title">Logs, retries and a rollback</h3>
                <p>
                  Every run is traceable. Failures retry with a limit. A person can see
                  what changed, undo it and escalate. This is what turns a flow into
                  something you can leave running.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">A few practical ones.</h2>
            <p>
              Bring a real process. We will sketch the flow, the risks and a sensible
              first scope on the first call.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Describe your process <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="automation-faq" />
        </div>
      </section>

      <CtaBand
        title="Show us the spreadsheet with too many tabs."
        body="We will help you decide what to automate, what to simplify and what to leave alone. No slideware required — a screenshot and a paragraph will do."
        subject="AI automation enquiry"
      />
    </>
  );
}
