import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  DocumentSnapshot,
  QueryConstraint,
  serverTimestamp,
  Timestamp,
  writeBatch,
  onSnapshot,
  Unsubscribe,
} from 'firebase/firestore'
import { db } from './config'
import type {
  Project, Service, TeamMember, Testimonial, Award, PressMention,
  BlogPost, CareerJob, CareerApplication, BriefSubmission, BrandLogo,
  ManifestoBlock, SiteSettings, AnimationConfig, AuditLog, AdminUser,
} from '@/types'

// ─── Collection Names ─────────────────────────────────────────────────────────

export const COLLECTIONS = {
  PROJECTS: 'projects',
  SERVICES: 'services',
  TEAM_MEMBERS: 'team_members',
  TESTIMONIALS: 'testimonials',
  AWARDS: 'awards',
  PRESS_MENTIONS: 'press_mentions',
  BLOG_POSTS: 'blog_posts',
  CAREER_JOBS: 'career_jobs',
  CAREER_APPLICATIONS: 'career_applications',
  BRIEF_SUBMISSIONS: 'brief_submissions',
  BRAND_LOGOS: 'brand_logos',
  MANIFESTO_BLOCKS: 'manifesto_blocks',
  NAVIGATION: 'navigation',
  FOOTER_CONTENT: 'footer_content',
  SITE_SETTINGS: 'settings',
  ANIMATIONS_CONFIG: 'animations_config',
  AI_LEAD_SCORES: 'ai_lead_scores',
  AUDIT_LOGS: 'audit_logs',
  USERS: 'users',
} as const

// ─── Generic Helpers ──────────────────────────────────────────────────────────

export async function getDocument<T>(collectionName: string, id: string): Promise<T | null> {
  const ref = doc(db, collectionName, id)
  const snap = await getDoc(ref)
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() } as T
}

export async function getDocuments<T>(
  collectionName: string,
  constraints: QueryConstraint[] = []
): Promise<T[]> {
  const ref = collection(db, collectionName)
  const q = query(ref, ...constraints)
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as T))
}

export async function createDocument<T extends Record<string, unknown>>(
  collectionName: string,
  data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const ref = collection(db, collectionName)
  const docRef = await addDoc(ref, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return docRef.id
}

export async function updateDocument<T extends Record<string, unknown>>(
  collectionName: string,
  id: string,
  data: Partial<T>
): Promise<void> {
  const ref = doc(db, collectionName, id)
  await updateDoc(ref, {
    ...data,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteDocument(collectionName: string, id: string): Promise<void> {
  const ref = doc(db, collectionName, id)
  await deleteDoc(ref)
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export async function getPublishedProjects(): Promise<Project[]> {
  return getDocuments<Project>(COLLECTIONS.PROJECTS, [
    where('status', '==', 'published'),
    orderBy('order', 'asc'),
  ])
}

export async function getFeaturedProjects(count = 6): Promise<Project[]> {
  return getDocuments<Project>(COLLECTIONS.PROJECTS, [
    where('status', '==', 'published'),
    where('featured', '==', true),
    orderBy('order', 'asc'),
    limit(count),
  ])
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getDocuments<Project>(COLLECTIONS.PROJECTS, [
    where('slug', '==', slug),
    where('status', '==', 'published'),
    limit(1),
  ])
  return projects[0] ?? null
}

export async function getAllProjects(): Promise<Project[]> {
  return getDocuments<Project>(COLLECTIONS.PROJECTS, [orderBy('order', 'asc')])
}

// ─── Services ─────────────────────────────────────────────────────────────────

export async function getPublishedServices(): Promise<Service[]> {
  return getDocuments<Service>(COLLECTIONS.SERVICES, [
    where('status', '==', 'published'),
    orderBy('order', 'asc'),
  ])
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const services = await getDocuments<Service>(COLLECTIONS.SERVICES, [
    where('slug', '==', slug),
    limit(1),
  ])
  return services[0] ?? null
}

// ─── Team Members ─────────────────────────────────────────────────────────────

export async function getActiveTeamMembers(): Promise<TeamMember[]> {
  return getDocuments<TeamMember>(COLLECTIONS.TEAM_MEMBERS, [
    where('status', '==', 'active'),
    orderBy('order', 'asc'),
  ])
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  return getDocuments<Testimonial>(COLLECTIONS.TESTIMONIALS, [
    where('status', '==', 'published'),
    where('featured', '==', true),
    orderBy('order', 'asc'),
  ])
}

// ─── Blog Posts ───────────────────────────────────────────────────────────────

export async function getPublishedPosts(count?: number): Promise<BlogPost[]> {
  const constraints: QueryConstraint[] = [
    where('status', '==', 'published'),
    orderBy('publishedAt', 'desc'),
  ]
  if (count) constraints.push(limit(count))
  return getDocuments<BlogPost>(COLLECTIONS.BLOG_POSTS, constraints)
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const posts = await getDocuments<BlogPost>(COLLECTIONS.BLOG_POSTS, [
    where('slug', '==', slug),
    where('status', '==', 'published'),
    limit(1),
  ])
  return posts[0] ?? null
}

export async function getFeaturedPost(): Promise<BlogPost | null> {
  const posts = await getDocuments<BlogPost>(COLLECTIONS.BLOG_POSTS, [
    where('status', '==', 'published'),
    where('featured', '==', true),
    orderBy('publishedAt', 'desc'),
    limit(1),
  ])
  return posts[0] ?? null
}

// ─── Awards ───────────────────────────────────────────────────────────────────

export async function getAwards(): Promise<Award[]> {
  return getDocuments<Award>(COLLECTIONS.AWARDS, [orderBy('year', 'desc'), orderBy('order', 'asc')])
}

// ─── Press Mentions ───────────────────────────────────────────────────────────

export async function getFeaturedPressMentions(): Promise<PressMention[]> {
  return getDocuments<PressMention>(COLLECTIONS.PRESS_MENTIONS, [
    where('featured', '==', true),
    orderBy('date', 'desc'),
  ])
}

// ─── Brand Logos ──────────────────────────────────────────────────────────────

export async function getBrandLogos(): Promise<BrandLogo[]> {
  return getDocuments<BrandLogo>(COLLECTIONS.BRAND_LOGOS, [
    where('featured', '==', true),
    orderBy('order', 'asc'),
  ])
}

// ─── Manifesto Blocks ─────────────────────────────────────────────────────────

export async function getManifestoBlocks(): Promise<ManifestoBlock[]> {
  return getDocuments<ManifestoBlock>(COLLECTIONS.MANIFESTO_BLOCKS, [
    orderBy('order', 'asc'),
  ])
}

// ─── Site Settings ────────────────────────────────────────────────────────────

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return getDocument<SiteSettings>(COLLECTIONS.SITE_SETTINGS, 'main')
}

export async function updateSiteSettings(data: Partial<SiteSettings>): Promise<void> {
  const ref = doc(db, COLLECTIONS.SITE_SETTINGS, 'main')
  await setDoc(ref, { ...data, updatedAt: serverTimestamp() }, { merge: true })
}

// ─── Career Jobs ──────────────────────────────────────────────────────────────

export async function getOpenJobs(): Promise<CareerJob[]> {
  return getDocuments<CareerJob>(COLLECTIONS.CAREER_JOBS, [
    where('status', '==', 'open'),
    orderBy('order', 'asc'),
  ])
}

// ─── Brief Submissions ────────────────────────────────────────────────────────

export async function createBriefSubmission(
  data: Omit<BriefSubmission, 'id' | 'status' | 'aiScore' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  return createDocument<BriefSubmission>(COLLECTIONS.BRIEF_SUBMISSIONS, {
    ...data,
    status: 'new',
  } as Omit<BriefSubmission, 'id' | 'createdAt' | 'updatedAt'>)
}

export async function getAllBriefSubmissions(): Promise<BriefSubmission[]> {
  return getDocuments<BriefSubmission>(COLLECTIONS.BRIEF_SUBMISSIONS, [
    orderBy('createdAt', 'desc'),
  ])
}

// ─── Real-time Listeners ──────────────────────────────────────────────────────

export function subscribeToCollection<T>(
  collectionName: string,
  constraints: QueryConstraint[],
  callback: (data: T[]) => void
): Unsubscribe {
  const ref = collection(db, collectionName)
  const q = query(ref, ...constraints)
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() } as T)))
  })
}

// ─── Audit Logging ────────────────────────────────────────────────────────────

export async function createAuditLog(
  data: Omit<AuditLog, 'id' | 'createdAt'>
): Promise<void> {
  await addDoc(collection(db, COLLECTIONS.AUDIT_LOGS), {
    ...data,
    createdAt: serverTimestamp(),
  })
}
