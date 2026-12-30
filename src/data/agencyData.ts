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
import blogHeroEditorialImg from "../assets/images/blog_hero_editorial_1798539585814.jpg";
import heroCobaltPrismImg from "../assets/images/regenerated_image_1798616060169.webp";
import serviceCobaltPrismImg from "../assets/images/service_cobalt_prism_1798612485203.jpg";
import caseAcharyaArchImg from "../assets/images/case_acharya_arch_1798612487978.jpg";
import caseHanishArchImg from "../assets/images/case_hanish_arch_1798612487589.jpg";
import ctaCobaltPrismImg from "../assets/images/cta_cobalt_prism_1798612487696.jpg";

export const AGENCY_MEDIA = {
  hero3d: heroStudioImg,
  cta3d: ctaStudioImg,
  blogBanner: blogHeroEditorialImg,
  prismHero: heroCobaltPrismImg,
  prismService: serviceCobaltPrismImg,
  acharyaArch: caseAcharyaArchImg,
  hanishArch: caseHanishArchImg,
  prismCta: ctaCobaltPrismImg,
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
  siteUrl: "https://mohaninsights.com",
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
  { label: "Blogs", href: "/blogs" },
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
    shortDesc: "On-Page, Off-Page, and Keyword Work Built Around Commercial Search Intent.",
    fullDesc:
      "We Align Page Structure, Target Queries, and Internal Links so Key Pages Steadily Earn Qualified Organic Clicks.",
    benefits: [
      "Clean Keyword-to-URL Mapping",
      "Sharper Titles, Headings, and Relevance",
      "Clear Monthly Search Console Reporting",
    ],
    deliverables: [
      "Keyword & Competitor Intent Research",
      "Metadata, H1–H3 & Alt-Text Updates",
      "Internal Linking & Citation Support",
    ],
    image: photoSeoStrategyImg,
  },
  {
    id: "technical-seo",
    number: "02",
    title: "Technical SEO",
    shortDesc: "Crawlability, Indexing, Canonicals, and Speed Fixes Documented Cleanly.",
    fullDesc:
      "We Diagnose How Search Engines Crawl and Index Your Site, Then Deliver Prioritised Fixes Your Developers Can Act on Quickly.",
    benefits: [
      "Fewer Crawl Errors and Redirect Chains",
      "Clean Canonical and Sitemap Signals",
      "CMS Fixes Separated from Code Tasks",
    ],
    deliverables: [
      "Full Site Crawl & Status-Code Audit",
      "Robots.txt, Sitemap & Canonical Checks",
      "Core Web Vitals & Indexing Review",
    ],
    image: photoTechnicalImg,
  },
  {
    id: "international-seo",
    number: "03",
    title: "International SEO",
    shortDesc: "Regional Keyword Nuance for Brands Targeting India, UK, UAE, and USA.",
    fullDesc:
      "Search Wording Varies Across Markets. We Tailor Queries, Metadata, and Page Structure to Match Local Buyer Intent.",
    benefits: [
      "UK, US, and UAE Phrasing Accuracy",
      "Clearer Regional Page Targeting",
      "Remote Sync Across Time Zones",
    ],
    deliverables: [
      "Country-Level Keyword Gap Analysis",
      "Regional Copy & hreflang Review",
      "Market-Segmented GSC Tracking",
    ],
    image: photoGlobalDeskImg,
  },
  {
    id: "content-marketing",
    number: "04",
    title: "Content Marketing",
    shortDesc: "Search-Informed Landing Pages, Editorial Briefs, and Clearer Copy.",
    fullDesc:
      "We Turn Vague Copy into Well-Structured Service Pages and Articles That Answer Real Buyer Questions and Guide Internal Navigation.",
    benefits: [
      "Topics Tied to Commercial Intent",
      "Cleaner Headings and Scannability",
      "Internal Links Guiding Readers Forward",
    ],
    deliverables: [
      "Content Audit & Refresh Priorities",
      "SEO Outlines & Editorial Briefs",
      "On-Page Formatting & Internal Links",
    ],
    image: photoContentImg,
  },
  {
    id: "social-media-marketing",
    number: "05",
    title: "Social Media Marketing",
    shortDesc: "Consistent Brand Messaging and Publishing Calendars Across Channels.",
    fullDesc:
      "Structured Content Planning and Coordination That Keep Growing Brands Visible While Reinforcing Your Website Messaging.",
    benefits: [
      "Cohesive Cross-Channel Voice",
      "Calendars Tied to Business Goals",
      "Stronger Brand Search Discovery",
    ],
    deliverables: [
      "Monthly Channel Content Calendar",
      "Post Copy & Creative Briefs",
      "Engagement & Click Review",
    ],
    image: photoSocialImg,
  },
  {
    id: "web-design-development",
    number: "06",
    title: "Web Design & Development",
    shortDesc: "Fast, Responsive, SEO-ready Websites Built for Clear Enquiries.",
    fullDesc:
      "Clean Modern Web Builds and WordPress Improvements with Semantic HTML, Fast Loading, and Search Readiness from Launch.",
    benefits: [
      "Clean Desktop and Mobile Layouts",
      "Semantic Code and Fast Assets",
      "Analytics and Search Console Ready",
    ],
    deliverables: [
      "Page Structure & Responsive Design",
      "WordPress or Modern Frontend Setup",
      "Metadata, Sitemap & Mobile QA",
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
    industry: "Astrology, Vastu & Spiritual Education",
    type: "Service, Consultation & Course Platform",
    heroImage: acharyaWebImg,
    isScreenshot: true,
    logoImage: acharyaLogoImg,
    gscImage: acharyaGscImg,
    gscNote:
      "Figures Transcribed Directly from the Provided Google Search Console Comparison Snapshot (Last 6 Months vs. Previous 6 Months). No Ranking, Revenue, or Traffic Figures Have been Invented.",
    summary:
      "Ongoing SEO Across Crawl Hygiene, Keyword Mapping, Metadata, and Search Console Tracking.",
    challenge:
      "Inconsistent Keyword Visibility and Low Initial Click Volume Across Key Consultation and Course Pages Limited Organic Discovery Through Google Search.",
    strategy:
      "Audit Technical Crawlability First, Map Query Intent Cleanly to Dedicated Service and Course URLs, Strengthen Internal Linking Paths, and Track Progress Continuously Inside Google Search Console and GA4.",
    execution: [
      "Keyword Research, Search Intent Mapping, and Competitor Benchmarking Across Core Service Pages",
      "Title Tag, Meta Description, H1–H3 Heading Hierarchy, and Image Alt-Text Refinements",
      "Content Clarity Recommendations and Contextual Internal Links Between Related Topics",
      "Recurring Technical Audit Checks for Crawl Errors, Broken Links, XML Sitemaps, and robots.txt",
      "Off-Page Citation/Backlink Activities Alongside Search Console & GA4 Monitoring",
    ],
    teamScopeNote:
      "Server-Level Fixes, Theme Code Changes, and Final Design/Development Deployments were Handled by the Development Team; Copy Publishing and Branding were Coordinated Across the Wider Marketing Team.",
    resultsSummary:
      "In the Compared 6-Month Google Search Console Snapshot, Organic Clicks Moved from 47.9K to 180K and Impressions from 3.63M to 11.2M, While Average CTR Shifted from 1.2% to 1.3% and Average Position Held Near 15.3.",
    metrics: [
      { label: "Total Clicks", previous: "47.9K", current: "180K", period: "6 mo vs prev" },
      { label: "Total Impressions", previous: "3.63M", current: "11.2M", period: "6 mo vs prev" },
      { label: "Average CTR", previous: "1.2%", current: "1.3%", period: "6 mo vs prev" },
      { label: "Average Position", previous: "15.4", current: "15.3", period: "6 mo vs prev" },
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
      "Query-Level Ranking Logs, Conversion/Revenue Figures, and Exact Developer Deployment Dates Remain Private and are Omitted from This Public Case Study.",
  },
  {
    slug: "hanish-bagga",
    title: "Building an Organic Search Baseline for Hanish Bagga",
    client: "Hanish Bagga",
    domain: "hanishbagga.com",
    industry: "Astrology & Vastu Consultancy",
    type: "Personal Brand & Advisory Website",
    heroImage: hanishWebImg,
    isScreenshot: true,
    logoImage: hanishLogoImg,
    gscImage: hanishGscImg,
    gscNote:
      "Figures Transcribed Directly from the Provided Google Search Console Comparison Snapshot (Last 3 Months vs. Same Period Last Year).",
    summary:
      "Early-Stage Search Setup Covering Keyword Discovery, On-Page Structure, and GSC Tracking from Zero Baseline.",
    challenge:
      "Limited Historical Visibility and Competitive Advisory Search Queries Meant the Website Began with Zero Recorded Organic Baseline in the Previous Year Period.",
    strategy:
      "Focus on Clear Niche Query Alignment, Clean On-Page Structure, Indexation Health Checks, and Consistent Monitoring of Newly Emerging Impressions Inside Google Search Console.",
    execution: [
      "Niche Keyword Discovery and Competitor Gap Review Across Advisory Terms",
      "Title Tags, Meta Descriptions, Heading Hierarchy, and Internal Anchor Text Updates",
      "Semantic Content Refinement to Clarify Page Topics for Visitors and Search Crawlers",
      "Indexation Status, Basic Schema, Crawlability, and Page Speed Reviews",
      "Ongoing Monitoring of Early Clicks, Impressions, CTR, and Average Position",
    ],
    teamScopeNote:
      "Website Design, Hosting, and Developer-Level Technical Updates were Outside SEO Scope. Work Focused on Research, On-Page/Content Optimisation, and Search Console Reporting.",
    resultsSummary:
      "Against Zero Baseline in the Prior Year Comparison Period, the 3-Month Search Console Snapshot Recorded 1.67K Clicks, 42.8K Impressions, 3.9% Average CTR, and an Average Position of 10.1.",
    metrics: [
      { label: "Total Clicks", previous: "0", current: "1.67K", period: "3 mo vs YoY" },
      { label: "Total Impressions", previous: "0", current: "42.8K", period: "3 mo vs YoY" },
      { label: "Average CTR", previous: "0%", current: "3.9%", period: "3 mo vs YoY" },
      { label: "Average Position", previous: "0", current: "10.1", period: "3 mo vs YoY" },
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
      "Detailed Keyword Ranking Sheets and Enquiry Conversion Counts Remain Confidential and are not Published Here.",
  },
  {
    slug: "thinkbiz-hightech",
    title: "Off-Page SEO & Content Support for ThinkBiz HighTech",
    client: "ThinkBiz HighTech",
    domain: "thinkbizhightech.com",
    externalUrl: "https://www.thinkbizhightech.com/",
    industry: "Software, Web & Digital Marketing Agency",
    type: "SEO Internship · Off-Page & Keyword Support",
    heroImage: thinkbizWebImg,
    isScreenshot: true,
    summary:
      "Supporting Domain Discovery, Citation Consistency, Contextual Backlinks, and Keyword-Aligned Landing Pages for a Noida-Based IT and Digital Agency.",
    challenge:
      "Competing in Broad Software, Web Development, App, and Digital Marketing Searches Required Consistent External Citations, Clear Service-Page Intent, and Steady Off-Page Visibility Work.",
    strategy:
      "Build Foundational Domain Signals Through Structured Directory Submissions and Business Citations While Supporting the Marketing Team with Keyword Research and Service-Page Optimisation.",
    execution: [
      "Executed Off-Page SEO Activities Including Directory Listings and Business Citation Submissions",
      "Supported Contextual Backlink Building to Strengthen Domain Discovery and Indexation",
      "Assisted the Marketing Team with Keyword Research for Core Software and Digital Service Pages",
      "Contributed to Landing Page Content Optimisation and On-Page Clarity Checks",
    ],
    teamScopeNote:
      "Completed During the SEO Internship (December 2024 – June 2025) at ThinkBiz HighTech Pvt. Ltd., Noida. Website Development, Paid Campaigns, and Overall Strategy were Managed by the Internal Agency Team.",
    resultsSummary:
      "Strengthened Foundational Off-Page Consistency, Service-Page Keyword Targeting, and Indexing Support Across ThinkBiz HighTech's Public Digital Offerings.",
    tools: [
      "Google Search Console",
      "Keyword Research",
      "Directory & Citation Platforms",
      "On-Page SEO",
    ],
    missingDataNote:
      "Google Search Console Click, Impression, and Ranking Exports from This Internship Remain Private to the Company and are not Published Here.",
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
    summary: "Ongoing SEO Execution and Search Console Tracking Across Core Pages.",
    image: acharyaWebImg,
    isScreenshot: true,
    href: "/case-studies/acharya-ganesh",
  },
  {
    id: "w-hanish",
    title: "Hanish Bagga Search Foundation",
    category: "Case Study",
    client: "hanishbagga.com",
    summary: "On-Page Structure and Early Organic Visibility Built from Zero Baseline.",
    image: hanishWebImg,
    isScreenshot: true,
    href: "/case-studies/hanish-bagga",
  },
  {
    id: "w-thinkbiz",
    title: "ThinkBiz HighTech SEO Support",
    category: "Case Study",
    client: "thinkbizhightech.com",
    summary: "Off-Page Citations, Backlink Support, and Keyword Optimisation for an IT Agency.",
    image: thinkbizWebImg,
    isScreenshot: true,
    href: "/case-studies/thinkbiz-hightech",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    desc: "Review Your Market, Site Health, and Current Search Baseline.",
  },
  {
    number: "02",
    title: "Strategise",
    desc: "Prioritise Technical Fixes, Keywords, and Practical Milestones.",
  },
  {
    number: "03",
    title: "Execute",
    desc: "Ship On-Page Updates, Internal Links, and Clear Dev Tasks.",
  },
  {
    number: "04",
    title: "Optimise",
    desc: "Track Clicks, CTR, and Queries in Search Console to Iterate.",
  },
];

export const WHY_PILLARS = [
  {
    title: "Data-driven decisions",
    desc: "Priorities Come from Search Console Data and Real Audits — Not Guesswork.",
  },
  {
    title: "Search-focused strategy",
    desc: "Pages, Headings, and Links Built for Real Buyer Search Intent.",
  },
  {
    title: "Transparent communication",
    desc: "Clear Scope Separating SEO Edits from Developer Tasks.",
  },
  {
    title: "Continuous optimisation",
    desc: "Steady Tracking and Iteration over One-Off Quick Fixes.",
  },
  {
    title: "Business-oriented execution",
    desc: "Focused on Relevant Discovery for Your Key Service Pages.",
  },
];

export const FOUNDER = {
  name: "Mohan Kumar",
  role: "Founder & SEO Executive",
  location: "Delhi, India",
  portrait: mohanPortraitImg,
  summary:
    "Mohan Kumar Leads MohanInsights with Hands-On Experience in Keyword Research, On-Page and Off-Page SEO, Technical Audits, and Search Console Reporting for Brands Across India, the UK, UAE, and USA.",
  experiences: [
    {
      company: "Divine Astro Vastu Science LLP",
      brandNote: "Acharya Ganesh",
      role: "SEO Executive",
      period: "August 2025 – August 2026",
      logo: acharyaLogoImg,
      points: [
        "Managed Day-to-Day Website SEO Operations Across On-Page, Off-Page, and Technical Workstreams.",
        "Conducted Keyword Research and Competitor Benchmarking to Guide Service and Informational Pages.",
        "Performed Technical SEO Audits Identifying Crawl Errors, Broken Links, and Speed Bottlenecks.",
        "Optimised Landing Page Metadata, Headings, and Internal Linking Structure.",
        "Tracked Organic Clicks, Impressions, CTR, and Average Position in Google Search Console and GA4.",
      ],
    },
    {
      company: "ThinkBizz Hightech",
      role: "SEO Intern",
      period: "December 2024 – June 2025",
      points: [
        "Executed Off-Page SEO Activities Including Directory Listings and Business Citation Submissions.",
        "Supported Contextual Backlink Building for Domain Discovery and Indexation.",
        "Assisted the Marketing Team with Keyword Discovery and Landing Page Content Optimisation.",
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
    { name: "Google Search Console", role: "Indexing, Queries, Clicks, CTR & Coverage" },
    { name: "Google Analytics 4", role: "Traffic & Engagement Measurement" },
    { name: "Ahrefs", role: "Backlink & Competitor Research" },
    { name: "Semrush", role: "Keyword Discovery & Audit Checks" },
    { name: "Screaming Frog", role: "Site Crawling & Technical Diagnostics" },
    { name: "WordPress", role: "CMS Publishing & On-Page Updates" },
    { name: "Rank Math", role: "Metadata, Schema & Sitemap Controls" },
    { name: "PageSpeed Insights", role: "Performance & Core Web Vitals Checks" },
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
