'use client'

import { useAuth } from '@/lib/authContext'

export function AuthStatus() {
  const { isAuthenticated, isLoading, user } = useAuth()

  if (isLoading) {
    return (
      <div className="fixed top-4 right-4 bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-2 rounded z-50">
        🔄 Checking auth...
      </div>
    )
  }

  if (isAuthenticated) {
    return (
      <div className="fixed top-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded z-50">
        ✅ Authenticated (ID: {user?.id})
      </div>
    )
  }

  return (
    <div className="fixed top-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded z-50">
      ❌ Not authenticated
    </div>
  )
} 