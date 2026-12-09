import fs from 'node:fs'
import { fileTypeFromFile } from 'file-type'
import { db } from '../../../utils/db'
import { user } from '../../../db/schema'
import { eq } from 'drizzle-orm'
import { ALLOWED_IMAGE_MIME_TYPES, resolveUploadPath } from '../../../utils/uploads'

export default defineEventHandler(async (event) => {
  // Auth is enforced by the gateway (server/middleware/auth.ts).
  const userId = getRouterParam(event, 'id')

  if (!userId) {
    throw createError({ statusCode: 400, statusMessage: 'Missing userId' })
  }

  const [record] = await db.select({ image: user.image }).from(user).where(eq(user.id, userId))

  const filePath = record?.image ? resolveUploadPath(record.image) : null

  if (!filePath || !fs.existsSync(filePath)) {
    throw createError({ statusCode: 404, statusMessage: 'File not found' })
  }

  // Files are stored without an extension, so detect the MIME type from the
  // file's magic bytes. Only serve allowed image types; anything else could be
  // rendered by the browser as a document on our origin.
  const detected = await fileTypeFromFile(filePath)
  if (!detected || !ALLOWED_IMAGE_MIME_TYPES.includes(detected.mime)) {
    throw createError({ statusCode: 404, statusMessage: 'File not found' })
  }

  setHeader(event, 'Content-Type', detected.mime)
  setHeader(event, 'X-Content-Type-Options', 'nosniff')

  const fileStream = fs.createReadStream(filePath)

  return sendStream(event, fileStream)
})
