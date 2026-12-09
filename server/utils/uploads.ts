import path from 'node:path'

// Avatars are the only uploads, so only common raster image types are allowed.
// SVG and anything script-capable (HTML, XML) is rejected.
export const ALLOWED_IMAGE_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif']
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024

export function uploadRoot() {
  return path.resolve(process.env.UPLOAD_STORAGE_PATH || 'public/images')
}

// Resolves a stored relative upload path, returning null if it escapes the
// upload directory (e.g. "../../.env").
export function resolveUploadPath(relativePath: string): string | null {
  const root = uploadRoot()
  const resolved = path.resolve(root, relativePath)
  return resolved.startsWith(root + path.sep) ? resolved : null
}
