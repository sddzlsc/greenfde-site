import { site, offers, services, type Faq } from "./site";

const orgId = `${site.url}/#organization`;
const siteId = `${site.url}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}/icon.svg`,
    description: site.description,
    email: site.email,
    telephone: "+86-183-1585-2058",
    foundingDate: "2026",
    knowsLanguage: ["en", "zh-CN"],
    areaServed: "Worldwide",
    sameAs: [site.github, site.whatsappBase],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        telephone: "+86-183-1585-2058",
        url: site.whatsappBase,
        availableLanguage: ["English", "Chinese"],
      },
    ],
    makesOffer: [
      {
        "@type": "Offer",
        name: offers.sprint.name,
        description: offers.sprint.blurb,
        price: String(offers.sprint.price),
        priceCurrency: offers.sprint.currency,
        url: `${site.url}/ai-opportunity-sprint/`,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "GreenFDE Forward-Deployed Engineering Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.cardBlurb,
          url: `${site.url}/services/${service.slug}/`,
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": siteId,
    name: site.name,
    url: `${site.url}/`,
    description: site.description,
    publisher: { "@id": orgId },
    inLanguage: "en",
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: `${site.url}${path}`,
    provider: { "@id": orgId },
    areaServed: "Worldwide",
    availableLanguage: ["English", "Chinese"],
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function articleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    mainEntityOfPage: `${site.url}${path}`,
    author: { "@id": orgId },
    publisher: { "@id": orgId },
    image: `${site.url}/og.png`,
    inLanguage: "en",
  };
}

export function offerSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name: offers.sprint.name,
    description: offers.sprint.blurb,
    priceSpecification: {
      "@type": "PriceSpecification",
      price: String(offers.sprint.price),
      priceCurrency: offers.sprint.currency,
    },
    url: `${site.url}/ai-opportunity-sprint/`,
    availability: "https://schema.org/InStock",
    seller: { "@id": orgId },
  };
}
