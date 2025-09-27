import React from 'react'
import { SiteLayout } from '@/components/layout/AppLayout'

export default function SiteLayoutWrapper({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <SiteLayout showHeader={true}>
      {children}
    </SiteLayout>
  )
}
