import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { collection, getDocs, limit, query, where } from "firebase/firestore/lite";
import { publicDb } from "./firebase";
import {
  CASE_STUDIES,
  SERVICES,
  WORK_ITEMS,
  AGENCY_MEDIA,
  type AgencyService,
  type CaseStudyRecord,
  type WorkItem,
} from "../data/agencyData";
import { DEFAULT_SITE_PAGES, slugifyText, splitHeadlineLines } from "../data/cmsDefaults";
import { parseSectionsJson } from "../data/pageEditorSchemas";
import { useResolvedBlogImage, isFirestoreImageRef } from "./blogImages";
import type { CmsCaseStudy, CmsService, PortfolioItem, SitePage } from "../admin/types";

interface PublicCmsContextValue {
  pages: Map<string, SitePage>;
  services: AgencyService[];
  workItems: WorkItem[];
  caseStudies: CaseStudyRecord[];
  loaded: boolean;
}

const DEFAULT_PAGE_MAP = new Map<string, SitePage>(DEFAULT_SITE_PAGES.map((p) => [p.id, p]));

const PublicCmsContext = createContext<PublicCmsContextValue>({
  pages: DEFAULT_PAGE_MAP,
  services: SERVICES,
  workItems: WORK_ITEMS,
  caseStudies: CASE_STUDIES,
  loaded: false,
});

function isSafeImageUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  );
}

function isSafeHref(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  );
}

export function PublicCmsProvider({ children }: { children: ReactNode }) {
  const [pageRows, setPageRows] = useState<SitePage[]>([]);
  const [serviceRows, setServiceRows] = useState<CmsService[]>([]);
  const [portfolioRows, setPortfolioRows] = useState<PortfolioItem[]>([]);
  const [caseStudyRows, setCaseStudyRows] = useState<CmsCaseStudy[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadPublicCms() {
      try {
        const [pagesRes, servicesRes, portfolioRes, caseStudiesRes] = await Promise.allSettled([
          getDocs(query(collection(publicDb, "pages"), where("status", "==", "Published"), limit(25))),
          getDocs(query(collection(publicDb, "services"), where("status", "==", "Published"), limit(30))),
          getDocs(query(collection(publicDb, "portfolio"), where("status", "==", "Published"), limit(30))),
          getDocs(
            query(collection(publicDb, "caseStudies"), where("status", "==", "Published"), limit(30))
          ),
        ]);
        if (!active) return;
        if (pagesRes.status === "fulfilled") {
          setPageRows(pagesRes.value.docs.map((d) => d.data() as SitePage));
        }
        if (servicesRes.status === "fulfilled") {
          setServiceRows(servicesRes.value.docs.map((d) => d.data() as CmsService));
        }
        if (portfolioRes.status === "fulfilled") {
          setPortfolioRows(portfolioRes.value.docs.map((d) => d.data() as PortfolioItem));
        }
        if (caseStudiesRes.status === "fulfilled") {
          setCaseStudyRows(caseStudiesRes.value.docs.map((d) => d.data() as CmsCaseStudy));
        }
      } finally {
        if (active) setLoaded(true);
      }
    }
    void loadPublicCms();
    return () => {
      active = false;
    };
  }, []);

  const pages = useMemo(() => {
    const map = new Map<string, SitePage>(DEFAULT_PAGE_MAP);
    pageRows.forEach((row) => {
      const existing = map.get(row.id);
      if (existing) {
        map.set(row.id, {
          ...existing,
          ...row,
          heroTitle: row.heroTitle?.trim() ? row.heroTitle : existing.heroTitle,
          heroSubtitle: row.heroSubtitle?.trim() ? row.heroSubtitle : existing.heroSubtitle,
          metaTitle: row.metaTitle?.trim() ? row.metaTitle : existing.metaTitle,
          metaDescription: row.metaDescription?.trim()
            ? row.metaDescription
            : existing.metaDescription,
        });
      } else {
        map.set(row.id, row);
      }
    });
    return map;
  }, [pageRows]);

  const services = useMemo<AgencyService[]>(() => {
    if (serviceRows.length === 0) return SERVICES;
    const overrideMap = new Map<string, CmsService>(serviceRows.map((s) => [s.id, s]));
    const merged: AgencyService[] = SERVICES.map((base) => {
      const ov = overrideMap.get(base.id);
      if (!ov) return base;
      overrideMap.delete(base.id);
      return {
        ...base,
        title: ov.title?.trim() || base.title,
        shortDesc: ov.metaDescription?.trim() || ov.description?.trim() || base.shortDesc,
        fullDesc: ov.description?.trim() || base.fullDesc,
        image: isSafeImageUrl(ov.featuredImage) ? ov.featuredImage.trim() : base.image,
      };
    });
    overrideMap.forEach((extra) => {
      const nextNum = String(merged.length + 1).padStart(2, "0");
      merged.push({
        id: extra.id,
        number: nextNum,
        title: extra.title,
        shortDesc: extra.metaDescription?.trim() || extra.description?.slice(0, 140) || "",
        fullDesc: extra.description?.trim() || "",
        benefits: [],
        deliverables: [],
        image: isSafeImageUrl(extra.featuredImage)
          ? extra.featuredImage.trim()
          : AGENCY_MEDIA.serviceOnpage,
      });
    });
    return merged;
  }, [serviceRows]);

  const workItems = useMemo<WorkItem[]>(() => {
    if (portfolioRows.length === 0) return WORK_ITEMS;
    const overrideMap = new Map<string, PortfolioItem>(portfolioRows.map((p) => [p.id, p]));
    const allowedCategories = new Set(["SEO", "Case Study", "Audit Framework", "Web"]);
    const normalizeCat = (raw: string): WorkItem["category"] =>
      allowedCategories.has(raw) ? (raw as WorkItem["category"]) : "Case Study";

    const merged: WorkItem[] = WORK_ITEMS.map((base) => {
      const ov = overrideMap.get(base.id);
      if (!ov) return base;
      overrideMap.delete(base.id);
      return {
        ...base,
        title: ov.title?.trim() || base.title,
        client: ov.client?.trim() || base.client,
        category: normalizeCat(ov.category),
        summary: ov.summary?.trim() || base.summary,
        href: isSafeHref(ov.url) ? ov.url.trim() : base.href,
      };
    });
    overrideMap.forEach((extra) => {
      merged.push({
        id: extra.id,
        title: extra.title,
        client: extra.client,
        category: normalizeCat(extra.category),
        summary: extra.summary,
        image: AGENCY_MEDIA.workSeo,
        isScreenshot: false,
        href: isSafeHref(extra.url) ? extra.url.trim() : "/case-studies",
      });
    });
    return merged;
  }, [portfolioRows]);

  const caseStudies = useMemo<CaseStudyRecord[]>(() => {
    if (caseStudyRows.length === 0) return CASE_STUDIES;
    const overrideMap = new Map<string, CmsCaseStudy>(caseStudyRows.map((c) => [c.id, c]));
    const merged: CaseStudyRecord[] = CASE_STUDIES.map((base) => {
      const ov = overrideMap.get(base.slug);
      if (!ov) return base;
      overrideMap.delete(base.slug);
      const executionLines = (ov.execution || "")
        .split(/\r?\n/)
        .map((line) => line.replace(/^[-*]\s*/, "").trim())
        .filter(Boolean);
      return {
        ...base,
        title: ov.title?.trim() || base.title,
        client: ov.client?.trim() || base.client,
        industry: ov.industry?.trim() || base.industry,
        summary: ov.overview?.trim() || base.summary,
        challenge: ov.challenge?.trim() || base.challenge,
        strategy: ov.strategy?.trim() || base.strategy,
        execution: executionLines.length > 0 ? executionLines : base.execution,
        resultsSummary: ov.results?.trim() || base.resultsSummary,
      };
    });
    overrideMap.forEach((extra) => {
      const slug = slugifyText(extra.id || extra.title) || extra.id;
      const executionLines = (extra.execution || "")
        .split(/\r?\n/)
        .map((line) => line.replace(/^[-*]\s*/, "").trim())
        .filter(Boolean);
      merged.push({
        slug,
        title: extra.title,
        client: extra.client || extra.title,
        industry: extra.industry || "Digital Marketing",
        type: "Case Study",
        heroImage: AGENCY_MEDIA.workSeo,
        summary: extra.overview || "",
        challenge: extra.challenge || "",
        strategy: extra.strategy || "",
        execution: executionLines,
        teamScopeNote: extra.screenshotLabel || "Published via MohanInsights CMS.",
        resultsSummary: extra.results || "",
        tools: ["Google Search Console"],
      });
    });
    return merged;
  }, [caseStudyRows]);

  const value = useMemo(
    () => ({ pages, services, workItems, caseStudies, loaded }),
    [pages, services, workItems, caseStudies, loaded]
  );

  return <PublicCmsContext.Provider value={value}>{children}</PublicCmsContext.Provider>;
}

export function usePublicCms() {
  return useContext(PublicCmsContext);
}

export function useResolvedCmsImage(overrideSrc: string | undefined, fallbackSrc: string): string {
  const trimmed = overrideSrc?.trim() ?? "";
  const isRef = isFirestoreImageRef(trimmed);
  const { url, failed } = useResolvedBlogImage(isRef ? trimmed : undefined);
  if (!trimmed) return fallbackSrc;
  if (isRef) return url && !failed ? url : fallbackSrc;
  if (isSafeImageUrl(trimmed)) return trimmed;
  return fallbackSrc;
}

export function usePageContent(pageId: string) {
  const { pages } = usePublicCms();
  const page = pages.get(pageId) ?? DEFAULT_PAGE_MAP.get(pageId);
  const heroTitle = page?.heroTitle ?? "";
  const heroLines = splitHeadlineLines(heroTitle);
  const sections = useMemo(() => parseSectionsJson(page?.sectionsJson), [page?.sectionsJson]);
  return {
    page,
    heroTitle,
    heroLines,
    heroSubtitle: page?.heroSubtitle ?? "",
    heroImage: page?.heroImage ?? "",
    sections,
    metaTitle: page?.metaTitle ?? "",
    metaDescription: page?.metaDescription ?? "",
  };
}
