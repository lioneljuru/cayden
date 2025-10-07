import axios from 'axios'
import { getSession, signOut } from 'next-auth/react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export const apiClient = axios.create({
  baseURL: `${API_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for sending cookies
})

// Request interceptor to add auth token from session
apiClient.interceptors.request.use(
  async (config) => {
    if (typeof window !== 'undefined') {
      const session = await getSession()
      if (session?.accessToken) {
        config.headers.Authorization = `Bearer ${session.accessToken}`
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // If the error is 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        // Get a new session (which will trigger token refresh)
        const session = await getSession()
        
        if (session?.error === 'RefreshAccessTokenError') {
          // Token refresh failed, sign out
          await signOut({ callbackUrl: '/auth/login' })
          return Promise.reject(error)
        }

        if (session?.accessToken) {
          // Retry the original request with new token
          originalRequest.headers.Authorization = `Bearer ${session.accessToken}`
          return apiClient(originalRequest)
        }
      } catch (refreshError) {
        // If refresh fails, sign out
        await signOut({ callbackUrl: '/auth/login' })
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)




