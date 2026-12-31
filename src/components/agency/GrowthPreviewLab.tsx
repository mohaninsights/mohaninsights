import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Bookmark,
  Check,
  Film,
  Globe,
  Grid3X3,
  Layers,
  MapPin,
  Monitor,
  Phone,
  Search,
  Smartphone,
  Star,
} from "lucide-react";
import { Reveal } from "./AgencyUI";

type LabTab = "serp" | "instagram" | "ads";
type DeviceMode = "desktop" | "mobile";

interface GrowthPreviewLabProps {
  onNavigate: (href: string) => void;
}

interface SerpPreset {
  id: string;
  label: string;
  title: string;
  url: string;
  description: string;
  sitelinks: string[];
}

const SERP_PRESETS: SerpPreset[] = [
  {
    id: "clinic",
    label: "Clinic",
    title: "Aura Dental Clinic Delhi — Implants, Braces & Whitening",
    url: "auradentaldelhi.com/treatments",
    description:
      "Trusted dental clinic in South Delhi with 12+ years experience. Same-day appointments, transparent pricing & 4.9★ patient reviews. Book your checkup.",
    sitelinks: ["Braces & Aligners", "Root Canal", "Patient Reviews", "Book Visit"],
  },
  {
    id: "real-estate",
    label: "Real Estate",
    title: "Skyline Estates Gurgaon — Luxury 3 & 4 BHK Homes",
    url: "skylineestates.in/gurgaon-projects",
    description:
      "Explore RERA-approved 3 & 4 BHK residences on Golf Course Extension. Zero brokerage, virtual tours & site visits available 7 days a week.",
    sitelinks: ["Floor Plans", "Price List", "Location Map", "Site Visit"],
  },
  {
    id: "ecom",
    label: "Online Store",
    title: "Kala Loom — Handcrafted Cotton Kurtas & Festive Wear",
    url: "kalaloom.in/collections/festive",
    description:
      "Shop breathable handcrafted Indian wear shipped across India & worldwide. Free returns, COD available & flat 15% off on your first order.",
    sitelinks: ["New Arrivals", "Festive Sets", "Size Guide", "Track Order"],
  },
  {
    id: "coaching",
    label: "Institute",
    title: "BrightPath Academy — IELTS & Spoken English Coaching",
    url: "brightpathacademy.in/ielts-batch",
    description:
      "Score Band 8+ with small live batches, daily mock tests & 1-on-1 feedback. Join a free demo class online or at our Delhi centre.",
    sitelinks: ["Free Demo Class", "Student Scores", "Batch Timings", "Fees"],
  },
];

interface BrandPalette {
  id: string;
  label: string;
  primary: string;
  soft: string;
  ink: string;
  accent: string;
}

const BRAND_PALETTES: BrandPalette[] = [
  {
    id: "cobalt",
    label: "Cobalt",
    primary: "#0B28F5",
    soft: "#E9EDFF",
    ink: "#040A1C",
    accent: "#7E98FF",
  },
  {
    id: "emerald",
    label: "Emerald",
    primary: "#0D6E52",
    soft: "#E6F4EF",
    ink: "#07261C",
    accent: "#5EC4A2",
  },
  {
    id: "terracotta",
    label: "Warm Clay",
    primary: "#B84A27",
    soft: "#FCEEE8",
    ink: "#26120B",
    accent: "#E89A7D",
  },
  {
    id: "obsidian",
    label: "Obsidian Gold",
    primary: "#141824",
    soft: "#F1EEE6",
    ink: "#0A0C12",
    accent: "#C99A2E",
  },
  {
    id: "berry",
    label: "Rosewood",
    primary: "#9B1D52",
    soft: "#FBEBF2",
    ink: "#2A0716",
    accent: "#DF7AA2",
  },
];

interface IgPost {
  tag: string;
  headline: string;
  sub?: string;
  kind: "post" | "reel" | "carousel";
  style: "solid" | "soft" | "dark" | "split";
  caption: string;
}

interface IgNichePreset {
  id: string;
  label: string;
  defaultName: string;
  category: string;
  bio: string;
  stats: { posts: string; followers: string; following: string };
  highlights: string[];
  posts: IgPost[];
}

const IG_NICHES: IgNichePreset[] = [
  {
    id: "salon",
    label: "Salon & Beauty",
    defaultName: "Velvet Glow Studio",
    category: "Beauty & Skincare",
    bio: "Bridal · Skin · Hair Transformations · Book via DM",
    stats: { posts: "214", followers: "18.4K", following: "182" },
    highlights: ["Bridal", "Reviews", "Prices", "Before/After"],
    posts: [
      { tag: "Offer", headline: "20% OFF First Glow Facial", kind: "post", style: "solid", caption: "Weekend slots filling fast. DM 'GLOW' to lock your appointment." },
      { tag: "Reel", headline: "Bridal Prep in 60s", sub: "Real client", kind: "reel", style: "dark", caption: "Watch this effortless glass-skin bridal transformation." },
      { tag: "Tip", headline: "3 SPF Myths You Should Stop", kind: "carousel", style: "soft", caption: "Swipe through before skipping sunscreen on cloudy days." },
      { tag: "Result", headline: "Before → After", sub: "Keratin care", kind: "post", style: "split", caption: "Zero frizz, lasting shine for 4+ months." },
      { tag: "Review", headline: "4.9★ Rated by 400+ Brides", kind: "post", style: "solid", caption: "Grateful for every bride who trusted our team." },
      { tag: "Reel", headline: "Inside Our Studio", kind: "reel", style: "soft", caption: "Hygiene-first, calm vibes, and certified skin experts." },
      { tag: "Guide", headline: "Pick the Right Facial", kind: "carousel", style: "dark", caption: "Dry, oily, or dull — save this quick skin guide." },
      { tag: "New", headline: "Festive Bridal Slots Open", kind: "post", style: "split", caption: "Early booking perks available for Nov–Feb weddings." },
      { tag: "FAQ", headline: "How Often for Facials?", kind: "post", style: "soft", caption: "Consistency beats expensive one-off treatments." },
    ],
  },
  {
    id: "real-estate",
    label: "Real Estate",
    defaultName: "Skyline Estates",
    category: "Real Estate",
    bio: "Luxury Homes · Verified Listings · Free Site Visits",
    stats: { posts: "168", followers: "24.6K", following: "96" },
    highlights: ["3 BHK", "Tours", "Sold", "Buy Guide"],
    posts: [
      { tag: "Listing", headline: "3 BHK · ₹1.85 Cr", sub: "Golf Course Ext", kind: "carousel", style: "dark", caption: "Corner unit with wide balcony and private lift lobby." },
      { tag: "Reel", headline: "60-Sec Home Tour", kind: "reel", style: "solid", caption: "Step inside Gurgaon's most requested skyline residence." },
      { tag: "Tip", headline: "5 Checks Before Booking", kind: "carousel", style: "soft", caption: "Always verify RERA, carpet area, and builder track record." },
      { tag: "Sold", headline: "Booked in 9 Days", kind: "post", style: "split", caption: "Strong buyer demand across verified gated communities." },
      { tag: "Guide", headline: "Rent vs Buy in 2026", kind: "carousel", style: "solid", caption: "Clear math without sales pressure. Save this post." },
      { tag: "Reel", headline: "Sunset View Balcony", kind: "reel", style: "dark", caption: "Would you wake up to this view every morning?" },
      { tag: "Review", headline: "Smooth Handover", sub: "Family client", kind: "post", style: "soft", caption: "From shortlisting to registry in 21 stress-free days." },
      { tag: "Launch", headline: "New Tower Pre-Launch", kind: "post", style: "dark", caption: "DM 'FLOORPLAN' for early-bird inventory details." },
      { tag: "FAQ", headline: "Home Loan Checklist", kind: "post", style: "split", caption: "Keep these 4 documents ready for fast approval." },
    ],
  },
  {
    id: "ecom",
    label: "Online Store",
    defaultName: "Kala Loom",
    category: "Fashion & Apparel",
    bio: "Handcrafted Everyday Wear · Pan-India Shipping",
    stats: { posts: "342", followers: "41.2K", following: "145" },
    highlights: ["New Drop", "Styling", "Reviews", "Sizing"],
    posts: [
      { tag: "Drop", headline: "New Festive Edit Live", kind: "carousel", style: "solid", caption: "Limited pieces woven in breathable mulmul cotton." },
      { tag: "Reel", headline: "3 Ways to Style It", kind: "reel", style: "dark", caption: "From office meetings to family dinners in one kurta." },
      { tag: "Offer", headline: "Flat 15% First Order", sub: "Code: FIRST15", kind: "post", style: "soft", caption: "Tap link in bio · COD & easy 7-day exchanges." },
      { tag: "Review", headline: "“Fabric Feels Unreal!”", kind: "post", style: "split", caption: "Thank you for 1,200+ five-star customer reviews." },
      { tag: "Craft", headline: "Made by Artisans", kind: "reel", style: "dark", caption: "Every print passes through 14 careful hand processes." },
      { tag: "Bestseller", headline: "Back in Stock", kind: "post", style: "solid", caption: "Our fastest-selling indigo set is finally restocked." },
      { tag: "Guide", headline: "Easy Care Tips", kind: "carousel", style: "soft", caption: "Keep your handloom colours rich for years." },
      { tag: "Reel", headline: "Order Packing ASMR", kind: "reel", style: "split", caption: "Wrapped plastic-free and shipped within 24 hours." },
      { tag: "Bundle", headline: "Pick Any 2 & Save", kind: "post", style: "dark", caption: "Perfect gifting combo for the upcoming season." },
    ],
  },
  {
    id: "cafe",
    label: "Cafe & Food",
    defaultName: "Roast & Crumb",
    category: "Cafe & Bakery",
    bio: "Small-Batch Coffee · Fresh Bakes Daily · 8 AM–11 PM",
    stats: { posts: "290", followers: "32.8K", following: "210" },
    highlights: ["Menu", "Combos", "Events", "Visit"],
    posts: [
      { tag: "Reel", headline: "Fresh Croissant Pull", kind: "reel", style: "dark", caption: "Out of the oven every morning at 8 AM sharp." },
      { tag: "Combo", headline: "Coffee + Bite · ₹349", kind: "post", style: "solid", caption: "Your weekday work-from-cafe ritual just got better." },
      { tag: "New", headline: "Iced Hazelnut Cold Brew", kind: "post", style: "soft", caption: "Slow-steeped for 18 hours. Try it chilled today." },
      { tag: "Weekend", headline: "Live Acoustic Evening", sub: "Sat · 7 PM", kind: "post", style: "split", caption: "Reserve your table directly from our bio link." },
      { tag: "Review", headline: "Best Brew in Town", kind: "post", style: "solid", caption: "Over 950 happy reviews on Google this year." },
      { tag: "Reel", headline: "Latte Art Behind Scenes", kind: "reel", style: "soft", caption: "Precision pour by our head barista." },
      { tag: "Gift", headline: "Custom Cake Orders", kind: "carousel", style: "dark", caption: "Order 24 hrs ahead for birthdays & celebrations." },
      { tag: "Menu", headline: "Sourdough Toasts", kind: "post", style: "split", caption: "Four new savoury favourites now on the brunch menu." },
      { tag: "Visit", headline: "Work-Friendly Seating", kind: "post", style: "soft", caption: "Fast Wi-Fi, plug points & sunlit corners." },
    ],
  },
  {
    id: "coach",
    label: "Coach / Fitness",
    defaultName: "PeakForm Studio",
    category: "Fitness & Coaching",
    bio: "Fat Loss · Strength · 1-on-1 Online Coaching",
    stats: { posts: "196", followers: "27.1K", following: "130" },
    highlights: ["Results", "Plans", "Diet", "Free Call"],
    posts: [
      { tag: "Result", headline: "-11 Kg in 14 Weeks", sub: "Real client", kind: "post", style: "dark", caption: "No crash diets. Built around busy 9–6 workdays." },
      { tag: "Reel", headline: "Fix Squat Form Fast", kind: "reel", style: "solid", caption: "Save this 3-step cue for your next leg day." },
      { tag: "Guide", headline: "High-Protein Indian Meals", kind: "carousel", style: "soft", caption: "Simple home-cooked options under 450 calories." },
      { tag: "Open", headline: "5 Coaching Spots Left", kind: "post", style: "solid", caption: "DM 'FIT' for our custom 12-week plan details." },
      { tag: "Tip", headline: "Steps Beat Cardio?", kind: "carousel", style: "split", caption: "Why 8,500 daily steps change fat loss forever." },
      { tag: "Reel", headline: "Client Check-In Day", kind: "reel", style: "dark", caption: "Accountability keeps results coming every week." },
      { tag: "Myth", headline: "Carbs Don't Make Fat", kind: "post", style: "soft", caption: "Calories, protein & consistency do the real work." },
      { tag: "Plan", headline: "Train Anywhere", kind: "post", style: "dark", caption: "Home or gym — plans built around your equipment." },
      { tag: "FAQ", headline: "When Will I See Change?", kind: "post", style: "split", caption: "Energy improves week 2. Visual change by week 6." },
    ],
  },
];

interface AdsPreset {
  id: string;
  label: string;
  business: string;
  domain: string;
  headline: string;
  description: string;
  cta: string;
  phone: string;
  location: string;
  sitelinks: string[];
}

const ADS_PRESETS: AdsPreset[] = [
  {
    id: "leads",
    label: "Local Service",
    business: "Apex Interior Studio",
    domain: "apexinteriors.in",
    headline: "Modular Kitchen & Home Interiors | Free 3D Design Quote",
    description:
      "End-to-end interiors delivered in 45 days with 10-year warranty. Transparent BOQ pricing & 300+ completed homes.",
    cta: "Get Free Quote",
    phone: "+91 98110 24580",
    location: "South Delhi & NCR",
    sitelinks: ["Modular Kitchens", "3D Design Tour", "Cost Calculator", "Past Homes"],
  },
  {
    id: "clinic",
    label: "Clinic / Doctor",
    business: "ClearSkin Derma Care",
    domain: "clearskindermacare.com",
    headline: "Dermatologist Skin & Laser Clinic | Book Same-Day Slot",
    description:
      "US-FDA approved acne, glow & hair treatments led by board-certified doctors. Rated 4.9★ by 1,100+ patients.",
    cta: "Book Appointment",
    phone: "+91 98712 88014",
    location: "Hauz Khas, Delhi",
    sitelinks: ["Acne Treatment", "Laser Care", "Doctor Profile", "Book Slot"],
  },
  {
    id: "ecom",
    label: "Online Orders",
    business: "BrewCraft Roasters",
    domain: "brewcraft.in",
    headline: "Freshly Roasted Arabica Coffee | Flat 20% Off 1st Box",
    description:
      "Single-origin beans roasted to order and shipped free in 24 hours. Loved by 15,000+ home brewers across India.",
    cta: "Order Now",
    phone: "+91 99104 61230",
    location: "Free Pan-India Shipping",
    sitelinks: ["Shop Bestsellers", "Starter Combo", "Subscription", "Reviews"],
  },
  {
    id: "b2b",
    label: "B2B / Agency",
    business: "MohanInsights SEO",
    domain: "mohaninsights.com",
    headline: "SEO & Google Ads That Bring Leads | Free Audit Call",
    description:
      "Rank higher on Google and turn high-intent searches into daily calls and enquiries. Clear monthly reporting.",
    cta: "Call Today",
    phone: "+91 81787 72310",
    location: "India · UK · UAE · USA",
    sitelinks: ["SEO Services", "Case Studies", "Free Audit", "Contact Us"],
  },
];

const AD_CTA_OPTIONS = ["Get Free Quote", "Book Appointment", "Order Now", "Call Today"];

function cleanDomainDisplay(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/, "");
}

function buildHandle(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 20);
  return cleaned || "yourbusiness";
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "YB";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export default function GrowthPreviewLab({ onNavigate }: GrowthPreviewLabProps) {
  const [activeTab, setActiveTab] = useState<LabTab>("serp");

  // 1. Google SERP Preview state
  const [serpPresetId, setSerpPresetId] = useState<string>(SERP_PRESETS[0].id);
  const [serpTitle, setSerpTitle] = useState<string>(SERP_PRESETS[0].title);
  const [serpUrl, setSerpUrl] = useState<string>(SERP_PRESETS[0].url);
  const [serpDesc, setSerpDesc] = useState<string>(SERP_PRESETS[0].description);
  const [serpDevice, setSerpDevice] = useState<DeviceMode>("desktop");

  // 2. Instagram Feed Simulator state
  const [igNicheId, setIgNicheId] = useState<string>(IG_NICHES[0].id);
  const [igName, setIgName] = useState<string>(IG_NICHES[0].defaultName);
  const [igPaletteId, setIgPaletteId] = useState<string>(BRAND_PALETTES[0].id);
  const [selectedPostIdx, setSelectedPostIdx] = useState<number>(0);

  // 3. Google Ads Preview state
  const [adPresetId, setAdPresetId] = useState<string>(ADS_PRESETS[0].id);
  const [adBusiness, setAdBusiness] = useState<string>(ADS_PRESETS[0].business);
  const [adDomain, setAdDomain] = useState<string>(ADS_PRESETS[0].domain);
  const [adHeadline, setAdHeadline] = useState<string>(ADS_PRESETS[0].headline);
  const [adCta, setAdCta] = useState<string>(ADS_PRESETS[0].cta);
  const [adDevice, setAdDevice] = useState<DeviceMode>("desktop");

  const activeSerpPreset = useMemo(
    () => SERP_PRESETS.find((p) => p.id === serpPresetId) ?? SERP_PRESETS[0],
    [serpPresetId]
  );

  const activeIgNiche = useMemo(
    () => IG_NICHES.find((n) => n.id === igNicheId) ?? IG_NICHES[0],
    [igNicheId]
  );

  const activePalette = useMemo(
    () => BRAND_PALETTES.find((p) => p.id === igPaletteId) ?? BRAND_PALETTES[0],
    [igPaletteId]
  );

  const activeAdPreset = useMemo(
    () => ADS_PRESETS.find((p) => p.id === adPresetId) ?? ADS_PRESETS[0],
    [adPresetId]
  );

  const displaySerpUrl = cleanDomainDisplay(serpUrl) || "yourbusiness.com";
  const serpHost = displaySerpUrl.split("/")[0] || "yourbusiness.com";
  const serpPathParts = displaySerpUrl
    .split("/")
    .slice(1)
    .filter(Boolean)
    .join(" › ");

  const displayAdDomain = cleanDomainDisplay(adDomain) || "yourbusiness.com";
  const displayAdHost = displayAdDomain.split("/")[0] || "yourbusiness.com";

  const selectedIgPost = activeIgNiche.posts[selectedPostIdx] ?? activeIgNiche.posts[0];

  const handleSelectSerpPreset = (preset: SerpPreset) => {
    setSerpPresetId(preset.id);
    setSerpTitle(preset.title);
    setSerpUrl(preset.url);
    setSerpDesc(preset.description);
  };

  const handleSelectIgNiche = (niche: IgNichePreset) => {
    setIgNicheId(niche.id);
    setIgName(niche.defaultName);
    setSelectedPostIdx(0);
  };

  const handleSelectAdPreset = (preset: AdsPreset) => {
    setAdPresetId(preset.id);
    setAdBusiness(preset.business);
    setAdDomain(preset.domain);
    setAdHeadline(preset.headline);
    setAdCta(preset.cta);
  };

  const tabs: Array<{ id: LabTab; num: string; label: string; shortNote: string }> = [
    { id: "serp", num: "01", label: "Google Ranking", shortNote: "SERP Preview" },
    { id: "instagram", num: "02", label: "Instagram Feed", shortNote: "9-Post Studio" },
    { id: "ads", num: "03", label: "Google Ads", shortNote: "Desktop & Mobile" },
  ];

  return (
    <section
      id="growth-preview-lab"
      className="relative bg-white text-[#040A1C] py-16 sm:py-22 border-b-[1.5px] border-[#040A1C] overflow-hidden"
    >
      {/* Subtle architectural drafting grid matching the site identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(4,10,28,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,10,28,0.045) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Clean Editorial Header + 3 Sorted Studio Tabs */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block w-2 h-3.5 bg-[#0B28F5] -skew-x-[16deg]"
              />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#040A1C]">
                Interactive Preview
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-[#040A1C]/30" />
            </div>
            <h2 className="font-editorial font-bold uppercase text-4xl sm:text-5xl leading-[0.95] text-[#040A1C]">
              Explore. Experiment. Grow.
            </h2>
            <p className="text-[15px] text-[#32394A] leading-relaxed">
              Pick Your Business Type and See How Your Brand Looks on Google &amp; Instagram in Seconds.
            </p>
          </div>

          {/* 3 Single-Line Tab Switchers */}
          <div
            role="tablist"
            aria-label="Choose a growth preview studio"
            className="grid grid-cols-3 sm:inline-flex border-[1.5px] border-[#040A1C] bg-[#F7F5F0] p-1 gap-1 shadow-[4px_4px_0_rgba(4,10,28,0.08)]"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 sm:px-5 py-2.5 text-left sm:text-center transition-colors cursor-pointer whitespace-nowrap shrink-0 flex flex-col sm:flex-row sm:items-center sm:gap-2 ${
                    isActive
                      ? "bg-[#0B28F5] text-white"
                      : "bg-transparent text-[#040A1C] hover:bg-white"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-bold tabular-nums ${
                      isActive ? "text-white/80" : "text-[#0B28F5]"
                    }`}
                  >
                    {tab.num}
                  </span>
                  <span className="font-sans font-semibold text-xs sm:text-[13px] whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Main Studio Workspace — Single Clean Elevation */}
        <div className="border-[1.5px] border-[#040A1C] bg-[#F7F5F0] shadow-[7px_7px_0_#0B28F5]">
          <AnimatePresence mode="wait">
            {/* TAB 1: GOOGLE SERP PREVIEW */}
            {activeTab === "serp" && (
              <motion.div
                key="serp"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Controls Column */}
                <div className="lg:col-span-5 p-5 sm:p-8 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#040A1C] space-y-5 bg-[#F7F5F0]">
                  <div className="space-y-1">
                    <h3 className="font-sans font-extrabold text-lg text-[#040A1C]">
                      Google Search Preview
                    </h3>
                    <p className="text-xs text-[#545D72]">
                      Tap a sample or type your own business details.
                    </p>
                  </div>

                  {/* 1-Click Presets */}
                  <div className="space-y-2">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#545D72]">
                      Step 1 · Quick Preset
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SERP_PRESETS.map((preset) => {
                        const active = preset.id === serpPresetId;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleSelectSerpPreset(preset)}
                            className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? "bg-[#040A1C] text-white border-[#040A1C]"
                                : "bg-white text-[#040A1C] border-[#CFCAC0] hover:border-[#0B28F5]"
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Minimal 3 Inputs */}
                  <div className="space-y-3.5 pt-1">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor="lab-serp-title" className="font-semibold text-[#040A1C]">
                          Page Title
                        </label>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            serpTitle.length > 60 ? "text-[#B84A27]" : "text-[#5D6475]"
                          }`}
                        >
                          {serpTitle.length}/60
                        </span>
                      </div>
                      <input
                        id="lab-serp-title"
                        type="text"
                        value={serpTitle}
                        maxLength={90}
                        onChange={(e) => setSerpTitle(e.target.value)}
                        placeholder="Your Business Name — Main Service"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#CFCAC0] text-sm text-[#040A1C] focus:border-[#0B28F5] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="lab-serp-url" className="block text-xs font-semibold text-[#040A1C]">
                        Website URL
                      </label>
                      <input
                        id="lab-serp-url"
                        type="text"
                        value={serpUrl}
                        maxLength={80}
                        onChange={(e) => setSerpUrl(e.target.value)}
                        placeholder="yourbusiness.com/services"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#CFCAC0] text-sm font-mono text-[#040A1C] focus:border-[#0B28F5] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor="lab-serp-desc" className="font-semibold text-[#040A1C]">
                          Short Description
                        </label>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            serpDesc.length > 160 ? "text-[#B84A27]" : "text-[#5D6475]"
                          }`}
                        >
                          {serpDesc.length}/160
                        </span>
                      </div>
                      <textarea
                        id="lab-serp-desc"
                        rows={3}
                        value={serpDesc}
                        maxLength={210}
                        onChange={(e) => setSerpDesc(e.target.value)}
                        placeholder="One crisp line telling customers why to click you."
                        className="w-full px-3.5 py-2.5 bg-white border border-[#CFCAC0] text-sm text-[#040A1C] focus:border-[#0B28F5] focus:outline-none resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Live Google SERP Stage */}
                <div className="lg:col-span-7 p-5 sm:p-8 bg-white flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    {/* Top Row: Live Label + Device Toggle */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-medium text-[#545D72]">
                        Live Google Result Preview
                        <span aria-hidden="true" className="mx-2 text-[#CFCAC0]">·</span>
                        <span className="capitalize">{serpDevice}</span>
                      </p>

                      <div className="inline-flex border border-[#CFCAC0] bg-[#F7F5F0] p-0.5">
                        <button
                          type="button"
                          onClick={() => setSerpDevice("desktop")}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                            serpDevice === "desktop"
                              ? "bg-[#040A1C] text-white"
                              : "text-[#32394A] hover:text-[#040A1C]"
                          }`}
                        >
                          <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                          Desktop
                        </button>
                        <button
                          type="button"
                          onClick={() => setSerpDevice("mobile")}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                            serpDevice === "mobile"
                              ? "bg-[#040A1C] text-white"
                              : "text-[#32394A] hover:text-[#040A1C]"
                          }`}
                        >
                          <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                          Mobile
                        </button>
                      </div>
                    </div>

                    {/* Google Frame */}
                    <div
                      className={`mx-auto transition-all duration-200 ${
                        serpDevice === "mobile"
                          ? "max-w-[360px] border border-[#DCE0E5] rounded-2xl p-4 shadow-[0_14px_34px_-22px_rgba(4,10,28,0.22)]"
                          : "w-full border border-[#DCE0E5] rounded-xl p-5 sm:p-6"
                      } bg-white space-y-5`}
                    >
                      {/* Fake Google Search Bar */}
                      <div className="flex items-center gap-3 pb-4 border-b border-[#EBEEF2]">
                        <span className="font-sans font-extrabold text-lg tracking-tight select-none shrink-0">
                          <span className="text-[#4285F4]">G</span>
                          <span className="text-[#EA4335]">o</span>
                          <span className="text-[#FBBC05]">o</span>
                          <span className="text-[#4285F4]">g</span>
                          <span className="text-[#34A853]">l</span>
                          <span className="text-[#EA4335]">e</span>
                        </span>
                        <div className="flex-1 flex items-center justify-between gap-2 rounded-full border border-[#DFE1E5] bg-[#F8F9FA] px-3.5 py-2 text-xs text-[#202124] min-w-0">
                          <span className="truncate">
                            best {activeSerpPreset.label.toLowerCase()} near me
                          </span>
                          <Search className="w-3.5 h-3.5 text-[#4285F4] shrink-0" aria-hidden="true" />
                        </div>
                      </div>

                      {/* Actual Result Snippet */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-[#F1F3F4] border border-[#E0E3E7] flex items-center justify-center shrink-0">
                            <Globe className="w-3.5 h-3.5 text-[#0B28F5]" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 leading-tight">
                            <p className="text-[13px] font-medium text-[#202124] truncate">
                              {serpHost}
                            </p>
                            <p className="text-[11px] text-[#4D5156] truncate">
                              https://{serpHost}
                              {serpPathParts ? ` › ${serpPathParts}` : ""}
                            </p>
                          </div>
                        </div>

                        <p
                          className={`font-sans font-normal text-[#1A0DAB] leading-[1.3] pt-0.5 hover:underline cursor-default ${
                            serpDevice === "mobile" ? "text-[18px]" : "text-[20px]"
                          }`}
                        >
                          {(serpTitle.trim() || "Your Business Title — Top Result on Google").slice(0, 72)}
                          {serpTitle.trim().length > 72 ? "…" : ""}
                        </p>

                        <p className="text-[13.5px] leading-[1.58] text-[#4D5156]">
                          {(serpDesc.trim() ||
                            "Add a crisp one-line summary that convinces searchers to click your website first.").slice(
                            0,
                            165
                          )}
                          {serpDesc.trim().length > 165 ? "…" : ""}
                        </p>

                        {/* Sitelinks row */}
                        <div
                          className={`pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-[#1A0DAB] ${
                            serpDevice === "mobile" ? "border-t border-[#F1F3F4] mt-2" : ""
                          }`}
                        >
                          {activeSerpPreset.sitelinks.map((link) => (
                            <span key={link} className="hover:underline cursor-default">
                              {link}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Subtle muted competitor bars underneath for context */}
                      <div className="pt-3 border-t border-[#F1F3F4] space-y-2 opacity-45" aria-hidden="true">
                        <div className="h-2.5 w-32 rounded bg-[#E0E3E7]" />
                        <div className="h-3.5 w-3/4 rounded bg-[#C8D0F0]" />
                        <div className="h-2.5 w-full rounded bg-[#EBEEF2]" />
                      </div>
                    </div>
                  </div>

                  {/* Direct Conversion Strip */}
                  <div className="pt-4 border-t border-[#E6E2D9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="font-sans font-bold text-sm text-[#040A1C]">
                      Want Your Business Showing Up Like #1?
                    </p>
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("/contact");
                      }}
                      className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0B28F5] hover:bg-[#040A1C] text-white text-xs sm:text-sm font-sans font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Get This Ranking
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: INSTAGRAM FEED SIMULATOR */}
            {activeTab === "instagram" && (
              <motion.div
                key="instagram"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Controls Column */}
                <div className="lg:col-span-5 p-5 sm:p-8 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#040A1C] space-y-6 bg-[#F7F5F0]">
                  <div className="space-y-1">
                    <h3 className="font-sans font-extrabold text-lg text-[#040A1C]">
                      Instagram Feed Simulator
                    </h3>
                    <p className="text-xs text-[#545D72]">
                      See a complete 9-post brand grid built around your business.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="lab-ig-name" className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#545D72]">
                      Step 1 · Business Name
                    </label>
                    <input
                      id="lab-ig-name"
                      type="text"
                      value={igName}
                      maxLength={32}
                      onChange={(e) => setIgName(e.target.value)}
                      placeholder="Your Brand Name"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#CFCAC0] text-sm font-semibold text-[#040A1C] focus:border-[#0B28F5] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#545D72]">
                      Step 2 · Pick Niche
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {IG_NICHES.map((niche) => {
                        const active = niche.id === igNicheId;
                        return (
                          <button
                            key={niche.id}
                            type="button"
                            onClick={() => handleSelectIgNiche(niche)}
                            className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? "bg-[#040A1C] text-white border-[#040A1C]"
                                : "bg-white text-[#040A1C] border-[#CFCAC0] hover:border-[#0B28F5]"
                            }`}
                          >
                            {niche.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#545D72]">
                      Step 3 · Brand Colour
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {BRAND_PALETTES.map((pal) => {
                        const active = pal.id === igPaletteId;
                        return (
                          <button
                            key={pal.id}
                            type="button"
                            onClick={() => setIgPaletteId(pal.id)}
                            className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                              active
                                ? "border-[#040A1C] bg-white shadow-[2px_2px_0_#040A1C]"
                                : "border-[#CFCAC0] bg-white/70 hover:border-[#040A1C]"
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15"
                              style={{ backgroundColor: pal.primary }}
                              aria-hidden="true"
                            />
                            {pal.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Post Caption Preview */}
                  <div className="pt-4 border-t border-[#D5D0C6] space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#545D72]">
                      Selected Post Preview
                      <span aria-hidden="true" className="mx-1.5 text-[#CFCAC0]">·</span>
                      {selectedIgPost.tag}
                    </p>
                    <p className="text-sm text-[#040A1C] font-medium leading-relaxed">
                      <span className="font-bold mr-1.5">@{buildHandle(igName)}</span>
                      {selectedIgPost.caption}
                    </p>
                  </div>
                </div>

                {/* Live 9-Post Instagram Phone Frame */}
                <div className="lg:col-span-7 p-5 sm:p-8 bg-white flex flex-col justify-between gap-6">
                  <div className="w-full max-w-[400px] mx-auto border border-[#DBDBDB] rounded-[22px] bg-white overflow-hidden shadow-[0_18px_40px_-24px_rgba(4,10,28,0.28)]">
                    {/* Profile Top Header */}
                    <div className="px-4 py-3 border-b border-[#EFEFEF] flex items-center justify-between">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="font-sans font-bold text-sm text-[#0E1320] truncate">
                          @{buildHandle(igName)}
                        </span>
                        <span
                          className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                          style={{ backgroundColor: "#0095F6" }}
                          aria-label="Verified preview"
                        >
                          <Check className="w-2.5 h-2.5 text-white stroke-[3]" aria-hidden="true" />
                        </span>
                      </div>
                      <span className="text-[11px] text-[#737373] shrink-0">Instagram</span>
                    </div>

                    {/* Profile Info */}
                    <div className="px-4 pt-3.5 pb-3 space-y-3">
                      <div className="flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-full flex items-center justify-center shrink-0 text-white font-editorial font-bold text-xl tracking-wide border-2 border-white ring-2"
                          style={{
                            backgroundColor: activePalette.primary,
                            boxShadow: `0 0 0 2px ${activePalette.accent}`,
                          }}
                        >
                          {getInitials(igName || activeIgNiche.defaultName)}
                        </div>
                        <div className="flex-1 grid grid-cols-3 text-center tabular-nums">
                          <div>
                            <p className="font-sans font-bold text-sm text-[#0E1320]">
                              {activeIgNiche.stats.posts}
                            </p>
                            <p className="text-[11px] text-[#737373]">posts</p>
                          </div>
                          <div>
                            <p className="font-sans font-bold text-sm text-[#0E1320]">
                              {activeIgNiche.stats.followers}
                            </p>
                            <p className="text-[11px] text-[#737373]">followers</p>
                          </div>
                          <div>
                            <p className="font-sans font-bold text-sm text-[#0E1320]">
                              {activeIgNiche.stats.following}
                            </p>
                            <p className="text-[11px] text-[#737373]">following</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-0.5 text-xs">
                        <p className="font-bold text-[#0E1320] truncate">
                          {igName.trim() || activeIgNiche.defaultName}
                        </p>
                        <p className="text-[#737373]">{activeIgNiche.category}</p>
                        <p className="text-[#262626] leading-snug">{activeIgNiche.bio}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onNavigate("/contact")}
                          className="py-1.5 text-xs font-semibold text-white rounded-md cursor-pointer transition-opacity hover:opacity-90"
                          style={{ backgroundColor: activePalette.primary }}
                        >
                          Follow
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate("/contact")}
                          className="py-1.5 text-xs font-semibold text-[#0E1320] bg-[#EFEFEF] hover:bg-[#E2E2E2] rounded-md cursor-pointer transition-colors"
                        >
                          Message
                        </button>
                      </div>

                      {/* Highlights */}
                      <div className="flex items-center justify-between pt-1">
                        {activeIgNiche.highlights.map((hl) => (
                          <div key={hl} className="flex flex-col items-center gap-1 min-w-0">
                            <span
                              className="w-11 h-11 rounded-full border border-[#DBDBDB] flex items-center justify-center text-[10px] font-bold"
                              style={{
                                backgroundColor: activePalette.soft,
                                color: activePalette.primary,
                              }}
                            >
                              {hl.slice(0, 2).toUpperCase()}
                            </span>
                            <span className="text-[10px] text-[#262626] truncate max-w-[60px]">
                              {hl}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Grid Switch Divider */}
                    <div className="border-t border-[#EFEFEF] py-2 flex items-center justify-center gap-10 text-[#0E1320]">
                      <Grid3X3 className="w-4 h-4" aria-hidden="true" />
                      <Film className="w-4 h-4 text-[#A8A8A8]" aria-hidden="true" />
                      <Bookmark className="w-4 h-4 text-[#A8A8A8]" aria-hidden="true" />
                    </div>

                    {/* 3×3 (9-Post) Branded Feed Grid */}
                    <div className="grid grid-cols-3 gap-[2px] bg-white">
                      {activeIgNiche.posts.map((post, idx) => {
                        const isSelected = idx === selectedPostIdx;
                        const bg =
                          post.style === "solid"
                            ? activePalette.primary
                            : post.style === "dark"
                            ? activePalette.ink
                            : post.style === "soft"
                            ? activePalette.soft
                            : "#FFFFFF";
                        const textColor =
                          post.style === "solid" || post.style === "dark"
                            ? "#FFFFFF"
                            : activePalette.ink;
                        const tagColor =
                          post.style === "solid"
                            ? "rgba(255,255,255,0.8)"
                            : post.style === "dark"
                            ? activePalette.accent
                            : activePalette.primary;

                        return (
                          <button
                            key={`${activeIgNiche.id}-${idx}`}
                            type="button"
                            onClick={() => setSelectedPostIdx(idx)}
                            style={{
                              backgroundColor: bg,
                              color: textColor,
                              backgroundImage:
                                post.style === "split"
                                  ? `linear-gradient(135deg, ${activePalette.soft} 50%, ${activePalette.primary}18 50%)`
                                  : undefined,
                            }}
                            className={`relative aspect-square p-2.5 flex flex-col justify-between text-left cursor-pointer transition-transform ${
                              isSelected ? "ring-2 ring-inset ring-[#0B28F5] z-10" : "hover:opacity-90"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className="font-mono text-[8.5px] font-bold uppercase tracking-[0.08em] truncate"
                                style={{ color: tagColor }}
                              >
                                {post.tag}
                              </span>
                              {post.kind === "reel" && (
                                <Film className="w-3 h-3 opacity-80 shrink-0" aria-hidden="true" />
                              )}
                              {post.kind === "carousel" && (
                                <Layers className="w-3 h-3 opacity-80 shrink-0" aria-hidden="true" />
                              )}
                            </div>

                            <div className="space-y-0.5">
                              <p className="font-editorial font-bold uppercase text-[13px] sm:text-[14px] leading-[1.02] line-clamp-3">
                                {post.headline}
                              </p>
                              {post.sub && (
                                <p className="text-[8.5px] opacity-75 truncate">{post.sub}</p>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Direct Conversion Strip */}
                  <div className="pt-4 border-t border-[#E6E2D9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="font-sans font-bold text-sm text-[#040A1C]">
                      Want Your Instagram Looking Like This?
                    </p>
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("/contact");
                      }}
                      className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0B28F5] hover:bg-[#040A1C] text-white text-xs sm:text-sm font-sans font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Build My Social Feed
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: GOOGLE ADS PREVIEW */}
            {activeTab === "ads" && (
              <motion.div
                key="ads"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Controls Column */}
                <div className="lg:col-span-5 p-5 sm:p-8 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[#040A1C] space-y-5 bg-[#F7F5F0]">
                  <div className="space-y-1">
                    <h3 className="font-sans font-extrabold text-lg text-[#040A1C]">
                      Google Ads Preview
                    </h3>
                    <p className="text-xs text-[#545D72]">
                      Preview how your sponsored ad wins calls &amp; orders.
                    </p>
                  </div>

                  {/* 1-Click Goal Preset */}
                  <div className="space-y-2">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#545D72]">
                      Step 1 · Choose Goal
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {ADS_PRESETS.map((preset) => {
                        const active = preset.id === adPresetId;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleSelectAdPreset(preset)}
                            className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? "bg-[#040A1C] text-white border-[#040A1C]"
                                : "bg-white text-[#040A1C] border-[#CFCAC0] hover:border-[#0B28F5]"
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3.5 pt-1">
                    <div className="space-y-1">
                      <label htmlFor="lab-ad-business" className="block text-xs font-semibold text-[#040A1C]">
                        Business Name
                      </label>
                      <input
                        id="lab-ad-business"
                        type="text"
                        value={adBusiness}
                        maxLength={40}
                        onChange={(e) => setAdBusiness(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#CFCAC0] text-sm text-[#040A1C] focus:border-[#0B28F5] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="lab-ad-domain" className="block text-xs font-semibold text-[#040A1C]">
                        Website Domain
                      </label>
                      <input
                        id="lab-ad-domain"
                        type="text"
                        value={adDomain}
                        maxLength={60}
                        onChange={(e) => setAdDomain(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#CFCAC0] text-sm font-mono text-[#040A1C] focus:border-[#0B28F5] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="lab-ad-headline" className="block text-xs font-semibold text-[#040A1C]">
                        Offer Headline
                      </label>
                      <input
                        id="lab-ad-headline"
                        type="text"
                        value={adHeadline}
                        maxLength={80}
                        onChange={(e) => setAdHeadline(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#CFCAC0] text-sm text-[#040A1C] focus:border-[#0B28F5] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#040A1C]">Action Button</p>
                      <div className="flex flex-wrap gap-2">
                        {AD_CTA_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setAdCta(opt)}
                            className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer whitespace-nowrap transition-colors ${
                              adCta === opt
                                ? "bg-[#0B28F5] text-white border-[#0B28F5]"
                                : "bg-white text-[#32394A] border-[#CFCAC0] hover:border-[#040A1C]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Sponsored Ad Preview Stage */}
                <div className="lg:col-span-7 p-5 sm:p-8 bg-white flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-medium text-[#545D72]">
                        Live Sponsored Search Ad
                        <span aria-hidden="true" className="mx-2 text-[#CFCAC0]">·</span>
                        <span className="capitalize">{adDevice}</span>
                      </p>

                      <div className="inline-flex border border-[#CFCAC0] bg-[#F7F5F0] p-0.5">
                        <button
                          type="button"
                          onClick={() => setAdDevice("desktop")}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                            adDevice === "desktop"
                              ? "bg-[#040A1C] text-white"
                              : "text-[#32394A] hover:text-[#040A1C]"
                          }`}
                        >
                          <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                          Desktop
                        </button>
                        <button
                          type="button"
                          onClick={() => setAdDevice("mobile")}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                            adDevice === "mobile"
                              ? "bg-[#040A1C] text-white"
                              : "text-[#32394A] hover:text-[#040A1C]"
                          }`}
                        >
                          <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                          Mobile
                        </button>
                      </div>
                    </div>

                    {/* Sponsored Ad Frame */}
                    <div
                      className={`mx-auto transition-all duration-200 ${
                        adDevice === "mobile"
                          ? "max-w-[360px] border border-[#DCE0E5] rounded-2xl p-4 shadow-[0_14px_34px_-22px_rgba(4,10,28,0.22)]"
                          : "w-full border border-[#DCE0E5] rounded-xl p-5 sm:p-6"
                      } bg-white space-y-4`}
                    >
                      <div className="space-y-2">
                        <p className="text-[12px] font-bold text-[#202124]">Sponsored</p>

                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-[#0B28F5] text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                            {getInitials(adBusiness)}
                          </div>
                          <div className="min-w-0 leading-tight">
                            <p className="text-[13px] font-medium text-[#202124] truncate">
                              {adBusiness.trim() || "Your Business"}
                            </p>
                            <p className="text-[11px] text-[#4D5156] truncate">
                              https://{displayAdHost}
                            </p>
                          </div>
                        </div>

                        <p
                          className={`font-sans text-[#1A0DAB] leading-[1.3] pt-0.5 hover:underline cursor-default ${
                            adDevice === "mobile" ? "text-[18px]" : "text-[20px]"
                          }`}
                        >
                          {adHeadline.trim() || activeAdPreset.headline}
                        </p>

                        <p className="text-[13.5px] leading-[1.55] text-[#4D5156]">
                          {activeAdPreset.description}
                        </p>

                        {/* Rating + Location Line */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4D5156] pt-0.5">
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Star className="w-3.5 h-3.5 text-[#F4B400] fill-[#F4B400]" aria-hidden="true" />
                            4.9 rating
                          </span>
                          <span aria-hidden="true" className="text-[#DADCE0]">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#5F6368]" aria-hidden="true" />
                            {activeAdPreset.location}
                          </span>
                        </div>
                      </div>

                      {/* Sitelinks */}
                      <div
                        className={`grid gap-2 pt-3 border-t border-[#F1F3F4] ${
                          adDevice === "mobile" ? "grid-cols-2" : "grid-cols-4"
                        }`}
                      >
                        {activeAdPreset.sitelinks.map((link) => (
                          <span
                            key={link}
                            className="text-xs font-medium text-[#1A0DAB] hover:underline cursor-default truncate"
                          >
                            {link}
                          </span>
                        ))}
                      </div>

                      {/* Direct Call & Action Extensions */}
                      <div className="pt-3 border-t border-[#F1F3F4] flex flex-wrap items-center justify-between gap-2.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A0DAB] tabular-nums">
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          Call {activeAdPreset.phone}
                        </span>
                        <span className="px-3.5 py-1.5 text-xs font-semibold bg-[#E8F0FE] text-[#1A73E8] rounded-md">
                          {adCta}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Direct Conversion Strip */}
                  <div className="pt-4 border-t border-[#E6E2D9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="font-sans font-bold text-sm text-[#040A1C]">
                      Ready to Bring Daily Leads &amp; Orders via Google Ads?
                    </p>
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("/contact");
                      }}
                      className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0B28F5] hover:bg-[#040A1C] text-white text-xs sm:text-sm font-sans font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Run My Google Ad
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
