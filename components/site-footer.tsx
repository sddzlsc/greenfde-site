import Link from "next/link";
import { mailto, services, site } from "@/lib/site";
import { ArrowUpRight, LogoMark, WhatsAppIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/whatsapp-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand brand--light" href="/" aria-label="GreenFDE home">
              <LogoMark className="brand-mark" />
              <span className="brand-word">GreenFDE</span>
            </Link>
            <p className="footer-line">
              Forward-deployed engineers who ship. We help teams turn AI and
              ambitious software ideas into systems that work on Monday.
            </p>
            <p className="footer-fine">
              Working globally from UTC+8.
              <br />
              US · Canada · UK/EU · Australia
              <br />
              English · 中文
            </p>
            <p className="footer-sister">
              Sister practices:{" "}
              <a href="https://wiwana.com/">Wiwana — websites &amp; apps</a>
              {" · "}
              <a href="https://shunwoit.com/">Shunwo — WeChat &amp; China</a>
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-label">Capabilities</p>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}/`}>{service.short}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-label">Explore</p>
            <ul>
              <li><Link href="/services/">Services</Link></li>
              <li><Link href="/pricing/">Pricing</Link></li>
              <li><Link href="/ai-opportunity-sprint/">AI Opportunity Sprint</Link></li>
              <li><Link href="/ai-automation-roi-calculator/">ROI calculator</Link></li>
              <li><Link href="/notes/">Field notes</Link></li>
              <li><Link href="/about/">About</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-label">Start a conversation</p>
            <ul>
              <li>
                <WhatsAppLink
                  location="footer"
                  className="footer-wa-link"
                  text="Hi GreenFDE, I'd like to discuss a project."
                >
                  <WhatsAppIcon width={15} height={15} /> WhatsApp {site.phoneDisplay}
                </WhatsAppLink>
              </li>
              <li><a href={mailto("Project enquiry")}>{site.email}</a></li>
              <li><a href={site.phoneHref}>{site.phoneDisplay}</a></li>
              <li>WeChat: {site.wechat}</li>
              <li><Link href="/contact/">What to tell us</Link></li>
              <li>
                <a href={site.guide} target="_blank" rel="noreferrer">
                  FDE field guide (Chinese) <ArrowUpRight />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 GreenFDE. Built for the last mile.</span>
          <span className="footer-legal">
            <button type="button" data-consent-open>Cookie settings</button>
            <Link href="/privacy/">Privacy</Link>
            <Link href="/terms/">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
