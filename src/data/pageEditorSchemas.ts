import { AGENCY_MEDIA, FOUNDER } from "./agencyData";
import type { AdminRoute } from "../admin/types";

export interface PageSectionField {
  key: string;
  label: string;
  type: "text" | "textarea" | "image";
  defaultValue: string;
  placeholder?: string;
  hint?: string;
  group: string;
}

export interface PageEditorSchema {
  pageId: string;
  route: AdminRoute;
  name: string;
  path: string;
  description: string;
  defaultHeroImage: string;
  heroImageLabel: string;
  heroImageHint: string;
  relatedContentRoute?: AdminRoute;
  relatedContentLabel?: string;
  fields: PageSectionField[];
}

export const PAGE_EDITOR_SCHEMAS: PageEditorSchema[] = [
  {
    pageId: "home",
    route: "page-home",
    name: "Home Page",
    path: "/",
    description: "Edit hero headline, prism image, section headings, founder block, and bottom CTA on the main home page.",
    defaultHeroImage: AGENCY_MEDIA.prismHero,
    heroImageLabel: "Hero Right Visual (Prism Image)",
    heroImageHint: "Recommended landscape 16:10 image. Upload directly or paste an image URL.",
    fields: [
      {
        group: "Hero Section",
        key: "heroEyebrow",
        label: "Hero Top Label",
        type: "text",
        defaultValue: "Digital Growth Agency",
      },
      {
        group: "Hero Section",
        key: "heroPrimaryCta",
        label: "Primary Button Label",
        type: "text",
        defaultValue: "Book Free Consultation",
      },
      {
        group: "Hero Section",
        key: "heroSecondaryCta",
        label: "Secondary Button Label",
        type: "text",
        defaultValue: "View Our Work",
      },
      {
        group: "Services Section",
        key: "servicesEyebrow",
        label: "Services Label",
        type: "text",
        defaultValue: "Services",
      },
      {
        group: "Services Section",
        key: "servicesHeading",
        label: "Services Heading",
        type: "text",
        defaultValue: "Growth solutions for ambitious brands.",
      },
      {
        group: "Services Section",
        key: "servicesSubtext",
        label: "Services Helper Text",
        type: "textarea",
        defaultValue: "Explore Any Discipline to See How We Execute It — From Technical Audits to Full SEO-Ready Builds.",
      },
      {
        group: "Process & Why Us",
        key: "processHeading",
        label: "Process Heading",
        type: "text",
        defaultValue: "Disciplined execution from audit to growth.",
      },
      {
        group: "Process & Why Us",
        key: "whyUsHeading",
        label: "Why Us Heading",
        type: "text",
        defaultValue: "Honest work over agency hype.",
      },
      {
        group: "Meet the Founder Block",
        key: "founderImage",
        label: "Founder Portrait Image",
        type: "image",
        defaultValue: FOUNDER.portrait,
        hint: "Shown in the Meet the Founder card on Home Page.",
      },
      {
        group: "Meet the Founder Block",
        key: "founderSummary",
        label: "Founder Intro Paragraph",
        type: "textarea",
        defaultValue: FOUNDER.summary,
      },
      {
        group: "Blogs & Bottom CTA",
        key: "blogsHeading",
        label: "Latest Blogs Heading",
        type: "text",
        defaultValue: "Practical SEO guides and notes.",
      },
      {
        group: "Blogs & Bottom CTA",
        key: "ctaTitle",
        label: "Bottom CTA Heading",
        type: "text",
        defaultValue: "Let's make your next move count.",
      },
      {
        group: "Blogs & Bottom CTA",
        key: "ctaButton",
        label: "Bottom CTA Button Label",
        type: "text",
        defaultValue: "Start a Conversation",
      },
    ],
  },
  {
    pageId: "services",
    route: "page-services",
    name: "Services Page",
    path: "/services",
    description: "Edit the Services page hero text, featured visual, and call-to-action.",
    defaultHeroImage: AGENCY_MEDIA.prismService,
    heroImageLabel: "Services Hero Visual",
    heroImageHint: "Featured image displayed in the Services hero section.",
    relatedContentRoute: "services",
    relatedContentLabel: "Edit Individual Services",
    fields: [
      {
        group: "Hero & CTA",
        key: "heroButton",
        label: "Hero Button Label",
        type: "text",
        defaultValue: "Book Free Consultation",
      },
      {
        group: "Hero & CTA",
        key: "ctaTitle",
        label: "Bottom CTA Heading",
        type: "text",
        defaultValue: "Need help choosing the right scope?",
      },
      {
        group: "Hero & CTA",
        key: "ctaSubtitle",
        label: "Bottom CTA Subtitle",
        type: "textarea",
        defaultValue: "Share Your Website URL and Goals. We'll Outline a Clear, Prioritised Starting Scope.",
      },
    ],
  },
  {
    pageId: "case-studies",
    route: "page-case-studies",
    name: "Case Studies Page",
    path: "/case-studies",
    description: "Edit Case Studies hero banner copy, optional cover image, and bottom CTA.",
    defaultHeroImage: AGENCY_MEDIA.acharyaArch,
    heroImageLabel: "Optional Hero Banner Image",
    heroImageHint: "Leave default to keep the dynamic client collage banner, or upload a custom banner image to replace it.",
    relatedContentRoute: "case-studies",
    relatedContentLabel: "Edit Case Study Items",
    fields: [
      {
        group: "Hero & CTA",
        key: "heroButton",
        label: "Hero Button Label",
        type: "text",
        defaultValue: "Browse Case Studies",
      },
      {
        group: "Hero & CTA",
        key: "ctaTitle",
        label: "Bottom CTA Heading",
        type: "text",
        defaultValue: "Ready to review your current search baseline?",
      },
      {
        group: "Hero & CTA",
        key: "ctaSubtitle",
        label: "Bottom CTA Subtitle",
        type: "textarea",
        defaultValue: "We Document Every Priority Clearly so Your Team Knows What Matters and How Progress is Tracked.",
      },
    ],
  },
  {
    pageId: "work",
    route: "page-work",
    name: "Our Work Page",
    path: "/work",
    description: "Edit Our Work hero text, optional showcase image, and bottom CTA.",
    defaultHeroImage: AGENCY_MEDIA.workSeo,
    heroImageLabel: "Optional Hero Banner Image",
    heroImageHint: "Leave default to keep the dynamic project collage, or upload a custom image to replace it.",
    relatedContentRoute: "portfolio",
    relatedContentLabel: "Edit Portfolio Projects",
    fields: [
      {
        group: "Hero & CTA",
        key: "heroButton",
        label: "Hero Button Label",
        type: "text",
        defaultValue: "Start a Project",
      },
      {
        group: "Hero & CTA",
        key: "ctaTitle",
        label: "Bottom CTA Heading",
        type: "text",
        defaultValue: "Want to build your next project with us?",
      },
      {
        group: "Hero & CTA",
        key: "ctaSubtitle",
        label: "Bottom CTA Subtitle",
        type: "textarea",
        defaultValue: "Tell Us Where Your Digital Presence Stands Today and We'll Map a Practical Path Forward.",
      },
    ],
  },
  {
    pageId: "insights",
    route: "page-blogs",
    name: "Blogs Page",
    path: "/blogs",
    description: "Edit the Blogs page hero text, banner visual, and intro copy.",
    defaultHeroImage: AGENCY_MEDIA.blogBanner,
    heroImageLabel: "Blogs Hero Banner Image",
    heroImageHint: "Optional banner override shown in the Blogs hero.",
    relatedContentRoute: "blog",
    relatedContentLabel: "Open Blog Manager",
    fields: [
      {
        group: "Hero & CTA",
        key: "heroButton",
        label: "Hero Button Label",
        type: "text",
        defaultValue: "Explore Articles",
      },
      {
        group: "Hero & CTA",
        key: "ctaTitle",
        label: "Bottom CTA Heading",
        type: "text",
        defaultValue: "Want practical SEO execution for your website?",
      },
    ],
  },
  {
    pageId: "about",
    route: "page-about",
    name: "About Page",
    path: "/about",
    description: "Edit About page headline, story copy, founder image, and hero visual.",
    defaultHeroImage: AGENCY_MEDIA.prismService,
    heroImageLabel: "About Hero Visual",
    heroImageHint: "Optional hero image override for the About page.",
    fields: [
      {
        group: "About Story",
        key: "storyParagraph",
        label: "Main Approach Paragraph",
        type: "textarea",
        defaultValue:
          "Instead of Dense Automated SEO Reports, We Take a Direct Approach: Inspect Crawl Health, Match Pages to Real Buyer Intent, Document Fixes Clearly, and Track Outcomes Inside Google Search Console.",
      },
      {
        group: "Founder Block",
        key: "founderImage",
        label: "Founder Portrait Image",
        type: "image",
        defaultValue: FOUNDER.portrait,
      },
      {
        group: "Founder Block",
        key: "founderSummary",
        label: "Founder Bio Summary",
        type: "textarea",
        defaultValue: FOUNDER.summary,
      },
      {
        group: "Bottom CTA",
        key: "ctaTitle",
        label: "Bottom CTA Heading",
        type: "text",
        defaultValue: "Ready to work with a transparent digital growth partner?",
      },
    ],
  },
  {
    pageId: "contact",
    route: "page-contact",
    name: "Contact Page",
    path: "/contact",
    description: "Edit Contact page hero headline, form intro copy, and visual banner.",
    defaultHeroImage: AGENCY_MEDIA.prismCta,
    heroImageLabel: "Contact Hero Visual",
    heroImageHint: "Optional hero visual override for the Contact page.",
    relatedContentRoute: "website-settings",
    relatedContentLabel: "Edit Phone & Email Settings",
    fields: [
      {
        group: "Contact Form Intro",
        key: "formIntro",
        label: "Form Helper Description",
        type: "textarea",
        defaultValue:
          "Submit Your Project Details Below — Your Enquiry Goes Straight to Our Team Dashboard Without Needing to Open an Email App.",
      },
      {
        group: "Hero Button",
        key: "heroButton",
        label: "Primary Hero Button Label",
        type: "text",
        defaultValue: "Send Enquiry",
      },
    ],
  },
  {
    pageId: "founder",
    route: "page-founder",
    name: "Founder Portfolio",
    path: "/founder",
    description: "Edit Mohan Kumar's founder hero text, portrait photo, and bio details.",
    defaultHeroImage: FOUNDER.portrait,
    heroImageLabel: "Founder Portrait Photo",
    heroImageHint: "Portrait shown in the hero frame on /founder.",
    fields: [
      {
        group: "Profile Details",
        key: "role",
        label: "Founder Role",
        type: "text",
        defaultValue: FOUNDER.role,
      },
      {
        group: "Profile Details",
        key: "location",
        label: "Location",
        type: "text",
        defaultValue: FOUNDER.location,
      },
      {
        group: "Profile Details",
        key: "bioSummary",
        label: "Founder Bio Summary",
        type: "textarea",
        defaultValue: FOUNDER.summary,
      },
    ],
  },
];

export const PAGE_EDITOR_BY_ROUTE = new Map<AdminRoute, PageEditorSchema>(
  PAGE_EDITOR_SCHEMAS.map((s) => [s.route, s])
);

export const PAGE_EDITOR_BY_ID = new Map<string, PageEditorSchema>(
  PAGE_EDITOR_SCHEMAS.map((s) => [s.pageId, s])
);

export function parseSectionsJson(raw?: string): Record<string, string> {
  if (!raw || !raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: Record<string, string> = {};
    Object.entries(parsed as Record<string, unknown>).forEach(([k, v]) => {
      if (typeof v === "string") out[k] = v;
    });
    return out;
  } catch {
    return {};
  }
}
