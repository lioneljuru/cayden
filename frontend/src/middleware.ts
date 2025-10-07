import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { checkRoleAccess } from './middleware/role-middleware'

export async function middleware(request: NextRequest) {
  // Get the pathname of the request
  const path = request.nextUrl.pathname

  // Public paths that don't require authentication or CSRF protection
  const isPublicPath = path.startsWith('/auth/') || path === '/'

  if (isPublicPath) {
    return NextResponse.next()
  }

  // Check for session token
  const session = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  })

  // If no session exists, redirect to login
  if (!session) {
    const url = new URL('/auth/login', request.url)
    url.searchParams.set('callbackUrl', encodeURI(request.url))
    return NextResponse.redirect(url)
  }

  // For API routes, check CSRF token
  if (path.startsWith('/api/')) {
    const csrfToken = request.headers.get('X-CSRF-Token')
    const expectedToken = session.csrfToken

    if (!csrfToken || csrfToken !== expectedToken) {
      return new NextResponse(
        JSON.stringify({ error: 'Invalid CSRF token' }),
        {
          status: 403,
          headers: { 'Content-Type': 'application/json' },
        }
      )
    }
  }

  // Check role-based access
  const roleAccessResponse = await checkRoleAccess(request)
  if (roleAccessResponse.status !== 200) {
    return roleAccessResponse
  }

  // Add security headers
  const response = NextResponse.next()
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
  )
  response.headers.set('X-XSS-Protection', '1; mode=block')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')

  // Add session expiry header for client-side handling
  if (session.exp) {
    response.headers.set('X-Session-Expiry', session.exp.toString())
  }

  return response
}

// Configure paths that should be protected by the middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
}