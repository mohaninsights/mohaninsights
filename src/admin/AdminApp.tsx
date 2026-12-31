import { Component, useState, useEffect, useCallback, type ReactNode } from "react";
import { AdminProvider, pathToAdminRoute, adminRouteToPath } from "./AdminContext";
import type { AdminRoute } from "./types";
import AdminLayout from "./components/AdminLayout";
import AdminAuthGate from "./components/AdminAuthGate";
import DashboardOverview from "./components/DashboardOverview";
import LeadManagement from "./components/LeadManagement";
import ClientManagement from "./components/ClientManagement";
import ProjectManagement from "./components/ProjectManagement";
import TaskManagement from "./components/TaskManagement";
import TeamManagement from "./components/TeamManagement";
import ContentManagement from "./components/ContentManagement";
import MediaLibrary from "./components/MediaLibrary";
import Invoices from "./components/Invoices";
import Reports from "./components/Reports";
import Settings from "./components/Settings";
import ContactActivityView from "./components/ContactActivityView";
import PageEditorPanel from "./components/PageEditorPanel";
import { PAGE_EDITOR_BY_ROUTE, PAGE_EDITOR_SCHEMAS } from "../data/pageEditorSchemas";

interface BoundaryProps {
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
  message: string;
}

class AdminErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  declare props: Readonly<BoundaryProps>;
  state: BoundaryState = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { hasError: true, message: error.message || "Unexpected workspace error." };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F4F6FB] text-[#0E1320] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-rose-200 bg-white p-8 text-center space-y-4 shadow-sm">
            <h1 className="font-display font-bold text-xl text-[#0E1320]">Something went wrong</h1>
            <p className="text-xs font-mono text-rose-600 break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-[#2F5BFF] hover:bg-[#1F44D6] text-white text-sm font-semibold cursor-pointer"
            >
              Reload Dashboard
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function renderRoute(route: AdminRoute) {
  switch (route) {
    case "dashboard":
      return <DashboardOverview />;
    case "leads":
      return <LeadManagement />;
    case "contact-activity":
      return <ContactActivityView />;
    case "page-home":
    case "page-services":
    case "page-case-studies":
    case "page-work":
    case "page-blogs":
    case "page-about":
    case "page-contact":
    case "page-founder": {
      const schema = PAGE_EDITOR_BY_ROUTE.get(route) ?? PAGE_EDITOR_SCHEMAS[0];
      return (
        <div key={schema.pageId}>
          <PageEditorPanel schema={schema} />
        </div>
      );
    }
    case "clients":
      return <ClientManagement />;
    case "projects":
      return <ProjectManagement />;
    case "tasks":
      return <TaskManagement />;
    case "team":
      return <TeamManagement initialTab="members" />;
    case "roles":
      return <TeamManagement initialTab="roles" />;
    case "services":
      return <ContentManagement section="services" />;
    case "portfolio":
      return <ContentManagement section="portfolio" />;
    case "case-studies":
      return <ContentManagement section="case-studies" />;
    case "blog":
      return <ContentManagement section="blog" />;
    case "pages":
      return (
        <div key="home">
          <PageEditorPanel schema={PAGE_EDITOR_SCHEMAS[0]} />
        </div>
      );
    case "testimonials":
      return <ContentManagement section="testimonials" />;
    case "media":
      return <MediaLibrary />;
    case "invoices":
      return <Invoices />;
    case "reports":
      return <Reports />;
    case "seo-settings":
      return <Settings section="seo-settings" />;
    case "website-settings":
      return <Settings section="website-settings" />;
    case "activity-logs":
      return <Settings section="activity-logs" />;
  }
}

export default function AdminApp() {
  const [route, setRoute] = useState<AdminRoute>(() =>
    pathToAdminRoute(window.location.pathname)
  );

  // Set page title and enforce noindex, nofollow on all /admin routes
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Admin — MohanInsights";

    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    let created = false;
    const previousContent = robotsMeta?.getAttribute("content") ?? null;

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
      created = true;
    }
    robotsMeta.setAttribute("content", "noindex, nofollow");

    return () => {
      document.title = previousTitle;
      if (created && robotsMeta?.parentNode) {
        robotsMeta.parentNode.removeChild(robotsMeta);
      } else if (robotsMeta && previousContent !== null) {
        robotsMeta.setAttribute("content", previousContent);
      } else if (robotsMeta) {
        robotsMeta.removeAttribute("content");
      }
    };
  }, []);

  // Sync browser back/forward navigation inside /admin
  useEffect(() => {
    const onPopState = () => {
      if (window.location.pathname.startsWith("/admin")) {
        setRoute(pathToAdminRoute(window.location.pathname));
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((next: AdminRoute) => {
    setRoute(next);
    const targetPath = adminRouteToPath(next);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <AdminErrorBoundary>
      <AdminProvider route={route} navigate={navigate}>
        <AdminAuthGate>
          <AdminLayout>{renderRoute(route)}</AdminLayout>
        </AdminAuthGate>
      </AdminProvider>
    </AdminErrorBoundary>
  );
}
