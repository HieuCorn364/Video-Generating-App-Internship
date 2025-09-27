'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/authContext'
import { Loading } from './Loading'

interface ProtectedRouteProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  redirectTo?: string
}

export function ProtectedRoute({ 
  children, 
  fallback = <Loading loading={true} message="Checking authentication..." />,
  redirectTo = '/sign-in'
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    // Chỉ redirect khi đã hoàn thành kiểm tra authentication
    if (!isLoading && !isAuthenticated) {
      router.push(redirectTo)
    }
  }, [isAuthenticated, isLoading, router, redirectTo])

  // Show loading while checking authentication
  if (isLoading) {
    return <>{fallback}</>
  }

  // Show loading if not authenticated (while redirecting)
  if (!isAuthenticated) {
    return <>{fallback}</>
  }

  // Show children if authenticated
  return <>{children}</>
} 