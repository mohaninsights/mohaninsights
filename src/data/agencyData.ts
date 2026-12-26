import hero3dImg from "../assets/images/agency_hero_3d_1798275983167.jpg";
import cta3dImg from "../assets/images/agency_cta_3d_1798275984632.jpg";
import workSeoImg from "../assets/images/agency_work_seo_1798275985207.jpg";
import workWebImg from "../assets/images/agency_work_web_1798275985105.jpg";
import acharyaWebImg from "../assets/images/seo_case_study_website_preview_1783138866610.jpg";
import acharyaGscImg from "../assets/images/regenerated_image_1783338179964.png";
import acharyaLogoImg from "../assets/images/acharya_ganesh_logo_1783166489996.jpg";
import hanishWebImg from "../assets/images/hanish_web_preview_real_1783315371253.jpg";
import hanishGscImg from "../assets/images/regenerated_image_1783322894982.png";
import hanishLogoImg from "../assets/images/regenerated_image_1783337685641.png";
import mohanPortraitImg from "../assets/images/mohan_portrait_1782472920337_1782473530886.jpg";
import serviceTechnicalImg from "../assets/images/service_technical_seo_1798270520445.jpg";
import serviceOnpageImg from "../assets/images/service_onpage_seo_1798270521156.jpg";
import serviceKeywordImg from "../assets/images/service_keyword_research_1798270521734.jpg";
import serviceLocalImg from "../assets/images/service_local_seo_1798270522303.jpg";
import serviceContentImg from "../assets/images/service_content_optimization_1798270523565.jpg";
import serviceAuditImg from "../assets/images/service_seo_audit_1798270524059.jpg";

export const AGENCY_MEDIA = {
  hero3d: hero3dImg,
  cta3d: cta3dImg,
  workSeo: workSeoImg,
  workWeb: workWebImg,
  mohanPortrait: mohanPortraitImg,
  acharyaWeb: acharyaWebImg,
  acharyaGsc: acharyaGscImg,
  acharyaLogo: acharyaLogoImg,
  hanishWeb: hanishWebImg,
  hanishGsc: hanishGscImg,
  hanishLogo: hanishLogoImg,
  serviceTechnical: serviceTechnicalImg,
  serviceOnpage: serviceOnpageImg,
  serviceKeyword: serviceKeywordImg,
  serviceLocal: serviceLocalImg,
  serviceContent: serviceContentImg,
  serviceAudit: serviceAuditImg,
};

export const BRAND = {
  name: "MohanInsights",
  tagline: "Digital Growth Agency",
  founder: "Mohan Kumar",
  siteUrl: "https://mohaninsights.vercel.app",
  email: "mohankaka172004@gmail.com",
  phone: "+91 8585974338",
  phoneHref: "tel:+918585974338",
  whatsappUrl:
    "https://wa.me/918585974338?text=Hi%20MohanInsights%2C%20I%27d%20like%20to%20discuss%20a%20digital%20growth%20project.",
  upworkUrl: "https://www.upwork.com/freelancers/~01857b4ffa572b2815?mp_source=share",
  resumePdfUrl: "/Mohan_Kumar_Resume.pdf",
  location: "Delhi, India",
  markets: "India · UK · UAE · USA",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Our Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export interface AgencyService {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  deliverables: string[];
  image: string;
}

export const SERVICES: AgencyService[] = [
  {
    id: "seo",
    number: "01",
    title: "Search Engine Optimisation",
    shortDesc:
      "Structured on-page, off-page, and keyword execution designed to strengthen organic visibility for commercial pages.",
    fullDesc:
      "We align page structure, search intent, internal linking, and ongoing Search Console tracking so businesses steadily build organic discovery across competitive keywords.",
    benefits: [
      "Clear keyword-to-URL mapping preventing self-competition",
      "Improved relevance across title tags, headings, and body copy",
      "Transparent monthly tracking of clicks, impressions, and CTR",
    ],
    deliverables: [
      "Competitor & search-intent keyword research",
      "Metadata, H1–H3 hierarchy & image alt optimisation",
      "Internal linking roadmap & off-page citation support",
    ],
    image: serviceOnpageImg,
  },
  {
    id: "technical-seo",
    number: "02",
    title: "Technical SEO",
    shortDesc:
      "Crawlability, indexation, canonical hygiene, XML sitemaps, and performance diagnostics documented clearly for developers.",
    fullDesc:
      "Before investing heavily in content, we inspect how search engines crawl, render, and index your website — identifying structural bottlenecks and giving your team prioritised fixes.",
    benefits: [
      "Fewer wasted crawl paths, 404 loops, and redirect chains",
      "Clean canonical and sitemap signals for priority URLs",
      "Actionable documentation separating CMS edits from code tasks",
    ],
    deliverables: [
      "Screaming Frog crawl & status-code inspection",
      "Robots.txt, XML sitemap & canonical validation",
      "Core Web Vitals & Search Console indexing checks",
    ],
    image: serviceTechnicalImg,
  },
  {
    id: "international-seo",
    number: "03",
    title: "International SEO",
    shortDesc:
      "Regional keyword nuance and market-focused content alignment for businesses targeting India, UK, UAE, and USA.",
    fullDesc:
      "Search phrasing differs sharply across English-speaking markets. We tailor keyword research, terminology, metadata, and structural recommendations to fit your target country's buyer intent.",
    benefits: [
      "Market-accurate phrasing (UK vs. US vs. UAE terminology)",
      "Clearer regional page targeting and URL architecture guidance",
      "Remote collaboration aligned with international time zones",
    ],
    deliverables: [
      "Country-specific query & competitor gap analysis",
      "Regional title, copy, and hreflang review recommendations",
      "Market-segmented Search Console performance reviews",
    ],
    image: serviceKeywordImg,
  },
  {
    id: "content-marketing",
    number: "04",
    title: "Content Marketing",
    shortDesc:
      "Search-informed landing page refinement, topic clusters, and editorial briefs built for clarity and reader trust.",
    fullDesc:
      "We help businesses replace vague promotional copy with clear, structured articles and service pages that answer buyer questions naturally and support internal navigation.",
    benefits: [
      "Content mapped directly to informational and commercial intent",
      "Cleaner readability with logical headings and scannable layout",
      "Stronger internal pathways pointing authority to core services",
    ],
    deliverables: [
      "Content audits & refresh priorities for existing URLs",
      "SEO content outlines and editorial briefs",
      "On-page formatting and internal link integration",
    ],
    image: serviceContentImg,
  },
  {
    id: "social-media-marketing",
    number: "05",
    title: "Social Media Marketing",
    shortDesc:
      "Consistent brand storytelling, content calendars, and multi-channel distribution aligned with your wider growth goals.",
    fullDesc:
      "We offer structured content planning and campaign coordination to keep growing brands visible across relevant social channels while reinforcing the messaging on your website.",
    benefits: [
      "Cohesive visual and messaging consistency across channels",
      "Clear publishing calendars tied to service priorities",
      "Cross-channel alignment supporting brand search discovery",
    ],
    deliverables: [
      "Channel messaging framework & monthly content calendar",
      "Copy drafts and creative direction briefs",
      "Periodic review of audience engagement and link clicks",
    ],
    image: serviceLocalImg,
  },
  {
    id: "web-design-development",
    number: "06",
    title: "Web Design & Development",
    shortDesc:
      "Fast, mobile-responsive, search-friendly websites structured for clear navigation, accessibility, and lead conversion.",
    fullDesc:
      "We coordinate clean modern web builds and WordPress optimisations designed with semantic HTML, fast page delivery, clear calls to action, and SEO readiness from day one.",
    benefits: [
      "Responsive layouts built cleanly for desktop, tablet, and mobile",
      "Semantic structure, clean URLs, and fast asset loading",
      "Clear enquiry flows ready for analytics and Search Console",
    ],
    deliverables: [
      "Information architecture & page layout design",
      "WordPress SEO setup or modern frontend implementation",
      "On-page metadata, sitemap, and mobile QA checklist",
    ],
    image: workWebImg,
  },
];

export interface CaseStudyMetric {
  label: string;
  previous: string;
  current: string;
  period: string;
}

export interface CaseStudyRecord {
  slug: string;
  title: string;
  client: string;
  domain?: string;
  industry: string;
  type: string;
  isIllustrative?: boolean;
  heroImage: string;
  logoImage?: string;
  gscImage?: string;
  gscNote?: string;
  summary: string;
  challenge: string;
  strategy: string;
  execution: string[];
  teamScopeNote: string;
  resultsSummary: string;
  metrics?: CaseStudyMetric[];
  tools: string[];
  missingDataNote?: string;
}

export const CASE_STUDIES: CaseStudyRecord[] = [
  {
    slug: "acharya-ganesh",
    title: "Scaling Organic Search Discovery for Acharya Ganesh",
    client: "Acharya Ganesh",
    domain: "acharyaganesh.com",
    industry: "Astrology, Vastu & spiritual education",
    type: "Service, consultation & course platform",
    heroImage: acharyaWebImg,
    logoImage: acharyaLogoImg,
    gscImage: acharyaGscImg,
    gscNote:
      "Figures transcribed directly from the provided Google Search Console comparison snapshot (Last 6 months vs. Previous 6 months). No ranking, revenue, or traffic figures have been invented.",
    summary:
      "Ongoing SEO execution covering crawl hygiene, search-intent page mapping, metadata refinement, internal linking, and Search Console performance monitoring.",
    challenge:
      "Inconsistent keyword visibility and low initial click volume across key consultation and course pages limited organic discovery through Google Search.",
    strategy:
      "Audit technical crawlability first, map query intent cleanly to dedicated service and course URLs, strengthen internal linking paths, and track progress continuously inside Google Search Console and GA4.",
    execution: [
      "Keyword research, search intent mapping, and competitor benchmarking across core service pages",
      "Title tag, meta description, H1–H3 heading hierarchy, and image alt-text refinements",
      "Content clarity recommendations and contextual internal links between related topics",
      "Recurring technical audit checks for crawl errors, broken links, XML sitemaps, and robots.txt",
      "Off-page citation/backlink activities alongside Search Console & GA4 monitoring",
    ],
    teamScopeNote:
      "Server-level fixes, theme code changes, and final design/development deployments were handled by the development team; copy publishing and branding were coordinated across the wider marketing team.",
    resultsSummary:
      "In the compared 6-month Google Search Console snapshot, organic clicks moved from 47.9K to 180K and impressions from 3.63M to 11.2M, while average CTR shifted from 1.2% to 1.3% and average position held near 15.3.",
    metrics: [
      { label: "Total clicks", previous: "47.9K", current: "180K", period: "6 mo vs prev" },
      { label: "Total impressions", previous: "3.63M", current: "11.2M", period: "6 mo vs prev" },
      { label: "Average CTR", previous: "1.2%", current: "1.3%", period: "6 mo vs prev" },
      { label: "Average position", previous: "15.4", current: "15.3", period: "6 mo vs prev" },
    ],
    tools: [
      "Google Search Console",
      "Google Analytics 4",
      "Screaming Frog",
      "Ahrefs",
      "Semrush",
      "WordPress",
      "Rank Math",
      "PageSpeed Insights",
    ],
    missingDataNote:
      "Query-level ranking logs, conversion/revenue figures, and exact developer deployment dates remain private and are omitted from this public case study.",
  },
  {
    slug: "hanish-bagga",
    title: "Building an Organic Search Baseline for Hanish Bagga",
    client: "Hanish Bagga",
    domain: "hanishbagga.com",
    industry: "Astrology & Vastu consultancy",
    type: "Personal brand & advisory website",
    heroImage: hanishWebImg,
    logoImage: hanishLogoImg,
    gscImage: hanishGscImg,
    gscNote:
      "Figures transcribed directly from the provided Google Search Console comparison snapshot (Last 3 months vs. Same period last year).",
    summary:
      "Early-stage search visibility work focused on keyword discovery, structured metadata, internal linking, and establishing measurable Search Console tracking from zero prior baseline.",
    challenge:
      "Limited historical visibility and competitive advisory search queries meant the website began with zero recorded organic baseline in the previous year period.",
    strategy:
      "Focus on clear niche query alignment, clean on-page structure, indexation health checks, and consistent monitoring of newly emerging impressions inside Google Search Console.",
    execution: [
      "Niche keyword discovery and competitor gap review across advisory terms",
      "Title tags, meta descriptions, heading hierarchy, and internal anchor text updates",
      "Semantic content refinement to clarify page topics for visitors and search crawlers",
      "Indexation status, basic schema, crawlability, and page speed reviews",
      "Ongoing monitoring of early clicks, impressions, CTR, and average position",
    ],
    teamScopeNote:
      "Website design, hosting, and developer-level technical updates were outside SEO scope. Work focused on research, on-page/content optimisation, and Search Console reporting.",
    resultsSummary:
      "Against zero baseline in the prior year comparison period, the 3-month Search Console snapshot recorded 1.67K clicks, 42.8K impressions, 3.9% average CTR, and an average position of 10.1.",
    metrics: [
      { label: "Total clicks", previous: "0", current: "1.67K", period: "3 mo vs YoY" },
      { label: "Total impressions", previous: "0", current: "42.8K", period: "3 mo vs YoY" },
      { label: "Average CTR", previous: "0%", current: "3.9%", period: "3 mo vs YoY" },
      { label: "Average position", previous: "0", current: "10.1", period: "3 mo vs YoY" },
    ],
    tools: [
      "Google Search Console",
      "Google Analytics 4",
      "Semrush",
      "Ahrefs",
      "PageSpeed Insights",
      "WordPress",
    ],
    missingDataNote:
      "Detailed keyword ranking sheets and enquiry conversion counts remain confidential and are not published here.",
  },
  {
    slug: "seo-audit-framework",
    title: "Website SEO Audit Walkthrough",
    client: "Illustrative Framework",
    industry: "Adaptable for SMB & agency websites",
    type: "Onboarding methodology walkthrough",
    isIllustrative: true,
    heroImage: serviceAuditImg,
    summary:
      "A transparent example of the structured audit framework used when onboarding new websites across India, the UK, UAE, and USA.",
    challenge:
      "Growing business sites often carry unindexed service pages, duplicate metadata, weak internal links, or unclear regional targeting.",
    strategy:
      "Evaluate crawl health, on-page intent alignment, content depth, and analytics measurement in sequence — producing a prioritised plain-English action list.",
    execution: [
      "Full site crawl checking status codes, canonicals, redirect chains, and sitemaps",
      "Metadata, heading hierarchy, and keyword-to-URL intent mapping review",
      "Internal link evaluation routing authority to core service pages",
      "Local SEO check covering NAP consistency and Google Business Profile alignment",
      "Prioritised roadmap separating quick CMS fixes from developer items",
    ],
    teamScopeNote:
      "Strictly an illustrative framework walkthrough — no client performance metrics are implied or fabricated.",
    resultsSummary:
      "Provides stakeholders with a clear, honest sequence of SEO priorities before committing to ongoing monthly execution.",
    tools: [
      "Screaming Frog",
      "Google Search Console",
      "Google Analytics 4",
      "PageSpeed Insights",
      "Ahrefs / Semrush",
    ],
  },
];

export interface WorkItem {
  id: string;
  title: string;
  category: "SEO" | "Case Study" | "Audit Framework" | "Web";
  client: string;
  summary: string;
  image: string;
  href: string;
}

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "w-acharya",
    title: "Acharya Ganesh Organic Search",
    category: "Case Study",
    client: "acharyaganesh.com",
    summary:
      "Ongoing SEO execution and Search Console tracking across consultation and course pages.",
    image: acharyaWebImg,
    href: "/case-studies/acharya-ganesh",
  },
  {
    id: "w-hanish",
    title: "Hanish Bagga Search Foundation",
    category: "Case Study",
    client: "hanishbagga.com",
    summary:
      "Structured on-page optimisation and early-stage organic visibility setup from zero prior baseline.",
    image: hanishWebImg,
    href: "/case-studies/hanish-bagga",
  },
  {
    id: "w-audit",
    title: "Technical & On-Page Audit System",
    category: "Audit Framework",
    client: "MohanInsights Methodology",
    summary:
      "Prioritised crawl, indexation, metadata, and internal linking onboarding checklist.",
    image: serviceAuditImg,
    href: "/case-studies/seo-audit-framework",
  },
  {
    id: "w-seo-arch",
    title: "International Search Architecture",
    category: "SEO",
    client: "UK / UAE / USA Markets",
    summary:
      "Regional keyword nuance mapping and metadata frameworks tailored to multi-market audiences.",
    image: workSeoImg,
    href: "/services#international-seo",
  },
  {
    id: "w-web-arch",
    title: "SEO-Ready Agency Web Systems",
    category: "Web",
    client: "MohanInsights Web",
    summary:
      "Fast, accessible, semantic web experiences built cleanly for search visibility and enquiry flow.",
    image: workWebImg,
    href: "/services#web-design-development",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    desc: "Understand your business model, target markets, current website health, and search visibility baseline.",
  },
  {
    number: "02",
    title: "Strategise",
    desc: "Prioritise technical fixes, keyword-to-page mapping, content gaps, and realistic execution milestones.",
  },
  {
    number: "03",
    title: "Execute",
    desc: "Implement on-page updates, internal linking, content refinements, and developer-ready technical guidance.",
  },
  {
    number: "04",
    title: "Optimise",
    desc: "Monitor clicks, impressions, CTR, and emerging queries inside Search Console to refine next actions.",
  },
];

export const WHY_PILLARS = [
  {
    title: "Data-driven decisions",
    desc: "Priorities come from Search Console query patterns, crawl findings, and real site audits — never guesswork.",
  },
  {
    title: "Search-focused strategy",
    desc: "Every page structure, heading, and internal link supports clear intent for both visitors and search engines.",
  },
  {
    title: "Transparent communication",
    desc: "Clear scope boundaries distinguishing SEO work from developer changes, delivered in plain English.",
  },
  {
    title: "Continuous optimisation",
    desc: "Sustainable growth comes from steady measurement and iteration rather than one-off quick fixes.",
  },
  {
    title: "Business-oriented execution",
    desc: "Focus remains on attracting relevant audiences to priority commercial pages, not vanity metrics.",
  },
];

export const FOUNDER = {
  name: "Mohan Kumar",
  role: "Founder & SEO Executive",
  location: "Delhi, India",
  portrait: mohanPortraitImg,
  summary:
    "Mohan Kumar leads MohanInsights with practical hands-on experience in keyword research, on-page and off-page SEO, technical website audits, and Google Search Console analysis. Having built his foundation through agency and in-house SEO execution, he works with businesses seeking honest, structured search visibility support across India, the UK, UAE, and USA.",
  experiences: [
    {
      company: "Divine Astro Vastu Science LLP",
      brandNote: "Acharya Ganesh",
      role: "SEO Executive",
      period: "August 2025 – August 2026",
      logo: acharyaLogoImg,
      points: [
        "Managed day-to-day website SEO operations across on-page, off-page, and technical workstreams.",
        "Conducted keyword research and competitor benchmarking to guide service and informational pages.",
        "Performed technical SEO audits identifying crawl errors, broken links, and speed bottlenecks.",
        "Optimised landing page metadata, headings, and internal linking structure.",
        "Tracked organic clicks, impressions, CTR, and average position in Google Search Console and GA4.",
      ],
    },
    {
      company: "ThinkBizz Hightech",
      role: "SEO Intern",
      period: "December 2024 – June 2025",
      points: [
        "Executed off-page SEO activities including directory listings and business citation submissions.",
        "Supported contextual backlink building for domain discovery and indexation.",
        "Assisted the marketing team with keyword discovery and landing page content optimisation.",
      ],
    },
  ],
  skills: [
    {
      group: "Search Strategy & Research",
      items: ["Keyword Research", "Search Intent Mapping", "Competitor Analysis", "International SEO Basics", "Local SEO"],
    },
    {
      group: "On-Page & Content",
      items: ["Title & Meta Optimisation", "Heading Hierarchy (H1–H3)", "Content Optimisation", "Internal Linking", "Image Alt Hygiene"],
    },
    {
      group: "Technical & Off-Page",
      items: ["Technical Website Audits", "XML Sitemaps & robots.txt", "Canonical & Redirect Checks", "Link Building", "Citation Management"],
    },
  ],
  tools: [
    { name: "Google Search Console", role: "Indexing, queries, clicks, CTR & coverage" },
    { name: "Google Analytics 4", role: "Traffic & engagement measurement" },
    { name: "Ahrefs", role: "Backlink & competitor research" },
    { name: "Semrush", role: "Keyword discovery & audit checks" },
    { name: "Screaming Frog", role: "Site crawling & technical diagnostics" },
    { name: "WordPress", role: "CMS publishing & on-page updates" },
    { name: "Rank Math", role: "Metadata, schema & sitemap controls" },
    { name: "PageSpeed Insights", role: "Performance & Core Web Vitals checks" },
  ],
  education: [
    {
      degree: "BA Programme",
      institution: "School of Open Learning, University of Delhi",
      period: "Graduated 2025",
      level: "Undergraduate Degree",
    },
    {
      degree: "Diploma in Digital Marketing",
      institution: "IICS Institute, Nirman Vihar",
      period: "Completed 2024",
      level: "1-Year Diploma",
    },
    {
      degree: "Senior Secondary High School",
      institution: "Central Board of Secondary Education (CBSE)",
      period: "Completed 2022",
      level: "High School",
    },
  ],
};
