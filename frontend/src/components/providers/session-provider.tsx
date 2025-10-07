'use client'

import { useEffect } from 'react'
import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { isSessionExpired } from '@/lib/auth-utils'

function SessionGuard({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (session && isSessionExpired(session)) {
      router.push('/auth/login')
    }
  }, [session, router])

  // Set up periodic session check
  useEffect(() => {
    const checkSession = () => {
      if (session && isSessionExpired(session)) {
        router.push('/auth/login')
      }
    }

    const interval = setInterval(checkSession, 60 * 1000) // Check every minute
    return () => clearInterval(interval)
  }, [session, router])

  return <>{children}</>
}

export function SessionProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <NextAuthSessionProvider>
      <SessionGuard>{children}</SessionGuard>
    </NextAuthSessionProvider>
  )
}