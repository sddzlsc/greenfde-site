import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { offers, type Faq , pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Pricing — Fixed-Scope AI Delivery (Sprint US$490, Pilots From US$4,900)",
  description:
    "Published GreenFDE pricing: 5-day AI Opportunity Sprint US$490, production pilots from US$4,900, embedded FDE from US$7,500/mo, WeChat Mini Programs from US$3,900.",
  path: "/pricing/",
});

const faqs: Faq[] = [
  {
    q: "Why do you publish prices?",
    a: "Because “contact us for pricing” wastes your time and ours. The figures are starting points for a defined scope. After a short conversation we put the exact scope, deliverables and fixed price in writing, so there are no surprises.",
  },
  {
    q: "What does the US$490 Sprint include?",
    a: "Two working sessions, a map of the current workflow, a scorecard of up to six opportunities, a simple ROI model, a pilot architecture and a written decision brief. It is delivered in five business days and is credited toward a build if you proceed within 30 days.",
  },
  {
    q: "What is not included in the build price?",
    a: "Model and API usage, third-party software subscriptions, premium data sources, travel for on-site work and government or filing fees are not included. We list the expected ongoing costs in the proposal so you can see the true total.",
  },
  {
    q: "How do payment and invoicing work?",
    a: "We invoice in USD. Fixed-scope work is split into a reservation payment and a balance on handover; embedded work is billed monthly in advance. Accepted payment methods are confirmed in your proposal.",
  },
  {
    q: "What if we need something bigger or smaller?",
    a: "The same model applies. We will suggest a smaller first slice if that is the fastest way to learn something useful. If your need is genuinely outside our range — for example a company-wide ERP replacement — we will say so early.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "OfferCatalog",
            name: "GreenFDE services",
            itemListElement: [
              { "@type": "Offer", name: "AI Opportunity Sprint", price: "490", priceCurrency: "USD" },
              { "@type": "Offer", name: "Production pilot", priceSpecification: { "@type": "PriceSpecification", price: "4900", priceCurrency: "USD" } },
              { "@type": "Offer", name: "Embedded forward-deployed engineer", priceSpecification: { "@type": "PriceSpecification", price: "7500", priceCurrency: "USD" } },
            ],
          },
        ]}
      />
      <PageHero
        eyebrow="Pricing / fixed scope, published starting points"
        title={
          <>
            Know what the <em>first step</em> costs.
          </>
        }
        lede={
          <p>
            We publish starting prices because “contact us for pricing” wastes everyone’s
            time. Every engagement gets a written scope and a fixed quote before work
            begins.
          </p>
        }
        crumbs={[{ name: "Pricing" }]}
        meta={["Prices in USD", "Fixed scope, fixed fee", "You own what we build"]}
      />

      <section className="section" style={{ paddingTop: "clamp(42px, 6vw, 70px)" }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The usual paths</p>
              <h2 className="section-title">Three ways to start.</h2>
            </div>
            <p className="section-intro">
              Not sure which one? Almost every engagement begins with the five-day
              Sprint. It is the cheapest way to replace an opinion with evidence.
            </p>
          </div>
          <div className="price-grid">
            <div className="price-card">
              <div className="price-card-top"><span>Diagnose</span><span>5 days</span></div>
              <h3 className="price-card-title">AI Opportunity Sprint</h3>
              <p className="price-card-tagline">Find the workflow worth building and the evidence to decide.</p>
              <p className="price-amount"><span>US$</span>490</p>
              <p className="price-unit">Fixed fee · credited toward a build</p>
              <ul className="price-list">
                <li>Two working sessions</li>
                <li>Up to six workflows scored</li>
                <li>ROI model and pilot blueprint</li>
                <li>One-page decision brief</li>
              </ul>
              <Link className="btn btn-outline" href="/ai-opportunity-sprint/">See the sprint</Link>
            </div>
            <div className="price-card price-card--featured">
              <div className="price-card-top"><span>Most common</span><span>2–4 weeks</span></div>
              <h3 className="price-card-title">Production pilot</h3>
              <p className="price-card-tagline">One workflow, real data and real users. A system you can measure.</p>
              <p className="price-amount"><span>from US$</span>4,900</p>
              <p className="price-unit">Fixed scope · 14-day launch support</p>
              <ul className="price-list">
                <li>Working agent or automation</li>
                <li>Integration with 1–3 data sources or tools</li>
                <li>Eval set, guardrails and runbook</li>
                <li>Hands-on handover to your team</li>
              </ul>
              <Link className="btn btn-outline" href="/contact/">Talk through a pilot</Link>
            </div>
            <div className="price-card">
              <div className="price-card-top"><span>Keep going</span><span>Monthly</span></div>
              <h3 className="price-card-title">Embedded FDE</h3>
              <p className="price-card-tagline">A senior engineer who keeps building with your team, week after week.</p>
              <p className="price-amount"><span>from US$</span>7,500</p>
              <p className="price-unit">Per month · minimum one month</p>
              <ul className="price-list">
                <li>Ongoing AI and product delivery</li>
                <li>Weekly working sessions and demos</li>
                <li>Evals, monitoring and tuning</li>
                <li>Priority response during your engagement</li>
              </ul>
              <Link className="btn btn-outline" href="/contact/">Check availability</Link>
            </div>
          </div>

          <div className="table-wrap" style={{ marginTop: "42px" }}>
            <table>
              <thead>
                <tr>
                  <th>Other common scopes</th>
                  <th>From</th>
                  <th>Typical shape</th>
                  <th>What is included</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>AI workflow automation</td>
                  <td>US$4,900</td>
                  <td>2–4 week pilot</td>
                  <td>Process map, one live flow, integrations, error handling and handover</td>
                </tr>
                <tr>
                  <td>WeChat Mini Program</td>
                  <td>US$3,900</td>
                  <td>4–8 weeks</td>
                  <td>One focused user journey, UI, backend integration, WeChat login/payment and launch support</td>
                </tr>
                <tr>
                  <td>Custom web app or internal tool</td>
                  <td>US$4,900</td>
                  <td>4–8 weeks</td>
                  <td>One bounded user journey, production deployment and handover</td>
                </tr>
                <tr>
                  <td>Care &amp; evolution</td>
                  <td>US$300/month</td>
                  <td>Monthly</td>
                  <td>Monitoring, small fixes, dependency updates and a monthly improvement session</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="table-note">
            Starting prices only. Your proposal states the exact scope, inclusions, exclusions and price. {offers.pilot.name} and {offers.embedded.name} are subject to availability.
          </p>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Included every time</p>
            <h2 className="section-title">No vague retainers. No surprise invoices.</h2>
            <p className="section-intro" style={{ marginTop: "22px", maxWidth: "440px" }}>
              The scope might be small, but the standard of delivery does not change.
              Every project has a named owner, a fixed price and an exit that leaves you
              better off.
            </p>
          </div>
          <ul className="check-list" style={{ marginTop: "12px" }}>
            <li><CheckIcon /><span>A named senior engineer accountable for the outcome</span></li>
            <li><CheckIcon /><span>Written scope, deliverables, assumptions and exclusions</span></li>
            <li><CheckIcon /><span>Weekly working demos — not status reports about work in progress</span></li>
            <li><CheckIcon /><span>Code, eval set, architecture notes and runbook at handover</span></li>
            <li><CheckIcon /><span>14 days of post-launch support on fixed-scope builds</span></li>
            <li><CheckIcon /><span>A truthful recommendation, including when not to build</span></li>
          </ul>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">The fine print</p>
            <h2 className="content-aside-title">How billing works.</h2>
            <p>
              Simple terms, written into the proposal. Nothing here is legal advice or a
              substitute for the signed agreement.
            </p>
          </aside>
          <div className="content-body">
            <ul>
              <li><strong>Fixed-scope builds:</strong> a reservation payment to start, the balance on handover. The exact split is in the proposal.</li>
              <li><strong>Embedded FDE:</strong> invoiced monthly in advance. Minimum one month; notice period as agreed.</li>
              <li><strong>Sprint fee:</strong> credited toward a build if you move forward within 30 days of the decision brief.</li>
              <li><strong>Not included:</strong> model/API usage, third-party licences, premium data, travel for on-site sessions, government or filing fees.</li>
              <li><strong>Currency:</strong> USD. Payment methods are confirmed in your proposal.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">Not sure what scope you need?</span>
              <p>
                Send a paragraph about the workflow. We will reply with a suggestion —
                a Sprint, a pilot, a smaller first step, or a tool you can use yourself.
                <Link href="/contact/"> Tell us what’s happening →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Pricing, without the dance.</h2>
            <p>
              If you need a number for a budget request, use the starting prices here
              and note “to be confirmed after scoping”.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/ai-automation-roi-calculator/">
                Estimate your ROI first <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="pricing-faq" />
        </div>
      </section>

      <CtaBand
        title="Start with a US$490 conversation that produces evidence."
        body="The Sprint is designed to end in a clear recommendation — build, don’t build, or fix something simpler first. No obligation to continue."
        subject="AI Opportunity Sprint"
      />
    </>
  );
}
