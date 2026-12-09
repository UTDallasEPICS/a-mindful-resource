import { auth } from '~~/server/utils/auth'

// API paths that must stay reachable without a session. Better Auth's own
// endpoints (sign-in, email OTP, get-session, etc.) live under /api/auth.
// /api/_nuxt_icon serves the icon sets that <UIcon> fetches on every page.
const PUBLIC_PREFIXES = ['/api/auth', '/api/health', '/api/village', '/api/_nuxt_icon']

// Read-only API paths that public pages (e.g. /events, /resource) call without a session.
const PUBLIC_GET_PATHS = ['/api/events', '/api/resource']
const PUBLIC_GET_PATH_PATTERNS = [/^\/api\/events\/[^/]+\/availability\/?$/]
const PUBLIC_POST_PATH_PATTERNS = [/^\/api\/events\/[^/]+\/rsvp(?:\/(?:verify|cancel))?\/?$/]

// Make the resolved session available to every downstream handler so routes
// can read event.context.user / event.context.session instead of calling
// auth.api.getSession() themselves.
declare module 'h3' {
  interface H3EventContext {
    user?: typeof auth.$Infer.Session.user
    session?: typeof auth.$Infer.Session.session
  }
}

export default defineEventHandler(async (event) => {
  // Only guard server API routes. Page navigation and assets are handled by
  // the client route middleware (app/middleware/auth.global.ts).
  if (!event.path.startsWith('/api/')) {
    return
  }

  const pathname = event.path.split('?')[0] ?? event.path

  if (pathname.startsWith('/api/auth')) {
    return
  }

  const session = await auth.api.getSession({
    headers: event.headers,
  })

  if (session) {
    event.context.user = session.user
    event.context.session = session.session
  } else {
    const isPublicGet =
      event.method === 'GET' &&
      (PUBLIC_GET_PATHS.includes(pathname.replace(/\/+$/, '')) ||
        PUBLIC_GET_PATH_PATTERNS.some((pattern) => pattern.test(pathname)))
    const isPublicRsvpPost =
      event.method === 'POST' && PUBLIC_POST_PATH_PATTERNS.some((pattern) => pattern.test(pathname))
    const isPublicPrefix = PUBLIC_PREFIXES.some(
      (p) => pathname === p || pathname.startsWith(p + '/')
    )

    if (!isPublicGet && !isPublicRsvpPost && !isPublicPrefix) {
      throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
    }
  }
})
