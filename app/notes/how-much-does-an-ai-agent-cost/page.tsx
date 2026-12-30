import type { Metadata } from "next";
import Link from "next/link";
import { ArticleShell } from "@/components/article-shell";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { site, type Faq , pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "How Much Does an AI Agent Cost in 2026? Build & Running Cost Guide",
  description:
    "Practical cost breakdown for a production AI agent in 2026: discovery, build ranges, integrations, evaluations, model usage, ongoing care and hidden costs.",
  path: "/notes/how-much-does-an-ai-agent-cost/",
  type: "article",
});

const faqs: Faq[] = [
  {
    q: "Can I build a production AI agent for under US$1,000?",
    a: "You can build a prototype for that. A production agent for a real workflow usually costs several thousand dollars because of integration, evaluation, permissions and human review. Be cautious if someone offers a fully production-ready agent for a few hundred dollars: one of those words is probably not true.",
  },
  {
    q: "Isn’t a ChatGPT or Claude subscription cheaper?",
    a: "For an individual doing a task once in a while, yes. The subscription is not the same product as a system wired into your helpdesk, CRM or document store, with auditing, review queues and a named owner. Start with the subscription if it solves the job; build only when you need the workflow around it.",
  },
  {
    q: "Are model API fees the biggest cost?",
    a: "Rarely. For most business workflows, model usage is a small monthly line item compared with integration, data work, evaluation and the human time to adopt the tool. Our calculator lets you test how sensitive the business case is to usage cost.",
  },
  {
    q: "Should we fine-tune a model?",
    a: "Usually not first. Good retrieval, clear instructions, structured outputs and a narrow task solve more problems at lower cost. Fine-tuning can help when you have a stable task and many good examples and the remaining gains justify the maintenance.",
  },
  {
    q: "How much should we budget for maintenance?",
    a: "As a rule of thumb, plan 15–25% of the build cost per year for care and improvements. That covers dependency and model changes, evaluation drift, small fixes and tuning. Our Care & evolution plan starts at US$300/month; some systems need more, some almost nothing.",
  },
];

const toc = [
  { id: "answer", label: "The short answer" },
  { id: "drivers", label: "What drives the cost" },
  { id: "budgets", label: "Three planning ranges" },
  { id: "hidden", label: "The hidden costs" },
  { id: "reduce", label: "How to reduce the bill" },
  { id: "quote", label: "Getting a fixed quote" },
];

export default function AgentCostArticle() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <ArticleShell
        slug="how-much-does-an-ai-agent-cost"
        title={
          <>
            How much does an AI agent <em>cost in 2026?</em>
          </>
        }
        schemaTitle="How much does an AI agent cost in 2026?"
        description="A practical cost model for a production AI agent: discovery, build, integrations, evals, model usage, maintenance — and where the hidden costs hide."
        date="2026-12-25"
        readTime="8 min read"
        tag="Cost guide"
        toc={toc}
        ctaTitle="Before you ask for a quote, get the real scope."
        ctaBody="Our five-day AI Opportunity Sprint produces a costed pilot plan for your workflow for US$490. The fee is credited toward a build if you proceed within 30 days."
        ctaSubject="AI agent cost question"
      >
        <p className="lead-answer" id="answer">
          For a scoped B2B workflow in 2026, a production AI agent typically costs
          roughly US$5,000–US$30,000 to build, plus US$300–US$2,000 a month to run.
          Our production pilots start at US$4,900; a five-day scoping sprint is US$490.
        </p>
        <p>
          That is a wide range because “AI agent” covers a knowledge assistant with one
          data source and an operational agent that updates three enterprise systems.
          The planning ranges below come from our own delivery pricing and the patterns
          we see in scoped projects. They are not a statistically sampled survey or a
          quote. Use them to set expectations, then replace them with numbers from your
          own process.
        </p>

        <h2 id="drivers">What actually drives the cost</h2>
        <p>
          The model is usually the cheapest and most replaceable part. The bill is
          dominated by the work around it:
        </p>
        <ul>
          <li>
            <strong>Number and difficulty of integrations.</strong> Reading one document
            store is one job. Reading and writing a CRM, a helpdesk and an ERP with
            permissions and audit trails is three jobs.
          </li>
          <li>
            <strong>Data quality.</strong> Scanned PDFs, inconsistent fields, missing
            metadata and permissions all add engineering. A clean, well-labelled dataset
            is a discount.
          </li>
          <li>
            <strong>Risk and review.</strong> A drafted reply that a person approves is
            cheaper than an autonomous action with financial or legal consequences.
          </li>
          <li>
            <strong>User surface.</strong> An internal tool used by ten people can be
            simple. A product used by thousands needs onboarding, roles, errors, analytics
            and support.
          </li>
          <li>
            <strong>Evaluation and monitoring.</strong> Defining “right”, building a test
            set, shadow-running and observing live behaviour is not optional if the
            system is going into production.
          </li>
        </ul>

        <h2 id="budgets">Three planning ranges</h2>
        <p>
          These examples are for a scoped first release, not a company-wide rollout. All
          figures are USD and exclude third-party software and model usage unless stated.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>First release</th>
                <th>Build range</th>
                <th>Typical running cost</th>
                <th>Time to first use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Internal knowledge assistant<br />One data source, read-only, 10–50 users</td>
                <td>US$5,000–US$12,000</td>
                <td>US$200–US$700 / month</td>
                <td>2–4 weeks</td>
              </tr>
              <tr>
                <td>Support triage agent<br />Helpdesk + CRM, draft replies with human approval</td>
                <td>US$10,000–US$25,000</td>
                <td>US$500–US$1,500 / month</td>
                <td>4–8 weeks</td>
              </tr>
              <tr>
                <td>Operational agent<br />Multiple systems, writes, approvals and an audit trail</td>
                <td>US$25,000–US$60,000+</td>
                <td>US$1,500–US$4,000 / month</td>
                <td>8–12+ weeks</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Running cost includes model and hosting fees, monitoring and the human time to
          review exceptions. It does not include a full-time owner. For a GreenFDE
          production pilot, the build price starts at US$4,900; the low end of the table
          assumes a very narrow scope.
        </p>

        <h2 id="hidden">The hidden costs to budget for</h2>
        <ul>
          <li>
            <strong>The review tax.</strong> If a person checks every output, the
            effective automation share is lower than the demo suggests. That is fine —
            but count the reviewer’s time.
          </li>
          <li>
            <strong>Model churn.</strong> APIs change, prices move and providers retire
            models. A thin abstraction and an evaluation set make a swap a day of work
            instead of a project.
          </li>
          <li>
            <strong>Permissions and security review.</strong> Getting access to the right
            data can take longer than the build. Start that conversation on day one.
          </li>
          <li>
            <strong>Change management.</strong> Training, new process ownership and
            communication are part of adoption. A tool nobody uses has negative ROI.
          </li>
          <li>
            <strong>The cost of errors.</strong> A wrong draft is cheap; a wrong payment
            is not. Risk should shape what the agent is allowed to do unaided.
          </li>
          <li>
            <strong>Maintenance.</strong> Budget roughly 15–25% of build cost per year, or
            pick a simple care plan. Model pricing can fall over time, but engineering
            does not become free.
          </li>
        </ul>

        <h2 id="reduce">Ways to reduce the bill without gutting the outcome</h2>
        <ol>
          <li>
            <strong>Narrow the first workflow.</strong> The cheapest agent is the one
            with one trigger, two tools and one measure of success. Ship that before
            expanding.
          </li>
          <li>
            <strong>Use rules where rules work.</strong> Keep the language model for the
            ambiguous step. Route deterministic work through a workflow every time.
          </li>
          <li>
            <strong>Start read-only.</strong> Let the agent retrieve, summarise and
            recommend before it is allowed to change anything. Less risk, simpler
            integration.
          </li>
          <li>
            <strong>Keep a person in the loop for high-risk steps.</strong> Human approval
            is a cheap safety mechanism early on; reduce it only after evidence.
          </li>
          <li>
            <strong>Use the tools you already own.</strong> A helpdesk with an API, a
            spreadsheet, an existing data warehouse. New platforms add cost and complexity.
          </li>
          <li>
            <strong>Do not fine-tune by default.</strong> Try retrieval, good instructions
            and structured outputs first. Fine-tuning is a later optimization, not the
            starting point.
          </li>
        </ol>
        <div className="callout callout--lime">
          <span className="callout-label">Model the upside</span>
          <p>
            The <Link href="/ai-automation-roi-calculator/">AI automation ROI calculator</Link>{" "}
            turns your estimates of hours, loaded cost and automatable share into a
            first-year net value and payback. It asks for no email and runs in your
            browser.
          </p>
        </div>

        <h2 id="quote">Getting a fixed quote (and avoiding a vague one)</h2>
        <p>
          Ask every supplier the same five questions: What is the exact first workflow?
          Which systems does it touch, and how? What is the test set for “it works”?
          Who reviews the output, and when? What happens if we stop after the pilot?
          A serious proposal answers these in writing.
        </p>
        <p>
          Our route is small on purpose. The{" "}
          <Link href="/ai-opportunity-sprint/">AI Opportunity Sprint</Link> takes five
          business days for US$490 and produces a scope, architecture, ROI model and a
          fixed quote. If you then proceed within 30 days, the fee is credited toward
          your build. If the answer is “don’t build it”, you paid for a useful decision
          rather than an open-ended discovery.
        </p>
        <p>
          You can read more about how we build on the{" "}
          <Link href="/services/ai-agent-development/">AI agent development</Link> page.
        </p>

        <h2>Quick questions</h2>
        <FaqList items={faqs} id="cost-faq" />
        <p className="article-footer-rule">
          Written by the GreenFDE team. Last reviewed {site.updated}. Ranges are planning
          estimates based on our own pricing and delivery experience; every project is
          scoped individually.
        </p>
      </ArticleShell>
    </>
  );
}
