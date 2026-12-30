import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { FieldCard } from "@/components/field-card";
import { ArrowRight, ArrowUpRight, WhatsAppIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { JsonLd } from "@/components/json-ld";
import { notes } from "@/lib/notes";
import { faqSchema } from "@/lib/schema";
import { homeFaqs, mailto, pageMeta, services } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "GreenFDE — Forward-Deployed AI Engineers & Automation (Sprint US$490)",
  description:
    "Embed a senior forward-deployed AI engineer with your team to ship AI agents, workflow automation and custom software. Start with a 5-day AI Opportunity Sprint for US$490.",
  path: "/",
  absoluteTitle: true,
});

const cardClasses: Record<string, string> = {
  "forward-deployed-engineering": "service-card service-card--fde",
  "ai-agent-development": "service-card service-card--agents",
  "ai-automation": "service-card service-card--automation",
  "wechat-mini-program-development": "service-card service-card--wechat",
  "custom-software-development": "service-card service-card--software",
};

const ticker = [
  "AI agents",
  "RAG & knowledge systems",
  "Workflow automation",
  "Systems integration",
  "Web apps & MVPs",
  "WeChat Mini Programs",
  "Evals & observability",
];

const problems = [
  {
    number: "01",
    title: "Your data is not clean.",
    text: "PDFs, spreadsheets, CRM fields, emails, a SharePoint nobody wants to touch. We build retrieval and validation around the mess instead of pretending the demo dataset is the business.",
  },
  {
    number: "02",
    title: "The workflow is the product.",
    text: "If the output does not land where decisions get made — your helpdesk, your CRM, that stubborn spreadsheet — it will not stick. We design for the tools your team already lives in.",
  },
  {
    number: "03",
    title: "Someone has to own Monday.",
    text: "Models drift, data changes and edge cases multiply. We define owners, evaluations and escalation paths before launch, so the system keeps earning trust after the consultants leave.",
  },
];

const steps = [
  {
    number: "01",
    title: "Recon",
    text: "We shadow the work, map the real process and name the failure modes before anyone picks a framework.",
    foot: "Week 0–1",
  },
  {
    number: "02",
    title: "Prove",
    text: "A narrow pilot against real data and real edge cases. Baseline first, then build. A demo that cannot fail a test is not evidence.",
    foot: "Week 1–2",
  },
  {
    number: "03",
    title: "Productionise",
    text: "Integrate with your systems, add guardrails, build the eval set, observe the live behaviour and deploy where the work happens.",
    foot: "Week 2–5",
  },
  {
    number: "04",
    title: "Transfer",
    text: "Code, architecture notes, runbooks and training. You own the system. We stay close through launch and the first two weeks after it.",
    foot: "Launch + 14 days",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Forward-deployed engineering for AI & custom software</p>
            <h1 className="hero-title">
              AI that works
              <br />
              where your business <em>actually runs.</em>
            </h1>
            <p className="hero-sub">
              GreenFDE embeds senior engineers with your team to turn AI ambition into
              production systems — AI agents, workflow automation and custom software,
              built around how your business really operates.
            </p>
            <div className="hero-actions">
              <WhatsAppLink
                location="homepage_hero"
                className="btn btn-green btn-large"
                text="Hi GreenFDE, I'd like to discuss an AI automation or forward-deployed engineering project."
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </WhatsAppLink>
              <a className="btn btn-ink btn-large" href={mailto("20-minute fit call")}>
                Book a 20-minute fit call <ArrowRight />
              </a>
              <Link className="btn btn-outline btn-large" href="/ai-opportunity-sprint/">
                5-day sprint (US$490)
              </Link>
            </div>
            <ul className="hero-meta" aria-label="Working style">
              <li>Remote-first</li>
              <li>On-site when it matters</li>
              <li>US · Canada · UK/EU · Australia</li>
              <li>UTC+8 with overlap</li>
            </ul>
          </div>
          <FieldCard />
        </div>

        <div className="cap-strip" aria-label="Capabilities">
          <div className="cap-track" aria-hidden="true">
            <span>{ticker.join(" / ")}</span>
            <span>{ticker.join(" / ")}</span>
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="wrap">
          <p className="eyebrow">The gap between demo and Monday</p>
          <h2 className="section-title" style={{ maxWidth: "1000px" }}>
            Most AI projects don’t fail in the demo.
            <br />
            They fail in the handoff.
          </h2>
          <div className="problem-grid" style={{ marginTop: "clamp(34px, 5vw, 58px)" }}>
            {problems.map((problem) => (
              <article className="problem-item" key={problem.number}>
                <span className="problem-num">{problem.number} / 03</span>
                <h3 className="problem-title">{problem.title}</h3>
                <p className="problem-text">{problem.text}</p>
              </article>
            ))}
          </div>
          <p className="pull-quote">
            The model is not the product. <em>The workflow is.</em>
          </p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="section-title">Five ways to get unstuck.</h2>
            </div>
            <p className="section-intro">
              Start with the shape of your problem. We’ll help you choose the smallest
              version that can prove something real — then build it properly.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}/`}
                className={cardClasses[service.slug] || "service-card"}
              >
                <div className="service-card-top">
                  <span>
                    {service.number} / {service.short}
                  </span>
                  <span className="service-card-arrow">
                    <ArrowUpRight width={16} height={16} />
                  </span>
                </div>
                <h3 className="service-card-title">{service.name}</h3>
                <p className="service-card-blurb">{service.cardBlurb}</p>
                <ul className="service-card-list">
                  {service.cardPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="service-card-foot">
                  <span>{service.pricing}</span>
                  <span>Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 className="section-title">
                Senior engineers. Short loops. No hand-off theatre.
              </h2>
            </div>
            <p className="section-intro">
              You will not meet a team of account managers. You will meet the engineer
              building the thing — and see something testable early.
            </p>
          </div>
          <div className="steps">
            {steps.map((step) => (
              <article className="step" key={step.number}>
                <div className="step-top">
                  <span>{step.number}</span>
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-text">{step.text}</p>
                <p className="step-foot">{step.foot}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="sprint-band">
            <div className="sprint-band-grid">
              <div>
                <p className="eyebrow eyebrow--light">Start here</p>
                <h2 className="sprint-band-title">
                  The 5-day <em>AI Opportunity Sprint.</em>
                </h2>
                <p className="sprint-band-copy">
                  Find the one workflow worth building — and know exactly what it will
                  take. Five business days. One decision brief. A go/no-go you can take
                  to your board.
                </p>
                <ul className="sprint-list">
                  <li>Two working sessions</li>
                  <li>Up to six workflows scored</li>
                  <li>ROI model + pilot architecture</li>
                  <li>One decision brief. Go or no-go.</li>
                </ul>
                <div className="actions">
                  <Link className="btn btn-lime" href="/ai-opportunity-sprint/">
                    See what you get <ArrowRight />
                  </Link>
                  <a
                    className="btn btn-ghost-light"
                    href={mailto("Reserve an AI Opportunity Sprint")}
                  >
                    Reserve a sprint
                  </a>
                </div>
              </div>
              <div className="sprint-price">
                <p className="sprint-price-label">Fixed fee / credited toward build</p>
                <p className="sprint-price-amount">
                  <span>US$</span>490
                </p>
                <p className="sprint-price-note">
                  No obligation to build. If the honest answer is “don’t build”, that’s
                  what you get.
                </p>
                <Link className="text-link" href="/pricing/" style={{ color: "var(--lime)", borderBottom: "0" }}>
                  All pricing <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="roi-teaser">
            <div className="roi-copy">
              <p className="eyebrow">Free tool</p>
              <h2 className="section-title">Put a number on the boring work.</h2>
              <p>
                Our ROI calculator turns hours, loaded labor cost and automation
                confidence into a payback estimate — before you talk to anyone. No email
                required.
              </p>
              <Link className="btn btn-green" href="/ai-automation-roi-calculator/">
                Open the ROI calculator <ArrowUpRight />
              </Link>
            </div>
            <div className="roi-mock" aria-label="Illustrative ROI example">
              <p className="roi-mock-label">Illustrative only</p>
              <p className="roi-mock-number">
                $25.8k
                <span>annual capacity value from one small workflow</span>
              </p>
              <div className="roi-mock-row">
                <span>4 people · 5 hrs/week · US$40/hr</span>
                <strong>70% automatable</strong>
              </div>
              <div className="roi-mock-row">
                <span>Your numbers go here</span>
                <strong>→</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Field notes</p>
              <h2 className="section-title">Straight answers, written down.</h2>
            </div>
            <p className="section-intro">
              No gated PDFs. No “book a demo to read the rest”. Just what we have
              learned about shipping AI inside real businesses.
            </p>
          </div>
          <div className="notes-grid">
            {notes.map((note) => (
              <Link className="note-card" href={`/notes/${note.slug}/`} key={note.slug}>
                <div className="note-meta">
                  <span>{note.tag}</span>
                  <span>
                    {note.readTime} · {note.date.slice(0, 4)}
                  </span>
                </div>
                <h3 className="note-title">{note.title}</h3>
                <p className="note-excerpt">{note.description}</p>
                <span className="note-arrow">
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="faq-layout">
            <div className="faq-aside">
              <p className="eyebrow">Before you ask</p>
              <h2 className="section-title">The things buyers ask before the first call.</h2>
              <p>
                Still unclear? Send a paragraph about the workflow. We’ll tell you
                whether it is a fit, a no, or something you can fix yourself.
              </p>
            </div>
            <FaqList items={homeFaqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
