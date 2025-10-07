import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { UserRole } from '@/types'

interface RoleAccess {
  allowedRoles: UserRole[]
  defaultRedirect?: string
}

const roleHierarchy: Record<string, number> = {
  [UserRole.ADMIN]: 6,
  [UserRole.MANAGER]: 5,
  [UserRole.PHARMACY]: 4,
  [UserRole.DOCTOR]: 3,
  [UserRole.SUPPLIER]: 2,
  [UserRole.PATIENT]: 1,
  [UserRole.HOSPITAL]: 1,
}

const roleDefaultRoutes: Record<string, string> = {
  [UserRole.ADMIN]: '/dashboard/admin',
  [UserRole.MANAGER]: '/dashboard/manager',
  [UserRole.PHARMACY]: '/dashboard/pharmacy',
  [UserRole.DOCTOR]: '/dashboard/doctor',
  [UserRole.SUPPLIER]: '/dashboard/supplier',
  [UserRole.PATIENT]: '/dashboard/patient',
  [UserRole.HOSPITAL]: '/dashboard/hospital',
}

export function useRoleAccess({ allowedRoles, defaultRedirect }: RoleAccess) {
  const { data: session, status } = useSession()
  const router = useRouter()

  const userRole = session?.user?.role as UserRole | undefined
  const hasAccess = userRole && allowedRoles.includes(userRole)

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      router.push('/auth/login')
      return
    }

    if (!hasAccess) {
      router.push(defaultRedirect || roleDefaultRoutes[userRole as UserRole] || '/')
    }
  }, [session, status, hasAccess, router, defaultRedirect, userRole])

  return {
    isLoading: status === 'loading',
    hasAccess,
    userRole,
    roleLevel: userRole ? roleHierarchy[userRole] : 0,
  }
}

export function useRequireRole(requiredRole: UserRole) {
  const { data: session, status } = useSession()
  const router = useRouter()

  const userRole = session?.user?.role as UserRole | undefined
  const roleLevel = userRole ? roleHierarchy[userRole] : 0
  const requiredLevel = roleHierarchy[requiredRole]
  const hasAccess = roleLevel >= requiredLevel

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      router.push('/auth/login')
      return
    }

    if (!hasAccess) {
      router.push(roleDefaultRoutes[userRole as UserRole] || '/')
    }
  }, [session, status, hasAccess, router, userRole])

  return {
    isLoading: status === 'loading',
    hasAccess,
    userRole,
    roleLevel,
  }
}

export function useRoleFeatures() {
  const { data: session } = useSession()
  const userRole = session?.user?.role as UserRole | undefined
  const roleLevel = userRole ? roleHierarchy[userRole] : 0

  return {
    canManageUsers: roleLevel >= roleHierarchy[UserRole.ADMIN],
    canManageRoles: roleLevel >= roleHierarchy[UserRole.ADMIN],
    canManageSuppliers: roleLevel >= roleHierarchy[UserRole.MANAGER],
    canEditSuppliers: roleLevel >= roleHierarchy[UserRole.MANAGER],
    canDeleteSuppliers: roleLevel >= roleHierarchy[UserRole.ADMIN],
    canViewAnalytics: roleLevel >= roleHierarchy[UserRole.MANAGER],
    canExportData: roleLevel >= roleHierarchy[UserRole.MANAGER],
    canManageSettings: roleLevel >= roleHierarchy[UserRole.ADMIN],
  }
}