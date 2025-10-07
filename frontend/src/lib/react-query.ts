import { QueryClient } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { ApiError } from '@/types/api'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
      refetchOnWindowFocus: false,
      retry: (failureCount: number, error: unknown) => {
        const err = error as AxiosError<ApiError>
        // Don't retry on 401 (Unauthorized) or 403 (Forbidden)
        if (err.response?.status === 401 || err.response?.status === 403) {
          return false
        }
        // Retry up to 2 times for other errors
        return failureCount < 2
      },
    },
    mutations: {
      retry: false,
    },
  },
})

// Query keys for different resources
export const queryKeys = {
  suppliers: {
    all: ['suppliers'] as const,
    detail: (id: string) => ['suppliers', id] as const,
    search: (query: string) => ['suppliers', 'search', query] as const,
  },
  users: {
    all: ['users'] as const,
    detail: (id: string) => ['users', id] as const,
    me: ['users', 'me'] as const,
  },
  auth: {
    session: ['auth', 'session'] as const,
  },
} as const