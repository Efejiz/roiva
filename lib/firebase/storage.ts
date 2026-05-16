import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  listAll,
  getMetadata,
  UploadTaskSnapshot,
} from 'firebase/storage'
import { storage } from './config'
import { nanoid } from 'nanoid'

// ─── Storage Folders ──────────────────────────────────────────────────────────

export const STORAGE_PATHS = {
  PROJECTS: 'projects',
  SERVICES: 'services',
  TEAM: 'team',
  LOGOS: 'logos',
  BLOG: 'blog',
  LOTTIE: 'animations/lottie',
  RIVE: 'animations/rive',
  TEMP: 'temp',
} as const

// ─── Upload with Progress ──────────────────────────────────────────────────────

export interface UploadResult {
  url: string
  path: string
  name: string
  size: number
  contentType: string
}

export function uploadFile(
  file: File,
  folder: string,
  onProgress?: (progress: number) => void
): Promise<UploadResult> {
  return new Promise((resolve, reject) => {
    const ext = file.name.split('.').pop()
    const filename = `${nanoid()}.${ext}`
    const path = `${folder}/${filename}`
    const storageRef = ref(storage, path)

    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: file.type,
      customMetadata: {
        originalName: file.name,
        uploadedAt: new Date().toISOString(),
      },
    })

    uploadTask.on(
      'state_changed',
      (snapshot: UploadTaskSnapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        onProgress?.(progress)
      },
      reject,
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref)
        const meta = await getMetadata(uploadTask.snapshot.ref)
        resolve({
          url,
          path,
          name: filename,
          size: meta.size,
          contentType: meta.contentType ?? file.type,
        })
      }
    )
  })
}

// ─── Delete File ──────────────────────────────────────────────────────────────

export async function deleteFile(path: string): Promise<void> {
  const storageRef = ref(storage, path)
  await deleteObject(storageRef)
}

// ─── Get Download URL ──────────────────────────────────────────────────────────

export async function getFileUrl(path: string): Promise<string> {
  const storageRef = ref(storage, path)
  return getDownloadURL(storageRef)
}

// ─── List Files in Folder ──────────────────────────────────────────────────────

export async function listFiles(folder: string) {
  const folderRef = ref(storage, folder)
  const result = await listAll(folderRef)
  const files = await Promise.all(
    result.items.map(async (item) => {
      const url = await getDownloadURL(item)
      const meta = await getMetadata(item)
      return {
        name: item.name,
        path: item.fullPath,
        url,
        size: meta.size,
        contentType: meta.contentType,
        updatedAt: meta.updated,
      }
    })
  )
  return files
}

// ─── Validate File ────────────────────────────────────────────────────────────

export function validateImageFile(file: File): string | null {
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
  const MAX_SIZE = 10 * 1024 * 1024 // 10MB

  if (!ALLOWED_TYPES.includes(file.type)) {
    return 'Desteklenmeyen dosya formatı. JPG, PNG, WebP veya AVIF yükleyin.'
  }
  if (file.size > MAX_SIZE) {
    return 'Dosya boyutu 10MB\'yi geçemez.'
  }
  return null
}

export function validateVideoFile(file: File): string | null {
  const ALLOWED_TYPES = ['video/mp4', 'video/webm', 'video/ogg']
  const MAX_SIZE = 500 * 1024 * 1024 // 500MB

  if (!ALLOWED_TYPES.includes(file.type)) {
    return 'Desteklenmeyen video formatı. MP4, WebM veya OGG yükleyin.'
  }
  if (file.size > MAX_SIZE) {
    return 'Video boyutu 500MB\'yi geçemez.'
  }
  return null
}
