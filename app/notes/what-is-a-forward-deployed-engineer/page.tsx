import type { Metadata } from "next";
import Link from "next/link";
import { ArticleShell } from "@/components/article-shell";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { pageMeta, site, type Faq } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "What Is a Forward-Deployed Engineer (FDE)? Role, Duties & Model",
  description:
    "What does a forward-deployed engineer do? Clear guide to the FDE role, day-to-day responsibilities, job description, how FDE differs from consultants, and how to hire one.",
  path: "/notes/what-is-a-forward-deployed-engineer/",
  type: "article",
});

const faqs: Faq[] = [
  {
    q: "Forward deployed engineer vs forward deployed engineering: what’s the difference?",
    a: "Forward deployed engineer is the role; forward deployed engineering is the practice or model. In both cases the point is the same: engineers work close to the customer’s real problem and are accountable for a working outcome, not only a recommendation.",
  },
  {
    q: "Do forward-deployed engineers only work on AI?",
    a: "No. The role predates the current AI wave and appears in data, defence, financial and enterprise software. It is especially relevant to AI right now because model capability is not the only bottleneck: context, integration, evaluation and adoption decide whether a system is useful.",
  },
  {
    q: "Is a forward-deployed engineer the same as a solutions architect?",
    a: "Usually not. A solutions architect designs a solution, often to help a sale. An FDE is expected to build, test, deploy and hand over the system — and to stay close enough to discover that the original design was wrong.",
  },
  {
    q: "What does a forward-deployed engineer do day-to-day?",
    a: "Day-to-day work splits between customer discovery and hands-on engineering: shadowing operators, inspecting live data and APIs, shipping narrow production code, writing evaluation sets for AI behavior, fixing edge cases in live workflows, and documenting the handover.",
  },
  {
    q: "When should a company hire a forward-deployed engineer?",
    a: "Hire or embed an FDE when you have a high-friction operational workflow, messy real-world data, and a clear business goal — but no internal engineer with the time to sit with the operators and ship a production system end-to-end.",
  },
];

const toc = [
  { id: "definition", label: "The short definition" },
  { id: "work", label: "What an FDE actually does" },
  { id: "responsibilities", label: "Day-to-day role & duties" },
  { id: "not", label: "What an FDE is not" },
  { id: "why-now", label: "Why AI made the role matter" },
  { id: "evaluate", label: "How to evaluate an FDE" },
  { id: "greenfde", label: "Where GreenFDE fits" },
];

export default function ForwardDeployedEngineerArticle() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <ArticleShell
        slug="what-is-a-forward-deployed-engineer"
        title={
          <>
            What is a <em>forward-deployed engineer?</em>
          </>
        }
        schemaTitle="What Is a Forward-Deployed Engineer (FDE)? Role, Duties & Model"
        description="A clear, jargon-free explanation of the forward-deployed engineer role — what FDEs do, what they are not, and how to tell a good one from a solutions architect in a hoodie."
        date="2026-12-25"
        readTime="6 min read"
        tag="Explainer"
        toc={toc}
        ctaTitle="Hiring an FDE? Start with a smaller test."
        ctaBody="Instead of a long interview loop and a big contract, give us one workflow and five working days. The AI Opportunity Sprint shows how we think and what we build for US$490."
        ctaSubject="Question about forward-deployed engineering"
      >
        <p className="lead-answer" id="definition">
          A forward-deployed engineer (FDE) is a software engineer who works inside the
          customer’s environment to turn a messy operational problem into a working
          system — and stays close enough to see that it is actually used.
        </p>

        <p>
          The title is most associated with Palantir, which built a large
          forward-deployed engineering organisation. The idea is older than the label:
          put engineers next to the people with the problem instead of in a distant
          product team. In the last two years, AI teams have adopted the term for engineers
          who embed with customers to get a model out of the demo and into a real workflow.
        </p>

        <h2 id="work">What a forward-deployed engineer actually does</h2>
        <p>
          Every FDE role is a little different, but a good one tends to cover the same
          five moves:
        </p>
        <ol>
          <li>
            <strong>Find the real problem.</strong> The stated ask is rarely the whole
            problem. A team may say “we need a chatbot for our knowledge base” when the
            actual issue is that answers live in five places and nobody trusts any of
            them.
          </li>
          <li>
            <strong>Map the work.</strong> The trigger, the people, the data, the
            handoffs, the exceptions and the cost of the current process. This is
            ethnography as much as engineering.
          </li>
          <li>
            <strong>Build the smallest real thing.</strong> Not a proof of concept with
            fake data. One workflow, real inputs, real tools, a clear owner and a way to
            tell whether it is right.
          </li>
          <li>
            <strong>Run the evidence loop.</strong> Evaluation sets, shadow runs, human
            review, logging and a rollback. The FDE is accountable for what happens when
            the model is wrong, not only for the happy-path demo.
          </li>
          <li>
            <strong>Make it survive them.</strong> Integrate with the systems where work
            happens, train the team, hand over the code and the runbook, and define what
            the next owner will be responsible for.
          </li>
        </ol>

        <h2 id="responsibilities">Day-to-day responsibilities (the FDE job description)</h2>
        <p>
          If you are writing a forward-deployed engineer job description or evaluating an
          embedded FDE partner, the role is defined by end-to-end ownership across four
          concrete areas:
        </p>
        <ul>
          <li>
            <strong>Workflow discovery in the real environment:</strong> shadowing the
            people who run the process, mapping exceptions, and finding where manual
            handoffs actually break.
          </li>
          <li>
            <strong>Production engineering and integration:</strong> writing TypeScript,
            Python, SQL, and API glue to connect models and automation directly into
            your CRM, ERP, helpdesk, or internal tools.
          </li>
          <li>
            <strong>Evaluation, guardrails and observability:</strong> building test
            sets from real historical cases, adding human-in-the-loop review for
            high-risk actions, and monitoring live failure modes.
          </li>
          <li>
            <strong>Deployment and handover:</strong> shipping into your environment,
            writing runbooks, and training the team so the system keeps running on
            Monday without permanent external dependency.
          </li>
        </ul>

        <h2 id="not">What a forward-deployed engineer is not</h2>
        <p>
          The title is getting reused for things that already had names. Those
          distinctions matter when you are deciding who to hire.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Role</th>
                <th>What they usually optimize for</th>
                <th>The difference</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Solutions architect</td>
                <td>A credible design, often as part of a sale</td>
                <td>Usually stops before building and operating the system.</td>
              </tr>
              <tr>
                <td>Management consultant</td>
                <td>A recommendation the client’s team will execute</td>
                <td>Output is advice; an FDE output is working software.</td>
              </tr>
              <tr>
                <td>AI automation agency</td>
                <td>A defined build, often around standard workflows</td>
                <td>Can overlap heavily. The FDE label adds a bias toward discovering the problem and staying through adoption.</td>
              </tr>
              <tr>
                <td>Staff augmentation</td>
                <td>Extra engineering capacity against an existing backlog</td>
                <td>The client owns the outcome; the contractor supplies hours. An FDE owns the outcome.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          None of these roles are worse. They solve different problems. Hiring an FDE is
          expensive overkill if you simply need a clearly specified feature built, and it
          is the wrong hire if you will not give the person access to real users and real
          data.
        </p>

        <h2 id="why-now">Why AI made the role matter again</h2>
        <p>
          Large language models made the first 80% of a prototype easy. That sounds like
          good news for customers until they discover that the remaining 20% is the part
          that has to work on Monday morning. Three things become bottlenecks:
        </p>
        <ul>
          <li>
            <strong>Context.</strong> The model does not know your products, policies,
            customers or the exception your team quietly makes every Friday. Someone has
            to find it, structure it and decide how it is retrieved.
          </li>
          <li>
            <strong>Integration.</strong> Useful work has consequences in existing
            systems. A draft in a chat window is not the same as a correct update in the
            CRM or helpdesk with an audit trail and a human fallback.
          </li>
          <li>
            <strong>Trust.</strong> A demo only needs to be impressive once. A production
            system needs to be predictable hundreds of times a day. Evaluation,
            observability, guardrails and escalation are how trust is built.
          </li>
        </ul>
        <p>
          That work is not a six-month strategy exercise. It is a series of concrete
          engineering decisions made with the people who own the workflow. That is the
          natural home of a forward-deployed engineer.
        </p>

        <h2 id="evaluate">How to evaluate an FDE (or a team that calls itself one)</h2>
        <p>
          Pay less attention to logos and model names. Ask how the person finds out
          whether something works.
        </p>
        <ul>
          <li>
            <strong>“Tell me about a time you changed the scope after talking to users.”</strong>{" "}
            A good FDE has a story where discovery saved the project. A poor one only has
            stories about technology.
          </li>
          <li>
            <strong>“How will we know it works?”</strong> They should talk about a
            baseline, a test set, a human review, a business measure — not “we’ll inspect
            the output”.
          </li>
          <li>
            <strong>“What have you decided not to build?”</strong> Judge the answers.
            Good engineers say no to interesting work when the economics do not close.
          </li>
          <li>
            <strong>“What happens after launch?”</strong> Look for a named owner, a
            runbook, a handover and a support boundary. Not “we’ll be here forever”.
          </li>
        </ul>
        <p>
          Red flags: a promise of full autonomy, a first proposal that is only a
          fine-tune, no named engineer on the engagement, no evaluation plan, and a
          scoping process that takes longer than the value it protects.
        </p>

        <h2 id="greenfde">Where GreenFDE fits</h2>
        <p>
          We are a small forward-deployed engineering practice. We do not sell model
          licences or staffing seats. We embed with a team, start with a narrow question
          and build until a real user can rely on it. Our engagements usually begin with
          the{" "}
          <Link href="/ai-opportunity-sprint/">AI Opportunity Sprint</Link> or a{" "}
          <Link href="/services/ai-agent-development/">focused AI agent pilot</Link>.
        </p>
        <p>
          If you want to go deeper, we maintain a free Chinese-language{" "}
          <a href={site.guide} target="_blank" rel="noreferrer">
            FDE field guide
          </a>{" "}
          with an abilities map, three labs and a delivery checklist. It is not a sales
          document. The English summary in this note is deliberately simpler.
        </p>

        <h2>Related guides &amp; next steps</h2>
        <ul>
          <li>
            <Link href="/notes/forward-deployed-engineer-vs-ai-consultant/">
              AI consultant vs forward-deployed engineer (FDE): key differences
            </Link>
          </li>
          <li>
            <Link href="/notes/how-much-does-an-ai-agent-cost/">
              How much does a production AI agent cost in 2026?
            </Link>
          </li>
          <li>
            <Link href="/services/forward-deployed-engineering/">
              GreenFDE forward-deployed engineering services (pilot from US$4,900)
            </Link>
          </li>
          <li>
            <Link href="/ai-opportunity-sprint/">
              5-day AI Opportunity Sprint (US$490 fixed scope)
            </Link>
          </li>
          <li>
            <Link href="/ai-automation-roi-calculator/">
              Free AI automation ROI calculator
            </Link>
          </li>
        </ul>

        <h2 id="faq">Quick questions</h2>
        <FaqList items={faqs} id="article-faq" />
        <p className="article-footer-rule">
          Written by the GreenFDE team. Last reviewed {site.updated}. This is an
          explanation of our operating model and the role as we practise it — not an
          industry standard or a legal definition.
        </p>
      </ArticleShell>
    </>
  );
}
