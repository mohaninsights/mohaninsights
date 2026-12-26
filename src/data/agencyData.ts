import heroStudioImg from "../assets/images/agency_hero_desk_1798279058357.jpg";
import ctaStudioImg from "../assets/images/agency_cta_studio_1798279002269.jpg";
import photoSeoStrategyImg from "../assets/images/photo_seo_strategy_1798279003485.jpg";
import photoTechnicalImg from "../assets/images/photo_technical_workspace_1798279003959.jpg";
import photoGlobalDeskImg from "../assets/images/photo_global_desk_1798279028767.jpg";
import photoContentImg from "../assets/images/photo_content_editorial_1798279030821.jpg";
import photoSocialImg from "../assets/images/photo_social_studio_1798279031129.jpg";
import photoWebDeskImg from "../assets/images/photo_web_design_desk_1798279002671.jpg";
import acharyaWebImg from "../assets/images/seo_case_study_website_preview_1783138866610.jpg";
import acharyaGscImg from "../assets/images/regenerated_image_1783338179964.png";
import acharyaLogoImg from "../assets/images/acharya_ganesh_logo_1783166489996.jpg";
import hanishWebImg from "../assets/images/hanish_web_preview_real_1783315371253.jpg";
import hanishGscImg from "../assets/images/regenerated_image_1783322894982.png";
import hanishLogoImg from "../assets/images/regenerated_image_1783337685641.png";
import thinkbizWebImg from "../assets/images/regenerated_image_1798280366029.png";
import mohanPortraitImg from "../assets/images/mohan_portrait_1782472920337_1782473530886.jpg";

export const AGENCY_MEDIA = {
  hero3d: heroStudioImg,
  cta3d: ctaStudioImg,
  workSeo: photoSeoStrategyImg,
  workWeb: photoWebDeskImg,
  mohanPortrait: mohanPortraitImg,
  acharyaWeb: acharyaWebImg,
  acharyaGsc: acharyaGscImg,
  acharyaLogo: acharyaLogoImg,
  hanishWeb: hanishWebImg,
  hanishGsc: hanishGscImg,
  hanishLogo: hanishLogoImg,
  thinkbizWeb: thinkbizWebImg,
  serviceTechnical: photoTechnicalImg,
  serviceOnpage: photoSeoStrategyImg,
  serviceKeyword: photoGlobalDeskImg,
  serviceLocal: photoSocialImg,
  serviceContent: photoContentImg,
  serviceAudit: photoSeoStrategyImg,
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
    shortDesc: "On-page, off-page, and keyword work built around commercial search intent.",
    fullDesc:
      "We align page structure, target queries, and internal links so key pages steadily earn qualified organic clicks.",
    benefits: [
      "Clean keyword-to-URL mapping",
      "Sharper titles, headings, and relevance",
      "Clear monthly Search Console reporting",
    ],
    deliverables: [
      "Keyword & competitor intent research",
      "Metadata, H1–H3 & alt-text updates",
      "Internal linking & citation support",
    ],
    image: photoSeoStrategyImg,
  },
  {
    id: "technical-seo",
    number: "02",
    title: "Technical SEO",
    shortDesc: "Crawlability, indexing, canonicals, and speed fixes documented cleanly.",
    fullDesc:
      "We diagnose how search engines crawl and index your site, then deliver prioritised fixes your developers can act on quickly.",
    benefits: [
      "Fewer crawl errors and redirect chains",
      "Clean canonical and sitemap signals",
      "CMS fixes separated from code tasks",
    ],
    deliverables: [
      "Full site crawl & status-code audit",
      "Robots.txt, sitemap & canonical checks",
      "Core Web Vitals & indexing review",
    ],
    image: photoTechnicalImg,
  },
  {
    id: "international-seo",
    number: "03",
    title: "International SEO",
    shortDesc: "Regional keyword nuance for brands targeting India, UK, UAE, and USA.",
    fullDesc:
      "Search wording varies across markets. We tailor queries, metadata, and page structure to match local buyer intent.",
    benefits: [
      "UK, US, and UAE phrasing accuracy",
      "Clearer regional page targeting",
      "Remote sync across time zones",
    ],
    deliverables: [
      "Country-level keyword gap analysis",
      "Regional copy & hreflang review",
      "Market-segmented GSC tracking",
    ],
    image: photoGlobalDeskImg,
  },
  {
    id: "content-marketing",
    number: "04",
    title: "Content Marketing",
    shortDesc: "Search-informed landing pages, editorial briefs, and clearer copy.",
    fullDesc:
      "We turn vague copy into well-structured service pages and articles that answer real buyer questions and guide internal navigation.",
    benefits: [
      "Topics tied to commercial intent",
      "Cleaner headings and scannability",
      "Internal links guiding readers forward",
    ],
    deliverables: [
      "Content audit & refresh priorities",
      "SEO outlines & editorial briefs",
      "On-page formatting & internal links",
    ],
    image: photoContentImg,
  },
  {
    id: "social-media-marketing",
    number: "05",
    title: "Social Media Marketing",
    shortDesc: "Consistent brand messaging and publishing calendars across channels.",
    fullDesc:
      "Structured content planning and coordination that keep growing brands visible while reinforcing your website messaging.",
    benefits: [
      "Cohesive cross-channel voice",
      "Calendars tied to business goals",
      "Stronger brand search discovery",
    ],
    deliverables: [
      "Monthly channel content calendar",
      "Post copy & creative briefs",
      "Engagement & click review",
    ],
    image: photoSocialImg,
  },
  {
    id: "web-design-development",
    number: "06",
    title: "Web Design & Development",
    shortDesc: "Fast, responsive, SEO-ready websites built for clear enquiries.",
    fullDesc:
      "Clean modern web builds and WordPress improvements with semantic HTML, fast loading, and search readiness from launch.",
    benefits: [
      "Clean desktop and mobile layouts",
      "Semantic code and fast assets",
      "Analytics and Search Console ready",
    ],
    deliverables: [
      "Page structure & responsive design",
      "WordPress or modern frontend setup",
      "Metadata, sitemap & mobile QA",
    ],
    image: photoWebDeskImg,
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
  externalUrl?: string;
  industry: string;
  type: string;
  isIllustrative?: boolean;
  isScreenshot?: boolean;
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
    isScreenshot: true,
    logoImage: acharyaLogoImg,
    gscImage: acharyaGscImg,
    gscNote:
      "Figures transcribed directly from the provided Google Search Console comparison snapshot (Last 6 months vs. Previous 6 months). No ranking, revenue, or traffic figures have been invented.",
    summary:
      "Ongoing SEO across crawl hygiene, keyword mapping, metadata, and Search Console tracking.",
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
    isScreenshot: true,
    logoImage: hanishLogoImg,
    gscImage: hanishGscImg,
    gscNote:
      "Figures transcribed directly from the provided Google Search Console comparison snapshot (Last 3 months vs. Same period last year).",
    summary:
      "Early-stage search setup covering keyword discovery, on-page structure, and GSC tracking from zero baseline.",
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
    slug: "thinkbiz-hightech",
    title: "Off-Page SEO & Content Support for ThinkBiz HighTech",
    client: "ThinkBiz HighTech",
    domain: "thinkbizhightech.com",
    externalUrl: "https://www.thinkbizhightech.com/",
    industry: "Software, web & digital marketing agency",
    type: "SEO Internship · Off-page & keyword support",
    heroImage: thinkbizWebImg,
    isScreenshot: true,
    summary:
      "Supporting domain discovery, citation consistency, contextual backlinks, and keyword-aligned landing pages for a Noida-based IT and digital agency.",
    challenge:
      "Competing in broad software, web development, app, and digital marketing searches required consistent external citations, clear service-page intent, and steady off-page visibility work.",
    strategy:
      "Build foundational domain signals through structured directory submissions and business citations while supporting the marketing team with keyword research and service-page optimisation.",
    execution: [
      "Executed off-page SEO activities including directory listings and business citation submissions",
      "Supported contextual backlink building to strengthen domain discovery and indexation",
      "Assisted the marketing team with keyword research for core software and digital service pages",
      "Contributed to landing page content optimisation and on-page clarity checks",
    ],
    teamScopeNote:
      "Completed during the SEO Internship (December 2024 – June 2025) at ThinkBiz HighTech Pvt. Ltd., Noida. Website development, paid campaigns, and overall strategy were managed by the internal agency team.",
    resultsSummary:
      "Strengthened foundational off-page consistency, service-page keyword targeting, and indexing support across ThinkBiz HighTech's public digital offerings.",
    tools: [
      "Google Search Console",
      "Keyword Research",
      "Directory & Citation Platforms",
      "On-Page SEO",
    ],
    missingDataNote:
      "Google Search Console click, impression, and ranking exports from this internship remain private to the company and are not published here.",
  },
];

export interface WorkItem {
  id: string;
  title: string;
  category: "SEO" | "Case Study" | "Audit Framework" | "Web";
  client: string;
  summary: string;
  image: string;
  isScreenshot?: boolean;
  href: string;
}

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "w-acharya",
    title: "Acharya Ganesh Organic Search",
    category: "Case Study",
    client: "acharyaganesh.com",
    summary: "Ongoing SEO execution and Search Console tracking across core pages.",
    image: acharyaWebImg,
    isScreenshot: true,
    href: "/case-studies/acharya-ganesh",
  },
  {
    id: "w-hanish",
    title: "Hanish Bagga Search Foundation",
    category: "Case Study",
    client: "hanishbagga.com",
    summary: "On-page structure and early organic visibility built from zero baseline.",
    image: hanishWebImg,
    isScreenshot: true,
    href: "/case-studies/hanish-bagga",
  },
  {
    id: "w-thinkbiz",
    title: "ThinkBiz HighTech SEO Support",
    category: "Case Study",
    client: "thinkbizhightech.com",
    summary: "Off-page citations, backlink support, and keyword optimisation for an IT agency.",
    image: thinkbizWebImg,
    isScreenshot: true,
    href: "/case-studies/thinkbiz-hightech",
  },
  {
    id: "w-audit",
    title: "Technical & On-Page Audit System",
    category: "Audit Framework",
    client: "MohanInsights Methodology",
    summary: "Prioritised crawl, indexing, metadata, and internal link checklist.",
    image: photoSeoStrategyImg,
    href: "/services#technical-seo",
  },
  {
    id: "w-seo-arch",
    title: "International Search Architecture",
    category: "SEO",
    client: "UK / UAE / USA Markets",
    summary: "Regional keyword nuance and metadata frameworks across markets.",
    image: photoGlobalDeskImg,
    href: "/services#international-seo",
  },
  {
    id: "w-web-arch",
    title: "SEO-Ready Agency Web Systems",
    category: "Web",
    client: "MohanInsights Web",
    summary: "Fast, accessible websites built cleanly for search and enquiries.",
    image: photoWebDeskImg,
    href: "/services#web-design-development",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    desc: "Review your market, site health, and current search baseline.",
  },
  {
    number: "02",
    title: "Strategise",
    desc: "Prioritise technical fixes, keywords, and practical milestones.",
  },
  {
    number: "03",
    title: "Execute",
    desc: "Ship on-page updates, internal links, and clear dev tasks.",
  },
  {
    number: "04",
    title: "Optimise",
    desc: "Track clicks, CTR, and queries in Search Console to iterate.",
  },
];

export const WHY_PILLARS = [
  {
    title: "Data-driven decisions",
    desc: "Priorities come from Search Console data and real audits — not guesswork.",
  },
  {
    title: "Search-focused strategy",
    desc: "Pages, headings, and links built for real buyer search intent.",
  },
  {
    title: "Transparent communication",
    desc: "Clear scope separating SEO edits from developer tasks.",
  },
  {
    title: "Continuous optimisation",
    desc: "Steady tracking and iteration over one-off quick fixes.",
  },
  {
    title: "Business-oriented execution",
    desc: "Focused on relevant discovery for your key service pages.",
  },
];

export const FOUNDER = {
  name: "Mohan Kumar",
  role: "Founder & SEO Executive",
  location: "Delhi, India",
  portrait: mohanPortraitImg,
  summary:
    "Mohan Kumar leads MohanInsights with hands-on experience in keyword research, on-page and off-page SEO, technical audits, and Search Console reporting for brands across India, the UK, UAE, and USA.",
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
