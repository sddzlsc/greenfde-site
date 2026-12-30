import type { Metadata } from "next";

export const site = {
  name: "GreenFDE",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://greenfde.com").replace(/\/$/, ""),
  tagline: "Forward-deployed AI engineers who ship.",
  description:
    "GreenFDE embeds senior forward-deployed engineers with your team to design, build and ship AI agents, workflow automation and custom software. Start with a 5-day AI Opportunity Sprint for US$490.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "sddzlsc@gmail.com",
  phoneDisplay: "+86 183 1585 2058",
  phoneHref: "tel:+8618315852058",
  whatsappBase: "https://wa.me/8618315852058?s=p",
  wechat: "18315852058",
  github: "https://github.com/sddzlsc/fde",
  guide: "https://sddzlsc.github.io/fde/",
  markets: ["United States", "Canada", "United Kingdom & EU", "Australia"],
  updated: "2026-12-30",
} as const;

export const sisterSites = [
  {
    name: "Wiwana",
    url: "https://wiwana.com/",
    desc: "AI-native websites, web apps and mobile apps",
  },
  {
    name: "Shunwo",
    url: "https://shunwoit.com/",
    desc: "WeChat Mini Programs and China-market software",
  },
] as const;

export function mailto(subject = "Project enquiry", body = "") {
  const query = new URLSearchParams({ subject });
  if (body) query.set("body", body);
  return `mailto:${site.email}?${query.toString()}`;
}

export function whatsappUrl(
  text = "Hi GreenFDE, I'd like to discuss an AI automation or forward-deployed engineering project.",
) {
  return `${site.whatsappBase}&text=${encodeURIComponent(text)}`;
}

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_US",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
  };
}
export const offers = {
  sprint: {
    name: "AI Opportunity Sprint",
    price: 490,
    currency: "USD",
    duration: "5 business days",
    blurb:
      "A fixed-scope working sprint that finds the one AI workflow worth building — and gives you the evidence, economics and plan to decide.",
  },
  pilot: { name: "Production pilot", from: 4900 },
  embedded: { name: "Embedded forward-deployed engineer", from: 7500, unit: "month" },
  wechat: { name: "WeChat Mini Program build", from: 3900 },
  custom: { name: "Focused custom software build", from: 4900 },
  care: { name: "Care & evolution plan", from: 300, unit: "month" },
} as const;

export type Service = {
  slug: string;
  number: string;
  name: string;
  short: string;
  cardBlurb: string;
  cardPoints: string[];
  pricing: string;
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "forward-deployed-engineering",
    number: "01",
    name: "Forward-deployed engineering",
    short: "FDE",
    cardBlurb:
      "A senior engineer inside your team, owning the outcome from first diagnosis to production handover.",
    cardPoints: ["Discovery in real workflows", "One accountable builder", "Launch, evals and handover"],
    pricing: "Pilot from US$4,900 · Embedded from US$7,500/mo",
    keywords: [
      "forward deployed engineer services",
      "hire forward deployed engineer",
      "fractional forward deployed engineer",
      "forward deployed engineering agency",
    ],
  },
  {
    slug: "ai-agent-development",
    number: "02",
    name: "AI agent development",
    short: "Agents",
    cardBlurb:
      "Tool-using agents for support triage, research, documents and back-office work — with guardrails and evals, not just a prompt.",
    cardPoints: ["RAG and tool use", "Human-in-the-loop controls", "Evaluation and observability"],
    pricing: "Production pilot from US$4,900",
    keywords: [
      "ai agent development company",
      "custom ai agent development",
      "ai agent development services",
      "customer support ai agent",
    ],
  },
  {
    slug: "ai-automation",
    number: "03",
    name: "AI workflow automation",
    short: "Automation",
    cardBlurb:
      "We remove the manual glue between your systems. Deterministic where possible; AI only where it earns its place.",
    cardPoints: ["Lead-to-cash and back office", "CRM, ERP and document flows", "Human review where risk lives"],
    pricing: "Automation pilot from US$4,900",
    keywords: [
      "ai automation agency",
      "ai workflow automation services",
      "business process automation consultant",
    ],
  },
  {
    slug: "wechat-mini-program-development",
    number: "04",
    name: "WeChat Mini Program development",
    short: "WeChat",
    cardBlurb:
      "A native WeChat experience for retail, membership, booking and field operations in mainland China — built for teams outside China.",
    cardPoints: ["Native or Taro builds", "WeChat login and payments", "Launch and filing coordination"],
    pricing: "Focused build from US$3,900",
    keywords: [
      "wechat mini program development agency",
      "wechat mini program development company",
      "hire wechat mini program developer",
    ],
  },
  {
    slug: "custom-software-development",
    number: "05",
    name: "Custom software & MVPs",
    short: "Software",
    cardBlurb:
      "Focused web apps, internal tools and AI-native MVPs. Boringly reliable where it counts; unusually fast where it matters.",
    cardPoints: ["Web apps and portals", "Internal tools and dashboards", "AI features inside existing products"],
    pricing: "First production release from US$4,900",
    keywords: [
      "ai native app development",
      "custom ai software development",
      "internal tool development",
      "saas mvp development agency",
    ],
  },
];

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "What does “forward-deployed” actually mean?",
    a: "A forward-deployed engineer works inside the customer’s environment instead of from a distance. At GreenFDE that means shadowing the people doing the work, touching the real data and systems, building the smallest production system, and staying until it is handed over and used.",
  },
  {
    q: "Do you work on-site or remotely?",
    a: "Mostly remotely, with focused on-site or live working sessions when they change the outcome. Our team works from UTC+8 and keeps overlapping hours with Europe and the Americas. We have delivered for teams across China and we work with English-speaking teams worldwide.",
  },
  {
    q: "How quickly can we see something real?",
    a: "The AI Opportunity Sprint delivers a decision brief in five business days. A focused production pilot usually puts a working agent or automation in front of real users within two to four weeks. The first thing you see is not a slide; it is a narrow system tested against real examples.",
  },
  {
    q: "Can you work with our existing stack?",
    a: "Yes. We are comfortable in TypeScript, Python, Next.js, Postgres, Supabase, Node, serverless on Vercel or Cloudflare, and common CRM, helpdesk and data tools. We prefer to integrate with what you already run rather than replace it.",
  },
  {
    q: "How do you handle security and confidential data?",
    a: "We agree on the minimum data access needed, use your approved environments and providers, and sign an NDA before getting access. If your policy requires a private or in-region deployment, we scope that explicitly. We do not use your data to train public models.",
  },
  {
    q: "How much does an AI agent really cost?",
    a: "A focused production pilot with us starts at US$4,900. A simple internal assistant and a multi-system operational agent are very different projects. The five-day Sprint exists to put a realistic range on your specific case before you commit to a build.",
  },
  {
    q: "Do you build WeChat Mini Programs for companies outside China?",
    a: "Yes. It is one of our most useful niche services for brands and operators entering the Chinese market. We build the product and can coordinate the technical work around WeChat login, payments, filing and launch. Your organisation owns the WeChat account and merchant relationship.",
  },
  {
    q: "What happens if AI is the wrong answer?",
    a: "We will tell you. If a rule, a better form, an off-the-shelf tool or a process fix is cheaper and more reliable, the Sprint recommendation says that. We would rather give you a useful “don’t build” than sell you a model that creates a new maintenance problem.",
  },
];

export const navLinks = [
  { href: "/services/", label: "Services" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/ai-automation-roi-calculator/", label: "ROI calculator" },
  { href: "/notes/", label: "Field notes" },
];
