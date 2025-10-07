import { signOut } from 'next-auth/react'
import { apiClient } from './api-client'

export async function handleLogout() {
  try {
    // Call backend to invalidate the session
    await apiClient.post('/auth/logout')
  } catch (error) {
    console.error('Error during logout:', error)
  } finally {
    // Clear NextAuth session and redirect to login
    await signOut({
      callbackUrl: '/auth/login',
      redirect: true,
    })
  }
}

export function isSessionExpired(session: any) {
  if (!session) return true

  // Check for session error
  if (session.error === 'RefreshAccessTokenError') {
    return true
  }

  // Check token expiration if available
  if (session.expires) {
    const expiryDate = new Date(session.expires)
    return expiryDate < new Date()
  }

  return false
}