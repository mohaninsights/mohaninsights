import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import { onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from "firebase/firestore";
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  OWNER_ADMIN_EMAIL,
  sanitizeDocId,
  testConnection,
} from "../lib/firebase";
import type {
  AdminRoute,
  Lead,
  Client,
  AgencyProject,
  AgencyTask,
  TeamMember,
  CmsService,
  PortfolioItem,
  CmsCaseStudy,
  BlogPost,
  SitePage,
  ContactEvent,
  TestimonialItem,
  MediaAsset,
  Invoice,
  ActivityEntry,
  AgencySettings,
  TeamRole,
  ToastMessage,
} from "./types";
import {
  INITIAL_LEADS,
  INITIAL_CLIENTS,
  INITIAL_PROJECTS,
  INITIAL_TASKS,
  INITIAL_TEAM,
  INITIAL_SERVICES,
  INITIAL_PORTFOLIO,
  INITIAL_CASE_STUDIES,
  INITIAL_BLOG_POSTS,
  INITIAL_PAGES,
  INITIAL_TESTIMONIALS,
  INITIAL_MEDIA,
  INITIAL_INVOICES,
  INITIAL_SETTINGS,
  INITIAL_ROLE_PERMISSIONS,
} from "./mockData";

interface ConfirmState {
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
}

interface AdminContextValue {
  route: AdminRoute;
  navigate: (next: AdminRoute) => void;
  globalSearch: string;
  setGlobalSearch: (v: string) => void;

  // Auth & DB state
  authReady: boolean;
  user: User | null;
  isAuthorizedAdmin: boolean;
  dbLoading: boolean;
  dbError: string | null;
  authError: string | null;
  isSeeded: boolean;
  isSeeding: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  seedStarterData: () => Promise<void>;

  leads: Lead[];
  setLeads: Dispatch<SetStateAction<Lead[]>>;
  clients: Client[];
  setClients: Dispatch<SetStateAction<Client[]>>;
  projects: AgencyProject[];
  setProjects: Dispatch<SetStateAction<AgencyProject[]>>;
  tasks: AgencyTask[];
  setTasks: Dispatch<SetStateAction<AgencyTask[]>>;
  team: TeamMember[];
  setTeam: Dispatch<SetStateAction<TeamMember[]>>;
  services: CmsService[];
  setServices: Dispatch<SetStateAction<CmsService[]>>;
  portfolio: PortfolioItem[];
  setPortfolio: Dispatch<SetStateAction<PortfolioItem[]>>;
  caseStudies: CmsCaseStudy[];
  setCaseStudies: Dispatch<SetStateAction<CmsCaseStudy[]>>;
  blogPosts: BlogPost[];
  setBlogPosts: Dispatch<SetStateAction<BlogPost[]>>;
  saveBlogPost: (
    post: BlogPost,
    isNew: boolean
  ) => Promise<{ ok: boolean; error?: string; post?: BlogPost }>;
  deleteBlogPost: (id: string) => Promise<{ ok: boolean; error?: string }>;
  hasUnsavedChanges: boolean;
  setHasUnsavedChanges: (dirty: boolean) => void;
  pages: SitePage[];
  setPages: Dispatch<SetStateAction<SitePage[]>>;
  savePage: (page: SitePage) => Promise<{ ok: boolean; error?: string; page?: SitePage }>;
  contactEvents: ContactEvent[];
  deleteContactEvent: (id: string) => Promise<{ ok: boolean; error?: string }>;
  refreshContactEvents: () => Promise<void>;
  testimonials: TestimonialItem[];
  setTestimonials: Dispatch<SetStateAction<TestimonialItem[]>>;
  media: MediaAsset[];
  setMedia: Dispatch<SetStateAction<MediaAsset[]>>;
  invoices: Invoice[];
  setInvoices: Dispatch<SetStateAction<Invoice[]>>;
  activities: ActivityEntry[];
  settings: AgencySettings;
  setSettings: Dispatch<SetStateAction<AgencySettings>>;
  rolePermissions: Record<TeamRole, Record<string, boolean>>;
  setRolePermissions: Dispatch<SetStateAction<Record<TeamRole, Record<string, boolean>>>>;

  logActivity: (action: string, module: string) => void;
  notify: (title: string, tone?: ToastMessage["tone"]) => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  confirmState: ConfirmState | null;
  requestConfirm: (state: ConfirmState) => void;
  closeConfirm: () => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export const VALID_ADMIN_ROUTES: AdminRoute[] = [
  "dashboard",
  "leads",
  "contact-activity",
  "clients",
  "projects",
  "tasks",
  "team",
  "page-home",
  "page-services",
  "page-case-studies",
  "page-work",
  "page-blogs",
  "page-about",
  "page-contact",
  "page-founder",
  "services",
  "portfolio",
  "case-studies",
  "blog",
  "pages",
  "testimonials",
  "media",
  "invoices",
  "reports",
  "seo-settings",
  "website-settings",
  "roles",
  "activity-logs",
];

export function pathToAdminRoute(pathname: string): AdminRoute {
  const cleaned = pathname.replace(/^\/admin\/?/, "").replace(/\/+$/, "");
  if (!cleaned) return "dashboard";
  if (VALID_ADMIN_ROUTES.includes(cleaned as AdminRoute)) {
    return cleaned as AdminRoute;
  }
  return "dashboard";
}

export function adminRouteToPath(route: AdminRoute): string {
  return route === "dashboard" ? "/admin" : `/admin/${route}`;
}

function clampStr(v: unknown, max: number): string {
  return String(v ?? "").slice(0, max);
}

function clampNum(v: unknown, min: number, max: number): number {
  const n = Number(v);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function sanitizeLead(item: Lead): Lead {
  return {
    id: sanitizeDocId(item.id),
    name: clampStr(item.name || "Untitled Lead", 140),
    company: clampStr(item.company, 160),
    email: clampStr(item.email || "unknown@example.com", 160),
    country: clampStr(item.country, 100),
    service: clampStr(item.service, 140),
    source: clampStr(item.source, 120),
    status: item.status,
    followUpDate: clampStr(item.followUpDate, 40),
    assignedTo: clampStr(item.assignedTo, 120),
    estimatedValue: clampNum(item.estimatedValue, 0, 100000000),
    notes: clampStr(item.notes, 3000),
    createdAt: clampStr(item.createdAt, 40),
  };
}

function sanitizeClient(item: Client): Client {
  return {
    id: sanitizeDocId(item.id),
    name: clampStr(item.name || "Unnamed Client", 140),
    company: clampStr(item.company || "Company", 160),
    country: clampStr(item.country, 100),
    email: clampStr(item.email, 160),
    phone: clampStr(item.phone, 60),
    website: clampStr(item.website, 300),
    status: item.status,
    joinedDate: clampStr(item.joinedDate, 40),
    notes: (item.notes || []).slice(0, 50),
    documents: (item.documents || []).slice(0, 50),
  };
}

function sanitizeProject(item: AgencyProject): AgencyProject {
  return {
    id: sanitizeDocId(item.id),
    name: clampStr(item.name || "Untitled Project", 180),
    clientId: clampStr(item.clientId, 128),
    clientName: clampStr(item.clientName, 160),
    serviceType: clampStr(item.serviceType, 120),
    startDate: clampStr(item.startDate, 40),
    deadline: clampStr(item.deadline, 40),
    status: item.status,
    assignedMembers: (item.assignedMembers || []).slice(0, 20).map((m) => clampStr(m, 120)),
    progress: clampNum(item.progress, 0, 100),
    summary: clampStr(item.summary, 2000),
  };
}

function sanitizeTask(item: AgencyTask): AgencyTask {
  return {
    id: sanitizeDocId(item.id),
    title: clampStr(item.title || "Untitled Task", 200),
    description: clampStr(item.description, 2000),
    assignedTo: clampStr(item.assignedTo, 120),
    projectId: clampStr(item.projectId, 128),
    projectName: clampStr(item.projectName, 180),
    priority: item.priority,
    dueDate: clampStr(item.dueDate, 40),
    status: item.status,
  };
}

function sanitizeTeamMember(item: TeamMember): TeamMember {
  return {
    id: sanitizeDocId(item.id),
    name: clampStr(item.name || "Team Member", 140),
    email: clampStr(item.email || "member@example.com", 160),
    role: item.role,
    status: item.status,
    assignedProjects: clampNum(item.assignedProjects, 0, 500),
    joinedDate: clampStr(item.joinedDate, 40),
  };
}

function sanitizeService(item: CmsService): CmsService {
  return {
    id: sanitizeDocId(item.id),
    title: clampStr(item.title || "Service", 160),
    description: clampStr(item.description, 2000),
    featuredImage: clampStr(item.featuredImage, 300),
    metaTitle: clampStr(item.metaTitle, 180),
    metaDescription: clampStr(item.metaDescription, 400),
    status: item.status,
  };
}

function sanitizePortfolio(item: PortfolioItem): PortfolioItem {
  return {
    id: sanitizeDocId(item.id),
    title: clampStr(item.title || "Portfolio Item", 180),
    client: clampStr(item.client, 160),
    category: clampStr(item.category, 120),
    url: clampStr(item.url, 300),
    status: item.status,
    summary: clampStr(item.summary, 2000),
  };
}

function sanitizeCaseStudy(item: CmsCaseStudy): CmsCaseStudy {
  return {
    id: sanitizeDocId(item.id),
    title: clampStr(item.title || "Case Study", 200),
    client: clampStr(item.client, 160),
    industry: clampStr(item.industry, 140),
    overview: clampStr(item.overview, 3000),
    challenge: clampStr(item.challenge, 3000),
    strategy: clampStr(item.strategy, 3000),
    execution: clampStr(item.execution, 3000),
    results: clampStr(item.results, 3000),
    screenshotLabel: clampStr(item.screenshotLabel, 200),
    metaTitle: clampStr(item.metaTitle, 180),
    metaDescription: clampStr(item.metaDescription, 400),
    status: item.status,
  };
}

function sanitizeBlogPost(item: BlogPost): BlogPost {
  const safeSlug =
    item.slug
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 180) || `post-${Date.now()}`;
  return {
    id: sanitizeDocId(item.id),
    title: clampStr(item.title || "Untitled Post", 220),
    slug: safeSlug,
    category: clampStr(item.category, 100),
    tags: clampStr(item.tags, 300),
    featuredImage: clampStr(item.featuredImage, 1000),
    content: clampStr(item.content, 50000),
    metaTitle: clampStr(item.metaTitle, 180),
    metaDescription: clampStr(item.metaDescription, 400),
    status: item.status,
    updatedAt: clampStr(item.updatedAt, 40),
  };
}

function sanitizePage(item: SitePage): SitePage {
  const base: SitePage = {
    id: sanitizeDocId(item.id),
    name: clampStr(item.name || "Page", 120),
    path: clampStr(item.path || "/", 160),
    heroTitle: clampStr(item.heroTitle, 240),
    heroSubtitle: clampStr(item.heroSubtitle, 600),
    metaTitle: clampStr(item.metaTitle, 180),
    metaDescription: clampStr(item.metaDescription, 400),
    status: item.status,
    updatedAt: clampStr(item.updatedAt, 40),
  };
  if (typeof item.heroImage === "string") {
    base.heroImage = clampStr(item.heroImage, 1000);
  }
  if (typeof item.sectionsJson === "string") {
    base.sectionsJson = clampStr(item.sectionsJson, 16000);
  }
  return base;
}

function sanitizeTestimonial(item: TestimonialItem): TestimonialItem {
  return {
    id: sanitizeDocId(item.id),
    name: clampStr(item.name || "Client", 140),
    role: clampStr(item.role, 140),
    company: clampStr(item.company, 160),
    country: clampStr(item.country, 100),
    quote: clampStr(item.quote || "Draft quote", 2000),
    status: item.status,
  };
}

function sanitizeMedia(item: MediaAsset): MediaAsset {
  return {
    id: sanitizeDocId(item.id),
    name: clampStr(item.name || "Asset", 200),
    type: item.type,
    category: item.category,
    size: clampStr(item.size, 40),
    // Never persist ephemeral blob: ObjectURLs into Firestore
    url: item.url.startsWith("blob:") ? "" : clampStr(item.url, 500),
    uploadedAt: clampStr(item.uploadedAt, 40),
  };
}

function sanitizeInvoice(item: Invoice): Invoice {
  return {
    id: sanitizeDocId(item.id),
    number: clampStr(item.number || "INV-001", 60),
    clientName: clampStr(item.clientName || "Client", 160),
    issueDate: clampStr(item.issueDate, 40),
    dueDate: clampStr(item.dueDate, 40),
    amount: clampNum(item.amount, 0, 100000000),
    currency: item.currency,
    status: item.status,
    notes: clampStr(item.notes, 2000),
  };
}

function sanitizeSettings(item: AgencySettings): AgencySettings {
  return {
    agencyName: clampStr(item.agencyName, 120),
    tagline: clampStr(item.tagline, 240),
    email: clampStr(item.email, 160),
    phone: clampStr(item.phone, 60),
    location: clampStr(item.location, 160),
    upworkUrl: clampStr(item.upworkUrl, 300),
    linkedinUrl: clampStr(item.linkedinUrl, 300),
    githubUrl: clampStr(item.githubUrl, 300),
    defaultMetaTitle: clampStr(item.defaultMetaTitle, 180),
    defaultMetaDescription: clampStr(item.defaultMetaDescription, 400),
    canonicalBase: clampStr(item.canonicalBase, 300),
    robotsIndex: Boolean(item.robotsIndex),
    sitemapEnabled: Boolean(item.sitemapEnabled),
    notifyNewLeads: Boolean(item.notifyNewLeads),
    notifyTaskDeadlines: Boolean(item.notifyTaskDeadlines),
    notifyInvoiceOverdue: Boolean(item.notifyInvoiceOverdue),
    weeklySummaryEmail: Boolean(item.weeklySummaryEmail),
  };
}

export function AdminProvider({
  route,
  navigate,
  children,
}: {
  route: AdminRoute;
  navigate: (next: AdminRoute) => void;
  children: ReactNode;
}) {
  const [globalSearch, setGlobalSearch] = useState("");
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [dbLoading, setDbLoading] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSeeded, setIsSeeded] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);

  const [leads, setLeadsState] = useState<Lead[]>([]);
  const [clients, setClientsState] = useState<Client[]>([]);
  const [projects, setProjectsState] = useState<AgencyProject[]>([]);
  const [tasks, setTasksState] = useState<AgencyTask[]>([]);
  const [team, setTeamState] = useState<TeamMember[]>([]);
  const [services, setServicesState] = useState<CmsService[]>([]);
  const [portfolio, setPortfolioState] = useState<PortfolioItem[]>([]);
  const [caseStudies, setCaseStudiesState] = useState<CmsCaseStudy[]>([]);
  const [blogPosts, setBlogPostsState] = useState<BlogPost[]>([]);
  const [pages, setPagesState] = useState<SitePage[]>([]);
  const [contactEvents, setContactEventsState] = useState<ContactEvent[]>([]);
  const [testimonials, setTestimonialsState] = useState<TestimonialItem[]>([]);
  const [media, setMediaState] = useState<MediaAsset[]>([]);
  const [invoices, setInvoicesState] = useState<Invoice[]>([]);
  const [activities, setActivitiesState] = useState<ActivityEntry[]>([]);
  const [settings, setSettingsState] = useState<AgencySettings>(INITIAL_SETTINGS);
  const [rolePermissions, setRolePermissionsState] = useState<
    Record<TeamRole, Record<string, boolean>>
  >(INITIAL_ROLE_PERMISSIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChangesState] = useState(false);

  const isAuthorizedRef = useRef(false);
  isAuthorizedRef.current = isAuthorizedAdmin;
  const loadedForUidRef = useRef<string | null>(null);
  const loadingWorkspaceRef = useRef(false);
  const unsavedRef = useRef(false);

  const setHasUnsavedChanges = useCallback((dirty: boolean) => {
    unsavedRef.current = dirty;
    setHasUnsavedChangesState(dirty);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((title: string, tone: ToastMessage["tone"] = "success") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const requestConfirm = useCallback((state: ConfirmState) => {
    setConfirmState(state);
  }, []);

  const closeConfirm = useCallback(() => {
    setConfirmState(null);
  }, []);

  const guardedNavigate = useCallback(
    (next: AdminRoute) => {
      if (next === route) return;
      if (unsavedRef.current) {
        setConfirmState({
          title: "Unsaved Changes",
          description:
            "You have unsaved blog edits. Leaving this page will close the editor (your latest auto-saved browser draft will still be available when you return).",
          confirmLabel: "Leave Page",
          onConfirm: () => {
            unsavedRef.current = false;
            setHasUnsavedChangesState(false);
            navigate(next);
          },
        });
        return;
      }
      navigate(next);
    },
    [navigate, route]
  );

  // Test Firestore connectivity once on mount
  useEffect(() => {
    void testConnection();
  }, []);

  // Generic diff-based Firestore writer for collection state setters
  const makeSyncedSetter = useCallback(
    <T extends { id: string }>(
      collectionName: string,
      stateSetter: Dispatch<SetStateAction<T[]>>,
      sanitize: (item: T) => T
    ): Dispatch<SetStateAction<T[]>> => {
      return (updater) => {
        stateSetter((prev) => {
          const nextRaw =
            typeof updater === "function"
              ? (updater as (current: T[]) => T[])(prev)
              : updater;
          const next = nextRaw.map((item) => ({
            ...item,
            id: sanitizeDocId(item.id),
          }));

          if (isAuthorizedRef.current) {
            const prevMap = new Map<string, T>(prev.map((item) => [item.id, item]));
            const nextMap = new Map<string, T>(next.map((item) => [item.id, item]));

            // Created or modified docs
            next.forEach((item) => {
              const oldItem = prevMap.get(item.id);
              const payload = sanitize(item);
              const oldPayload = oldItem ? sanitize(oldItem) : null;
              if (!oldPayload || JSON.stringify(payload) !== JSON.stringify(oldPayload)) {
                const path = `${collectionName}/${payload.id}`;
                setDoc(doc(db, collectionName, payload.id), payload).catch((err) => {
                  try {
                    handleFirestoreError(
                      err,
                      oldItem ? OperationType.UPDATE : OperationType.CREATE,
                      path
                    );
                  } catch {
                    notify(`Failed to save ${collectionName} change to database`, "error");
                  }
                });
              }
            });

            // Deleted docs
            prev.forEach((oldItem) => {
              if (!nextMap.has(oldItem.id)) {
                const path = `${collectionName}/${oldItem.id}`;
                deleteDoc(doc(db, collectionName, oldItem.id)).catch((err) => {
                  try {
                    handleFirestoreError(err, OperationType.DELETE, path);
                  } catch {
                    notify(`Failed to delete ${collectionName} item from database`, "error");
                  }
                });
              }
            });
          }

          return next;
        });
      };
    },
    [notify]
  );

  const setLeads = useCallback(
    (u: SetStateAction<Lead[]>) =>
      makeSyncedSetter<Lead>("leads", setLeadsState, sanitizeLead)(u),
    [makeSyncedSetter]
  );
  const setClients = useCallback(
    (u: SetStateAction<Client[]>) =>
      makeSyncedSetter<Client>("clients", setClientsState, sanitizeClient)(u),
    [makeSyncedSetter]
  );
  const setProjects = useCallback(
    (u: SetStateAction<AgencyProject[]>) =>
      makeSyncedSetter<AgencyProject>("projects", setProjectsState, sanitizeProject)(u),
    [makeSyncedSetter]
  );
  const setTasks = useCallback(
    (u: SetStateAction<AgencyTask[]>) =>
      makeSyncedSetter<AgencyTask>("tasks", setTasksState, sanitizeTask)(u),
    [makeSyncedSetter]
  );
  const setTeam = useCallback(
    (u: SetStateAction<TeamMember[]>) =>
      makeSyncedSetter<TeamMember>("team", setTeamState, sanitizeTeamMember)(u),
    [makeSyncedSetter]
  );
  const setServices = useCallback(
    (u: SetStateAction<CmsService[]>) =>
      makeSyncedSetter<CmsService>("services", setServicesState, sanitizeService)(u),
    [makeSyncedSetter]
  );
  const setPortfolio = useCallback(
    (u: SetStateAction<PortfolioItem[]>) =>
      makeSyncedSetter<PortfolioItem>("portfolio", setPortfolioState, sanitizePortfolio)(u),
    [makeSyncedSetter]
  );
  const setCaseStudies = useCallback(
    (u: SetStateAction<CmsCaseStudy[]>) =>
      makeSyncedSetter<CmsCaseStudy>("caseStudies", setCaseStudiesState, sanitizeCaseStudy)(u),
    [makeSyncedSetter]
  );
  const setBlogPosts = useCallback(
    (u: SetStateAction<BlogPost[]>) =>
      makeSyncedSetter<BlogPost>("blogPosts", setBlogPostsState, sanitizeBlogPost)(u),
    [makeSyncedSetter]
  );

  const saveBlogPost = useCallback(
    async (
      post: BlogPost,
      isNew: boolean
    ): Promise<{ ok: boolean; error?: string; post?: BlogPost }> => {
      if (!isAuthorizedRef.current) {
        return {
          ok: false,
          error: "Your admin session is no longer active. Please sign in again.",
        };
      }
      const payload = sanitizeBlogPost(post);
      try {
        await setDoc(doc(db, "blogPosts", payload.id), payload);
        setBlogPostsState((prev) =>
          isNew || !prev.some((b) => b.id === payload.id)
            ? [payload, ...prev.filter((b) => b.id !== payload.id)]
            : prev.map((b) => (b.id === payload.id ? payload : b))
        );
        return { ok: true, post: payload };
      } catch (err) {
        const message =
          err instanceof Error && err.message
            ? err.message
            : "Could not save blog post to Firestore.";
        try {
          handleFirestoreError(
            err,
            isNew ? OperationType.CREATE : OperationType.UPDATE,
            `blogPosts/${payload.id}`
          );
        } catch {
          // Error logged via structured handler; return clean error to keep form open
        }
        return { ok: false, error: message };
      }
    },
    []
  );

  const deleteBlogPost = useCallback(
    async (id: string): Promise<{ ok: boolean; error?: string }> => {
      if (!isAuthorizedRef.current) {
        return { ok: false, error: "Your admin session is no longer active." };
      }
      const docId = sanitizeDocId(id);
      try {
        await deleteDoc(doc(db, "blogPosts", docId));
        setBlogPostsState((prev) => prev.filter((b) => b.id !== docId));
        return { ok: true };
      } catch (err) {
        const message =
          err instanceof Error && err.message
            ? err.message
            : "Could not delete blog post from Firestore.";
        try {
          handleFirestoreError(err, OperationType.DELETE, `blogPosts/${docId}`);
        } catch {
          // Keep UI consistent with database on failure
        }
        return { ok: false, error: message };
      }
    },
    []
  );
  const setPages = useCallback(
    (u: SetStateAction<SitePage[]>) =>
      makeSyncedSetter<SitePage>("pages", setPagesState, sanitizePage)(u),
    [makeSyncedSetter]
  );

  const savePage = useCallback(
    async (page: SitePage): Promise<{ ok: boolean; error?: string; page?: SitePage }> => {
      if (!isAuthorizedRef.current) {
        return { ok: false, error: "Your admin session is no longer active." };
      }
      const payload = sanitizePage({
        ...page,
        updatedAt: new Date().toISOString().slice(0, 10),
      });
      try {
        await setDoc(doc(db, "pages", payload.id), payload);
        setPagesState((prev) => {
          const exists = prev.some((p) => p.id === payload.id);
          return exists ? prev.map((p) => (p.id === payload.id ? payload : p)) : [...prev, payload];
        });
        return { ok: true, page: payload };
      } catch (err) {
        const message =
          err instanceof Error && err.message ? err.message : "Could not save page to Firestore.";
        try {
          handleFirestoreError(err, OperationType.WRITE, `pages/${payload.id}`);
        } catch {
          // Return clean error to keep editor state intact
        }
        return { ok: false, error: message };
      }
    },
    []
  );

  const deleteContactEvent = useCallback(
    async (id: string): Promise<{ ok: boolean; error?: string }> => {
      if (!isAuthorizedRef.current) {
        return { ok: false, error: "Your admin session is no longer active." };
      }
      const docId = sanitizeDocId(id);
      try {
        await deleteDoc(doc(db, "contactEvents", docId));
        setContactEventsState((prev) => prev.filter((e) => e.id !== docId));
        return { ok: true };
      } catch (err) {
        const message =
          err instanceof Error && err.message
            ? err.message
            : "Could not delete interaction from Firestore.";
        try {
          handleFirestoreError(err, OperationType.DELETE, `contactEvents/${docId}`);
        } catch {
          // Keep UI unchanged on failure
        }
        return { ok: false, error: message };
      }
    },
    []
  );

  const refreshContactEvents = useCallback(async () => {
    if (!isAuthorizedRef.current) return;
    try {
      const snap = await getDocs(query(collection(db, "contactEvents"), limit(150)));
      const rows = snap.docs
        .map((d) => ({ ...d.data(), id: d.id }) as ContactEvent)
        .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      setContactEventsState(rows);
    } catch {
      // Non-fatal if rules are pending deploy
    }
  }, []);
  const setTestimonials = useCallback(
    (u: SetStateAction<TestimonialItem[]>) =>
      makeSyncedSetter<TestimonialItem>("testimonials", setTestimonialsState, sanitizeTestimonial)(
        u
      ),
    [makeSyncedSetter]
  );
  const setMedia = useCallback(
    (u: SetStateAction<MediaAsset[]>) =>
      makeSyncedSetter<MediaAsset>("media", setMediaState, sanitizeMedia)(u),
    [makeSyncedSetter]
  );
  const setInvoices = useCallback(
    (u: SetStateAction<Invoice[]>) =>
      makeSyncedSetter<Invoice>("invoices", setInvoicesState, sanitizeInvoice)(u),
    [makeSyncedSetter]
  );

  const setSettings: Dispatch<SetStateAction<AgencySettings>> = useCallback(
    (updater) => {
      setSettingsState((prev) => {
        const next = sanitizeSettings(typeof updater === "function" ? updater(prev) : updater);
        if (isAuthorizedRef.current) {
          setDoc(doc(db, "settings", "main"), next).catch((err) => {
            try {
              handleFirestoreError(err, OperationType.WRITE, "settings/main");
            } catch {
              notify("Failed to save settings to database", "error");
            }
          });
        }
        return next;
      });
    },
    [notify]
  );

  const setRolePermissions: Dispatch<SetStateAction<Record<TeamRole, Record<string, boolean>>>> =
    useCallback(
      (updater) => {
        setRolePermissionsState((prev) => {
          const next = typeof updater === "function" ? updater(prev) : updater;
          if (isAuthorizedRef.current) {
            (Object.keys(next) as TeamRole[]).forEach((role) => {
              if (JSON.stringify(prev[role]) !== JSON.stringify(next[role])) {
                const roleId = sanitizeDocId(role);
                setDoc(doc(db, "rolePermissions", roleId), next[role]).catch((err) => {
                  try {
                    handleFirestoreError(
                      err,
                      OperationType.WRITE,
                      `rolePermissions/${roleId}`
                    );
                  } catch {
                    notify("Failed to update role permissions in database", "error");
                  }
                });
              }
            });
          }
          return next;
        });
      },
      [notify]
    );

  const logActivity = useCallback(
    (action: string, module: string) => {
      const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const entry: ActivityEntry = {
        id: sanitizeDocId(`act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`),
        action: clampStr(action, 400),
        module: clampStr(module, 100),
        actor: clampStr(user?.displayName || user?.email || "Mohan Kumar", 140),
        timestamp: clampStr(`${new Date().toISOString().slice(0, 10)} · ${time}`, 80),
      };
      setActivitiesState((prev) => [entry, ...prev].slice(0, 100));
      if (isAuthorizedRef.current) {
        setDoc(doc(db, "activities", entry.id), {
          ...entry,
          createdAt: serverTimestamp(),
        }).catch((err) => {
          try {
            handleFirestoreError(err, OperationType.CREATE, `activities/${entry.id}`);
          } catch {
            // Do not interrupt user flow if activity log write fails
          }
        });
      }
    },
    [user]
  );

  // Load all admin collections once upon verified admin auth
  const loadWorkspace = useCallback(async (uid?: string) => {
    if (loadingWorkspaceRef.current) return;
    loadingWorkspaceRef.current = true;
    setDbLoading(true);
    setDbError(null);
    try {
      const fetchCol = async <T,>(colName: string): Promise<T[]> => {
        try {
          const snap = await getDocs(query(collection(db, colName), limit(100)));
          return snap.docs.map((d) => ({ ...d.data(), id: d.id }) as T);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, colName);
        }
      };

      const [
        leadsData,
        clientsData,
        projectsData,
        tasksData,
        teamData,
        servicesData,
        portfolioData,
        caseStudiesData,
        blogData,
        pagesData,
        testimonialsData,
        mediaData,
        invoicesData,
        activitiesData,
        settingsSnap,
        rolePermsSnap,
        seedSnap,
        contactEventsData,
      ] = await Promise.all([
        fetchCol<Lead>("leads"),
        fetchCol<Client>("clients"),
        fetchCol<AgencyProject>("projects"),
        fetchCol<AgencyTask>("tasks"),
        fetchCol<TeamMember>("team"),
        fetchCol<CmsService>("services"),
        fetchCol<PortfolioItem>("portfolio"),
        fetchCol<CmsCaseStudy>("caseStudies"),
        fetchCol<BlogPost>("blogPosts"),
        fetchCol<SitePage>("pages"),
        fetchCol<TestimonialItem>("testimonials"),
        fetchCol<MediaAsset>("media"),
        fetchCol<Invoice>("invoices"),
        fetchCol<ActivityEntry>("activities"),
        getDoc(doc(db, "settings", "main")),
        getDocs(query(collection(db, "rolePermissions"), limit(20))),
        getDoc(doc(db, "meta", "seed")),
        getDocs(query(collection(db, "contactEvents"), limit(150)))
          .then((snap) => snap.docs.map((d) => ({ ...d.data(), id: d.id }) as ContactEvent))
          .catch(() => [] as ContactEvent[]),
      ]);

      setLeadsState(leadsData);
      setClientsState(clientsData);
      setProjectsState(projectsData);
      setTasksState(tasksData);
      setTeamState(teamData);
      setServicesState(servicesData);
      setPortfolioState(portfolioData);
      setCaseStudiesState(caseStudiesData);
      setBlogPostsState(blogData);
      setPagesState(pagesData);
      setTestimonialsState(testimonialsData);
      setMediaState(mediaData);
      setInvoicesState(invoicesData);

      contactEventsData.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      setContactEventsState(contactEventsData);

      activitiesData.sort((a, b) => (b.id || "").localeCompare(a.id || ""));
      setActivitiesState(activitiesData);

      if (settingsSnap.exists()) {
        setSettingsState(settingsSnap.data() as AgencySettings);
      }
      if (!rolePermsSnap.empty) {
        const merged = { ...INITIAL_ROLE_PERMISSIONS };
        rolePermsSnap.docs.forEach((d) => {
          const matchRole = (Object.keys(INITIAL_ROLE_PERMISSIONS) as TeamRole[]).find(
            (r) => sanitizeDocId(r) === d.id
          );
          if (matchRole) {
            merged[matchRole] = d.data() as Record<string, boolean>;
          }
        });
        setRolePermissionsState(merged);
      }
      setIsSeeded(seedSnap.exists());
      if (uid) {
        loadedForUidRef.current = uid;
      }
    } catch (err) {
      loadedForUidRef.current = null;
      setDbError(
        err instanceof Error ? "Could not load workspace data from Firestore." : "Database error."
      );
    } finally {
      loadingWorkspaceRef.current = false;
      setDbLoading(false);
    }
  }, []);

  // Auth listener + admin verification gate (never unmounts open forms on token refresh)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        loadedForUidRef.current = null;
        setIsAuthorizedAdmin(false);
        setDbLoading(false);
        setAuthReady(true);
        return;
      }

      if (!nextUser.emailVerified) {
        loadedForUidRef.current = null;
        setIsAuthorizedAdmin(false);
        setDbLoading(false);
        setAuthReady(true);
        return;
      }

      // If this exact authorized admin session is already loaded, keep UI mounted seamlessly
      if (loadedForUidRef.current === nextUser.uid && isAuthorizedRef.current) {
        setAuthReady(true);
        return;
      }

      let allowed = nextUser.email === OWNER_ADMIN_EMAIL;
      if (!allowed) {
        try {
          const adminDoc = await getDoc(doc(db, "admins", nextUser.uid));
          allowed = adminDoc.exists();
        } catch {
          allowed = false;
        }
      }

      setIsAuthorizedAdmin(allowed);
      setAuthReady(true);

      if (allowed && loadedForUidRef.current !== nextUser.uid) {
        await loadWorkspace(nextUser.uid);
      }
    });
    return unsub;
  }, [loadWorkspace]);

  // Real-time listener for incoming website leads while admin is signed in
  useEffect(() => {
    if (!authReady || !isAuthorizedAdmin || !user) return;
    let initialSnapshot = true;
    const knownIds = new Set<string>();
    const q = query(collection(db, "leads"), limit(100));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const rows = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Lead) }));
        rows.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
        if (initialSnapshot) {
          rows.forEach((r) => knownIds.add(r.id));
          initialSnapshot = false;
        } else {
          rows.forEach((r) => {
            if (!knownIds.has(r.id)) {
              knownIds.add(r.id);
              if (r.source === "Website Form" && r.status === "New") {
                notify(`New lead: ${r.name} (${r.service})`, "info");
              }
            }
          });
        }
        setLeadsState(rows);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, "leads");
        } catch {
          // Keep existing in-memory leads if real-time listener is interrupted
        }
      }
    );
    return () => unsub();
  }, [authReady, isAuthorizedAdmin, user, notify]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        return;
      }
      if (code === "auth/unauthorized-domain") {
        const host = typeof window !== "undefined" ? window.location.hostname : "this domain";
        const msg = `Domain "${host}" is not authorized in Firebase Authentication. Add it under Firebase Console → Authentication → Settings → Authorized domains.`;
        setAuthError(msg);
        notify(msg, "error");
        return;
      }
      if (code === "auth/popup-blocked") {
        const msg = "Your browser blocked the Google sign-in popup. Please allow popups for this site and try again.";
        setAuthError(msg);
        notify(msg, "error");
        return;
      }
      const msg = "Google sign-in failed. Please try again.";
      setAuthError(msg);
      notify(msg, "error");
    }
  }, [notify]);

  const signOutAdmin = useCallback(async () => {
    loadedForUidRef.current = null;
    unsavedRef.current = false;
    setHasUnsavedChangesState(false);
    await signOut(auth);
    setLeadsState([]);
    setClientsState([]);
    setProjectsState([]);
    setTasksState([]);
    setTeamState([]);
    setServicesState([]);
    setPortfolioState([]);
    setCaseStudiesState([]);
    setBlogPostsState([]);
    setPagesState([]);
    setTestimonialsState([]);
    setMediaState([]);
    setInvoicesState([]);
    setActivitiesState([]);
    notify("Signed out", "info");
  }, [notify]);

  // Explicit one-time starter data seeder (guarded by meta/seed sentinel)
  const seedStarterData = useCallback(async () => {
    if (!user || !isAuthorizedAdmin || isSeeding) return;
    setIsSeeding(true);
    try {
      const sentinelRef = doc(db, "meta", "seed");
      const existingSeed = await getDoc(sentinelRef);
      if (existingSeed.exists()) {
        setIsSeeded(true);
        notify("Starter data was already initialized.", "info");
        return;
      }

      const batch = writeBatch(db);
      INITIAL_LEADS.forEach((item) => {
        const s = sanitizeLead(item);
        batch.set(doc(db, "leads", s.id), s);
      });
      INITIAL_CLIENTS.forEach((item) => {
        const s = sanitizeClient(item);
        batch.set(doc(db, "clients", s.id), s);
      });
      INITIAL_PROJECTS.forEach((item) => {
        const s = sanitizeProject(item);
        batch.set(doc(db, "projects", s.id), s);
      });
      INITIAL_TASKS.forEach((item) => {
        const s = sanitizeTask(item);
        batch.set(doc(db, "tasks", s.id), s);
      });
      INITIAL_TEAM.forEach((item) => {
        const s = sanitizeTeamMember(item);
        batch.set(doc(db, "team", s.id), s);
      });
      INITIAL_SERVICES.forEach((item) => {
        const s = sanitizeService(item);
        batch.set(doc(db, "services", s.id), s);
      });
      INITIAL_PORTFOLIO.forEach((item) => {
        const s = sanitizePortfolio(item);
        batch.set(doc(db, "portfolio", s.id), s);
      });
      INITIAL_CASE_STUDIES.forEach((item) => {
        const s = sanitizeCaseStudy(item);
        batch.set(doc(db, "caseStudies", s.id), s);
      });
      INITIAL_BLOG_POSTS.forEach((item) => {
        const s = sanitizeBlogPost(item);
        batch.set(doc(db, "blogPosts", s.id), s);
      });
      INITIAL_PAGES.forEach((item) => {
        const s = sanitizePage(item);
        batch.set(doc(db, "pages", s.id), s);
      });
      INITIAL_TESTIMONIALS.forEach((item) => {
        const s = sanitizeTestimonial(item);
        batch.set(doc(db, "testimonials", s.id), s);
      });
      INITIAL_MEDIA.forEach((item) => {
        const s = sanitizeMedia(item);
        batch.set(doc(db, "media", s.id), s);
      });
      INITIAL_INVOICES.forEach((item) => {
        const s = sanitizeInvoice(item);
        batch.set(doc(db, "invoices", s.id), s);
      });
      batch.set(doc(db, "settings", "main"), sanitizeSettings(INITIAL_SETTINGS));
      (Object.keys(INITIAL_ROLE_PERMISSIONS) as TeamRole[]).forEach((role) => {
        batch.set(doc(db, "rolePermissions", sanitizeDocId(role)), INITIAL_ROLE_PERMISSIONS[role]);
      });
      batch.set(sentinelRef, {
        seeded: true,
        seededBy: user.uid,
        seededAt: serverTimestamp(),
      });

      await batch.commit();
      await loadWorkspace();
      notify("Starter workspace saved to Firestore!");
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, "meta/seed");
      } catch {
        notify("Failed to initialize starter data.", "error");
      }
    } finally {
      setIsSeeding(false);
    }
  }, [user, isAuthorizedAdmin, isSeeding, loadWorkspace, notify]);

  return (
    <AdminContext.Provider
      value={{
        route,
        navigate: guardedNavigate,
        globalSearch,
        setGlobalSearch,
        authReady,
        user,
        isAuthorizedAdmin,
        dbLoading,
        dbError,
        authError,
        isSeeded,
        isSeeding,
        signInWithGoogle,
        signOutAdmin,
        seedStarterData,
        leads,
        setLeads,
        clients,
        setClients,
        projects,
        setProjects,
        tasks,
        setTasks,
        team,
        setTeam,
        services,
        setServices,
        portfolio,
        setPortfolio,
        caseStudies,
        setCaseStudies,
        blogPosts,
        setBlogPosts,
        saveBlogPost,
        deleteBlogPost,
        hasUnsavedChanges,
        setHasUnsavedChanges,
        pages,
        setPages,
        savePage,
        contactEvents,
        deleteContactEvent,
        refreshContactEvents,
        testimonials,
        setTestimonials,
        media,
        setMedia,
        invoices,
        setInvoices,
        activities,
        settings,
        setSettings,
        rolePermissions,
        setRolePermissions,
        logActivity,
        notify,
        toasts,
        dismissToast,
        confirmState,
        requestConfirm,
        closeConfirm,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used inside AdminProvider");
  }
  return ctx;
}
