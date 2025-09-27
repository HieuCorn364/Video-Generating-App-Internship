'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/authContext'

interface UseAuthGuardOptions {
  redirectTo?: string
  requireAuth?: boolean
}

export function useAuthGuard(options: UseAuthGuardOptions = {}) {
  const { redirectTo = '/sign-in', requireAuth = true } = options
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const [isGuardLoading, setIsGuardLoading] = useState(true)

  useEffect(() => {
    // Chỉ xử lý redirect khi đã hoàn thành kiểm tra authentication
    if (!isLoading) {
      if (requireAuth && !isAuthenticated) {
        router.push(redirectTo)
      } else {
        setIsGuardLoading(false)
      }
    }
  }, [isAuthenticated, isLoading, requireAuth, redirectTo, router])

  return {
    isAuthenticated,
    isLoading: isLoading || isGuardLoading,
    isAuthorized: requireAuth ? isAuthenticated : true
  }
} 