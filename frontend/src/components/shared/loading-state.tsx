'use client'

import { LoadingStateProps } from '@/types/components'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const sizeClasses = {
  small: 'h-4 w-4',
  medium: 'h-8 w-8',
  large: 'h-12 w-12'
}

export function LoadingState({ message, size = 'medium' }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-4 space-y-2">
      <Loader2 className={cn('animate-spin', sizeClasses[size])} />
      {message && (
        <p className="text-sm text-muted-foreground animate-pulse">{message}</p>
      )}
    </div>
  )
}

export function LoadingSpinner({ size = 'small' }: { size?: LoadingStateProps['size'] }) {
  return <Loader2 className={cn('animate-spin', sizeClasses[size])} />
}

export function PageLoadingState({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[50vh]">
      <LoadingState size="large" message={message} />
    </div>
  )
}

export function TableLoadingState({ columns }: { columns: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="grid"
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {Array.from({ length: columns }).map((_, j) => (
            <div
              key={j}
              className="h-8 bg-muted rounded animate-pulse"
            />
          ))}
        </div>
      ))}
    </div>
  )
}