import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { UserRole } from '@/types'

// Define route access patterns
const routeAccess: Record<string, string[]> = {
  '/dashboard/admin': [UserRole.ADMIN],
  '/dashboard/doctor': [UserRole.DOCTOR],
  '/dashboard/patient': [UserRole.PATIENT],
  '/dashboard/pharmacy': [UserRole.PHARMACY],
  '/dashboard/supplier': [UserRole.SUPPLIER],
  '/dashboard/manager': [UserRole.MANAGER],
  '/dashboard/hospital': [UserRole.HOSPITAL],
  '/profile': [UserRole.ADMIN, UserRole.DOCTOR, UserRole.PATIENT, UserRole.PHARMACY, UserRole.SUPPLIER, UserRole.MANAGER, UserRole.HOSPITAL],
  '/settings': [UserRole.ADMIN, UserRole.DOCTOR, UserRole.PATIENT, UserRole.PHARMACY, UserRole.SUPPLIER, UserRole.MANAGER, UserRole.HOSPITAL],
  '/suppliers': [UserRole.PHARMACY, UserRole.ADMIN, UserRole.MANAGER],
  '/suppliers/new': [UserRole.ADMIN, UserRole.MANAGER],
  '/suppliers/[id]': [UserRole.PHARMACY, UserRole.ADMIN, UserRole.MANAGER],
  '/suppliers/[id]/edit': [UserRole.ADMIN, UserRole.MANAGER],
}

// Define role-based redirects
const roleDefaultRoutes: Record<UserRole, string> = {
  [UserRole.ADMIN]: '/dashboard/admin',
  [UserRole.DOCTOR]: '/dashboard/doctor',
  [UserRole.PATIENT]: '/dashboard/patient',
  [UserRole.PHARMACY]: '/dashboard/pharmacy',
  [UserRole.SUPPLIER]: '/dashboard/supplier',
  [UserRole.MANAGER]: '/dashboard/manager',
  [UserRole.HOSPITAL]: '/dashboard/hospital',
}

export async function checkRoleAccess(request: NextRequest) {
  const path = request.nextUrl.pathname

  // Public paths that don't require role checking
  const isPublicPath = path === '/' || path.startsWith('/auth/')
  if (isPublicPath) {
    return NextResponse.next()
  }

  // Get user session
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

  const userRole = session.role as UserRole

  // Check if the path requires role-based access
  for (const [route, allowedRoles] of Object.entries(routeAccess)) {
    if (path.startsWith(route) && !allowedRoles.includes(userRole)) {
      // Redirect to default route for user's role
      return NextResponse.redirect(
        new URL(roleDefaultRoutes[userRole], request.url)
      )
    }
  }

  // If accessing root dashboard, redirect to role-specific dashboard
  if (path === '/dashboard') {
    return NextResponse.redirect(
      new URL(roleDefaultRoutes[userRole], request.url)
    )
  }

  return NextResponse.next()
}