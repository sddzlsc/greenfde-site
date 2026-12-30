import Link from "next/link";
import { mailto, site } from "@/lib/site";
import { ArrowRight, WhatsAppIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/whatsapp-link";

export function CtaBand({
  title = "Bring us the messy version.",
  body = "Tell us which workflow is breaking, who does it today, and what a bad day looks like. We’ll reply within one business day with a next step — even if the honest answer is “don’t build it”.",
  subject = "Project enquiry",
}: {
  title?: string;
  body?: string;
  subject?: string;
}) {
  return (
    <section className="cta-band">
      <div className="wrap cta-band-inner">
        <p className="eyebrow eyebrow--light">Start a conversation</p>
        <h2 className="cta-band-title">{title}</h2>
        <p className="cta-band-body">{body}</p>
        <div className="actions">
          <WhatsAppLink
            location="cta_band"
            className="btn btn-lime btn-large"
            text={`Hi GreenFDE, ${subject}. I'd like to share a workflow we're looking to improve.`}
          >
            <WhatsAppIcon /> Chat on WhatsApp
          </WhatsAppLink>
          <a className="btn btn-ghost-light btn-large" href={mailto(subject)}>
            Email {site.email} <ArrowRight />
          </a>
          <Link className="btn btn-ghost-light btn-large" href="/ai-opportunity-sprint/">
            See the five-day sprint
          </Link>
        </div>
        <p className="cta-band-fine">
          WhatsApp, call or WeChat {site.phoneDisplay}. A paragraph is plenty; no deck required.
        </p>
      </div>
    </section>
  );
}
