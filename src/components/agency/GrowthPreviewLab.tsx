import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Film,
  Globe,
  Layers,
  MapPin,
  Monitor,
  Phone,
  RefreshCw,
  Search,
  Smartphone,
  Star,
  X,
} from "lucide-react";
import { Reveal } from "./AgencyUI";
import { getIgPhotosForCategory } from "./igPhotoMap";

function GoogleGLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function InstagramLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="igTabLogoGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="30%" stopColor="#FA7E1E" />
          <stop offset="60%" stopColor="#D62976" />
          <stop offset="85%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#igTabLogoGrad)" />
      <rect
        x="5.5"
        y="5.5"
        width="13"
        height="13"
        rx="3.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="3.1" fill="none" stroke="#FFFFFF" strokeWidth="1.75" />
      <circle cx="16.1" cy="7.9" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}

function GoogleAdsLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#FBBC04"
        d="M3.2 17.6L9.4 4.1c.7-1.5 2.5-2.2 4-1.5 1.5.7 2.2 2.5 1.5 4L8.7 20.1c-.7 1.5-2.5 2.2-4 1.5-1.5-.7-2.2-2.5-1.5-4z"
      />
      <path
        fill="#4285F4"
        d="M20.8 17.6L14.6 4.1c-.7-1.5-2.5-2.2-4-1.5-1.5.7-2.2 2.5-1.5 4l6.2 13.5c.7 1.5 2.5 2.2 4 1.5 1.5-.7 2.2-2.5 1.5-4z"
      />
      <circle cx="6" cy="18.9" r="3" fill="#34A853" />
    </svg>
  );
}

type LabTab = "serp" | "instagram" | "ads";

interface GrowthPreviewLabProps {
  onNavigate: (href: string) => void;
}

interface BusinessCategory {
  id: string;
  name: string;
  defaultDomain: string;
  defaultCity: string;
  searchQuery: string;
  tagline: string;
  titles: string[];
  descriptions: string[];
  adHeadlines: string[];
  adDescriptions: string[];
  sitelinks: string[];
  cta: string;
  igPosts: Array<{ tag: string; headline: string; kind: "post" | "reel" | "carousel" }>;
}

const BUSINESS_CATEGORIES: BusinessCategory[] = [
  {
    id: "cafe",
    name: "Cafe & Coffee",
    defaultDomain: "roastandcrumb.in",
    defaultCity: "Delhi NCR",
    searchQuery: "best specialty cafe near me",
    tagline: "Small-Batch Coffee · Fresh Bakes Daily",
    titles: [
      "{brand} — Artisan Coffee & Fresh Bakes in {city}",
      "{brand} | Best Work-Friendly Cafe & Brunch Menu",
      "Visit {brand} — Freshly Brewed Coffee & Desserts",
    ],
    descriptions: [
      "Sip small-batch espresso, cold brews & warm croissants baked fresh every morning at {brand}. Free Wi-Fi, cosy seating & quick takeaway.",
      "Rated 4.9★ by local coffee lovers. Explore handcrafted coffees, sourdough toasts & custom cakes at {brand}. Reserve your table online.",
      "Your daily coffee spot in {city}. Quality beans, comforting food & weekend acoustic evenings at {brand}. Order or walk in today.",
    ],
    adHeadlines: [
      "{brand} | Artisan Coffee & Bakery · Open Daily",
      "Fresh Coffee & Bakes at {brand} | Reserve Table",
      "{brand} Cafe {city} | Flat 15% Off First Visit",
    ],
    adDescriptions: [
      "Hand-poured coffee, flaky croissants & sunlit seating. Rated 4.9★ — drop in or order ahead now.",
      "Weekend brunch combos, cold brew & custom celebration cakes. Walk in or book your table in seconds.",
      "Work-friendly cafe with fast Wi-Fi & freshly roasted beans. Visit {brand} today.",
    ],
    sitelinks: ["Full Menu", "Combos", "Reserve Table", "Reviews"],
    cta: "Reserve Table",
    igPosts: [
      { tag: "Reel", headline: "Fresh Croissant Pull", kind: "reel" },
      { tag: "Combo", headline: "Coffee + Bite ₹349", kind: "post" },
      { tag: "New", headline: "Hazelnut Cold Brew", kind: "post" },
      { tag: "Event", headline: "Live Music Sat 7 PM", kind: "post" },
      { tag: "Review", headline: "4.9★ Rated Local Fav", kind: "post" },
      { tag: "Reel", headline: "Latte Art Pour", kind: "reel" },
      { tag: "Menu", headline: "Sourdough Brunches", kind: "carousel" },
      { tag: "Cakes", headline: "Custom Cake Orders", kind: "post" },
      { tag: "Visit", headline: "Fast Wi-Fi & Seating", kind: "post" },
    ],
  },
  {
    id: "car-detailing",
    name: "Car Detailing",
    defaultDomain: "glossworkauto.in",
    defaultCity: "Noida",
    searchQuery: "ceramic coating car detailing near me",
    tagline: "PPF · Ceramic Coating · Interior Spa",
    titles: [
      "{brand} — Ceramic Coating & Car Detailing in {city}",
      "{brand} | Paint Protection Film (PPF) Specialists",
      "Best Car Spa & Polishing — {brand} {city}",
    ],
    descriptions: [
      "Restore showroom gloss with 9H ceramic coating, self-healing PPF & deep interior detailing at {brand}. Warranty-backed work & doorstep pickup.",
      "Trusted by luxury car owners across {city}. Book certified detailing, scratch removal & glass coating at {brand}. Get a free quote today.",
      "Keep your car spotless year-round. Dust-free studio, genuine German coatings & transparent packages at {brand}.",
    ],
    adHeadlines: [
      "{brand} | Ceramic Coating & PPF · 5-Yr Warranty",
      "Premium Car Detailing {city} | Free Inspection",
      "{brand} Auto Spa | Flat 20% Off Interior Clean",
    ],
    adDescriptions: [
      "Self-healing PPF & 9H ceramic coating in a dust-free bay. Transparent rates & pickup service.",
      "Showroom shine restored in 24 hrs. Book certified detailing at {brand} with instant quote.",
      "Trusted by 1,200+ car owners. Call today for package pricing and available slots.",
    ],
    sitelinks: ["PPF Packages", "Ceramic Coat", "Before/After", "Book Slot"],
    cta: "Get Free Quote",
    igPosts: [
      { tag: "Reel", headline: "Mirror Finish Reveal", kind: "reel" },
      { tag: "Offer", headline: "20% Off Ceramic", kind: "post" },
      { tag: "PPF", headline: "Stone-Chip Proof", kind: "carousel" },
      { tag: "Result", headline: "Before → After", kind: "post" },
      { tag: "Review", headline: "1,200+ Happy Cars", kind: "post" },
      { tag: "Reel", headline: "Foam Wash ASMR", kind: "reel" },
      { tag: "Guide", headline: "PPF vs Ceramic?", kind: "carousel" },
      { tag: "Interior", headline: "Deep Steam Care", kind: "post" },
      { tag: "Book", headline: "Doorstep Pickup", kind: "post" },
    ],
  },
  {
    id: "catering",
    name: "Catering & Events",
    defaultDomain: "saffrontables.in",
    defaultCity: "Delhi",
    searchQuery: "wedding corporate catering services",
    tagline: "Weddings · Corporate · Private Events",
    titles: [
      "{brand} — Wedding & Corporate Catering in {city}",
      "{brand} | Gourmet Live Counters & Event Planning",
      "Trusted Catering Services — {brand}",
    ],
    descriptions: [
      "Unforgettable menus for weddings, house parties & corporate summits by {brand}. Live counters, hygienic kitchens & custom per-plate packages.",
      "From intimate 30-guest dinners to 1,000-guest celebrations, {brand} delivers punctual service & crowd-favourite dishes every time.",
      "Book a complimentary tasting session with {brand}. Multi-cuisine buffets, décor styling & end-to-end event coordination.",
    ],
    adHeadlines: [
      "{brand} Catering | Free Tasting & Custom Menu",
      "Wedding & Party Catering {city} | Book Dates",
      "{brand} Events | Live Counters & Veg/Non-Veg",
    ],
    adDescriptions: [
      "Custom per-plate pricing for 30 to 1,000+ guests. Hygienic prep & 5-star guest feedback.",
      "Reserve your event date early for seasonal packages. Request a quick quote on WhatsApp.",
      "Multi-cuisine spreads & spotless service team. Call {brand} to plan your menu.",
    ],
    sitelinks: ["Menu Builder", "Per-Plate Cost", "Gallery", "Book Tasting"],
    cta: "Get Menu Quote",
    igPosts: [
      { tag: "Reel", headline: "Live Chaat Counter", kind: "reel" },
      { tag: "Menu", headline: "Wedding Spreads", kind: "carousel" },
      { tag: "Offer", headline: "Free Tasting Slot", kind: "post" },
      { tag: "Setup", headline: "Royal Table Styling", kind: "post" },
      { tag: "Review", headline: "500+ Events Served", kind: "post" },
      { tag: "Reel", headline: "Kitchen Prep Tour", kind: "reel" },
      { tag: "Corp", headline: "Office Lunch Boxes", kind: "post" },
      { tag: "Dessert", headline: "Artisan Sweet Bar", kind: "carousel" },
      { tag: "Dates", headline: "2026 Bookings Open", kind: "post" },
    ],
  },
  {
    id: "clinic",
    name: "Clinic & Healthcare",
    defaultDomain: "careplusclinic.in",
    defaultCity: "South Delhi",
    searchQuery: "trusted clinic doctor appointment near me",
    tagline: "Expert Doctors · Same-Day Appointments",
    titles: [
      "{brand} — Trusted Doctors & Care in {city}",
      "{brand} | Same-Day Consultations & Diagnostics",
      "Book Appointment Online — {brand} {city}",
    ],
    descriptions: [
      "Compassionate, evidence-based healthcare at {brand}. Experienced specialists, zero long queues & transparent consultation fees. Book online now.",
      "Comprehensive checkups, lab tests & follow-up care under one roof at {brand}. Rated 4.9★ by thousands of patients in {city}.",
      "Need quick medical advice? Visit {brand} for modern diagnostics, personalised treatment & caring staff. Call or book same-day slot.",
    ],
    adHeadlines: [
      "{brand} Clinic | Same-Day Doctor Appointment",
      "Book Consultation at {brand} | 4.9★ Rated Care",
      "Trusted Healthcare in {city} | Walk-In Welcome",
    ],
    adDescriptions: [
      "Board-certified specialists, modern diagnostics & minimal wait time. Book your slot online.",
      "Transparent fees & complete family healthcare under one roof. Call {brand} now.",
      "Rated 4.9★ by 1,400+ happy patients. Schedule your consultation in 30 seconds.",
    ],
    sitelinks: ["Doctors", "Services", "Reviews", "Book Visit"],
    cta: "Book Appointment",
    igPosts: [
      { tag: "Care", headline: "Same-Day Slots Open", kind: "post" },
      { tag: "Reel", headline: "Meet Our Doctors", kind: "reel" },
      { tag: "Tip", headline: "5 Daily Health Habits", kind: "carousel" },
      { tag: "Checkup", headline: "Full Body Package", kind: "post" },
      { tag: "Review", headline: "4.9★ Patient Trust", kind: "post" },
      { tag: "Reel", headline: "Inside Our Clinic", kind: "reel" },
      { tag: "FAQ", headline: "When to Get Tested?", kind: "carousel" },
      { tag: "Safety", headline: "Strict Hygiene First", kind: "post" },
      { tag: "Book", headline: "Call or DM to Visit", kind: "post" },
    ],
  },
  {
    id: "coaching",
    name: "Coaching & Institute",
    defaultDomain: "brightpathacademy.in",
    defaultCity: "Delhi",
    searchQuery: "best coaching institute free demo class",
    tagline: "Small Batches · Proven Top Results",
    titles: [
      "{brand} — Expert Coaching & Live Batches in {city}",
      "{brand} | Book a Free Demo Class Today",
      "Top Results & Mentorship — {brand}",
    ],
    descriptions: [
      "Achieve your target score with {brand}. Small interactive batches, weekly mock tests & 1-on-1 doubt solving. Join a free demo class today.",
      "Learn online or offline at {brand} in {city}. Structured study material, experienced faculty & proven student success stories.",
      "Stop wasting months on guesswork. Follow a proven prep roadmap with {brand}. Limited seats open for the upcoming batch.",
    ],
    adHeadlines: [
      "{brand} | Join Free Demo Class · New Batch",
      "Small-Batch Coaching {city} | Proven Results",
      "Upgrade Your Score with {brand} | Enroll Now",
    ],
    adDescriptions: [
      "Experienced mentors, daily practice tests & personal feedback. Reserve your free demo seat.",
      "Online & classroom batches available. Download syllabus & fee details instantly.",
      "Trusted by 3,000+ successful students. Call today for scholarship & batch timing.",
    ],
    sitelinks: ["Free Demo", "Results", "Batch Fees", "Syllabus"],
    cta: "Book Free Demo",
    igPosts: [
      { tag: "Alert", headline: "New Batch Starts Mon", kind: "post" },
      { tag: "Result", headline: "98% Toppers List", kind: "carousel" },
      { tag: "Reel", headline: "60s Study Hack", kind: "reel" },
      { tag: "Free", headline: "Live Demo Class", kind: "post" },
      { tag: "Tip", headline: "Avoid 3 Exam Traps", kind: "carousel" },
      { tag: "Reel", headline: "Student Story", kind: "reel" },
      { tag: "Guide", headline: "30-Day Study Plan", kind: "post" },
      { tag: "FAQ", headline: "Online vs Offline?", kind: "post" },
      { tag: "Call", headline: "Scholarship Test", kind: "post" },
    ],
  },
  {
    id: "construction",
    name: "Construction & Builders",
    defaultDomain: "solidbuildinfra.in",
    defaultCity: "Gurgaon",
    searchQuery: "home construction contractor near me",
    tagline: "Turnkey Homes · On-Time Handover",
    titles: [
      "{brand} — Turnkey Home Construction in {city}",
      "{brand} | Residential & Commercial Builders",
      "Trusted Civil Contractors — {brand} {city}",
    ],
    descriptions: [
      "Build your dream home stress-free with {brand}. Fixed-price BOQ contracts, branded materials, daily photo updates & guaranteed handover dates.",
      "Licensed structural engineers & architects delivering durable homes across {city}. Schedule a free site consultation with {brand}.",
      "Zero hidden costs and 10-year structural warranty. Review completed projects and get an instant per-sq-ft estimate from {brand}.",
    ],
    adHeadlines: [
      "{brand} Builders | Free Cost Estimate & Plan",
      "Turnkey Construction {city} | 10-Yr Warranty",
      "Build On Time with {brand} | Fixed BOQ Quote",
    ],
    adDescriptions: [
      "Branded materials, dedicated site engineer & milestone tracking. Book a free site visit.",
      "Transparent per-sq-ft pricing with zero surprise extras. Call {brand} today.",
      "80+ completed residential & commercial builds across {city}. View portfolio now.",
    ],
    sitelinks: ["Cost Estimator", "Projects", "Specs", "Site Visit"],
    cta: "Get Free Quote",
    igPosts: [
      { tag: "Build", headline: "Day 1 to Handover", kind: "reel" },
      { tag: "Offer", headline: "Free 3D Floorplan", kind: "post" },
      { tag: "Specs", headline: "Materials We Trust", kind: "carousel" },
      { tag: "Done", headline: "4,200 Sq Ft Villa", kind: "post" },
      { tag: "Guide", headline: "Save 12% Build Cost", kind: "carousel" },
      { tag: "Reel", headline: "Site Quality Check", kind: "reel" },
      { tag: "Trust", headline: "10-Yr Warranty", kind: "post" },
      { tag: "FAQ", headline: "Approval Checklist", kind: "post" },
      { tag: "Call", headline: "Free Site Visit", kind: "post" },
    ],
  },
  {
    id: "dental",
    name: "Dental Clinic",
    defaultDomain: "auradentaldelhi.com",
    defaultCity: "South Delhi",
    searchQuery: "best dentist dental clinic near me",
    tagline: "Implants · Aligners · Painless Care",
    titles: [
      "{brand} — Dental Implants, Aligners & Smile Care",
      "{brand} | Painless Dentist in {city} · 4.9★",
      "Book Your Dental Checkup — {brand} {city}",
    ],
    descriptions: [
      "Gentle, modern dentistry at {brand}. Invisible aligners, single-sitting root canals & implants with transparent pricing and 4.9★ patient reviews.",
      "Scared of the dentist? Experience painless, digital-scan treatments with caring specialists at {brand} in {city}. Book same-day slot.",
      "Healthy, confident smiles for the whole family. Walk in or book your checkup online at {brand} — evening & weekend slots available.",
    ],
    adHeadlines: [
      "{brand} Dental | Painless Care & Same-Day Slot",
      "Braces & Clear Aligners | Free Smile Scan",
      "Top-Rated Dentist in {city} | Book Checkup",
    ],
    adDescriptions: [
      "Single-sitting root canal, implants & whitening with transparent EMI options. Book now.",
      "Rated 4.9★ by 900+ patients. Strict sterilisation & digital X-rays at {brand}.",
      "Evening & Sunday appointments available. Call {brand} for instant booking.",
    ],
    sitelinks: ["Clear Aligners", "Root Canal", "Implants", "Book Visit"],
    cta: "Book Appointment",
    igPosts: [
      { tag: "Result", headline: "Smile Makeover", kind: "post" },
      { tag: "Reel", headline: "Aligners vs Braces", kind: "reel" },
      { tag: "Offer", headline: "Free Dental Scan", kind: "post" },
      { tag: "Tip", headline: "Stop Gum Bleeding", kind: "carousel" },
      { tag: "Review", headline: "“Zero Pain at All!”", kind: "post" },
      { tag: "Reel", headline: "Clinic Hygiene Tour", kind: "reel" },
      { tag: "FAQ", headline: "Whitening Safe?", kind: "carousel" },
      { tag: "Team", headline: "12+ Yrs Experience", kind: "post" },
      { tag: "Book", headline: "Sunday Slots Open", kind: "post" },
    ],
  },
  {
    id: "digital-agency",
    name: "Digital Agency",
    defaultDomain: "mohaninsights.com",
    defaultCity: "Delhi",
    searchQuery: "best seo digital marketing agency",
    tagline: "SEO · Google Ads · Web Growth",
    titles: [
      "{brand} — SEO, Google Ads & Growth Agency",
      "{brand} | Get More Leads, Traffic & Sales Online",
      "Practical Digital Marketing — {brand} {city}",
    ],
    descriptions: [
      "Grow organic rankings, run profitable Google Ads & build fast websites with {brand}. Clear monthly reporting & real business enquiries.",
      "Stop burning ad budget with zero leads. {brand} helps brands across {city} & worldwide win high-intent buyers through SEO & performance ads.",
      "Book a free 15-minute growth audit with {brand}. Honest strategy, fast execution & measurable ROI.",
    ],
    adHeadlines: [
      "{brand} | SEO & Google Ads That Bring Leads",
      "Rank #1 on Google | Free Audit from {brand}",
      "Growth Agency {city} | Real Calls & Orders",
    ],
    adDescriptions: [
      "Technical SEO, high-converting ads & modern websites built to generate enquiries daily.",
      "No agency fluff — clear reporting & prioritised execution. Book your free audit call.",
      "Trusted by growing brands in India, UK, UAE & USA. Talk to {brand} today.",
    ],
    sitelinks: ["SEO Services", "Google Ads", "Case Studies", "Free Audit"],
    cta: "Book Free Audit",
    igPosts: [
      { tag: "Proof", headline: "180K Organic Clicks", kind: "post" },
      { tag: "Reel", headline: "Rank #1 in 5 Steps", kind: "reel" },
      { tag: "Tip", headline: "Fix Google Ads Leak", kind: "carousel" },
      { tag: "Audit", headline: "Free Site Review", kind: "post" },
      { tag: "Myth", headline: "SEO Is Not Dead", kind: "post" },
      { tag: "Reel", headline: "Client Growth Story", kind: "reel" },
      { tag: "Guide", headline: "Local SEO Checklist", kind: "carousel" },
      { tag: "Web", headline: "Speed = More Sales", kind: "post" },
      { tag: "Call", headline: "DM 'GROWTH' Now", kind: "post" },
    ],
  },
  {
    id: "ecom",
    name: "E-Commerce Store",
    defaultDomain: "kalaloom.in",
    defaultCity: "Pan-India",
    searchQuery: "online store buy best quality",
    tagline: "Fast Shipping · Easy Returns · COD",
    titles: [
      "{brand} — Shop New Arrivals · Free Shipping",
      "{brand} Official Store | Flat 15% Off First Order",
      "Bestsellers & Festive Picks — {brand}",
    ],
    descriptions: [
      "Discover curated quality essentials at {brand}. Cash on delivery, free 7-day exchanges & express shipping across India. Save 15% on order #1.",
      "Loved by 15,000+ happy shoppers. Browse trending collections, bundle deals & verified 5-star customer reviews on {brand}.",
      "Fresh drops every week. Checkout safely in 30 seconds at {brand} with free doorstep delivery.",
    ],
    adHeadlines: [
      "{brand} Official | Flat 15% Off First Order",
      "Shop Bestsellers | Free Delivery & COD",
      "{brand} Sale Live | Easy 7-Day Returns",
    ],
    adDescriptions: [
      "Quality-checked favourites shipped within 24 hrs. COD & easy exchanges across India.",
      "Use code FIRST15 at checkout. Explore trending arrivals & bundle offers today.",
      "Rated 4.8★ by 15,000+ customers. Shop direct from {brand} and save more.",
    ],
    sitelinks: ["New Arrivals", "Bestsellers", "Combos", "Track Order"],
    cta: "Order Now",
    igPosts: [
      { tag: "Drop", headline: "New Collection Live", kind: "carousel" },
      { tag: "Reel", headline: "Unboxing & Detail", kind: "reel" },
      { tag: "Offer", headline: "Flat 15% FIRST15", kind: "post" },
      { tag: "Review", headline: "“Quality Is Insane”", kind: "post" },
      { tag: "Hot", headline: "Back In Stock!", kind: "post" },
      { tag: "Reel", headline: "3 Ways to Use It", kind: "reel" },
      { tag: "Bundle", headline: "Pick 2 & Save More", kind: "carousel" },
      { tag: "Trust", headline: "COD + Easy Returns", kind: "post" },
      { tag: "Ship", headline: "Dispatched in 24 Hrs", kind: "post" },
    ],
  },
  {
    id: "furniture",
    name: "Furniture Store",
    defaultDomain: "oakandform.in",
    defaultCity: "Delhi NCR",
    searchQuery: "modern wooden furniture showroom near me",
    tagline: "Solid Wood · Custom Sizes · 5-Yr Warranty",
    titles: [
      "{brand} — Solid Wood Furniture & Sofas in {city}",
      "{brand} | Custom Beds, Dining Sets & Factory Rates",
      "Visit {brand} Showroom — Modern Home Furniture",
    ],
    descriptions: [
      "Timeless solid teak & Sheesham furniture built to last. Customise size, fabric & finish direct from {brand} with free doorstep assembly.",
      "Upgrade your living room, bedroom & dining area at honest factory prices. 5-year warranty & easy EMI available at {brand}.",
      "Visit our {city} showroom or shop online with safe pan-India delivery and transparent timelines.",
    ],
    adHeadlines: [
      "{brand} Furniture | Factory Direct · 5-Yr Warranty",
      "Custom Sofas & Beds {city} | Free Assembly",
      "Flat 25% Off Living Sets | Visit {brand}",
    ],
    adDescriptions: [
      "Kiln-dried solid wood & stain-proof fabrics. Custom dimensions made to fit your room.",
      "Direct workshop pricing with free delivery & installation. Explore catalog online.",
      "See textures in person at our {city} showroom or book a free video tour.",
    ],
    sitelinks: ["Sofa Sets", "Dining Tables", "Beds", "Showroom"],
    cta: "View Catalog",
    igPosts: [
      { tag: "New", headline: "Teak Dining Set", kind: "carousel" },
      { tag: "Reel", headline: "Sofa Comfort Test", kind: "reel" },
      { tag: "Offer", headline: "25% Showroom Sale", kind: "post" },
      { tag: "Custom", headline: "Made to Your Size", kind: "post" },
      { tag: "Review", headline: "Real Client Homes", kind: "post" },
      { tag: "Reel", headline: "Workshop Craft", kind: "reel" },
      { tag: "Guide", headline: "Pick Right Fabric", kind: "carousel" },
      { tag: "Warranty", headline: "5-Year Protection", kind: "post" },
      { tag: "Visit", headline: "Free Delivery Today", kind: "post" },
    ],
  },
  {
    id: "garments",
    name: "Garments & Fashion",
    defaultDomain: "threadstory.in",
    defaultCity: "Jaipur & Online",
    searchQuery: "trendy boutique clothing brand india",
    tagline: "Breathable Fabrics · Pan-India Delivery",
    titles: [
      "{brand} — Contemporary Fashion & Ethnic Wear",
      "{brand} | Shop Kurtas, Co-Ords & Festive Sets",
      "Handcrafted Clothing Online — {brand}",
    ],
    descriptions: [
      "Effortless everyday & festive styles crafted in pure cotton & linen by {brand}. Inclusive sizing XS–3XL, COD & hassle-free exchanges.",
      "Look sharp without sacrificing comfort. Shop limited-batch co-ords, shirts & ethnic sets direct from {brand}.",
      "New styles drop every Friday. Enjoy 10% off your first order & fast pan-India shipping at {brand}.",
    ],
    adHeadlines: [
      "{brand} Fashion | New Festive Edit · 15% Off",
      "Pure Cotton Co-Ords & Kurtas | Free Shipping",
      "Shop {brand} Direct | COD & Easy Exchanges",
    ],
    adDescriptions: [
      "Breathable natural fabrics crafted for Indian weather. Sizes XS to 3XL in stock.",
      "Fresh limited-edition drops every week. Order today for 24-hr dispatch.",
      "Loved by 20,000+ repeat shoppers. Shop now & get 15% off your first bag.",
    ],
    sitelinks: ["Co-Ord Sets", "Festive Edit", "Size Guide", "Sale"],
    cta: "Shop Now",
    igPosts: [
      { tag: "Drop", headline: "Pure Linen Edit", kind: "carousel" },
      { tag: "Reel", headline: "1 Kurta, 3 Looks", kind: "reel" },
      { tag: "Offer", headline: "15% First Order", kind: "post" },
      { tag: "Fit", headline: "Sizes XS to 3XL", kind: "post" },
      { tag: "Review", headline: "“Zero Shrinkage!”", kind: "post" },
      { tag: "Reel", headline: "Fabric Close-Up", kind: "reel" },
      { tag: "Style", headline: "Office to Dinner", kind: "carousel" },
      { tag: "Pack", headline: "Plastic-Free Wrap", kind: "post" },
      { tag: "COD", headline: "7-Day Exchanges", kind: "post" },
    ],
  },
  {
    id: "gift-shop",
    name: "Gift Shop",
    defaultDomain: "wrapjoygifts.in",
    defaultCity: "India",
    searchQuery: "personalised gift hampers same day delivery",
    tagline: "Custom Hampers · Same-Day Delivery",
    titles: [
      "{brand} — Personalised Gifts & Luxury Hampers",
      "{brand} | Birthday, Wedding & Corporate Gifting",
      "Same-Day Gift Delivery — {brand}",
    ],
    descriptions: [
      "Make every moment unforgettable with custom gift boxes from {brand}. Add names, handwritten notes & get fast doorstep delivery across India.",
      "Bulk corporate hampers, anniversary surprises & festive boxes curated with care at {brand}. Starting from just ₹599.",
      "Stress-free gifting in 2 clicks. Hand-packed with love & delivered on time by {brand}.",
    ],
    adHeadlines: [
      "{brand} Gifts | Custom Hampers Starting ₹599",
      "Same-Day Gift Delivery | Order at {brand}",
      "Corporate & Wedding Hampers | Bulk Discounts",
    ],
    adDescriptions: [
      "Personalised keepsakes, gourmet treats & handwritten cards. Delivered right on time.",
      "Custom branding available for corporate orders of 25+. Get a quick quote today.",
      "Free gift wrapping included on every order. Shop {brand} bestsellers now.",
    ],
    sitelinks: ["Birthday Boxes", "Corporate", "Under ₹999", "Track Order"],
    cta: "Order Gift",
    igPosts: [
      { tag: "Hot", headline: "Custom Name Box", kind: "post" },
      { tag: "Reel", headline: "Hamper Packing ASMR", kind: "reel" },
      { tag: "Under", headline: "Gifts Below ₹999", kind: "carousel" },
      { tag: "Corp", headline: "Team Welcome Kits", kind: "post" },
      { tag: "Review", headline: "“She Loved It!”", kind: "post" },
      { tag: "Reel", headline: "Surprise Unboxing", kind: "reel" },
      { tag: "Occasion", headline: "Anniversary Picks", kind: "carousel" },
      { tag: "Note", headline: "Free Handwritten Card", kind: "post" },
      { tag: "Fast", headline: "Same-Day Dispatch", kind: "post" },
    ],
  },
  {
    id: "graphic-design",
    name: "Graphic Design",
    defaultDomain: "pixelcraftstudio.co",
    defaultCity: "Remote & India",
    searchQuery: "logo branding graphic design studio",
    tagline: "Logos · Packaging · Social Creatives",
    titles: [
      "{brand} — Logo, Branding & Packaging Design Studio",
      "{brand} | Creative Design Partner for Modern Brands",
      "Stand-Out Brand Identity — {brand}",
    ],
    descriptions: [
      "Turn heads online & on shelves with custom logo systems, packaging & social media design from {brand}. Fast turnarounds & clear pricing.",
      "Trusted by 120+ startups and D2C brands. Build a consistent visual identity that commands higher trust & pricing with {brand}.",
      "Monthly design plans or one-time branding kits — talk to {brand} for a portfolio walkthrough.",
    ],
    adHeadlines: [
      "{brand} Studio | Logo & Packaging Design",
      "Modern Brand Identity | View Portfolio Today",
      "Monthly Social Creatives | Fast Turnaround",
    ],
    adDescriptions: [
      "Custom logos, product packaging & ad creatives crafted to convert browsers into buyers.",
      "Zero template clutter — 100% original design work with full source files included.",
      "Book a free 15-min creative call with {brand} and get your custom project estimate.",
    ],
    sitelinks: ["Portfolio", "Logo Kits", "Packaging", "Get Quote"],
    cta: "Get Quote",
    igPosts: [
      { tag: "Case", headline: "Rebrand in 10 Days", kind: "carousel" },
      { tag: "Reel", headline: "Logo Grid Process", kind: "reel" },
      { tag: "Pack", headline: "D2C Box Makeover", kind: "post" },
      { tag: "Tip", headline: "3 Font Pairing Rules", kind: "carousel" },
      { tag: "Review", headline: "120+ Happy Brands", kind: "post" },
      { tag: "Reel", headline: "Before → After Feed", kind: "reel" },
      { tag: "Ads", headline: "High-CTR Creatives", kind: "post" },
      { tag: "Offer", headline: "Starter Brand Kit", kind: "post" },
      { tag: "Call", headline: "Book Portfolio Call", kind: "post" },
    ],
  },
  {
    id: "grocery",
    name: "Grocery & Supermarket",
    defaultDomain: "freshbasketmart.in",
    defaultCity: "Delhi NCR",
    searchQuery: "fresh grocery delivery near me",
    tagline: "Farm-Fresh Produce · 20-Min Delivery",
    titles: [
      "{brand} — Fresh Groceries Delivered in 20 Mins",
      "{brand} | Organic Fruits, Veggies & Daily Essentials",
      "Save More on Monthly Ration — {brand}",
    ],
    descriptions: [
      "Order farm-fresh vegetables, dairy, staples & snacks from {brand}. Delivered to your doorstep in minutes with wholesale prices & zero markups.",
      "Hand-picked morning produce and guaranteed freshness at {brand} in {city}. Get ₹150 off your first monthly grocery basket.",
      "No queues, no heavy bags. Fresh groceries, bakery & household essentials just one tap away with {brand}.",
    ],
    adHeadlines: [
      "{brand} | Fresh Groceries in 20 Mins · ₹150 Off",
      "Daily Essentials & Organic Produce | Order Now",
      "Save 20% on Monthly Basket at {brand}",
    ],
    adDescriptions: [
      "Hand-picked fruits, farm milk & kitchen staples delivered fast. Free delivery above ₹499.",
      "Wholesale prices with easy instant refunds if anything isn't fresh. Order online now.",
      "Serving families across {city}. Use WELCOME150 on your first grocery order.",
    ],
    sitelinks: ["Fresh Veggies", "Daily Milk", "Combo Deals", "Order Now"],
    cta: "Order Now",
    igPosts: [
      { tag: "Offer", headline: "₹150 Off First Order", kind: "post" },
      { tag: "Reel", headline: "6 AM Farm Harvest", kind: "reel" },
      { tag: "Deals", headline: "Weekend Super Saver", kind: "carousel" },
      { tag: "Fresh", headline: "Organic Greens Box", kind: "post" },
      { tag: "Fast", headline: "20-Min Doorstep Drop", kind: "post" },
      { tag: "Reel", headline: "Kitchen Restock Tour", kind: "reel" },
      { tag: "Combo", headline: "Monthly Ration Pack", kind: "post" },
      { tag: "Trust", headline: "No-Questions Refund", kind: "post" },
      { tag: "Order", headline: "WhatsApp To Order", kind: "post" },
    ],
  },
  {
    id: "gym",
    name: "Gym & Fitness",
    defaultDomain: "ironpeakgym.in",
    defaultCity: "Delhi",
    searchQuery: "best gym fitness studio near me",
    tagline: "Strength · Cardio · Personal Training",
    titles: [
      "{brand} — Best Gym & Personal Training in {city}",
      "{brand} | Book Your Free 3-Day Trial Pass",
      "Strength, Fat Loss & Group Classes — {brand}",
    ],
    descriptions: [
      "Transform your strength & stamina at {brand}. Imported equipment, certified coaches, Zumba/HIIT classes & personalised diet plans. Claim free trial.",
      "Spacious, clean & zero-ego fitness floor in {city}. Join {brand} with flexible monthly plans & result-backed personal coaching.",
      "Ready to get in your best shape? Book a free studio tour and body composition scan at {brand} today.",
    ],
    adHeadlines: [
      "{brand} Gym | Free 3-Day Trial · Join Today",
      "Top Fitness Studio in {city} | 40% Off Annual",
      "Personal Training & Fat Loss | {brand}",
    ],
    adDescriptions: [
      "Modern machines, certified trainers & free diet guidance. Claim your complimentary trial pass.",
      "Open 5:30 AM – 11 PM with clean showers, parking & energetic group batches.",
      "Transform in 12 weeks with real accountability. Call {brand} to lock your slot.",
    ],
    sitelinks: ["Free Trial", "Membership", "Trainers", "Classes"],
    cta: "Claim Free Trial",
    igPosts: [
      { tag: "Result", headline: "-11 Kg in 14 Weeks", kind: "post" },
      { tag: "Reel", headline: "Fix Your Squat Form", kind: "reel" },
      { tag: "Offer", headline: "Free 3-Day Pass", kind: "post" },
      { tag: "Diet", headline: "High-Protein Meals", kind: "carousel" },
      { tag: "Tour", headline: "5:30 AM Gym Vibe", kind: "reel" },
      { tag: "Class", headline: "HIIT & Strength Batch", kind: "post" },
      { tag: "Myth", headline: "Carbs Aren't Bad", kind: "carousel" },
      { tag: "Spot", headline: "5 PT Slots Left", kind: "post" },
      { tag: "Join", headline: "DM 'FIT' For Fees", kind: "post" },
    ],
  },
  {
    id: "hotel",
    name: "Hotel & Resort",
    defaultDomain: "courtyardretreat.in",
    defaultCity: "Jaipur",
    searchQuery: "boutique hotel resort book direct",
    tagline: "Luxury Stays · Direct Booking Perks",
    titles: [
      "{brand} — Boutique Stay & Resort in {city}",
      "{brand} Official | Best Price Direct Booking",
      "Weekend Getaways & Pool Villas — {brand}",
    ],
    descriptions: [
      "Unwind in spacious rooms, rooftop dining & serene pool views at {brand}. Book direct for complimentary breakfast, early check-in & best rates.",
      "Ideal for family holidays, couples & destination celebrations in {city}. Discover rated 4.9★ hospitality at {brand}.",
      "Reserve your dates with free cancellation and zero middleman fees on {brand}.",
    ],
    adHeadlines: [
      "{brand} Resort | Book Direct & Save 20%",
      "Luxury Boutique Stay {city} | Free Breakfast",
      "Pool Villas & Weekend Deals | {brand}",
    ],
    adDescriptions: [
      "Skip OTA commissions — unlock best rates, early check-in & spa perks booking direct.",
      "Rated 4.9★ by couples & families. Instant confirmation & flexible cancellation.",
      "Limited weekend rooms left. Check live rates & reserve your stay at {brand}.",
    ],
    sitelinks: ["Rooms & Suites", "Dining", "Offers", "Book Direct"],
    cta: "Check Rates",
    igPosts: [
      { tag: "Reel", headline: "Poolside Sunrise View", kind: "reel" },
      { tag: "Offer", headline: "20% Direct Booking", kind: "post" },
      { tag: "Stay", headline: "Suite Room Tour", kind: "carousel" },
      { tag: "Food", headline: "Rooftop Dinner Night", kind: "post" },
      { tag: "Review", headline: "4.9★ Guest Love", kind: "post" },
      { tag: "Reel", headline: "Weekend Escape Vibe", kind: "reel" },
      { tag: "Perks", headline: "Free Breakfast", kind: "post" },
      { tag: "Events", headline: "Intimate Weddings", kind: "carousel" },
      { tag: "Book", headline: "Zero Hidden Fees", kind: "post" },
    ],
  },
  {
    id: "interior",
    name: "Interior Design",
    defaultDomain: "apexinteriors.in",
    defaultCity: "Delhi NCR",
    searchQuery: "modular kitchen home interior designer",
    tagline: "Turnkey Interiors · 45-Day Delivery",
    titles: [
      "{brand} — Home Interiors & Modular Kitchens in {city}",
      "{brand} | Free 3D Design & Transparent BOQ Quote",
      "Modern Living Room & Office Interiors — {brand}",
    ],
    descriptions: [
      "End-to-end luxury interiors delivered in 45 days by {brand}. Custom modular kitchens, wardrobes & lighting with a 10-year warranty.",
      "See your home before spending a rupee. Book a free 3D design consultation with {brand} in {city}. 300+ completed homes.",
      "Honest material specs, dedicated project manager & zero hidden markups. Get your interior budget estimate today.",
    ],
    adHeadlines: [
      "{brand} Interiors | Free 3D Design & Quote",
      "Modular Kitchens in 45 Days | 10-Yr Warranty",
      "Home & Office Interiors {city} | 300+ Projects",
    ],
    adDescriptions: [
      "Transparent BOQ pricing & branded plywood/hardware. Book a free designer consultation.",
      "On-time delivery guarantee with 10-year warranty. View completed homes in {city}.",
      "Get instant cost estimate for your 2, 3 or 4 BHK home. Call {brand} now.",
    ],
    sitelinks: ["Kitchens", "3D Designs", "Cost Guide", "Past Homes"],
    cta: "Get Free Quote",
    igPosts: [
      { tag: "Tour", headline: "3 BHK Transformation", kind: "reel" },
      { tag: "Free", headline: "3D Design Session", kind: "post" },
      { tag: "Kitchen", headline: "L-Shape Modular", kind: "carousel" },
      { tag: "Result", headline: "Before → After Room", kind: "post" },
      { tag: "Trust", headline: "10-Yr Warranty", kind: "post" },
      { tag: "Reel", headline: "Lighting Magic", kind: "reel" },
      { tag: "Budget", headline: "2 BHK Cost Guide", kind: "carousel" },
      { tag: "Done", headline: "45-Day Handover", kind: "post" },
      { tag: "Call", headline: "Free Site Measure", kind: "post" },
    ],
  },
  {
    id: "jewellery",
    name: "Jewellery Store",
    defaultDomain: "meherjewels.in",
    defaultCity: "Delhi & Online",
    searchQuery: "hallmarked gold diamond jewellery store",
    tagline: "BIS Hallmarked · Custom Bridal Pieces",
    titles: [
      "{brand} — Certified Gold & Diamond Jewellery",
      "{brand} | Bridal Sets, Rings & Minimal Everyday Wear",
      "Trusted Jewellery Showroom — {brand} {city}",
    ],
    descriptions: [
      "Explore timeless BIS hallmarked gold & IGI-certified diamond jewellery at {brand}. Lifetime exchange, transparent making charges & custom bridal orders.",
      "From dainty office rings to heirloom bridal necklaces, discover exquisite craftsmanship at {brand}. Book a private video or showroom viewing.",
      "Celebrate milestones with genuine purity guaranteed. Shop online or visit {brand} in {city}.",
    ],
    adHeadlines: [
      "{brand} Jewels | BIS Hallmarked & IGI Certified",
      "Bridal & Daily Diamond Wear | Lifetime Exchange",
      "0% Making Charge Offer | Visit {brand} Today",
    ],
    adDescriptions: [
      "Transparent pricing, certified purity & custom bridal designs. Book private viewing.",
      "Insured doorstep delivery across India & easy lifetime buyback guarantee.",
      "Discover new festive sets at {brand} in {city}. View collection online.",
    ],
    sitelinks: ["Bridal Sets", "Daily Rings", "Purity Promise", "Book Visit"],
    cta: "Book Viewing",
    igPosts: [
      { tag: "Bridal", headline: "Heirloom Choker Set", kind: "carousel" },
      { tag: "Reel", headline: "Diamond Sparkle Test", kind: "reel" },
      { tag: "Daily", headline: "Under ₹25K Picks", kind: "post" },
      { tag: "Trust", headline: "BIS + IGI Certified", kind: "post" },
      { tag: "Offer", headline: "Low Making Charges", kind: "post" },
      { tag: "Reel", headline: "Custom Ring Craft", kind: "reel" },
      { tag: "Guide", headline: "Know Diamond Clarity", kind: "carousel" },
      { tag: "Gift", headline: "Anniversary Classics", kind: "post" },
      { tag: "VIP", headline: "Video Shopping Call", kind: "post" },
    ],
  },
  {
    id: "law",
    name: "Law Firm & Legal",
    defaultDomain: "vermalegal.in",
    defaultCity: "Delhi",
    searchQuery: "corporate civil lawyer consultation",
    tagline: "Corporate · Property · Civil Disputes",
    titles: [
      "{brand} — Trusted Legal Advisory & Advocates in {city}",
      "{brand} | Corporate, Property & Contract Lawyers",
      "Book Confidential Consultation — {brand}",
    ],
    descriptions: [
      "Clear, strategic legal representation for businesses & families from {brand}. Specialising in property disputes, contracts, compliance & litigation.",
      "Protect what matters most with experienced advocates at {brand} in {city}. Fast case reviews & transparent fee structure.",
      "Speak privately with a senior legal advisor today. Book an in-person or video consultation at {brand}.",
    ],
    adHeadlines: [
      "{brand} Legal | Confidential Case Consultation",
      "Property & Corporate Lawyers {city} | Call Now",
      "Expert Legal Advisory | Transparent Fee Plan",
    ],
    adDescriptions: [
      "15+ years courtroom & advisory experience. Quick document review & clear next steps.",
      "Representing startups, SMEs & families across {city}. Book private appointment today.",
      "Direct senior advocate guidance — no confusing jargon. Call {brand} now.",
    ],
    sitelinks: ["Practice Areas", "Advocates", "Consultation", "Contact"],
    cta: "Book Consultation",
    igPosts: [
      { tag: "Guide", headline: "Before Signing Lease", kind: "carousel" },
      { tag: "Reel", headline: "3 Startup Legal Tips", kind: "reel" },
      { tag: "FAQ", headline: "Property Title Check", kind: "post" },
      { tag: "Rights", headline: "Know Your Consumer Law", kind: "carousel" },
      { tag: "Trust", headline: "15+ Yrs Experience", kind: "post" },
      { tag: "Reel", headline: "Notice? Do This First", kind: "reel" },
      { tag: "Corp", headline: "Founder Agreements", kind: "post" },
      { tag: "Clear", headline: "Plain-English Advice", kind: "post" },
      { tag: "Book", headline: "Private Call Available", kind: "post" },
    ],
  },
  {
    id: "pet",
    name: "Pet Care & Shop",
    defaultDomain: "pawsomehub.in",
    defaultCity: "Delhi",
    searchQuery: "pet grooming vet supplies near me",
    tagline: "Grooming · Vet Care · Healthy Food",
    titles: [
      "{brand} — Pet Grooming, Supplies & Care in {city}",
      "{brand} | Stress-Free Dog & Cat Spa Near You",
      "Shop Healthy Pet Food & Toys — {brand}",
    ],
    descriptions: [
      "Gentle, cage-free grooming, premium food & playful accessories for happy dogs & cats at {brand}. Book doorstep grooming or visit our store.",
      "Certified pet stylists & vet-approved nutrition products in {city}. First grooming session at flat 20% off with {brand}.",
      "Because they're family. Safe organic shampoos, nail trims & fast same-day supply delivery from {brand}.",
    ],
    adHeadlines: [
      "{brand} Pet Spa | 20% Off First Grooming",
      "Cage-Free Grooming {city} | Home Visit Option",
      "Premium Dog & Cat Food | Same-Day Delivery",
    ],
    adDescriptions: [
      "Gentle certified groomers using pet-safe organic products. Book calm 1-on-1 spa slot.",
      "Top nutrition brands, treats & toys delivered right to your door. Shop {brand} today.",
      "Loved by 2,500+ pet parents in {city}. Call or WhatsApp to book now.",
    ],
    sitelinks: ["Grooming Spa", "Pet Food", "Home Visit", "Book Slot"],
    cta: "Book Spa Slot",
    igPosts: [
      { tag: "Reel", headline: "Golden Bath Makeover", kind: "reel" },
      { tag: "Offer", headline: "20% Off First Spa", kind: "post" },
      { tag: "Tip", headline: "Foods Dogs Must Avoid", kind: "carousel" },
      { tag: "Cute", headline: "Client of the Week", kind: "post" },
      { tag: "Safe", headline: "Cage-Free Care", kind: "post" },
      { tag: "Reel", headline: "Calm Nail Trim Tips", kind: "reel" },
      { tag: "Shop", headline: "Healthy Chew Treats", kind: "carousel" },
      { tag: "Home", headline: "At-Home Grooming Van", kind: "post" },
      { tag: "Book", headline: "DM For Slot Times", kind: "post" },
    ],
  },
  {
    id: "pharmacy",
    name: "Pharmacy & Medical",
    defaultDomain: "medquickcare.in",
    defaultCity: "Delhi",
    searchQuery: "24 hour pharmacy medicine delivery",
    tagline: "Genuine Meds · Fast Home Delivery",
    titles: [
      "{brand} — Genuine Medicines & 24×7 Delivery",
      "{brand} | Up to 20% Off Prescriptions in {city}",
      "Trusted Chemist & Health Essentials — {brand}",
    ],
    descriptions: [
      "100% genuine medicines, baby care & wellness essentials delivered fast from {brand}. Upload your prescription via WhatsApp & save up to 20%.",
      "Verified licensed pharmacists, temperature-controlled storage & reliable doorstep drop across {city} with {brand}.",
      "Never run out of monthly refills. Set easy reminders & enjoy prompt service at {brand}.",
    ],
    adHeadlines: [
      "{brand} Pharmacy | Up to 20% Off Medicines",
      "Fast Medicine Delivery {city} | 100% Genuine",
      "Send Prescription on WhatsApp | {brand}",
    ],
    adDescriptions: [
      "Licensed chemists with proper batch bills & cold-chain care. Doorstep delivery in minutes.",
      "Monthly refill savings, baby essentials & diagnostic products. Order from {brand} now.",
      "Direct pharmacist support available. Call or message to place your order.",
    ],
    sitelinks: ["Order Meds", "Refill Plan", "Baby Care", "WhatsApp"],
    cta: "Order Now",
    igPosts: [
      { tag: "Save", headline: "Up to 20% Off Meds", kind: "post" },
      { tag: "Fast", headline: "WhatsApp Prescription", kind: "post" },
      { tag: "Tip", headline: "Immunity Basics", kind: "carousel" },
      { tag: "Trust", headline: "100% Genuine Stock", kind: "post" },
      { tag: "Care", headline: "Monthly Refill Pack", kind: "post" },
      { tag: "Reel", headline: "Safe Packaging Tour", kind: "reel" },
      { tag: "Baby", headline: "Gentle Baby Care", kind: "carousel" },
      { tag: "Guide", headline: "Store Meds Properly", kind: "post" },
      { tag: "24×7", headline: "Always Here to Help", kind: "post" },
    ],
  },
  {
    id: "photography",
    name: "Photography Studio",
    defaultDomain: "frameandstory.in",
    defaultCity: "Delhi",
    searchQuery: "wedding product photography studio near me",
    tagline: "Weddings · Products · Brand Shoots",
    titles: [
      "{brand} — Wedding & Commercial Photography Studio",
      "{brand} | Candid Stories, Portraits & Reels in {city}",
      "Book Your Photoshoot — {brand}",
    ],
    descriptions: [
      "Timeless, natural storytelling crafted by {brand}. Wedding films, e-commerce product shoots, maternity & founder portraits with fast delivery.",
      "Over 350+ shoots delivered across {city} & destination venues. View our portfolio & reserve your dates early with {brand}.",
      "Sharp lighting, relaxed direction & crisp colour grading that makes every frame unforgettable.",
    ],
    adHeadlines: [
      "{brand} Studio | Wedding & Product Shoots",
      "Candid Photography {city} | Check Date & Rate",
      "E-Com & Brand Portraits | Book {brand}",
    ],
    adDescriptions: [
      "Natural editorial style with fast edited gallery delivery. Packages built for your need.",
      "High-converting product & lifestyle shoots for D2C brands. Request our rate card today.",
      "2026 wedding dates filling fast. Call {brand} for portfolio & custom quote.",
    ],
    sitelinks: ["Weddings", "Products", "Portfolio", "Rate Card"],
    cta: "Check Dates",
    igPosts: [
      { tag: "Reel", headline: "Wedding Film Teaser", kind: "reel" },
      { tag: "Shoot", headline: "Golden Hour Couple", kind: "post" },
      { tag: "Studio", headline: "Product Light Setup", kind: "carousel" },
      { tag: "Brand", headline: "Founder Portraits", kind: "post" },
      { tag: "Review", headline: "350+ Stories Shot", kind: "post" },
      { tag: "Reel", headline: "BTS Editorial Day", kind: "reel" },
      { tag: "Tip", headline: "What to Wear Guide", kind: "carousel" },
      { tag: "Fast", headline: "Sneak Peek in 48 Hrs", kind: "post" },
      { tag: "Book", headline: "2026 Dates Open", kind: "post" },
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    defaultDomain: "skylineestates.in",
    defaultCity: "Gurgaon",
    searchQuery: "luxury 3 bhk flats for sale near me",
    tagline: "RERA Verified · Zero Brokerage Deals",
    titles: [
      "{brand} — Verified 3 & 4 BHK Homes in {city}",
      "{brand} | Luxury Residences & Commercial Spaces",
      "Schedule Free Site Visit — {brand} {city}",
    ],
    descriptions: [
      "Explore RERA-approved 3 & 4 BHK homes in prime {city} neighbourhoods with {brand}. Transparent pricing, virtual tours & zero buyer brokerage.",
      "Buy, sell or invest smarter with market-backed guidance from {brand}. 400+ happy families settled smoothly with full paperwork support.",
      "Get instant floor plans, payment plans & private site visits 7 days a week from {brand}.",
    ],
    adHeadlines: [
      "{brand} | Luxury 3 & 4 BHK · Zero Brokerage",
      "RERA-Approved Homes {city} | Floor Plans",
      "Book Private Site Visit | {brand} Realty",
    ],
    adDescriptions: [
      "Direct developer pricing, virtual walkthroughs & full registry assistance. Call today.",
      "Verified inventory across prime sectors in {city}. Download brochure & price list.",
      "Trusted by 400+ homebuyers & investors. Schedule your weekend site visit now.",
    ],
    sitelinks: ["Floor Plans", "Price List", "Location Map", "Site Visit"],
    cta: "Book Site Visit",
    igPosts: [
      { tag: "Listing", headline: "3 BHK · Prime Tower", kind: "carousel" },
      { tag: "Reel", headline: "60s Balcony Tour", kind: "reel" },
      { tag: "Check", headline: "5 Pre-Buy Checks", kind: "carousel" },
      { tag: "Sold", headline: "Booked In 9 Days", kind: "post" },
      { tag: "Guide", headline: "Rent vs Buy Math", kind: "post" },
      { tag: "Reel", headline: "Clubhouse Tour", kind: "reel" },
      { tag: "Review", headline: "Smooth Handover", kind: "post" },
      { tag: "Launch", headline: "Pre-Launch Perk", kind: "post" },
      { tag: "DM", headline: "DM For Brochure", kind: "post" },
    ],
  },
  {
    id: "restaurant",
    name: "Restaurant & Food",
    defaultDomain: "masalacraft.in",
    defaultCity: "Delhi",
    searchQuery: "best family restaurant near me",
    tagline: "Authentic Flavours · Dine-In & Delivery",
    titles: [
      "{brand} — Best Family Dining & Delivery in {city}",
      "{brand} | Reserve a Table · Authentic Menu",
      "Top-Rated Restaurant Near You — {brand}",
    ],
    descriptions: [
      "Bold recipes, warm ambience & freshly prepared classics at {brand}. Perfect for family dinners, celebrations & speedy online orders.",
      "Rated 4.8★ by 2,000+ diners in {city}. Explore chef specials, party platters & exclusive weekday dining combos at {brand}.",
      "Skip the wait — reserve your table online or order piping hot directly from {brand}.",
    ],
    adHeadlines: [
      "{brand} | Best Dining in {city} · Book Table",
      "Flat 20% Off Direct Orders | {brand} Kitchen",
      "Family Dinner & Parties | Reserve Now",
    ],
    adDescriptions: [
      "Chef-crafted favourites made fresh to order. Cosy ambience & quick doorstep delivery.",
      "Private dining & group menus available for birthdays and office lunches. Reserve now.",
      "Order direct & save vs food apps. Check our menu and book tonight's table.",
    ],
    sitelinks: ["Menu", "Reserve Table", "Combos", "Order Direct"],
    cta: "Book Table",
    igPosts: [
      { tag: "Reel", headline: "Sizzling Platter Pour", kind: "reel" },
      { tag: "Offer", headline: "20% Direct Orders", kind: "post" },
      { tag: "Chef", headline: "Signature Main Dish", kind: "carousel" },
      { tag: "Dinner", headline: "Weekend Table Rush", kind: "post" },
      { tag: "Review", headline: "2,000+ 4.8★ Diners", kind: "post" },
      { tag: "Reel", headline: "Tandoor Flame Magic", kind: "reel" },
      { tag: "Group", headline: "Party Platters", kind: "post" },
      { tag: "Sweet", headline: "Warm Dessert Special", kind: "post" },
      { tag: "Book", headline: "Reserve In 1 Click", kind: "post" },
    ],
  },
  {
    id: "salon",
    name: "Salon & Spa",
    defaultDomain: "velvetglowstudio.in",
    defaultCity: "South Delhi",
    searchQuery: "best salon bridal makeup facial near me",
    tagline: "Bridal · Skin · Hair Transformations",
    titles: [
      "{brand} — Luxury Hair, Skin & Bridal Salon in {city}",
      "{brand} | Flat 20% Off First Glow Facial & Hair Spa",
      "Book Your Makeover Appointment — {brand}",
    ],
    descriptions: [
      "Pamper yourself with expert haircuts, glass-skin facials & flawless bridal makeovers at {brand}. Certified stylists & genuine global products.",
      "Rated 4.9★ by 400+ brides and regulars in {city}. Calm, hygienic suites & personalised care at {brand}. Book your slot online.",
      "Ready for a fresh look? Reserve your weekday or weekend appointment at {brand} with instant confirmation.",
    ],
    adHeadlines: [
      "{brand} Salon | 20% Off First Visit · Book Now",
      "Bridal Makeup & Skin Spa {city} | 4.9★ Rated",
      "Hair Keratin & Facials | Same-Day Slots",
    ],
    adDescriptions: [
      "Certified skin & hair experts using authentic global brands. Lock your preferred slot.",
      "Bridal trials & custom glow packages open for upcoming weddings. Call {brand} today.",
      "Calm, hygienic luxury experience in {city}. Book online in 20 seconds.",
    ],
    sitelinks: ["Hair Menu", "Skin Facials", "Bridal", "Book Slot"],
    cta: "Book Appointment",
    igPosts: [
      { tag: "Offer", headline: "20% First Facial", kind: "post" },
      { tag: "Reel", headline: "Bridal Glow in 60s", kind: "reel" },
      { tag: "Tip", headline: "3 SPF Myths Busted", kind: "carousel" },
      { tag: "Result", headline: "Before → After Hair", kind: "post" },
      { tag: "Review", headline: "400+ Happy Brides", kind: "post" },
      { tag: "Reel", headline: "Calm Studio Tour", kind: "reel" },
      { tag: "Guide", headline: "Pick Your Facial", kind: "carousel" },
      { tag: "Slots", headline: "Wedding Season Open", kind: "post" },
      { tag: "DM", headline: "DM 'GLOW' To Book", kind: "post" },
    ],
  },
  {
    id: "software",
    name: "Software & SaaS",
    defaultDomain: "flowstackhq.com",
    defaultCity: "Global",
    searchQuery: "best business automation software tool",
    tagline: "Automate Workflows · Save Hours Daily",
    titles: [
      "{brand} — All-in-One Automation Platform for Teams",
      "{brand} | Start Your Free 14-Day Trial Today",
      "Modern Workflow Software — {brand}",
    ],
    descriptions: [
      "Eliminate repetitive manual tasks and keep every team aligned with {brand}. Fast onboarding, powerful integrations & 99.9% uptime.",
      "Trusted by fast-growing teams worldwide to save 10+ hours every week. No credit card required — try {brand} free for 14 days.",
      "Clean dashboards, role permissions & live insights built for speed. Book a personalised demo with {brand}.",
    ],
    adHeadlines: [
      "{brand} Software | Start Free 14-Day Trial",
      "Automate Team Work | No Credit Card Needed",
      "Book Live Product Demo | {brand} Platform",
    ],
    adDescriptions: [
      "Replace messy spreadsheets with one clean workspace. Setup takes less than 5 minutes.",
      "Real-time tracking, smart alerts & instant reports. Loved by 1,000+ growing teams.",
      "Try free for 14 days or schedule a quick 15-min walkthrough with our experts.",
    ],
    sitelinks: ["Features", "Pricing", "Live Demo", "Start Free"],
    cta: "Start Free Trial",
    igPosts: [
      { tag: "Launch", headline: "Save 10 Hrs/Week", kind: "post" },
      { tag: "Reel", headline: "60s App Walkthrough", kind: "reel" },
      { tag: "Tip", headline: "Ditch 5 Messy Tools", kind: "carousel" },
      { tag: "Case", headline: "2× Faster Delivery", kind: "post" },
      { tag: "Free", headline: "14-Day Free Trial", kind: "post" },
      { tag: "Reel", headline: "Automation In Action", kind: "reel" },
      { tag: "New", headline: "Slack + CRM Sync", kind: "post" },
      { tag: "Review", headline: "4.9★ On G2 Reviews", kind: "post" },
      { tag: "Demo", headline: "Book 15-Min Tour", kind: "post" },
    ],
  },
  {
    id: "solar",
    name: "Solar & Energy",
    defaultDomain: "sungridenergy.in",
    defaultCity: "Delhi NCR",
    searchQuery: "rooftop solar panel installation subsidy",
    tagline: "Zero Bill Living · Subsidy Support",
    titles: [
      "{brand} — Rooftop Solar Installation & Subsidy Help",
      "{brand} | Cut Electricity Bills Up to 90%",
      "MNRE-Approved Solar Panels — {brand} {city}",
    ],
    descriptions: [
      "Switch to clean rooftop solar with {brand}. Tier-1 panels, net-metering paperwork, subsidy guidance & 25-year performance warranty.",
      "Lower your home or factory power bill permanently. Get a free roof survey & exact ROI payback sheet from {brand} in {city}.",
      "Fast 3-day installation with zero-hassle financing options. Power your future with {brand}.",
    ],
    adHeadlines: [
      "{brand} Solar | Cut Power Bills Up to 90%",
      "Rooftop Solar + Subsidy | Free Roof Survey",
      "25-Yr Panel Warranty | Get {brand} Quote",
    ],
    adDescriptions: [
      "Complete subsidy & net-metering documentation handled for you. Payback in ~3 years.",
      "For homes, societies & commercial roofs across {city}. Book free assessment today.",
      "Tier-1 high-efficiency panels with easy EMI. Call {brand} for custom savings plan.",
    ],
    sitelinks: ["Savings Calc", "Subsidy Info", "Commercial", "Free Survey"],
    cta: "Get Free Survey",
    igPosts: [
      { tag: "Save", headline: "₹14,000 → ₹800 Bill", kind: "post" },
      { tag: "Reel", headline: "3-Day Solar Install", kind: "reel" },
      { tag: "Guide", headline: "Claim Govt Subsidy", kind: "carousel" },
      { tag: "ROI", headline: "Payback in 3.2 Yrs", kind: "post" },
      { tag: "Trust", headline: "25-Yr Warranty", kind: "post" },
      { tag: "Reel", headline: "Before & After Roof", kind: "reel" },
      { tag: "Size", headline: "3kW vs 5kW Home?", kind: "carousel" },
      { tag: "Biz", headline: "Factory Solar Saves", kind: "post" },
      { tag: "Call", headline: "Free Roof Check", kind: "post" },
    ],
  },
  {
    id: "travel",
    name: "Travel & Tours",
    defaultDomain: "wanderroute.in",
    defaultCity: "India & Global",
    searchQuery: "best custom holiday tour packages",
    tagline: "Custom Trips · Flights, Stays & Visas",
    titles: [
      "{brand} — Custom Holiday & International Packages",
      "{brand} | Stress-Free Trips, Visas & Honeymoons",
      "Plan Your Next Escape — {brand}",
    ],
    descriptions: [
      "Explore curated Bali, Dubai, Europe & Kashmir packages by {brand}. Hand-picked hotels, private transfers, visa help & 24×7 trip support.",
      "No rushed group schedules — every itinerary tailored to your budget and pace. Get a custom trip quote from {brand} in 2 hours.",
      "Transparent pricing with zero surprise add-ons. Rated 4.9★ by 1,800+ happy travellers.",
    ],
    adHeadlines: [
      "{brand} Holidays | Custom Trips Starting ₹19,999",
      "Dubai, Bali & Europe | Free Custom Itinerary",
      "Visa + Hotels + Transfers | Book with {brand}",
    ],
    adDescriptions: [
      "Hand-picked 4★/5★ stays, private cabs & 24/7 WhatsApp concierge on every holiday.",
      "Tell us your dates & budget — get a tailored plan within 2 hours. Zero hidden fees.",
      "Honeymoon, family & corporate group deals live. Call {brand} now.",
    ],
    sitelinks: ["Dubai Deals", "Bali Trips", "Kashmir", "Get Itinerary"],
    cta: "Get Trip Quote",
    igPosts: [
      { tag: "Deal", headline: "Bali 5N From ₹49K", kind: "post" },
      { tag: "Reel", headline: "Sunset Over Ubud", kind: "reel" },
      { tag: "Guide", headline: "Visa-Free Countries", kind: "carousel" },
      { tag: "Trip", headline: "Kashmir In Bloom", kind: "post" },
      { tag: "Review", headline: "1,800+ Travellers", kind: "post" },
      { tag: "Reel", headline: "Packing Hacks 101", kind: "reel" },
      { tag: "Love", headline: "Honeymoon Picks", kind: "carousel" },
      { tag: "Care", headline: "24/7 Trip Support", kind: "post" },
      { tag: "DM", headline: "DM 'TRIP' For Plan", kind: "post" },
    ],
  },
  {
    id: "wedding",
    name: "Wedding Planner",
    defaultDomain: "utsavstudio.in",
    defaultCity: "Delhi & Jaipur",
    searchQuery: "best destination wedding planner india",
    tagline: "Décor · Venues · Full Coordination",
    titles: [
      "{brand} — Destination & Luxury Wedding Planners",
      "{brand} | Custom Décor, Venues & Seamless Events",
      "Plan Your Dream Wedding — {brand} {city}",
    ],
    descriptions: [
      "From venue scouting to floral mandaps & guest hospitality, {brand} handles every wedding detail seamlessly so your family enjoys every moment.",
      "Trusted across Delhi, Jaipur, Udaipur & Goa for breathtaking décor & on-budget execution. Book a free planning call with {brand}.",
      "2026–27 wedding slots now open. Transparent budgets, vetted vendors & unforgettable celebrations.",
    ],
    adHeadlines: [
      "{brand} Weddings | Free Planning Call & Budget",
      "Destination Weddings | Jaipur, Goa & Udaipur",
      "End-to-End Wedding Décor | Book {brand}",
    ],
    adDescriptions: [
      "Venue deals, designer mandaps, artist bookings & stress-free hospitality management.",
      "Custom weddings planned around your vision and exact budget. See our portfolio.",
      "Limited wedding dates left for the upcoming season. Call {brand} today.",
    ],
    sitelinks: ["Portfolio", "Destinations", "Budget Guide", "Book Call"],
    cta: "Book Free Call",
    igPosts: [
      { tag: "Reel", headline: "Mandap Reveal Moment", kind: "reel" },
      { tag: "Decor", headline: "Pastel Floral Entry", kind: "carousel" },
      { tag: "Save", headline: "Budget Breakdown", kind: "post" },
      { tag: "Venue", headline: "Top Jaipur Palaces", kind: "post" },
      { tag: "Review", headline: "“Zero Stress Day!”", kind: "post" },
      { tag: "Reel", headline: "Haldi Vibe Check", kind: "reel" },
      { tag: "Guide", headline: "6-Month Checklist", kind: "carousel" },
      { tag: "Team", headline: "Full Guest Care", kind: "post" },
      { tag: "Dates", headline: "2026 Slots Open", kind: "post" },
    ],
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
  { id: "cobalt", label: "Cobalt", primary: "#0B28F5", soft: "#E9EDFF", ink: "#040A1C", accent: "#7E98FF" },
  { id: "emerald", label: "Emerald", primary: "#0D6E52", soft: "#E6F4EF", ink: "#07261C", accent: "#5EC4A2" },
  { id: "terracotta", label: "Clay", primary: "#B84A27", soft: "#FCEEE8", ink: "#26120B", accent: "#E89A7D" },
  { id: "obsidian", label: "Gold", primary: "#141824", soft: "#F1EEE6", ink: "#0A0C12", accent: "#C99A2E" },
  { id: "berry", label: "Rose", primary: "#9B1D52", soft: "#FBEBF2", ink: "#2A0716", accent: "#DF7AA2" },
];

function cleanDomain(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .split("/")[0]
    .replace(/[^a-zA-Z0-9.-]/g, "")
    .toLowerCase();
}

function extractBrandName(rawUrl: string, fallbackDomain: string): string {
  const host = cleanDomain(rawUrl) || fallbackDomain;
  const base = host.split(".")[0] || "Your Brand";
  const spaced = base
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim();
  if (!spaced) return "Your Brand";
  return spaced
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function buildHandle(brand: string): string {
  return brand.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 18) || "yourbrand";
}

function getInitials(brand: string): string {
  const parts = brand.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "YB";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function fillTemplate(template: string, brand: string, city: string): string {
  return template.replace(/\{brand\}/g, brand).replace(/\{city\}/g, city);
}

export default function GrowthPreviewLab({ onNavigate }: GrowthPreviewLabProps) {
  const [activeTab, setActiveTab] = useState<LabTab>("serp");
  const [websiteInput, setWebsiteInput] = useState<string>("");
  const [selectedCatId, setSelectedCatId] = useState<string>("gym");
  const [customCategoryLabel, setCustomCategoryLabel] = useState<string | null>(null);
  const [variantIdx, setVariantIdx] = useState<number>(0);
  const [igPaletteId, setIgPaletteId] = useState<string>("cobalt");

  // Searchable Category Dropdown state
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [catQuery, setCatQuery] = useState("");
  const [highlightIdx, setHighlightIdx] = useState(0);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const activeCategory = useMemo(
    () => BUSINESS_CATEGORIES.find((c) => c.id === selectedCatId) ?? BUSINESS_CATEGORIES[0],
    [selectedCatId]
  );

  const filteredCategories = useMemo(() => {
    const q = catQuery.trim().toLowerCase();
    if (!q) return BUSINESS_CATEGORIES;
    const starts = BUSINESS_CATEGORIES.filter((c) => c.name.toLowerCase().startsWith(q));
    const includes = BUSINESS_CATEGORIES.filter(
      (c) => !c.name.toLowerCase().startsWith(q) && c.name.toLowerCase().includes(q)
    );
    return [...starts, ...includes];
  }, [catQuery]);

  const activePalette = useMemo(
    () => BRAND_PALETTES.find((p) => p.id === igPaletteId) ?? BRAND_PALETTES[0],
    [igPaletteId]
  );

  const effectiveDomain = cleanDomain(websiteInput) || activeCategory.defaultDomain;
  const brandName = extractBrandName(websiteInput, activeCategory.defaultDomain);
  const displayCatName = customCategoryLabel || activeCategory.name;
  const city = activeCategory.defaultCity;

  const autoTitle = customCategoryLabel
    ? `${brandName} — Best ${customCategoryLabel} Services in ${city}`
    : fillTemplate(activeCategory.titles[variantIdx % activeCategory.titles.length], brandName, city);

  const autoDesc = customCategoryLabel
    ? `Trusted ${customCategoryLabel.toLowerCase()} solutions by ${brandName}. Fast response, transparent pricing & 4.9★ customer reviews. Contact us today.`
    : fillTemplate(
        activeCategory.descriptions[variantIdx % activeCategory.descriptions.length],
        brandName,
        city
      );

  const autoAdHeadline = customCategoryLabel
    ? `${brandName} | Top ${customCategoryLabel} · Free Quote`
    : fillTemplate(
        activeCategory.adHeadlines[variantIdx % activeCategory.adHeadlines.length],
        brandName,
        city
      );

  const autoAdDesc = customCategoryLabel
    ? `Get reliable ${customCategoryLabel.toLowerCase()} help from ${brandName}. Call or enquire online now for fast availability.`
    : fillTemplate(
        activeCategory.adDescriptions[variantIdx % activeCategory.adDescriptions.length],
        brandName,
        city
      );

  const handleSelectCategory = (cat: BusinessCategory) => {
    setSelectedCatId(cat.id);
    setCustomCategoryLabel(null);
    setCatQuery("");
    setDropdownOpen(false);
    setVariantIdx(0);
  };

  const handleUseCustomCategory = (label: string) => {
    const clean = label.trim().slice(0, 36);
    if (!clean) return;
    setCustomCategoryLabel(clean.charAt(0).toUpperCase() + clean.slice(1));
    setCatQuery("");
    setDropdownOpen(false);
  };

  const handleCategoryKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!dropdownOpen && (e.key === "ArrowDown" || e.key === "Enter")) {
      setDropdownOpen(true);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIdx((i) => Math.min(i + 1, Math.max(0, filteredCategories.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredCategories[highlightIdx]) {
        handleSelectCategory(filteredCategories[highlightIdx]);
      } else if (catQuery.trim()) {
        handleUseCustomCategory(catQuery);
      }
    } else if (e.key === "Escape") {
      setDropdownOpen(false);
    }
  };

  const igPhotos = useMemo(
    () => getIgPhotosForCategory(selectedCatId, Boolean(customCategoryLabel)),
    [selectedCatId, customCategoryLabel]
  );

  const tabs: Array<{ id: LabTab; label: string }> = [
    { id: "serp", label: "Google Ranking" },
    { id: "instagram", label: "Instagram Feed" },
    { id: "ads", label: "Google Ads" },
  ];

  const ctaCopy: Record<LabTab, { text: string; btn: string }> = {
    serp: { text: `Want ${brandName} ranking #1 like this?`, btn: "Get This Ranking" },
    instagram: { text: `Want your Instagram looking this sharp?`, btn: "Build My Social Feed" },
    ads: { text: `Ready for daily leads & orders via Google Ads?`, btn: "Run My Google Ad" },
  };

  return (
    <section
      id="growth-preview-lab"
      className="relative bg-white text-[#040A1C] py-12 sm:py-16 border-b-[1.5px] border-[#040A1C] overflow-hidden"
    >
      {/* Faint architectural drafting grid & subtle warm-cool tonal atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(620px circle at 10% 12%, rgba(226, 217, 200, 0.42), transparent 65%), radial-gradient(560px circle at 92% 88%, rgba(11, 40, 245, 0.045), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(4,10,28,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(4,10,28,0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute -top-12 right-[18%] w-px h-[130%] bg-[#0B28F5]/12 -skew-x-[18deg]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
        {/* Compact Header + 3 Studio Tabs on One Clean Row */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block w-2 h-3 bg-[#0B28F5] -skew-x-[16deg]"
              />
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#5D6475]">
                Live Preview
              </span>
            </div>
            <h2 className="font-editorial font-bold uppercase text-4xl sm:text-5xl leading-[0.94] text-[#040A1C]">
              Explore. Experiment. Grow.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose a growth preview studio"
            className="grid grid-cols-3 sm:inline-flex rounded-2xl border border-[#DAD5CB] bg-[#F7F5F0] p-1.5 gap-1 shadow-[0_8px_22px_-16px_rgba(4,10,28,0.22)]"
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
                  className={`px-3 sm:px-4 py-2 rounded-xl text-center transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center gap-2 ${
                    isActive
                      ? "bg-[#040A1C] text-white shadow-[0_4px_12px_-4px_rgba(4,10,28,0.35)]"
                      : "bg-transparent text-[#3A4154] hover:text-[#040A1C] hover:bg-white/80"
                  }`}
                >
                  {tab.id === "serp" && <GoogleGLogo className="w-4 h-4 shrink-0" />}
                  {tab.id === "instagram" && <InstagramLogo className="w-4 h-4 shrink-0" />}
                  {tab.id === "ads" && <GoogleAdsLogo className="w-4 h-4 shrink-0" />}
                  <span className="font-sans font-semibold text-xs sm:text-[13px] whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Main Compact Studio Box — overflow visible so searchable dropdown isn't clipped */}
        <div className="rounded-2xl border border-[#CFCAC0] bg-[#F7F5F0] text-[#040A1C] shadow-[0_24px_60px_-28px_rgba(4,10,28,0.2)]">
          {/* Shared 1-Row Quick Input Strip (Only Website Link + Searchable Category Dropdown!) */}
          <div className="rounded-t-2xl bg-[#030818] text-white px-4 sm:px-6 py-4 border-b border-white/10 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            {/* Website Link Input */}
            <div className="md:col-span-5 space-y-1">
              <label
                htmlFor="lab-website-input"
                className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B4BCCB]"
              >
                Website Link
              </label>
              <div className="relative">
                <Globe
                  className="w-4 h-4 text-[#6E768A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="lab-website-input"
                  type="text"
                  value={websiteInput}
                  maxLength={70}
                  onChange={(e) => setWebsiteInput(e.target.value)}
                  placeholder={`e.g. ${activeCategory.defaultDomain}`}
                  className="w-full pl-9 pr-8 py-2.5 rounded-lg bg-white text-sm font-mono text-[#040A1C] placeholder:text-[#7B8396] border border-transparent focus:border-[#4F77FF] focus:outline-none"
                />
                {websiteInput && (
                  <button
                    type="button"
                    aria-label="Clear website link"
                    onClick={() => setWebsiteInput("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E768A] hover:text-[#040A1C] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Searchable Category Combobox */}
            <div className="md:col-span-5 space-y-1 relative" ref={dropdownRef}>
              <label
                htmlFor="lab-category-search"
                className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B4BCCB]"
              >
                Business Category
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#6E768A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="lab-category-search"
                  type="text"
                  role="combobox"
                  aria-expanded={dropdownOpen}
                  aria-controls="lab-category-listbox"
                  value={dropdownOpen ? catQuery : displayCatName}
                  onFocus={() => {
                    setDropdownOpen(true);
                    setCatQuery("");
                    setHighlightIdx(0);
                  }}
                  onChange={(e) => {
                    setCatQuery(e.target.value);
                    setDropdownOpen(true);
                    setHighlightIdx(0);
                  }}
                  onKeyDown={handleCategoryKeyDown}
                  placeholder="Type to search (e.g. Gym, Grocery)..."
                  className="w-full pl-9 pr-9 py-2.5 rounded-lg bg-white text-sm font-semibold text-[#040A1C] placeholder:text-[#7B8396] placeholder:font-normal border border-transparent focus:border-[#4F77FF] focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Toggle category list"
                  onClick={() => {
                    setDropdownOpen((prev) => !prev);
                    setCatQuery("");
                    setHighlightIdx(0);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5D6475] hover:text-[#040A1C] cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {dropdownOpen && (
                <ul
                  id="lab-category-listbox"
                  role="listbox"
                  className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-56 overflow-y-auto rounded-xl bg-white text-[#040A1C] border border-[#CFCAC0] shadow-[0_18px_36px_-14px_rgba(4,10,28,0.28)] py-1"
                >
                  {filteredCategories.map((cat, idx) => {
                    const isSelected = !customCategoryLabel && cat.id === selectedCatId;
                    const isActive = idx === highlightIdx;
                    return (
                      <li key={cat.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onMouseEnter={() => setHighlightIdx(idx)}
                          onClick={() => handleSelectCategory(cat)}
                          className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between cursor-pointer transition-colors ${
                            isActive
                              ? "bg-[#0B28F5] text-white"
                              : isSelected
                              ? "bg-[#E9EDFF] text-[#0B28F5] font-semibold"
                              : "text-[#040A1C] hover:bg-[#F7F5F0]"
                          }`}
                        >
                          <span>{cat.name}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                        </button>
                      </li>
                    );
                  })}
                  {catQuery.trim() && filteredCategories.length === 0 && (
                    <li>
                      <button
                        type="button"
                        onClick={() => handleUseCustomCategory(catQuery)}
                        className="w-full text-left px-3.5 py-2.5 text-sm font-semibold text-[#0B28F5] hover:bg-[#E9EDFF] cursor-pointer"
                      >
                        Use “{catQuery.trim()}”
                      </button>
                    </li>
                  )}
                </ul>
              )}
            </div>

            {/* Auto-Copy Regenerate / Shuffle Action */}
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => setVariantIdx((v) => v + 1)}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-[#F7F5F0] hover:bg-[#0B28F5] text-[#040A1C] hover:text-white text-xs font-sans font-semibold border border-white/15 cursor-pointer whitespace-nowrap transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                New Copy
              </button>
            </div>
          </div>

          {/* Live Stage Area — Tight, Zero Wasted Height */}
          <div className="p-4 sm:p-6 bg-[#F7F5F0] rounded-b-2xl">
            <AnimatePresence mode="wait">
              {/* TAB 1: GOOGLE SERP PREVIEW — DESKTOP + MOBILE SIDE-BY-SIDE */}
              {activeTab === "serp" && (
                <motion.div
                  key="serp"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >

                  {/* Dual Preview Grid: Desktop / Laptop (8 cols) + Mobile (4 cols) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                    {/* DESKTOP / LAPTOP PREVIEW */}
                    <div className="lg:col-span-8 flex flex-col">
                      <div className="flex items-center gap-1.5 mb-1.5 px-0.5 text-[#32394A]">
                        <Monitor className="w-3.5 h-3.5 text-[#4D5156]" aria-hidden="true" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                          Desktop / Laptop
                        </span>
                      </div>
                      <div className="flex-1 bg-white border-[1.5px] border-[#CFD6E0] rounded-xl overflow-hidden flex flex-col">
                        {/* Subtle browser top bar */}
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#F4F6F9] border-b border-[#E4E8EF]">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                            <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                            <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                          </div>
                          <div className="flex-1 max-w-[260px] mx-auto px-2.5 py-0.5 rounded bg-white border border-[#DCE1E8] text-[10px] font-mono text-[#5D6475] text-center truncate">
                            google.com/search
                          </div>
                          <span className="w-8" aria-hidden="true" />
                        </div>

                        <div className="p-4 sm:p-5 space-y-3.5 flex-1">
                          <div className="flex items-center gap-3 pb-3 border-b border-[#EEF0F4]">
                            <span className="font-sans font-extrabold text-[17px] tracking-tight select-none shrink-0">
                              <span className="text-[#4285F4]">G</span>
                              <span className="text-[#EA4335]">o</span>
                              <span className="text-[#FBBC05]">o</span>
                              <span className="text-[#4285F4]">g</span>
                              <span className="text-[#34A853]">l</span>
                              <span className="text-[#EA4335]">e</span>
                            </span>
                            <div className="flex-1 flex items-center justify-between gap-2 rounded-full border border-[#DFE1E5] bg-[#F8F9FA] px-3.5 py-1.5 text-xs text-[#202124] min-w-0">
                              <span className="truncate">
                                best {displayCatName.toLowerCase()} in {city.toLowerCase()}
                              </span>
                              <Search className="w-3.5 h-3.5 text-[#4285F4] shrink-0" aria-hidden="true" />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-full bg-[#040A1C] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                                {getInitials(brandName)}
                              </div>
                              <div className="min-w-0 leading-tight">
                                <p className="text-[13px] font-semibold text-[#202124] truncate">{brandName}</p>
                                <p className="text-[11px] text-[#4D5156] truncate">
                                  https://{effectiveDomain} › {displayCatName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                                </p>
                              </div>
                            </div>

                            <p className="font-sans text-[19px] sm:text-[20px] text-[#1A0DAB] leading-[1.28] pt-0.5 hover:underline cursor-default">
                              {autoTitle}
                            </p>

                            <p className="text-[13px] sm:text-[13.5px] leading-[1.52] text-[#4D5156]">
                              {autoDesc}
                            </p>

                            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[12.5px] text-[#1A0DAB]">
                              {activeCategory.sitelinks.map((link) => (
                                <span key={link} className="hover:underline cursor-default">
                                  {link}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* MOBILE PREVIEW */}
                    <div className="lg:col-span-4 flex flex-col">
                      <div className="flex items-center gap-1.5 mb-1.5 px-0.5 text-[#32394A]">
                        <Smartphone className="w-3.5 h-3.5 text-[#4D5156]" aria-hidden="true" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                          Mobile
                        </span>
                      </div>
                      <div className="flex-1 bg-white border-[2px] border-[#040A1C] rounded-2xl overflow-hidden flex flex-col shadow-[0_8px_20px_-14px_rgba(4,10,28,0.3)] max-w-[360px] lg:max-w-none w-full mx-auto">
                        {/* Subtle phone speaker bar */}
                        <div className="pt-2 pb-1.5 px-4 flex items-center justify-center bg-[#F8F9FB] border-b border-[#ECEFF3]" aria-hidden="true">
                          <span className="w-12 h-1 rounded-full bg-[#C8CED8]" />
                        </div>

                        <div className="p-3.5 space-y-2.5 flex-1">
                          <div className="flex flex-col items-center gap-2 pb-2.5 border-b border-[#EEF0F4]">
                            <span className="font-sans font-extrabold text-[15px] tracking-tight select-none leading-none">
                              <span className="text-[#4285F4]">G</span>
                              <span className="text-[#EA4335]">o</span>
                              <span className="text-[#FBBC05]">o</span>
                              <span className="text-[#4285F4]">g</span>
                              <span className="text-[#34A853]">l</span>
                              <span className="text-[#EA4335]">e</span>
                            </span>
                            <div className="w-full flex items-center justify-between gap-2 rounded-full border border-[#DFE1E5] bg-[#F8F9FA] px-3 py-1 text-[11px] text-[#202124] min-w-0">
                              <span className="truncate">
                                best {displayCatName.toLowerCase()} in {city.toLowerCase()}
                              </span>
                              <Search className="w-3 h-3 text-[#4285F4] shrink-0" aria-hidden="true" />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-[#040A1C] text-white text-[9px] font-bold flex items-center justify-center shrink-0">
                                {getInitials(brandName)}
                              </div>
                              <div className="min-w-0 leading-tight">
                                <p className="text-[12px] font-semibold text-[#202124] truncate">{brandName}</p>
                                <p className="text-[10px] text-[#4D5156] truncate">
                                  {effectiveDomain} › {displayCatName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                                </p>
                              </div>
                            </div>

                            <p className="font-sans text-[15px] text-[#1A0DAB] leading-[1.26] pt-0.5 line-clamp-2">
                              {autoTitle}
                            </p>

                            <p className="text-[11.5px] leading-[1.46] text-[#4D5156] line-clamp-3">
                              {autoDesc}
                            </p>

                            <div className="pt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#1A0DAB]">
                              {activeCategory.sitelinks.slice(0, 3).map((link) => (
                                <span key={link} className="whitespace-nowrap">
                                  {link}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: INSTAGRAM 9-POST FEED — DESKTOP + MOBILE SIDE-BY-SIDE WITH REAL PHOTOS */}
              {activeTab === "instagram" && (
                <motion.div
                  key="instagram"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
                >
                  {/* DESKTOP / LAPTOP INSTAGRAM PREVIEW */}
                  <div className="lg:col-span-8 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1.5 px-0.5 text-[#32394A]">
                      <div className="flex items-center gap-1.5">
                        <Monitor className="w-3.5 h-3.5 text-[#4D5156]" aria-hidden="true" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                          Desktop / Laptop
                        </span>
                      </div>

                      {/* Compact Brand Colour Swatch Selector */}
                      <div className="flex items-center gap-1.5">
                        {BRAND_PALETTES.map((pal) => {
                          const active = pal.id === igPaletteId;
                          return (
                            <button
                              key={pal.id}
                              type="button"
                              aria-label={`Select ${pal.label} accent`}
                              onClick={() => setIgPaletteId(pal.id)}
                              className={`w-4 h-4 rounded-full cursor-pointer transition-transform border ${
                                active
                                  ? "scale-110 border-[#040A1C] ring-2 ring-[#0B28F5]/30"
                                  : "border-black/15 hover:scale-105"
                              }`}
                              style={{ backgroundColor: pal.primary }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex-1 bg-white border-[1.5px] border-[#CFD6E0] rounded-xl overflow-hidden flex flex-col">
                      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#F4F6F9] border-b border-[#E4E8EF]">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                          <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                        </div>
                        <div className="flex-1 max-w-[260px] mx-auto px-2.5 py-0.5 rounded bg-white border border-[#DCE1E8] text-[10px] font-mono text-[#5D6475] text-center truncate">
                          instagram.com/{buildHandle(brandName)}
                        </div>
                        <span className="w-8" aria-hidden="true" />
                      </div>

                      <div className="p-3.5 sm:p-4 space-y-3 flex-1 flex flex-col">
                        {/* Desktop Profile Header */}
                        <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#EFEFEF]">
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className="w-12 h-12 rounded-full p-[2.5px] shrink-0"
                              style={{
                                background: `linear-gradient(135deg, ${activePalette.primary}, ${activePalette.accent})`,
                              }}
                            >
                              <div className="w-full h-full rounded-full overflow-hidden bg-white p-[1.5px]">
                                <img
                                  src={igPhotos[0]}
                                  alt={`${brandName} profile`}
                                  className="w-full h-full object-cover rounded-full"
                                />
                              </div>
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <p className="font-sans font-bold text-sm text-[#040A1C] truncate">
                                  @{buildHandle(brandName)}
                                </p>
                                <span
                                  className="w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0"
                                  style={{ backgroundColor: "#0095F6" }}
                                >
                                  <Check className="w-2.5 h-2.5 text-white stroke-[3]" aria-hidden="true" />
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5D6475] truncate">
                                <strong className="text-[#040A1C]">214</strong> posts ·{" "}
                                <strong className="text-[#040A1C]">18.4K</strong> followers ·{" "}
                                {displayCatName}
                              </p>
                            </div>
                          </div>

                          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                            <span
                              className="px-3 py-1 rounded-lg text-[11px] font-semibold text-white"
                              style={{ backgroundColor: activePalette.primary }}
                            >
                              Follow
                            </span>
                            <span className="px-3 py-1 rounded-lg text-[11px] font-semibold bg-[#EFEFEF] text-[#040A1C]">
                              Message
                            </span>
                          </div>
                        </div>

                        {/* Desktop 3×3 Real Photo Grid */}
                        <div className="grid grid-cols-3 gap-1.5 flex-1">
                          {activeCategory.igPosts.slice(0, 9).map((post, idx) => (
                            <div
                              key={`${activeCategory.id}-d-${idx}`}
                              className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#E9ECEF] group"
                            >
                              <img
                                src={igPhotos[idx % igPhotos.length]}
                                alt={post.headline}
                                loading="lazy"
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                              {(post.kind === "reel" || post.kind === "carousel") && (
                                <span className="absolute top-1.5 right-1.5 text-white drop-shadow">
                                  {post.kind === "reel" ? (
                                    <Film className="w-3.5 h-3.5" aria-hidden="true" />
                                  ) : (
                                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                                  )}
                                </span>
                              )}
                              <p className="absolute bottom-1 left-1.5 right-1.5 text-[10px] font-semibold text-white leading-tight truncate drop-shadow">
                                {post.headline}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* MOBILE INSTAGRAM PREVIEW */}
                  <div className="lg:col-span-4 flex flex-col">
                    <div className="flex items-center gap-1.5 mb-1.5 px-0.5 text-[#32394A]">
                      <Smartphone className="w-3.5 h-3.5 text-[#4D5156]" aria-hidden="true" />
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                        Mobile
                      </span>
                    </div>

                    <div className="flex-1 bg-white border-[2px] border-[#040A1C] rounded-2xl overflow-hidden flex flex-col shadow-[0_8px_20px_-14px_rgba(4,10,28,0.3)] max-w-[360px] lg:max-w-none w-full mx-auto">
                      <div className="pt-2 pb-1.5 px-4 flex items-center justify-center bg-[#F8F9FB] border-b border-[#ECEFF3]" aria-hidden="true">
                        <span className="w-12 h-1 rounded-full bg-[#C8CED8]" />
                      </div>

                      <div className="p-3 space-y-2.5 flex-1 flex flex-col">
                        {/* Mobile Top Handle Bar */}
                        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#F0F0F0]">
                          <div className="flex items-center gap-1 min-w-0">
                            <p className="font-sans font-bold text-xs text-[#040A1C] truncate">
                              {buildHandle(brandName)}
                            </p>
                            <span
                              className="w-3 h-3 rounded-full flex items-center justify-center shrink-0"
                              style={{ backgroundColor: "#0095F6" }}
                            >
                              <Check className="w-2 h-2 text-white stroke-[3]" aria-hidden="true" />
                            </span>
                          </div>
                          <InstagramLogo className="w-3.5 h-3.5 shrink-0" />
                        </div>

                        {/* Mobile Avatar + Stats */}
                        <div className="flex items-center gap-3">
                          <div
                            className="w-12 h-12 rounded-full p-[2px] shrink-0"
                            style={{
                              background: `linear-gradient(135deg, ${activePalette.primary}, ${activePalette.accent})`,
                            }}
                          >
                            <div className="w-full h-full rounded-full overflow-hidden bg-white p-[1.5px]">
                              <img
                                src={igPhotos[0]}
                                alt={`${brandName} mobile profile`}
                                className="w-full h-full object-cover rounded-full"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 flex-1 text-center">
                            <div>
                              <p className="text-[11px] font-bold text-[#040A1C] leading-none">214</p>
                              <p className="text-[9.5px] text-[#5D6475] mt-0.5">Posts</p>
                            </div>
                            <div>
                              <p className="text-[11px] font-bold text-[#040A1C] leading-none">18.4K</p>
                              <p className="text-[9.5px] text-[#5D6475] mt-0.5">Followers</p>
                            </div>
                            <div>
                              <p className="text-[11px] font-bold text-[#040A1C] leading-none">340</p>
                              <p className="text-[9.5px] text-[#5D6475] mt-0.5">Following</p>
                            </div>
                          </div>
                        </div>

                        <div className="text-[10.5px] leading-snug">
                          <p className="font-bold text-[#040A1C]">{brandName}</p>
                          <p className="text-[#5D6475] truncate">{displayCatName}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          <span
                            className="text-center py-1 rounded-md text-[10.5px] font-semibold text-white"
                            style={{ backgroundColor: activePalette.primary }}
                          >
                            Follow
                          </span>
                          <span className="text-center py-1 rounded-md text-[10.5px] font-semibold bg-[#EFEFEF] text-[#040A1C]">
                            Message
                          </span>
                        </div>

                        {/* Mobile 3×3 Real Photo Grid */}
                        <div className="grid grid-cols-3 gap-0.5 pt-0.5 flex-1">
                          {activeCategory.igPosts.slice(0, 9).map((post, idx) => (
                            <div
                              key={`${activeCategory.id}-m-${idx}`}
                              className="relative aspect-square overflow-hidden bg-[#E9ECEF]"
                            >
                              <img
                                src={igPhotos[idx % igPhotos.length]}
                                alt={post.headline}
                                loading="lazy"
                                className="w-full h-full object-cover object-top"
                              />
                              {post.kind === "reel" && (
                                <Film
                                  className="w-2.5 h-2.5 text-white drop-shadow absolute top-1 right-1"
                                  aria-hidden="true"
                                />
                              )}
                              {post.kind === "carousel" && (
                                <Layers
                                  className="w-2.5 h-2.5 text-white drop-shadow absolute top-1 right-1"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 3: GOOGLE ADS PREVIEW — DESKTOP + MOBILE SIDE-BY-SIDE */}
              {activeTab === "ads" && (
                <motion.div
                  key="ads"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >

                  {/* Dual Ad Preview Grid: Desktop / Laptop (8 cols) + Mobile (4 cols) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                    {/* DESKTOP / LAPTOP AD */}
                    <div className="lg:col-span-8 flex flex-col">
                      <div className="flex items-center gap-1.5 mb-1.5 px-0.5 text-[#32394A]">
                        <Monitor className="w-3.5 h-3.5 text-[#4D5156]" aria-hidden="true" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                          Desktop / Laptop
                        </span>
                      </div>
                      <div className="flex-1 bg-white border-[1.5px] border-[#CFD6E0] rounded-xl overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#F4F6F9] border-b border-[#E4E8EF]">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                            <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                            <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                          </div>
                          <div className="flex-1 max-w-[260px] mx-auto px-2.5 py-0.5 rounded bg-white border border-[#DCE1E8] text-[10px] font-mono text-[#5D6475] text-center truncate">
                            google.com · Sponsored Ad
                          </div>
                          <span className="w-8" aria-hidden="true" />
                        </div>

                        <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
                          <div className="space-y-2.5">
                            <p className="text-[12px] font-bold text-[#202124]">Sponsored</p>

                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-full bg-[#040A1C] text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                                {getInitials(brandName)}
                              </div>
                              <div className="min-w-0 leading-tight">
                                <p className="text-[13px] font-semibold text-[#202124] truncate">{brandName}</p>
                                <p className="text-[11px] text-[#4D5156] truncate">https://{effectiveDomain}</p>
                              </div>
                            </div>

                            <p className="font-sans text-[19px] sm:text-[20px] text-[#1A0DAB] leading-[1.28] hover:underline cursor-default">
                              {autoAdHeadline}
                            </p>

                            <p className="text-[13px] sm:text-[13.5px] leading-[1.52] text-[#4D5156]">
                              {autoAdDesc}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#EEF0F4]">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4D5156]">
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Star className="w-3.5 h-3.5 text-[#F4B400] fill-[#F4B400]" aria-hidden="true" />
                                4.9 rating
                              </span>
                              <span aria-hidden="true" className="text-[#DADCE0]">·</span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-[#5F6368]" aria-hidden="true" />
                                {city}
                              </span>
                              <span aria-hidden="true" className="text-[#DADCE0]">·</span>
                              <span className="inline-flex items-center gap-1 text-[#1A0DAB] font-semibold tabular-nums">
                                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                                Call Direct
                              </span>
                            </div>

                            <span className="px-3.5 py-1.5 text-xs font-semibold bg-[#E8F0FE] text-[#1A73E8] rounded-md">
                              {activeCategory.cta}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* MOBILE AD */}
                    <div className="lg:col-span-4 flex flex-col">
                      <div className="flex items-center gap-1.5 mb-1.5 px-0.5 text-[#32394A]">
                        <Smartphone className="w-3.5 h-3.5 text-[#4D5156]" aria-hidden="true" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                          Mobile
                        </span>
                      </div>
                      <div className="flex-1 bg-white border-[2px] border-[#040A1C] rounded-2xl overflow-hidden flex flex-col shadow-[0_8px_20px_-14px_rgba(4,10,28,0.3)] max-w-[360px] lg:max-w-none w-full mx-auto">
                        <div className="pt-2 pb-1.5 px-4 flex items-center justify-center bg-[#F8F9FB] border-b border-[#ECEFF3]" aria-hidden="true">
                          <span className="w-12 h-1 rounded-full bg-[#C8CED8]" />
                        </div>

                        <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                          <div className="space-y-1.5">
                            <p className="text-[10.5px] font-bold text-[#202124]">Sponsored</p>

                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-[#040A1C] text-white font-bold text-[9px] flex items-center justify-center shrink-0">
                                {getInitials(brandName)}
                              </div>
                              <div className="min-w-0 leading-tight">
                                <p className="text-[12px] font-semibold text-[#202124] truncate">{brandName}</p>
                                <p className="text-[10px] text-[#4D5156] truncate">{effectiveDomain}</p>
                              </div>
                            </div>

                            <p className="font-sans text-[15px] text-[#1A0DAB] leading-[1.26] line-clamp-2">
                              {autoAdHeadline}
                            </p>

                            <p className="text-[11.5px] leading-[1.46] text-[#4D5156] line-clamp-3">
                              {autoAdDesc}
                            </p>
                          </div>

                          <div className="space-y-2 pt-2 border-t border-[#EEF0F4]">
                            <div className="flex items-center justify-between gap-2 text-[11px] text-[#4D5156]">
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Star className="w-3 h-3 text-[#F4B400] fill-[#F4B400]" aria-hidden="true" />
                                4.9 · {city}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[#1A0DAB] font-semibold">
                                <Phone className="w-3 h-3" aria-hidden="true" />
                                Call
                              </span>
                            </div>
                            <span className="block w-full text-center px-3 py-1.5 text-[11px] font-semibold bg-[#E8F0FE] text-[#1A73E8] rounded-md">
                              {activeCategory.cta}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Single-Line Conversion Strip */}
            <div className="mt-4 pt-3.5 border-t border-[#D5D0C6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="font-sans font-bold text-sm text-[#040A1C]">
                {ctaCopy[activeTab].text}
              </p>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/contact");
                }}
                className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#040A1C] hover:bg-[#0B28F5] text-white text-xs sm:text-sm font-sans font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {ctaCopy[activeTab].btn}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
