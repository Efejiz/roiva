import { Timestamp } from 'firebase/firestore'

// ─── Auth & Users ────────────────────────────────────────────────────────────

export type UserRole = 'super_admin' | 'editor' | 'author' | 'viewer'

export interface AdminUser {
  uid: string
  email: string
  displayName: string
  photoURL?: string
  role: UserRole
  twoFactorEnabled: boolean
  lastLoginAt: Timestamp
  createdAt: Timestamp
  active: boolean
}

// ─── Projects (Vaka Çalışmaları) ─────────────────────────────────────────────

export interface ProjectTeamMember {
  memberId: string
  name: string
  role: string
}

export interface ProjectKPI {
  label: string
  value: string
  description?: string
}

export interface ProjectSection {
  type: 'text' | 'image' | 'video' | 'gallery' | 'quote' | 'stats'
  content: string
  images?: string[]
  videoUrl?: string
  caption?: string
}

export interface Project {
  id: string
  slug: string
  title: string
  client: string
  clientLogo?: string
  summary: string
  tags: string[]
  services: string[]
  year: number
  duration: string
  coverImage: string
  heroImage?: string
  images: string[]
  videoUrl?: string
  brief: string
  strategy: string
  solution: string
  process: ProjectSection[]
  results: string
  kpis: ProjectKPI[]
  testimonial?: {
    quote: string
    author: string
    title: string
    avatar?: string
  }
  team: ProjectTeamMember[]
  awards?: string[]
  relatedProjectIds?: string[]
  status: 'draft' | 'published' | 'archived'
  featured: boolean
  order: number
  seoTitle?: string
  seoDescription?: string
  ogImage?: string
  createdAt: Timestamp
  updatedAt: Timestamp
  publishedAt?: Timestamp
  // Multilang
  en?: {
    title: string
    summary: string
    brief: string
    strategy: string
    solution: string
    results: string
  }
}

// ─── Services (Hizmetler) ─────────────────────────────────────────────────────

export interface ServiceFAQ {
  question: string
  answer: string
}

export interface ServiceProcess {
  step: number
  title: string
  description: string
  duration?: string
}

export interface Service {
  id: string
  slug: string
  title: string
  shortTitle: string
  description: string
  longDescription: string
  icon?: string
  lottieUrl?: string
  riveUrl?: string
  coverImage?: string
  approach: string
  process: ServiceProcess[]
  deliverables: string[]
  faqs: ServiceFAQ[]
  relatedProjectIds?: string[]
  status: 'draft' | 'published'
  order: number
  featured: boolean
  seoTitle?: string
  seoDescription?: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

// ─── Team Members (Ekip) ─────────────────────────────────────────────────────

export interface TeamMember {
  id: string
  name: string
  title: string
  bio: string
  photo?: string
  email?: string
  social: {
    linkedin?: string
    twitter?: string
    instagram?: string
    behance?: string
    dribbble?: string
  }
  featuredProjectIds?: string[]
  order: number
  status: 'active' | 'alumni'
  createdAt: Timestamp
}

// ─── Testimonials (Müşteri Yorumları) ─────────────────────────────────────────

export interface Testimonial {
  id: string
  quote: string
  author: string
  title: string
  company: string
  avatar?: string
  projectId?: string
  order: number
  featured: boolean
  status: 'draft' | 'published'
  createdAt: Timestamp
}

// ─── Awards & Press ───────────────────────────────────────────────────────────

export interface Award {
  id: string
  title: string
  organization: string
  year: number
  category?: string
  projectId?: string
  image?: string
  url?: string
  order: number
  createdAt: Timestamp
}

export interface PressMention {
  id: string
  publication: string
  title: string
  url: string
  logo?: string
  date: Timestamp
  featured: boolean
  order: number
  createdAt: Timestamp
}

// ─── Blog / Insights ─────────────────────────────────────────────────────────

export type BlogCategory =
  | 'strateji'
  | 'tasarim'
  | 'teknoloji'
  | 'pazarlama'
  | 'kultur'
  | 'sektor'

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage?: string
  category: BlogCategory
  tags: string[]
  authorId: string
  authorName: string
  authorAvatar?: string
  readTime: number
  status: 'draft' | 'published' | 'scheduled'
  featured: boolean
  scheduledAt?: Timestamp
  publishedAt?: Timestamp
  seoTitle?: string
  seoDescription?: string
  ogImage?: string
  views: number
  createdAt: Timestamp
  updatedAt: Timestamp
  en?: {
    title: string
    excerpt: string
    content: string
    seoTitle?: string
    seoDescription?: string
  }
}

// ─── Careers (Kariyer) ───────────────────────────────────────────────────────

export interface CareerApplication {
  id: string
  jobId: string
  name: string
  email: string
  phone?: string
  linkedinUrl?: string
  portfolioUrl?: string
  coverLetter?: string
  cvUrl?: string
  status: 'new' | 'reviewing' | 'interview' | 'offer' | 'hired' | 'rejected'
  notes?: string
  createdAt: Timestamp
}

export interface CareerJob {
  id: string
  title: string
  department: string
  type: 'full-time' | 'part-time' | 'freelance' | 'internship'
  location: 'istanbul' | 'remote' | 'hybrid'
  description: string
  requirements: string[]
  niceToHave?: string[]
  benefits?: string[]
  salaryRange?: string
  status: 'open' | 'closed' | 'paused'
  order: number
  createdAt: Timestamp
  closesAt?: Timestamp
}

// ─── Brief Submissions ────────────────────────────────────────────────────────

export type BriefStatus =
  | 'new'
  | 'reviewing'
  | 'proposal'
  | 'negotiating'
  | 'won'
  | 'lost'
  | 'spam'

export interface BriefSubmission {
  id: string
  // Contact
  name: string
  company: string
  email: string
  phone?: string
  website?: string
  // Project
  services: string[]
  budget: string
  timeline: string
  description: string
  referral?: string
  // AI Scoring
  aiScore?: number
  aiScoreBreakdown?: {
    budget: number
    clarity: number
    urgency: number
    fitScore: number
    notes: string
  }
  isPremium?: boolean
  // CRM
  status: BriefStatus
  notes?: string
  tags?: string[]
  assignedTo?: string
  calendlyLink?: string
  // Meta
  source?: string
  ipAddress?: string
  userAgent?: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

// ─── Manifesto Blocks ─────────────────────────────────────────────────────────

export interface ManifestoBlock {
  id: string
  text: string
  type: 'large' | 'medium' | 'small' | 'accent'
  order: number
  en?: string
}

// ─── Brand Logos ──────────────────────────────────────────────────────────────

export interface BrandLogo {
  id: string
  name: string
  logo: string
  logoDark?: string
  url?: string
  order: number
  featured: boolean
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  id: string
  label: string
  labelEn?: string
  href: string
  order: number
  showInFooter: boolean
  showInHeader: boolean
}

// ─── Site Settings ────────────────────────────────────────────────────────────

export interface SiteSettings {
  id: 'main'
  siteName: string
  tagline: string
  description: string
  logo?: string
  logoDark?: string
  favicon?: string
  email: string
  phone?: string
  whatsapp?: string
  address?: string
  calendlyUrl?: string
  social: {
    instagram?: string
    linkedin?: string
    twitter?: string
    behance?: string
    youtube?: string
  }
  seo: {
    defaultTitle: string
    titleTemplate: string
    defaultDescription: string
    defaultOgImage?: string
  }
  analytics: {
    ga4Id?: string
    metaPixelId?: string
  }
  cookie: {
    enabled: boolean
    message: string
  }
  updatedAt: Timestamp
}

// ─── Animation Config ─────────────────────────────────────────────────────────

export interface AnimationConfig {
  id: string
  name: string
  type: 'lottie' | 'rive'
  fileUrl: string
  page: string
  section: string
  trigger: 'auto' | 'hover' | 'scroll' | 'click'
  loop: boolean
  active: boolean
  order: number
}

// ─── AI Lead Score ────────────────────────────────────────────────────────────

export interface AILeadScore {
  briefId: string
  score: number
  budget: number
  clarity: number
  urgency: number
  fitScore: number
  notes: string
  isPremium: boolean
  processedAt: Timestamp
}

// ─── Audit Log ────────────────────────────────────────────────────────────────

export interface AuditLog {
  id: string
  userId: string
  userEmail: string
  action: string
  collection: string
  documentId: string
  before?: Record<string, unknown>
  after?: Record<string, unknown>
  createdAt: Timestamp
}

// ─── UI / Component Types ─────────────────────────────────────────────────────

export interface PageMeta {
  title: string
  description: string
  ogImage?: string
  noIndex?: boolean
}

export interface NavLink {
  label: string
  href: string
  children?: NavLink[]
}
