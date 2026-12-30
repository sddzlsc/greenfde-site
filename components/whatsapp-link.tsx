"use client";

import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackWhatsAppClick(location: string, href: string) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_click", {
      event_category: "engagement",
      event_label: location,
      link_url: href,
      page_path: window.location.pathname,
      transport_type: "beacon",
    });
  }
}

export function WhatsAppLink({
  text,
  location,
  className,
  children,
  ariaLabel,
  style,
}: {
  text?: string;
  location: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  style?: React.CSSProperties;
}) {
  const href = whatsappUrl(text);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      style={style}
      onClick={() => trackWhatsAppClick(location, href)}
    >
      {children}
    </a>
  );
}

export function WhatsAppFloat() {
  return (
    <WhatsAppLink
      location="floating_button"
      className="whatsapp-float"
      ariaLabel="Chat with GreenFDE on WhatsApp"
      text="Hi GreenFDE, I'd like to discuss a workflow or AI project."
    >
      <WhatsAppIcon className="whatsapp-float-icon" />
      <span className="whatsapp-float-label">WhatsApp</span>
    </WhatsAppLink>
  );
}
