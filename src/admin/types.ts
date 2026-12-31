export type AdminRoute =
  | "dashboard"
  | "leads"
  | "contact-activity"
  | "clients"
  | "projects"
  | "tasks"
  | "team"
  | "page-home"
  | "page-services"
  | "page-case-studies"
  | "page-work"
  | "page-blogs"
  | "page-about"
  | "page-contact"
  | "page-founder"
  | "services"
  | "portfolio"
  | "case-studies"
  | "blog"
  | "pages"
  | "testimonials"
  | "media"
  | "invoices"
  | "reports"
  | "seo-settings"
  | "website-settings"
  | "roles"
  | "activity-logs";

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Proposal Sent"
  | "Converted"
  | "Lost";

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  country: string;
  service: string;
  source: string;
  status: LeadStatus;
  followUpDate: string;
  assignedTo: string;
  estimatedValue: number;
  notes: string;
  createdAt: string;
}

export interface ClientNote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface ClientDocument {
  id: string;
  name: string;
  type: "PDF" | "Sheet" | "Doc";
  size: string;
  uploadedAt: string;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  country: string;
  email: string;
  phone: string;
  website: string;
  status: "Active" | "Onboarding" | "Paused" | "Completed";
  joinedDate: string;
  notes: ClientNote[];
  documents: ClientDocument[];
}

export type ProjectStatus =
  | "Planning"
  | "In Progress"
  | "Review"
  | "Completed"
  | "On Hold";

export interface AgencyProject {
  id: string;
  name: string;
  clientId: string;
  clientName: string;
  serviceType: string;
  startDate: string;
  deadline: string;
  status: ProjectStatus;
  assignedMembers: string[];
  progress: number;
  summary: string;
}

export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";
export type TaskStatus = "To Do" | "In Progress" | "Review" | "Done";

export interface AgencyTask {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  projectId: string;
  projectName: string;
  priority: TaskPriority;
  dueDate: string;
  status: TaskStatus;
}

export type TeamRole =
  | "Owner"
  | "Administrator"
  | "SEO Manager"
  | "Content Editor"
  | "Project Manager"
  | "Sales Executive"
  | "Viewer";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  status: "Active" | "Invited" | "Inactive";
  assignedProjects: number;
  joinedDate: string;
}

export interface CmsService {
  id: string;
  title: string;
  description: string;
  featuredImage: string;
  metaTitle: string;
  metaDescription: string;
  status: "Published" | "Draft";
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: string;
  url: string;
  status: "Published" | "Draft";
  summary: string;
}

export interface CmsCaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  overview: string;
  challenge: string;
  strategy: string;
  execution: string;
  results: string;
  screenshotLabel: string;
  metaTitle: string;
  metaDescription: string;
  status: "Published" | "Draft";
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string;
  featuredImage: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  status: "Draft" | "Published";
  updatedAt: string;
}

export interface SitePage {
  id: string;
  name: string;
  path: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage?: string;
  sectionsJson?: string;
  metaTitle: string;
  metaDescription: string;
  status: "Published" | "Draft";
  updatedAt: string;
}

export type ContactChannel = "Call" | "WhatsApp" | "Email";

export interface ContactEvent {
  id: string;
  channel: ContactChannel;
  target: string;
  pagePath: string;
  buttonLabel: string;
  device: "Mobile" | "Tablet" | "Desktop";
  screenSize: string;
  referrer: string;
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  country: string;
  quote: string;
  status: "Draft (Sample)" | "Hidden" | "Published";
}

export interface MediaAsset {
  id: string;
  name: string;
  type: "Image" | "PDF";
  category: "Portfolio" | "Services" | "Blog" | "Case Studies" | "Documents";
  size: string;
  url: string;
  uploadedAt: string;
}

export type InvoiceStatus = "Draft" | "Sent" | "Paid" | "Overdue";

export interface Invoice {
  id: string;
  number: string;
  clientName: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  currency: "USD" | "GBP" | "AED" | "INR";
  status: InvoiceStatus;
  notes: string;
}

export interface ActivityEntry {
  id: string;
  action: string;
  module: string;
  actor: string;
  timestamp: string;
}

export interface AgencySettings {
  agencyName: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  upworkUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  canonicalBase: string;
  robotsIndex: boolean;
  sitemapEnabled: boolean;
  notifyNewLeads: boolean;
  notifyTaskDeadlines: boolean;
  notifyInvoiceOverdue: boolean;
  weeklySummaryEmail: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  tone: "success" | "info" | "warning" | "error";
}
