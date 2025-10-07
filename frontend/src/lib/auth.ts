import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { apiClient } from './api-client'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          const response = await apiClient.post('/auth/login', {
            email: credentials.email,
            password: credentials.password,
          })

          if (response.data.access_token) {
            return {
              id: response.data.user.id,
              email: response.data.user.email,
              role: response.data.user.role,
              accessToken: response.data.access_token,
            }
          }
        } catch (error) {
          console.error('Authentication error:', error)
          throw new Error('Invalid credentials')
        }

        return null
      }
    })
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      // Initial sign in
      if (account && user) {
        return {
          ...token,
          accessToken: user.accessToken,
          role: user.role,
        }
      }

      // Return previous token if the access token has not expired yet
      const currentTimestamp = Math.floor(Date.now() / 1000)
      const tokenExp = typeof token.exp === 'number' ? token.exp : 0
      if (currentTimestamp < tokenExp) {
        return token
      }

      // Access token has expired, try to refresh it
      try {
        const response = await apiClient.post('/auth/refresh', {
          refreshToken: token.refreshToken,
        })

        if (response.data.access_token) {
          return {
            ...token,
            accessToken: response.data.access_token,
            exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1 hour
          }
        }
      } catch (error) {
        console.error('Token refresh error:', error)
        return {
          ...token,
          error: 'RefreshAccessTokenError',
        }
      }

      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub
        session.user.role = token.role
        session.accessToken = token.accessToken
        session.error = token.error
      }
      return session
    }
  },
  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  cookies: {
    sessionToken: {
      name: '__Secure-next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}




