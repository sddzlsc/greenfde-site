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
  title: "WeChat Mini Program Development & Developer Services — From US$3,900",
  description:
    "WeChat Mini Program development for international teams: native or Taro builds, WeChat login, payments and launch coordination for China. Focused builds from US$3,900.",
  path: "/services/wechat-mini-program-development/",
});

const faqs: Faq[] = [
  {
    q: "Do we need a Chinese company to launch a WeChat Mini Program?",
    a: "It depends on your entity, category and which capabilities you need. Many brands launch with a mainland China entity; WeChat also supports overseas entities in some cases, but available features and payment options can differ. We help you understand the technical implications during discovery, and you should confirm legal, tax and licensing questions with your advisers.",
  },
  {
    q: "How much does a WeChat Mini Program cost?",
    a: "A focused build with GreenFDE starts at US$3,900. A small brochure or booking Mini Program is very different from a storefront with payments, inventory, membership and analytics. After a short scoping call we give you a fixed quote and a written scope. WeChat certification fees and third-party service fees are separate.",
  },
  {
    q: "How long does it take?",
    a: "Most focused builds take around four to eight weeks after scope is agreed. Account registration, verification, ICP filing and WeChat review can add calendar time and depend on your documents and the category. We plan those in parallel with design and engineering so they do not become surprises.",
  },
  {
    q: "Can it use our existing Shopify, CRM or API?",
    a: "Yes, if the APIs are reachable from the Mini Program’s backend and comply with China’s data rules. We commonly build a thin backend that sits between WeChat and your existing systems, caching what is needed and respecting your source of truth. Network reachability and cross-border data flows are checked in the first week.",
  },
  {
    q: "Do you handle WeChat Pay and the merchant account?",
    a: "We implement WeChat Pay in the product, including payment flows, callbacks and reconciliation. The merchant account and settlement bank account must be in your (or your China entity’s) name. We can coordinate with your finance team and WeChat’s onboarding process.",
  },
  {
    q: "Do you also build regular websites and apps?",
    a: "Yes. We build web apps and cross-platform products too, and often recommend starting with a responsive web product when WeChat is not essential. A Mini Program is the right tool when your users already live in WeChat and need login, payments, sharing or native WeChat capabilities.",
  },
];

const useCases = [
  ["Retail & DTC brands", "Storefront, membership tiers, coupons, QR-code campaigns and customer service inside WeChat."],
  ["Hospitality & bookings", "Table, room or activity reservations, deposits and reminders, with a staff-side view for exceptions."],
  ["B2B field operations", "Checklists, photo evidence, approvals and reporting for distributed teams in China."],
  ["Events & communities", "Registration, check-in, agenda, content access and follow-up — one link people can open in WeChat."],
];

export default function WeChatMiniProgramPage() {
  const path = "/services/wechat-mini-program-development/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "WeChat Mini Program development",
            description:
              "Design and development of WeChat Mini Programs for retail, membership, bookings and field operations in mainland China, including WeChat login, payments and launch coordination.",
            path,
            serviceType: "WeChat Mini Program development",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "WeChat Mini Program development", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 04 / WeChat Mini Programs"
        title={
          <>
            WeChat Mini Programs, built for teams <em>outside China.</em>
          </>
        }
        lede={
          <p>
            Launch a fast, native experience inside WeChat for retail, membership,
            booking and field operations — without assembling a China team from
            scratch.
          </p>
        }
        crumbs={[
          { name: "Services", href: "/services/" },
          { name: "WeChat Mini Program development" },
        ]}
        meta={["Focused build from US$3,900", "4–8 weeks typical", "Login · Payments · Launch"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">China market surface</p>
            <p className="offer-mini-price">from $3.9k</p>
            <p>
              <strong>One focused Mini Program.</strong>
              Scope, design, build, payment integration and launch coordination — with
              the account owned by you.
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Why a Mini Program</p>
            <h2 className="content-aside-title">The storefront is already in their pocket.</h2>
            <p>
              In mainland China, WeChat is not just a messaging app. It is the layer
              through which people pay, scan, book, share and buy. A Mini Program lives
              inside that context with no app-store detour.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              A WeChat Mini Program is an app-like experience that runs inside WeChat.
              Users open it from a conversation, a QR code or a search result; there is
              nothing to install and payments can happen without leaving the session.
            </p>
            <p>
              For an international brand or operator, that can be the difference between
              a campaign that ends at a landing page and one that ends in an account and
              a transaction. It is also a distinct engineering environment: a WeChat
              account, review rules, local hosting and payment requirements are part of
              the product plan, not an afterthought.
            </p>
            <h3>Typical jobs we build for</h3>
            <ul>
              <li><strong>Retail and DTC.</strong> Product catalogue, cart, WeChat Pay, member pricing, coupons and order support.</li>
              <li><strong>Membership and loyalty.</strong> Points, tiers, check-in, referrals and a staff view for manual adjustments.</li>
              <li><strong>Bookings.</strong> Location, availability, deposits, reminders and cancellation policies.</li>
              <li><strong>Field teams.</strong> Check lists, photo upload, approvals, location capture and an operations dashboard.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">Do not build a Mini Program if…</span>
              <p>
                Your audience is not in China or your product only needs an occasional
                landing page. A fast responsive website will be cheaper and easier to
                distribute. We will say so if that is the better first step.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Where it fits</p>
              <h2 className="section-title">One product surface, four common shapes.</h2>
            </div>
            <p className="section-intro">
              We keep the first release narrow enough to launch and useful enough to
              learn from. Then we iterate based on real usage.
            </p>
          </div>
          <div className="two-col" style={{ gap: "15px" }}>
            {useCases.map(([title, text]) => (
              <div className="panel" key={title} style={{ padding: "27px 29px" }}>
                <h3 className="panel-title">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Before code</p>
            <h2 className="content-aside-title">The things that make or break a China launch.</h2>
            <p>
              Product design is the easy part. Account ownership, category rules and
              payment eligibility need to be checked early.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              <li>
                <CheckIcon />
                <span><strong>Entity and account.</strong> The Mini Program account should be registered, verified and owned by you or your China entity. We work as your technical delivery partner, not the account owner.</span>
              </li>
              <li>
                <CheckIcon />
                <span><strong>Category and qualification.</strong> Some categories require extra licences or content qualifications. We identify likely requirements during discovery; confirm eligibility with your legal advisers.</span>
              </li>
              <li>
                <CheckIcon />
                <span><strong>Filing.</strong> Mainland China Mini Programs and relevant domains typically require ICP filing (备案). We can help coordinate the technical material and sequence the work.</span>
              </li>
              <li>
                <CheckIcon />
                <span><strong>Payments.</strong> WeChat Pay requires a merchant account, settlement details and a completed review. Payment flows, callbacks and refunds are part of the build.</span>
              </li>
              <li>
                <CheckIcon />
                <span><strong>Data and hosting.</strong> Data residency, cross-border transfers and vendor access need to fit your policy and the applicable rules. We make the data-flow diagram explicit before we start.</span>
              </li>
            </ul>
            <div className="callout">
              <span className="callout-label">Not legal advice</span>
              <p>
                We are engineers. We can tell you how the technical requirements affect
                the product, and we can share a project checklist. Entity, tax, licensing
                and data-compliance questions should go to a qualified adviser in China.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">How we build</p>
            <h2 className="content-aside-title">Native where it matters. Pragmatic everywhere else.</h2>
            <p>
              We choose the least complex architecture that meets the product goal and
              can be maintained by the team you have.
            </p>
          </aside>
          <div className="content-body">
            <div className="two-col" style={{ gap: "15px" }}>
              <div className="panel">
                <p className="panel-kicker">Option A</p>
                <h3 className="panel-title">Native WeChat Mini Program</h3>
                <p>
                  WXML, WXSS and TypeScript or JavaScript with the official framework.
                  Best when the product is WeChat-only, performance matters and you
                  want direct access to every WeChat capability.
                </p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Option B</p>
                <h3 className="panel-title">Taro or uni-app</h3>
                <p>
                  A React or Vue codebase that can also target H5 or other mini-program
                  platforms. Useful when one small team needs to cover more than one
                  channel, at the cost of a little platform abstraction.
                </p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Backend</p>
                <h3 className="panel-title">Your systems, or a thin layer</h3>
                <p>
                  If your existing API can serve the Mini Program safely, we integrate
                  directly. If not, we build a small backend in Node or Python with
                  caching, retries and an explicit permission model.
                </p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Telemetry</p>
                <h3 className="panel-title">WeChat analytics + product events</h3>
                <p>
                  We instrument key actions and keep an eye on error rates and conversion.
                  WeChat’s own analytics is limited; we add first-party events for the
                  questions that matter to the business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The project</p>
              <h2 className="section-title">A small, legible path to launch.</h2>
            </div>
            <p className="section-intro">
              Account and filing work starts in parallel with design. The first usable
              build appears before the paperwork is finished.
            </p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="step-top"><span>01</span></div>
              <h3 className="step-title">Scope</h3>
              <p className="step-text">Define the one user journey, the data and payment needs, and the account and filing path. Get a fixed quote and a written scope.</p>
              <p className="step-foot">Week 0</p>
            </article>
            <article className="step">
              <div className="step-top"><span>02</span></div>
              <h3 className="step-title">Prototype</h3>
              <p className="step-text">Clickable screens, WeChat-specific interaction and the backend shape. Test with a handful of real users before building everything.</p>
              <p className="step-foot">Weeks 1–2</p>
            </article>
            <article className="step">
              <div className="step-top"><span>03</span></div>
              <h3 className="step-title">Build &amp; integrate</h3>
              <p className="step-text">Front end, backend, login, payments and admin tools. Weekly demo against a staging account; every issue goes to a visible list.</p>
              <p className="step-foot">Weeks 2–6</p>
            </article>
            <article className="step">
              <div className="step-top"><span>04</span></div>
              <h3 className="step-title">Launch &amp; support</h3>
              <p className="step-text">Submission support, release checklist, monitoring and training. We stay close for the first two weeks after launch to fix real-world issues.</p>
              <p className="step-foot">Weeks 6–8+</p>
            </article>
          </div>
          <p className="table-note" style={{ marginTop: "18px" }}>
            Timelines vary with scope, account readiness, filing and WeChat review. We give you the dependency list in the first call.
          </p>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Before you commit to China tech.</h2>
            <p>
              Tell us your market, entity and customer journey. We will tell you
              whether a Mini Program is the right first product or if a website is the
              smarter start.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Ask about a China launch <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="wechat-faq" />
        </div>
      </section>

      <CtaBand
        title="China launch? Start with the account, not the sketch."
        body="Tell us what you want to sell or operate in China and what entity you have today. We will map the product scope and the account, payment and filing path before anyone writes code."
        subject="WeChat Mini Program enquiry"
      />
    </>
  );
}
