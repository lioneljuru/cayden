import { DefaultSession } from 'next-auth'
import { UserRole } from './index'

declare module 'next-auth' {
  interface Session extends DefaultSession {
    user: {
      id: string
      email: string
      role: UserRole
    } & DefaultSession['user']
    accessToken: string
    error?: string
  }

  interface User {
    id: string
    email: string
    role: UserRole
    accessToken: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    sub: string
    email: string
    role: UserRole
    accessToken: string
    error?: string
  }
}