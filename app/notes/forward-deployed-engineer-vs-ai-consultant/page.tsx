import type { Metadata } from "next";
import Link from "next/link";
import { ArticleShell } from "@/components/article-shell";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { pageMeta, site, type Faq } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "AI Consultant vs Forward-Deployed Engineer (FDE): Key Differences",
  description:
    "AI consultant vs forward-deployed engineer vs automation agency: who actually builds the system, how pricing and accountability differ, and which model fits your team.",
  path: "/notes/forward-deployed-engineer-vs-ai-consultant/",
  type: "article",
});

const faqs: Faq[] = [
  {
    q: "Can one firm be both an AI consultant and a forward-deployed engineering team?",
    a: "Yes. The boundary is not a company licence; it is the scope and accountability of the engagement. A firm can sell a strategy engagement and a build engagement. The important questions are who does the work, what is the deliverable and who is accountable for production.",
  },
  {
    q: "What is the difference between an AI automation agency and an FDE?",
    a: "Both can build. Automation agencies usually specialise in connecting standard tools and delivering a defined workflow; forward-deployed engineers are more likely to start by discovering the real workflow and to custom-build around messy context, data and exceptions. Many projects could be served by either; ask who will do the work and how they will measure success.",
  },
  {
    q: "Which is cheaper?",
    a: "The hourly or daily rate is a poor way to compare. A consultant with a sharp opinion can save you a year; a cheap build that solves the wrong problem is expensive at any price. Compare the cost of the next decision, not the daily rate. A fixed-scope first step makes that comparison much easier.",
  },
  {
    q: "Do I need to hire a full-time forward-deployed engineer?",
    a: "Most small and mid-sized teams do not. A fractional or embedded FDE engagement, or a fixed-scope pilot with a clear handover, can give you the same outcome without a permanent headcount. If the workflow becomes a core product, you may eventually want the capability in-house.",
  },
];

const toc = [
  { id: "answer", label: "The short answer" },
  { id: "compare", label: "The landscape in a table" },
  { id: "roles", label: "What each is good for" },
  { id: "decision", label: "A simple decision path" },
  { id: "greenfde", label: "Where GreenFDE fits" },
];

export default function ComparisonArticle() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <ArticleShell
        slug="forward-deployed-engineer-vs-ai-consultant"
        title={
          <>
            FDE vs AI consultant vs <em>automation agency.</em>
          </>
        }
        schemaTitle="Forward-deployed engineer vs AI consultant vs automation agency"
        description="Who actually builds the thing? A comparison of forward-deployed engineers, AI consultants, automation agencies and staff augmentation — and when each one makes sense."
        date="2026-12-25"
        readTime="7 min read"
        tag="Comparison"
        toc={toc}
        ctaTitle="Not sure which one you need? Describe the problem."
        ctaBody="We will tell you whether the right first move is a strategy engagement, a narrow build, or something you can fix yourself. If it is not us, we will say so."
        ctaSubject="FDE vs consultant question"
      >
        <p className="lead-answer" id="answer">
          Hire a forward-deployed engineer when you need a working system built inside
          your real environment. Hire an AI consultant when you need a strategy or an
          independent review. Hire an automation agency when the process is well defined
          and standard tools can do the work. Use staff augmentation when you already
          have a technical owner and just need capacity.
        </p>
        <p>
          The labels overlap, and some firms use all four. That is why the title on the
          invoice is less useful than three questions: who does the work, what is the
          first concrete deliverable, and who is accountable for what happens after
          launch?
        </p>

        <h2 id="compare">The landscape in a table</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>What you buy</th>
                <th>First concrete output</th>
                <th>Who owns production?</th>
                <th>Best when…</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Forward-deployed engineer / team</td>
                <td>An engineer embedded with your team, accountable for an outcome</td>
                <td>A working slice tested on real data</td>
                <td>Temps the provider, then transfers to you</td>
                <td>You need a system in production and the problem is not fully defined.</td>
              </tr>
              <tr>
                <td>AI consultant</td>
                <td>Expertise, analysis and a recommendation</td>
                <td>A strategy, assessment or design</td>
                <td>Usually your team</td>
                <td>You need direction, an independent view or a decision framework.</td>
              </tr>
              <tr>
                <td>AI automation agency</td>
                <td>A defined build around standard tools and workflows</td>
                <td>A configured automation or integration</td>
                <td>Typically shared or handed to you</td>
                <td>The process is known and standard tools cover most of it.</td>
              </tr>
              <tr>
                <td>Staff augmentation</td>
                <td>Engineering hours under your management</td>
                <td>Code against your backlog</td>
                <td>You do</td>
                <td>You have a technical owner, a clear backlog and need capacity.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A firm may sell both advisory and delivery. If so, ask whether the person who
          scopes the work is the person who builds it. If not, ask who is accountable
          when the handover goes wrong.
        </p>

        <h2 id="roles">What each is good for</h2>
        <h3>AI consultant</h3>
        <p>
          A good consultant brings pattern recognition from many organisations and can
          save you from an expensive mistake. They are the right choice when you need a
          decision framework, an operating model, a governance review or a credible
          second opinion. They are the wrong choice if you already know what to build
          and need someone to build it.
        </p>
        <h3>Automation agency</h3>
        <p>
          Agencies that work in n8n, Make, Zapier, HubSpot or similar tools can deliver
          a standard process quickly and at a reasonable price. They are strongest when
          the process is well understood and the job is connecting SaaS products. They
          can be less well suited to messy document context, custom permissions, unusual
          data or a workflow that needs its own evaluation harness.
        </p>
        <h3>Forward-deployed engineer</h3>
        <p>
          An FDE is the right shape when the problem and the solution are both still a
          little uncertain, but you need something real soon. The role combines
          discovery with building and stays through adoption. It is a bad fit when you
          will not grant access to actual users and data, or when the work is not useful
          without a multi-year transformation programme.
        </p>
        <h3>Staff augmentation</h3>
        <p>
          This is the simplest commercial relationship: you buy hours. It is efficient
          when you have a technical lead who can direct the work. It is not a substitute
          for an outcome owner. If nobody on your side can define “done”, more engineers
          may just produce more tickets.
        </p>

        <h2 id="decision">A simple decision path</h2>
        <ol>
          <li>
            <strong>Can you name the user, the workflow and the first measure of success?</strong>{" "}
            If no: start with a small scoping activity — an internal workshop or a paid
            Sprint. Do not sign a build contract yet.
          </li>
          <li>
            <strong>Is the process standard and well-defined?</strong> If yes: an
            automation agency or a good no-code freelancer may be the cheapest option.
            If the context is messy or integration is custom, look for a
            forward-deployed engineer.
          </li>
          <li>
            <strong>Is the main risk strategic rather than technical?</strong> If yes, a
            consultant or independent review may be worth more than another builder.
          </li>
          <li>
            <strong>Do you have a technical owner and a backlog?</strong> If yes: staff
            augmentation is simple and effective. If not: buy an outcome, not hours.
          </li>
        </ol>
        <p>
          Whatever route you choose, make the first commitment small and make the
          deliverable a real one. A short paid scoping step with a fixed output is a
          better test of a supplier than any credentials deck.
        </p>

        <h2 id="greenfde">Where GreenFDE fits</h2>
        <p>
          We sit primarily in the forward-deployed camp: embedded engineers, a narrow
          build, evidence and handover. We also do the scoping that precedes a build,
          because most bad AI projects were scoped before anyone looked at the real
          workflow.
        </p>
        <p>
          If you are leaving a strategy engagement with recommendations but no build
          capability, we can be the delivery team. If you want a second opinion before
          signing a large contract, our{" "}
          <Link href="/ai-opportunity-sprint/">five-day AI Opportunity Sprint</Link> is a
          useful, low-cost test. If you simply need a defined build, look at our{" "}
          <Link href="/services/ai-agent-development/">AI agent development</Link> and{" "}
          <Link href="/services/ai-automation/">automation</Link> services.
        </p>
        <p>
          And if you need a strategy deck rather than a working system, a good
          consultant may be the better choice. We would rather say that than mis-sell
          an engagement.
        </p>

        <h2>Related guides &amp; next steps</h2>
        <ul>
          <li>
            <Link href="/notes/what-is-a-forward-deployed-engineer/">
              What is a forward-deployed engineer (FDE)? Role, duties &amp; model
            </Link>
          </li>
          <li>
            <Link href="/notes/how-much-does-an-ai-agent-cost/">
              How much does an AI agent cost in 2026?
            </Link>
          </li>
          <li>
            <Link href="/services/forward-deployed-engineering/">
              Forward-deployed engineering services (pilot from US$4,900)
            </Link>
          </li>
          <li>
            <Link href="/ai-opportunity-sprint/">
              Start with a 5-day AI Opportunity Sprint (US$490)
            </Link>
          </li>
        </ul>

        <h2>Quick questions</h2>
        <FaqList items={faqs} id="comparison-faq" />
        <p className="article-footer-rule">
          Written by the GreenFDE team. Last reviewed {site.updated}. This comparison
          reflects our own operating model and experience; it is not a survey or an
          industry standard.
        </p>
      </ArticleShell>
    </>
  );
}
