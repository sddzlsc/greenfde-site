"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { ArrowUpRight, LogoMark, WhatsAppIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/whatsapp-link";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href.replace(/\/$/, "") + "/"));

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/" aria-label="GreenFDE home">
          <LogoMark className="brand-mark" />
          <span className="brand-word">GreenFDE</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "nav-link is-active" : "nav-link"}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="btn btn-small btn-ink header-cta" href="/contact/">
            Start a conversation <ArrowUpRight />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span className="menu-bars" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="mobile-nav">
          <nav className="wrap" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="mobile-link">
                {link.label} <ArrowUpRight />
              </Link>
            ))}
            <Link href="/ai-opportunity-sprint/" className="mobile-link">
              AI Opportunity Sprint <ArrowUpRight />
            </Link>
            <WhatsAppLink
              location="mobile_nav"
              className="btn btn-green mobile-cta"
              text="Hi GreenFDE, I'd like to discuss an AI project."
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </WhatsAppLink>
            <Link href="/contact/" className="btn btn-ink mobile-cta" style={{ marginTop: "10px" }}>
              Start a conversation
            </Link>
            <p className="mobile-contact">
              {site.email}
              <br />
              {site.phoneDisplay} · WhatsApp · WeChat
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
