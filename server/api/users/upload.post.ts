import path from 'path'
import fs from 'fs'
import { db } from '~~/server/utils/db'
import { user } from '~~/server/db/schema'
import { eq } from 'drizzle-orm'
import { requireUser } from '~~/server/utils/session'
import { fileTypeFromBuffer } from 'file-type'
import { ALLOWED_IMAGE_MIME_TYPES, MAX_UPLOAD_BYTES, uploadRoot } from '~~/server/utils/uploads'

export default defineEventHandler(async (event) => {
  // Auth is enforced by the gateway (server/middleware/auth.ts); requireUser
  // turns that guarantee into a typed, non-null user.
  const currentUser = requireUser(event)

  const form = await readMultipartFormData(event)

  if (!form) {
    throw createError({ statusCode: 400, statusMessage: 'No form data' })
  }

  const file = form.find((i) => i.name === 'file')

  if (!file || !file.data) {
    throw createError({ statusCode: 400, statusMessage: 'File missing' })
  }

  if (file.data.length > MAX_UPLOAD_BYTES) {
    throw createError({ statusCode: 413, statusMessage: 'Image must be 5 MB or smaller' })
  }

  const detected = await fileTypeFromBuffer(file.data)
  if (!detected || !ALLOWED_IMAGE_MIME_TYPES.includes(detected.mime)) {
    throw createError({ statusCode: 415, statusMessage: 'Upload a PNG, JPEG, WebP, or GIF image' })
  }

  const dirPath = path.join(uploadRoot(), 'users', currentUser.id, 'images')

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
  }

  const randomImageId = crypto.randomUUID()

  const filePath = path.join(dirPath, randomImageId)

  if (fs.existsSync(filePath)) {
    throw createError({ statusCode: 400, message: 'Image already exists.' })
  }

  // Promise API: the callback form isn't awaited, and a throw inside its
  // callback is an uncaught exception that takes down the server.
  await fs.promises.writeFile(filePath, file.data)

  const imagePath = path.join('users', currentUser.id, 'images', randomImageId)

  await db
    .update(user)
    .set({ image: imagePath, updatedAt: new Date() })
    .where(eq(user.id, currentUser.id))

  setResponseStatus(event, 201)

  return {
    message: 'Added profile picture to logged in user.',
  }
})
