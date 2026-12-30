import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { RoiCalculator } from "@/components/roi-calculator";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import type { Faq } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Free AI Automation ROI Calculator — Payback & Net Gain Model",
  description:
    "Estimate annual hours saved, first-year net value and payback period for an AI automation or agent project. Free interactive calculator, no email required.",
  path: "/ai-automation-roi-calculator/",
});

const faqs: Faq[] = [
  {
    q: "What is a good ROI for an AI automation project?",
    a: "It depends on risk and alternatives, but a simple rule of thumb: a payback under six months is a strong candidate for a narrow pilot; six to eighteen months deserves a careful look at scope and adoption; over eighteen months, or a negative first-year net, usually means re-scope or do not build. Treat this as a conversation starter, not an investment rule.",
  },
  {
    q: "How do I estimate the share that can be automated?",
    a: "Look at ten real examples of the task and count how many could be handled without changing the rules. Start lower than feels comfortable. The awkward last 30% is where most of the engineering, review and maintenance cost lives.",
  },
  {
    q: "Which costs is the calculator missing?",
    a: "Integration surprises, change management, training, the time people spend supervising or correcting output, tool licences, security review and any cost of errors. If you are building a real business case, add those explicitly — and still run a small pilot before committing to a big programme.",
  },
  {
    q: "Why is the “hours released” number not pure profit?",
    a: "Because nobody hands back a salary line when a task gets faster. The value is only realized if the time is redirected to useful work, capacity is needed for growth, or a role can be avoided. The calculator calls it capacity value for that reason.",
  },
  {
    q: "Can you help me pressure-test my numbers?",
    a: "Yes. The five-day AI Opportunity Sprint uses your actual volumes, loaded costs and examples to build a conservative model and a pilot plan. It costs US$490 and is credited toward a build if you proceed within 30 days.",
  },
];

export default function RoiCalculatorPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "AI automation ROI calculator", path: "/ai-automation-roi-calculator/" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Free tool / no email wall"
        title={
          <>
            Put a number on <em>the boring work.</em>
          </>
        }
        lede={
          <p>
            A simple planning model for the work you would like to stop doing by hand.
            Change the assumptions. See how the economics move.
          </p>
        }
        crumbs={[{ name: "AI automation ROI calculator" }]}
        meta={["No signup", "No email required", "Runs in your browser"]}
      />

      <div className="calc-wrap">
        <div className="wrap">
          <RoiCalculator />
        </div>
      </div>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What the numbers mean</p>
              <h2 className="section-title">The maths, in plain English.</h2>
            </div>
            <p className="section-intro">
              The calculator is deliberately simple. If the result looks exciting, the
              useful next move is to attack the assumptions, not celebrate.
            </p>
          </div>
          <div className="calc-explain">
            <div className="calc-explain-item">
              <strong>Hours released</strong>
              <p>People × hours per week × working weeks × share automatable × quality yield.</p>
            </div>
            <div className="calc-explain-item">
              <strong>Annual capacity value</strong>
              <p>Hours released × loaded hourly cost. It is the value of capacity, not cash in the bank.</p>
            </div>
            <div className="calc-explain-item">
              <strong>First-year net</strong>
              <p>Annual capacity value − twelve months of running cost − the one-time build cost.</p>
            </div>
            <div className="calc-explain-item">
              <strong>Simple payback</strong>
              <p>Build cost ÷ monthly net value. Shown only when the monthly value exceeds the monthly run cost.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Read with care</p>
            <h2 className="content-aside-title">Five things the model leaves out.</h2>
            <p>
              A model is a way to make assumptions visible. These are the ones most
              often missing from an AI business case.
            </p>
          </aside>
          <div className="content-body">
            <ol>
              <li><strong>Adoption.</strong> A tool nobody opens has zero value. Training, ownership and workflow fit matter as much as the model.</li>
              <li><strong>The review tax.</strong> If a person must check every output, the time saved is smaller than the automation share suggests. Account for it honestly.</li>
              <li><strong>Integration effort.</strong> Each extra system, exception or permission model adds cost. The best first pilot touches as few systems as possible.</li>
              <li><strong>Failure cost.</strong> A wrong invoice code is annoying. A wrong payment or a leaked record is not. Risk should narrow the scope, not be ignored.</li>
              <li><strong>Reinvestment.</strong> Released hours become value only if they are redirected to work that matters. Otherwise you have made someone slightly less busy, which is still a win, but not a financial one.</li>
            </ol>
            <div className="callout">
              <span className="callout-label">A better use of the number</span>
              <p>
                Do not use the result to justify a large programme. Use it to choose one
                workflow to test, set a baseline, and design a small pilot that can prove
                or kill the assumption.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Rules of thumb</p>
            <h2 className="content-aside-title">How to read your result.</h2>
            <p>
              These are heuristics, not universal rules. Risk, strategy and alternatives
              always matter.
            </p>
          </aside>
          <div className="content-body">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Simple payback</th>
                    <th>What it usually means</th>
                    <th>Sensible next step</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Under 6 months</td>
                    <td>A strong candidate for a narrow pilot, assuming the scope is genuinely narrow and the data exists.</td>
                    <td>Define a test, a baseline and a small first slice.</td>
                  </tr>
                  <tr>
                    <td>6–18 months</td>
                    <td>Worth investigating. The value may be real, but the assumptions or integration scope need a closer look.</td>
                    <td>Run the Sprint; challenge the automation share and running cost.</td>
                  </tr>
                  <tr>
                    <td>Over 18 months</td>
                    <td>Often a sign that the process is too broad, the data is not ready or the value is not where you think it is.</td>
                    <td>Re-scope around a smaller workflow, or wait.</td>
                  </tr>
                  <tr>
                    <td>Negative first-year net</td>
                    <td>The build and run costs exceed the modeled return in year one. It might still make strategic sense, but it is not an efficiency win yet.</td>
                    <td>Do not build without a stronger reason; fix the economics first.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Want a second opinion on the assumptions? <Link href="/ai-opportunity-sprint/">The five-day Sprint</Link>{" "}
              exists to do this with your real numbers. Or{" "}
              <Link href="/services/ai-automation/">see how we build automations</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Using the estimate.</h2>
            <p>
              If you are preparing a business case and want a more conservative version,
              lower the automation share and raise the running cost. If it still works,
              you may have something worth testing.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Ask us to pressure-test it <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="roi-faq" />
        </div>
      </section>

      <CtaBand
        title="A calculator gives you a range. A Sprint gives you a plan."
        body="If the estimate looks promising, the next step is to test the assumptions against your actual workflow, data and examples — not to buy a platform."
        subject="AI automation ROI follow-up"
      />
    </>
  );
}
