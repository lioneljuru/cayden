'use client'

import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertTriangle } from 'lucide-react'

const errorMessages: Record<string, string> = {
  Configuration: 'There is a problem with the server configuration.',
  AccessDenied: 'You do not have permission to access this resource.',
  Verification: 'The verification link is no longer valid.',
  RefreshAccessTokenError: 'Your session has expired. Please sign in again.',
  Default: 'An unexpected authentication error occurred.',
}

export default function AuthError() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const error = searchParams.get('error')
  const callbackUrl = searchParams.get('callbackUrl')

  useEffect(() => {
    // If no error is present, redirect to home
    if (!error) {
      router.replace('/')
    }
  }, [error, router])

  if (!error) {
    return null
  }

  const errorMessage = errorMessages[error] || errorMessages.Default

  return (
    <div className="container flex items-center justify-center min-h-screen py-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Authentication Error</CardTitle>
          <CardDescription className="text-center">
            We encountered a problem while trying to authenticate you
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>

          <div className="flex flex-col space-y-2">
            <Button
              variant="default"
              onClick={() => router.push('/auth/login' + (callbackUrl ? `?callbackUrl=${encodeURIComponent(callbackUrl)}` : ''))}
            >
              Try signing in again
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">Return to home page</Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground text-center">
            Need help?{' '}
            <Link href="/support" className="text-primary hover:underline">
              Contact support
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}