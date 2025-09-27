import { cookies } from 'next/headers'
import { DashboardLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/common'

export default async function DashboardLayoutWrapper({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get('sidebar:state')?.value === 'true'

  return (
    <ProtectedRoute>
      <DashboardLayout showSidebar={true}>
        {children}
      </DashboardLayout>
    </ProtectedRoute>
  )
}

