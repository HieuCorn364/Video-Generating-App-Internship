import React from 'react'
import { MinimalLayout } from '@/components/layout/AppLayout'

export default function SignUpLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <MinimalLayout showHeader={false}>
      {children}
    </MinimalLayout>
  )
}