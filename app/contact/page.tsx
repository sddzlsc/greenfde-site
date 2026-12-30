import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckIcon, WhatsAppIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema } from "@/lib/schema";
import { mailto, pageMeta, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact GreenFDE — WhatsApp, Email or 5-Day Sprint",
  description:
    "Message GreenFDE on WhatsApp (+86 183 1585 2058) or email sddzlsc@gmail.com with the workflow that is breaking. Reply within one business day, English & Chinese.",
  path: "/contact/",
});

const brief = [
  "What the workflow is, in one or two sentences.",
  "Who does it today and how often.",
  "Where it goes wrong, or what takes the longest.",
  "A rough sense of volume and hours per week.",
  "Any constraint: deadline, data, system or budget.",
];

export default function ContactPage() {
  const emailHref = mailto("Project enquiry — a paragraph about the workflow");
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <PageHero
        eyebrow="Contact / start with a paragraph"
        title={
          <>
            Tell us <em>what’s breaking.</em>
          </>
        }
        lede={
          <p>
            The fastest way to start is a quick WhatsApp message or an email. Tell us the workflow, who does it
            today and what a bad day looks like. We reply within one business day —
            usually with a question or a first suggestion, not a calendar link.
          </p>
        }
        crumbs={[{ name: "Contact" }]}
        meta={["Reply within 1 business day", "English · 中文", "No deck required"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Say hello</p>
            <p style={{ margin: "0 0 12px", fontFamily: "var(--serif)", fontSize: "2rem", lineHeight: 1.05, letterSpacing: "-0.03em", fontWeight: 500 }}>
              A paragraph is plenty.
            </p>
            <p>
              <strong>WhatsApp (fastest)</strong>
              <WhatsAppLink
                location="contact_card"
                className="btn btn-green btn-small"
                style={{ marginTop: "6px", marginBottom: "14px" }}
                text="Hi GreenFDE, here is the workflow we're looking to improve:"
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </WhatsAppLink>
              <br />
              <strong>Email</strong>
              <a href={emailHref} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{site.email}</a>
              <br />
              <br />
              <strong>Phone / WeChat</strong>
              {site.phoneDisplay}
              <br />
              WeChat ID: {site.wechat}
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(42px, 6vw, 70px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">What to send</p>
            <h2 className="content-aside-title">Helpful, not formal.</h2>
            <p>
              You do not need an RFP. A rough note with the points below is more useful
              than a polished document that avoids the specifics.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              {brief.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="actions" style={{ marginTop: "30px" }}>
              <WhatsAppLink
                location="contact_primary"
                className="btn btn-green btn-large"
                text="Hi GreenFDE, I'd like to share a workflow we're trying to automate."
              >
                <WhatsAppIcon /> Chat on WhatsApp
              </WhatsAppLink>
              <a className="btn btn-ink btn-large" href={emailHref}>
                Email {site.email} <ArrowUpRight />
              </a>
              <a className="btn btn-outline btn-large" href={site.phoneHref}>
                Call {site.phoneDisplay}
              </a>
            </div>
            <div className="callout" style={{ marginTop: "34px" }}>
              <span className="callout-label">Please don’t send secrets</span>
              <p>
                Do not include passwords, personal data, customer records or confidential
                documents in your first email. We will sign an NDA before getting access
                and agree on a secure way to share a small sample if needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What happens next</p>
              <h2 className="section-title">Three short steps, no pressure.</h2>
            </div>
            <p className="section-intro">
              The first call is a fit check, not a pitch. If we are not the right
              people, we will try to point you somewhere better.
            </p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="step-top"><span>01</span></div>
              <h3 className="step-title">We reply.</h3>
              <p className="step-text">Within one business day, a real person reads your note. We may ask two questions or suggest a 20-minute call.</p>
              <p className="step-foot">Usually same day</p>
            </article>
            <article className="step">
              <div className="step-top"><span>02</span></div>
              <h3 className="step-title">Fit call.</h3>
              <p className="step-text">Twenty minutes to understand the workflow, the constraints and whether a Sprint, a pilot or something simpler is the right next step.</p>
              <p className="step-foot">20 minutes · free</p>
            </article>
            <article className="step">
              <div className="step-top"><span>03</span></div>
              <h3 className="step-title">Written next step.</h3>
              <p className="step-text">If it makes sense, you get a short proposal: scope, price, timeline and what we need from you. No surprise costs.</p>
              <p className="step-foot">Within 2 business days</p>
            </article>
            <article className="step">
              <div className="step-top"><span>04</span></div>
              <h3 className="step-title">Start small.</h3>
              <p className="step-text">Most engagements begin with a five-day Sprint or a single scoped build. You can stop after either and keep the output.</p>
              <p className="step-foot">Your call</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Other questions</p>
            <h2 className="content-aside-title">Not sure yet?</h2>
            <p>
              You can also read the <Link href="/pricing/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>pricing page</Link> or the{" "}
              <Link href="/notes/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>field notes</Link> first. If you have a pointer, a screenshot or a messy diagram, send it.
            </p>
          </aside>
          <div className="content-body">
            <p>
              We work with teams in different time zones. If email feels slow, call or
              add us on WeChat at <strong>{site.phoneDisplay}</strong> (WeChat ID:{" "}
              {site.wechat}). We do not use a chatbot for first contact; you are talking
              to an engineer.
            </p>
            <p>
              For partnerships, press or privacy requests, use the same email and put
              the topic in the subject line.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
