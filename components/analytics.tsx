"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

/**
 * GA4 loads only after analytics consent. The measurement ID is set per project
 * at build time via NEXT_PUBLIC_GA_ID. Never reuse an old site's GA4 property.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const STORAGE_KEY = "fde_analytics_consent";

type Choice = "granted" | "denied";

function clearAnalyticsCookies() {
  const host = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${host}`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`;
  }
}

export function Analytics() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // Storage can be unavailable in privacy modes; fall back to asking.
    }
    if (saved === "granted" || saved === "denied") {
      setChoice(saved);
      setOpen(false);
    } else {
      setOpen(true);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest("[data-consent-open]")) return;
      event.preventDefault();
      setOpen(true);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function decide(next: Choice) {
    const wasGranted = choice === "granted";
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // If storage is unavailable, the choice still applies for this page view.
    }
    setChoice(next);
    setOpen(false);
    if (next === "denied") {
      clearAnalyticsCookies();
      if (wasGranted) window.location.reload();
    }
  }

  if (!GA_ID || !ready) return null;

  return (
    <>
      {choice === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {open && (
        <div className="analytics-consent" role="region" aria-label="Analytics consent" aria-live="polite">
          <p className="analytics-consent-copy">
            <strong>Optional analytics.</strong> We would like to use Google Analytics
            cookies to see which pages help buyers. Nothing loads until you agree.{" "}
            <Link href="/privacy/">Privacy policy</Link>.
          </p>
          <div className="analytics-consent-actions">
            <button type="button" onClick={() => decide("denied")}>
              Decline
            </button>
            <button type="button" className="analytics-consent-accept" onClick={() => decide("granted")}>
              Allow analytics
            </button>
            <button
              type="button"
              className="analytics-consent-close"
              aria-label="Close analytics banner"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
