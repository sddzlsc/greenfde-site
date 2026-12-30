import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema } from "@/lib/schema";
import { services , pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Services — Forward-Deployed Engineering, AI Agents & Automation",
  description:
    "Five ways GreenFDE ships production software: forward-deployed engineering, custom AI agents, workflow automation, WeChat Mini Programs and custom MVPs.",
  path: "/services/",
});

const included = [
  "One named senior engineer accountable for the outcome",
  "A written scope and fixed quote — no open-ended discovery invoice",
  "Weekly working demos against real data, not status decks",
  "Code in your repository, with architecture notes and a runbook",
  "An evaluation set and launch plan you can keep using",
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
        ])}
      />
      <PageHero
        eyebrow="Capabilities"
        title={
          <>
            Five capabilities. <em>One way</em> of working.
          </>
        }
        lede={
          <p>
            The label matters less than the shape of your problem. Each engagement
            starts with a small, evidence-producing step and ends with a system your
            team can own.
          </p>
        }
        crumbs={[{ name: "Services" }]}
        meta={["Fixed-scope start", "Senior engineers only", "Production handover"]}
      />

      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="service-index">
            {services.map((service) => (
              <Link
                className="service-index-row"
                href={`/services/${service.slug}/`}
                key={service.slug}
              >
                <span className="service-index-num">{service.number}</span>
                <h2 className="service-index-title">{service.name}</h2>
                <div>
                  <p className="service-index-blurb">{service.cardBlurb}</p>
                  <p className="service-index-price">{service.pricing}</p>
                </div>
                <span className="service-index-arrow">
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Where to start</p>
              <h2 className="section-title">Not sure which shape your problem is?</h2>
            </div>
            <p className="section-intro">
              Here is the short version. If you are still unsure, tell us the workflow
              and we’ll point you to the smallest useful next step.
            </p>
          </div>
          <div className="three-col">
            <div className="panel">
              <p className="panel-kicker">You have a messy problem</p>
              <h3 className="panel-title">Start with the Sprint.</h3>
              <p>
                If the AI opportunity is still fuzzy, do not commission a build. A
                five-day AI Opportunity Sprint turns the fog into one scored workflow
                and a costed plan.
              </p>
              <p style={{ marginTop: "16px" }}>
                <Link className="text-link" href="/ai-opportunity-sprint/">
                  See the 5-day sprint <ArrowUpRight />
                </Link>
              </p>
            </div>
            <div className="panel">
              <p className="panel-kicker">You know what to build</p>
              <h3 className="panel-title">Go straight to a pilot.</h3>
              <p>
                If you can name the workflow, the users and the first measure of
                success, we can quote a focused build directly. Most production pilots
                start at US$4,900.
              </p>
              <p style={{ marginTop: "16px" }}>
                <Link className="text-link" href="/pricing/">
                  See pricing <ArrowUpRight />
                </Link>
              </p>
            </div>
            <div className="panel">
              <p className="panel-kicker">You need China reach</p>
              <h3 className="panel-title">Build inside WeChat.</h3>
              <p>
                For brands and operators entering mainland China, a Mini Program can be
                the most direct customer surface. We build it for teams outside China
                and coordinate the launch.
              </p>
              <p style={{ marginTop: "16px" }}>
                <Link className="text-link" href="/services/wechat-mini-program-development/">
                  WeChat Mini Programs <ArrowUpRight />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Not optional</p>
            <h2 className="section-title">What every engagement includes.</h2>
          </div>
          <ul className="check-list" style={{ marginTop: "12px" }}>
            {included.map((item) => (
              <li key={item}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand subject="Services enquiry" />
    </>
  );
}
