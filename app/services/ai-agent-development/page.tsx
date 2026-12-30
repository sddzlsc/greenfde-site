import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import type { Faq } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Custom AI Agent Development Services — Pilots From US$4,900",
  description:
    "Production AI agent development for support triage, research, document workflows and back-office ops. RAG, tool use, guardrails and evals. Pilots from US$4,900.",
  path: "/services/ai-agent-development/",
});

const faqs: Faq[] = [
  {
    q: "What is an AI agent, in plain terms?",
    a: "An AI agent is software that uses a language model to decide what to do next, calls tools or data sources to do it, and checks the result. A useful business agent has a narrow job, defined tools, a success test and a human escalation path. It is not a chatbot with a wider prompt.",
  },
  {
    q: "How much does an AI agent cost to build?",
    a: "A focused production pilot with GreenFDE starts at US$4,900. The total depends on the number of integrations, the state of your data and the risk of the workflow. Model usage is usually a small monthly line item; integration and evaluation work is where the real effort lives. The five-day Sprint puts numbers on your specific case.",
  },
  {
    q: "Can you use OpenAI, Anthropic, Gemini or an open model?",
    a: "Yes. We are provider-agnostic and choose the model against your privacy, latency, language and cost constraints. We can use hosted APIs or a private deployment on your infrastructure. We do not resell model credits.",
  },
  {
    q: "How do you stop an agent from making things up?",
    a: "We narrow the task, ground answers in retrieved sources, require structured outputs where possible, add tool-level permissions and run an evaluation set of known cases. High-risk actions get a human approval step. No honest team can promise zero errors; we design for detection, containment and recovery.",
  },
  {
    q: "What happens after launch?",
    a: "You get the code, the evaluation set, architecture notes and a runbook. The pilot includes 14 days of post-launch support. After that, you can run it yourself or keep us on a Care & evolution plan from US$300/month for monitoring, fixes and improvements.",
  },
  {
    q: "Do you build voice agents?",
    a: "Sometimes, when voice is the right interface. We are more often asked to fix an inbox, a helpdesk queue or a document process. We will only take a voice project when we can define a narrow use case and a clear escalation path.",
  },
];

const scenarios = [
  {
    kicker: "B2B SaaS",
    title: "Support triage that actually routes",
    text: "Classify inbound tickets, pull the relevant account context, draft a reply and route high-risk cases to a human. The win is shorter first-response time, not fewer people.",
  },
  {
    kicker: "Professional services",
    title: "A research assistant with sources",
    text: "Gather information across approved files and public sources, produce a sourced first draft and flag what is missing. Every claim keeps a citation you can open.",
  },
  {
    kicker: "Operations",
    title: "Document and exception handling",
    text: "Extract structured fields from invoices, contracts or forms, compare them to rules and queue only the mismatches for review. Straight-through processing where it is safe.",
  },
  {
    kicker: "Revenue teams",
    title: "Account research before the call",
    text: "Assemble a one-page brief from your CRM, call notes and public signals, then write a suggested agenda. A small time saving per rep, repeated every week.",
  },
];

export default function AiAgentDevelopmentPage() {
  const path = "/services/ai-agent-development/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "AI agent development",
            description:
              "Custom tool-using AI agents for support, research, document and back-office workflows, including retrieval, guardrails, evaluation and deployment.",
            path,
            serviceType: "AI agent development",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "AI agent development", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 02 / AI agents"
        title={
          <>
            AI agents that do the work — <em>not just the demo.</em>
          </>
        }
        lede={
          <p>
            We design and ship tool-using AI agents for support, research, documents
            and back-office work. With retrieval, guardrails and evaluations built in
            from the start.
          </p>
        }
        crumbs={[{ name: "Services", href: "/services/" }, { name: "AI agent development" }]}
        meta={["Pilot from US$4,900", "2–4 weeks to first users", "Human review where it matters"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">First production agent</p>
            <p className="offer-mini-price">from $4.9k</p>
            <p>
              <strong>One workflow. Two to four weeks.</strong>
              For teams that want a working system against real data, not a
              proof-of-concept in a sandbox. <Link href="/pricing/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>See what’s included →</Link>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">The job description</p>
            <h2 className="content-aside-title">A useful agent is a narrow agent.</h2>
            <p>
              The interesting question is not “how do we get an agent to do everything?”
              It is “which decision or hand-off can we make reliably better this month?”
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              A useful business agent has a narrow job, the right tools, a test it must
              pass, and a human path for the cases it should not handle alone.
            </p>
            <p>
              We build agents as small production systems. That means investing as much
              in the evaluation set, permission model and failure handling as in the
              prompt. The model is one component; the surrounding engineering is what
              makes it dependable enough to use.
            </p>
            <h3>What the finished agent usually looks like</h3>
            <ul>
              <li>A clear trigger: a new ticket, an uploaded document, a scheduled job or a request from a person.</li>
              <li>Two or three tools: retrieve from a knowledge base, look up a record, create a draft, post a message or update a system.</li>
              <li>A defined output: a routing decision, a structured record, a drafted reply or a completed checklist.</li>
              <li>A human checkpoint for irreversible or high-value actions.</li>
              <li>Logs, cost tracking and a repeatable way to test a change before it reaches users.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Scenarios we start with</p>
              <h2 className="section-title">Small jobs with a visible return.</h2>
            </div>
            <p className="section-intro">
              These are example patterns, not claims about unverified client results.
              Every engagement starts with the actual workflow, data and baseline.
            </p>
          </div>
          <div className="two-col" style={{ gap: "15px" }}>
            {scenarios.map((scenario) => (
              <div className="panel" key={scenario.title} style={{ padding: "28px 30px" }}>
                <p className="panel-kicker">{scenario.kicker}</p>
                <h3 className="panel-title">{scenario.title}</h3>
                <p>{scenario.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Under the hood</p>
            <h2 className="content-aside-title">The unglamorous parts that make it work.</h2>
            <p>
              A prompt can be built in an afternoon. These are the pieces that separate
              something people trust from something that stays in a demo folder.
            </p>
          </aside>
          <div className="content-body">
            <ul>
              <li>
                <strong>Retrieval and data pipelines.</strong> Permission-aware access to
                the right documents, clean parsing of PDFs and tables, and a fallback
                when the answer is not in the corpus.
              </li>
              <li>
                <strong>Tool layer.</strong> Typed, least-privilege functions that talk to
                your CRM, helpdesk, database or internal API. Idempotent writes and
                explicit confirmations for consequential actions.
              </li>
              <li>
                <strong>Evaluation harness.</strong> A set of representative, difficult
                cases with expected outcomes, run after every prompt or model change.
              </li>
              <li>
                <strong>Guardrails and handoff.</strong> Schema validation, scope checks,
                rate limits, redaction, and a clear path to a person when confidence is
                low.
              </li>
              <li>
                <strong>Observability and cost control.</strong> Traces for every run,
                token and tool-call cost per task, alerting on failure patterns and a
                review queue for the edge cases.
              </li>
              <li>
                <strong>An owner.</strong> A named person on your side with the authority
                to approve changes, plus a change process the team will actually use.
              </li>
            </ul>
            <div className="callout">
              <span className="callout-label">What we will not promise</span>
              <p>
                No zero-error guarantee. No “fully autonomous” operations where a mistake
                is expensive. We design for bounded failure: catch it early, escalate
                clearly, recover cleanly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The build</p>
              <h2 className="section-title">From baseline to shadow mode in four moves.</h2>
            </div>
            <p className="section-intro">
              We do not start by writing prompts. We start by agreeing on what a good
              outcome looks like and collecting the evidence to tell the difference.
            </p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="step-top"><span>01</span></div>
              <h3 className="step-title">Pick one workflow.</h3>
              <p className="step-text">Confirm the users, the trigger, the current cost and the person who will own the result after launch. Narrow until it is almost embarrassing; boring scope is a feature.</p>
              <p className="step-foot">Days 1–3</p>
            </article>
            <article className="step">
              <div className="step-top"><span>02</span></div>
              <h3 className="step-title">Build the test first.</h3>
              <p className="step-text">Collect 20–50 real examples including the awkward ones. Define expected behaviour before the first prototype so progress is measured, not argued about.</p>
              <p className="step-foot">Days 3–5</p>
            </article>
            <article className="step">
              <div className="step-top"><span>03</span></div>
              <h3 className="step-title">Prototype with real tools.</h3>
              <p className="step-text">Wire retrieval, tools and guardrails. Run daily against the test set. The goal is a working loop your users can touch, not a polished façade.</p>
              <p className="step-foot">Weeks 1–3</p>
            </article>
            <article className="step">
              <div className="step-top"><span>04</span></div>
              <h3 className="step-title">Shadow, then launch.</h3>
              <p className="step-text">Run in parallel human review, compare outcomes, tune thresholds and then put it in front of users with monitoring and a rollback path.</p>
              <p className="step-foot">Weeks 3–4 + support</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">An honest decision guide</p>
            <h2 className="content-aside-title">When is an agent the wrong answer?</h2>
            <p>
              Agents are useful when the input is ambiguous. They are a poor substitute
              for a rule that always works.
            </p>
          </aside>
          <div className="content-body">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Your situation</th>
                    <th>Better answer</th>
                    <th>Why</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>The rules are fixed and auditable</td>
                    <td>A workflow, not an LLM</td>
                    <td>Cheaper, faster, deterministic and easy to audit.</td>
                  </tr>
                  <tr>
                    <td>Inputs are ambiguous; outputs need synthesis</td>
                    <td>Agent with document grounding</td>
                    <td>A model can classify, retrieve and draft where rules cannot.</td>
                  </tr>
                  <tr>
                    <td>A mistake is expensive or irreversible</td>
                    <td>Agent + human approval</td>
                    <td>Automate preparation and recommendations; keep the signature human.</td>
                  </tr>
                  <tr>
                    <td>You have no examples and no agreed definition of “right”</td>
                    <td>Start with the Sprint</td>
                    <td>Without an eval baseline you cannot tell whether it works.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              In many cases the best architecture is a hybrid: deterministic rules for
              the boring majority, an agent for the messy edge, and a review queue for
              the remainder. We will propose that if it is the right answer.
            </p>
            <p>
              Need a number before you decide? The{" "}
              <Link href="/ai-automation-roi-calculator/">AI automation ROI calculator</Link>{" "}
              gives you a first-order estimate in a couple of minutes.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">The questions we usually get next.</h2>
            <p>
              If your question is not here, send it in one paragraph. We answer
              without a calendar link first.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Ask us directly <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="agent-faq" />
        </div>
      </section>

      <CtaBand
        title="Bring us the workflow that keeps breaking."
        body="Send us the trigger, the people involved and where it goes wrong today. We will tell you whether an agent, an automation, or a simpler fix is the right first move."
        subject="AI agent development enquiry"
      />
    </>
  );
}
