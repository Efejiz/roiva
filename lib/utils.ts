import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import slugify from 'slugify'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function createSlug(text: string): string {
  return slugify(text, {
    lower: true,
    strict: true,
    locale: 'tr',
  })
}

export function formatDate(date: Date | { seconds: number } | null | undefined): string {
  if (!date) return ''
  const d = 'seconds' in (date as { seconds: number })
    ? new Date((date as { seconds: number }).seconds * 1000)
    : date as Date
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d)
}

export function formatDateShort(date: Date | { seconds: number } | null | undefined): string {
  if (!date) return ''
  const d = 'seconds' in (date as { seconds: number })
    ? new Date((date as { seconds: number }).seconds * 1000)
    : date as Date
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(d)
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

export function estimateReadTime(content: string): number {
  const wordsPerMinute = 200
  const wordCount = content.split(/\s+/).length
  return Math.ceil(wordCount / wordsPerMinute)
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length).trim() + '…'
}

export function parseFirestoreTimestamp(ts: unknown): Date {
  if (!ts) return new Date()
  if (ts instanceof Date) return ts
  if (typeof ts === 'object' && ts !== null && 'seconds' in ts) {
    return new Date((ts as { seconds: number }).seconds * 1000)
  }
  return new Date()
}

export function numberWithCommas(x: number): string {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

export const SERVICES_MAP: Record<string, string> = {
  'marka-kimligi': 'Marka Kimliği',
  'marka-stratejisi': 'Marka Stratejisi',
  'web-tasarim': 'Web Tasarım',
  'web-gelistirme': 'Web Geliştirme',
  'sosyal-medya': 'Sosyal Medya Yönetimi',
  'icerik-uretimi': 'İçerik Üretimi',
  'seo': 'SEO',
  'dijital-reklam': 'Dijital Reklam Stratejisi',
  'eticaret': 'E-Ticaret Çözümleri',
  'dijital-donusum': 'Dijital Dönüşüm Danışmanlığı',
}

export const BUDGET_OPTIONS = [
  '50.000 - 100.000 ₺',
  '100.000 - 250.000 ₺',
  '250.000 - 500.000 ₺',
  '500.000 ₺ ve üzeri',
  'Belirtmek istemiyorum',
]

export const TIMELINE_OPTIONS = [
  '1-2 ay',
  '3-6 ay',
  '6-12 ay',
  'Uzun vadeli ortaklık',
  'Esnek',
]
