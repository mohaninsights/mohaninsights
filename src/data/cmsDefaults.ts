import { CASE_STUDIES, SERVICES, WORK_ITEMS } from "./agencyData";
import type { CmsCaseStudy, CmsService, PortfolioItem, SitePage } from "../admin/types";

export const DEFAULT_SITE_PAGES: SitePage[] = [
  {
    id: "home",
    name: "Home Page",
    path: "/",
    heroTitle: "Grow Your Brand.\nOwn Your Digital Future.",
    heroSubtitle:
      "Strategic SEO, content marketing and modern web solutions for growing businesses.",
    metaTitle: "MohanInsights — Digital Growth Agency | SEO & Web Solutions",
    metaDescription:
      "MohanInsights is a digital growth agency helping businesses across India, the UK, UAE, and USA strengthen organic visibility through SEO, technical audits, content, and web solutions.",
    status: "Published",
    updatedAt: "2026-12-27",
  },
  {
    id: "services",
    name: "Services Page",
    path: "/services",
    heroTitle: "Smart Strategies.\nPowerful Digital Solutions.",
    heroSubtitle:
      "SEO, content, social media and web development built to move your business forward.",
    metaTitle: "Services — MohanInsights Digital Growth Agency",
    metaDescription:
      "Search engine optimisation, technical SEO, international SEO, content marketing, social media marketing, and SEO-ready web design for growing brands.",
    status: "Published",
    updatedAt: "2026-12-27",
  },
  {
    id: "case-studies",
    name: "Case Studies Page",
    path: "/case-studies",
    heroTitle: "Real Challenges.\nMeaningful Digital Impact.",
    heroSubtitle:
      "Projects, strategies and real execution behind measurable digital progress.",
    metaTitle: "Case Studies — MohanInsights Digital Growth Agency",
    metaDescription:
      "Explore documented SEO and digital growth case studies with verified Search Console snapshots.",
    status: "Published",
    updatedAt: "2026-12-27",
  },
  {
    id: "work",
    name: "Our Work Page",
    path: "/work",
    heroTitle: "Creative Thinking.\nDigital Experiences That Matter.",
    heroSubtitle:
      "A curated collection of digital projects, websites and creative solutions.",
    metaTitle: "Our Work — MohanInsights Digital Growth Agency",
    metaDescription:
      "Selected SEO projects, Search Console case studies, and search-ready web systems delivered by MohanInsights.",
    status: "Published",
    updatedAt: "2026-12-27",
  },
  {
    id: "insights",
    name: "Insights (Blog) Page",
    path: "/insights",
    heroTitle: "Ideas That Inspire.\nInsights That Drive Growth.",
    heroSubtitle:
      "Practical guides and perspectives on SEO, content strategy and digital growth.",
    metaTitle: "Insights & SEO Guides — MohanInsights Digital Growth Agency",
    metaDescription:
      "Practical articles on technical SEO, keyword research, international search, and organic growth from MohanInsights.",
    status: "Published",
    updatedAt: "2026-12-27",
  },
  {
    id: "about",
    name: "About Page",
    path: "/about",
    heroTitle: "Turning Ideas\ninto Impact.",
    heroSubtitle:
      "A digital growth agency focused on strategy, clarity, and performance.",
    metaTitle: "About — MohanInsights Digital Growth Agency",
    metaDescription:
      "Learn about MohanInsights, a Delhi-based digital growth agency focused on practical SEO, transparent communication, and sustainable visibility across India, UK, UAE, and USA.",
    status: "Published",
    updatedAt: "2026-12-27",
  },
  {
    id: "contact",
    name: "Contact Page",
    path: "/contact",
    heroTitle: "Have a Vision?\nLet's Make It Happen.",
    heroSubtitle:
      "Tell us about your goals and let's plan the right digital strategy together.",
    metaTitle: "Contact — MohanInsights Digital Growth Agency",
    metaDescription:
      "Start a conversation with MohanInsights about SEO, technical audits, international search strategy, or web design.",
    status: "Published",
    updatedAt: "2026-12-27",
  },
  {
    id: "founder",
    name: "Founder Portfolio",
    path: "/founder",
    heroTitle: "Driven by Curiosity.\nFocused on Digital Growth.",
    heroSubtitle: "SEO, digital strategy and practical execution for growing brands.",
    metaTitle: "Mohan Kumar — Founder & SEO Executive | MohanInsights",
    metaDescription:
      "Personal portfolio of Mohan Kumar, Founder of MohanInsights and SEO Executive based in Delhi, India.",
    status: "Published",
    updatedAt: "2026-12-27",
  },
];

export const DEFAULT_CMS_SERVICES: CmsService[] = SERVICES.map((service) => ({
  id: service.id,
  title: service.title,
  description: service.fullDesc,
  featuredImage: "",
  metaTitle: `${service.title} | MohanInsights`,
  metaDescription: service.shortDesc,
  status: "Published",
}));

export const DEFAULT_CMS_PORTFOLIO: PortfolioItem[] = WORK_ITEMS.map((item) => ({
  id: item.id,
  title: item.title,
  client: item.client,
  category: item.category,
  url: item.href,
  status: "Published",
  summary: item.summary,
}));

export const DEFAULT_CMS_CASE_STUDIES: CmsCaseStudy[] = CASE_STUDIES.map((cs) => ({
  id: cs.slug,
  title: cs.title,
  client: cs.client,
  industry: cs.industry,
  overview: cs.summary,
  challenge: cs.challenge,
  strategy: cs.strategy,
  execution: cs.execution.join("\n"),
  results: cs.resultsSummary,
  screenshotLabel: cs.gscImage ? "Verified GSC Snapshot" : "Website Screenshot",
  metaTitle: `${cs.client} — Case Study | MohanInsights`,
  metaDescription: cs.summary,
  status: "Published",
}));

export function splitHeadlineLines(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function slugifyText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
