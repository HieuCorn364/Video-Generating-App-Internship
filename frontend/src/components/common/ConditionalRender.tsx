'use client'

import { useAuth } from '@/lib/authContext'

interface ConditionalRenderProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  requireAuth?: boolean
  showWhenAuthenticated?: boolean
}

export function ConditionalRender({ 
  children, 
  fallback = null,
  requireAuth = true,
  showWhenAuthenticated = true
}: ConditionalRenderProps) {
  const { isAuthenticated } = useAuth()

  // If requireAuth is true, only show when authenticated
  if (requireAuth && !isAuthenticated) {
    return <>{fallback}</>
  }

  // If showWhenAuthenticated is true, only show when authenticated
  if (showWhenAuthenticated && !isAuthenticated) {
    return <>{fallback}</>
  }

  // If showWhenAuthenticated is false, only show when NOT authenticated
  if (showWhenAuthenticated === false && isAuthenticated) {
    return <>{fallback}</>
  }

  return <>{children}</>
} 