import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { site , pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How GreenFDE handles enquiries, analytics consent and information sent through greenfde.com.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy/" },
        ])}
      />
      <section className="simple-page">
        <div className="wrap">
          <p className="eyebrow">Legal / plain language</p>
          <h1 className="simple-page-title">Privacy policy</h1>
          <p className="prose-small">Last updated: {site.updated}</p>
          <div className="content-body">
            <p>
              This policy explains what happens to information connected with your use
              of {site.url}. It is written to be understood, not to hide anything in a
              wall of legalese.
            </p>

            <h2>Who we are</h2>
            <p>
              GreenFDE is the brand for the international engineering practice described
              on this site. You can contact us about privacy at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>

            <h2>What we collect</h2>
            <ul>
              <li>
                <strong>Information you send us.</strong> If you email or call, we receive
                your contact details and whatever you choose to include. Please do not
                send passwords, personal data or confidential documents in a first email.
              </li>
              <li>
                <strong>Basic technical logs.</strong> Our hosting and infrastructure
                providers may process standard request information such as IP address,
                user agent, requested URL, timestamp and approximate region for security
                and reliability.
              </li>
              <li>
                <strong>Optional analytics.</strong> We use Google Analytics 4 to count
                visits and understand which pages are useful. Google Analytics is loaded
                only after you choose “Allow analytics” in the cookie banner. You can
                change or withdraw that choice at any time with the “Cookie settings”
                link in the footer. The site does not require an account and there is no
                newsletter signup.
              </li>
            </ul>

            <h2>How we use it</h2>
            <p>
              To reply to your enquiry, understand interest in our services, keep the
              site secure and reliable, and improve our content. We do not sell your
              personal information. We do not use information you send in a project
              enquiry to train public AI models.
            </p>

            <h2>Who processes it</h2>
            <p>
              We use service providers for hosting, content delivery, email and
              (optionally) analytics. Depending on the configuration these may include
              Vercel, Cloudflare, Google Analytics, and our email provider. They may
              process information in other countries. We only share what is needed for
              the service they provide.
            </p>

            <h2>How long we keep it</h2>
            <p>
              Enquiries are kept for as long as needed to respond and maintain a
              reasonable business record, then deleted or archived when no longer needed.
              Server logs are kept for a limited operational period determined by the
              provider. You can ask us to delete your enquiry by emailing us.
            </p>

            <h2>Your choices</h2>
            <p>
              Depending on where you live, you may have rights to access, correct, delete
              or restrict the use of your personal information. Contact us at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a> and we will do our best to
              help. You can withdraw analytics consent at any time with the “Cookie
              settings” link in the footer, or block analytics cookies in your browser
              without affecting the core content of the site.
            </p>

            <h2>Changes</h2>
            <p>
              If we change this policy we will update the date at the top. A signed
              client agreement or data processing agreement may add further terms for
              project work; where it conflicts with this page, the signed agreement
              governs.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
