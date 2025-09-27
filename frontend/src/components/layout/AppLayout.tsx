'use client'

import { ReactNode } from 'react'
import { Header } from './Header'
import { SidebarLayout } from './Sidebar'
import { PageHeader } from './PageHeader'

interface AppLayoutProps {
  children: ReactNode
  showHeader?: boolean
  showSidebar?: boolean
  showPageHeader?: boolean
  pageTitle?: string
  pageDescription?: string
  pageActions?: ReactNode
  headerVariant?: 'default' | 'dashboard' | 'minimal'
  sidebarVariant?: 'default' | 'dashboard' | 'minimal'
  sidebarCollapsible?: 'offcanvas' | 'icon' | 'none'
  defaultSidebarOpen?: boolean
}

export function AppLayout({
  children,
  showHeader = true,
  showSidebar = true,
  showPageHeader = false,
  pageTitle,
  pageDescription,
  pageActions,
  headerVariant = 'default',
  sidebarVariant = 'default',
  sidebarCollapsible = 'icon',
  defaultSidebarOpen = true
}: AppLayoutProps) {
  if (showSidebar) {
    return (
      <SidebarLayout defaultOpen={defaultSidebarOpen}>
        {showHeader && (
          <Header 
            variant={headerVariant}
            showSidebarToggle={true}
          />
        )}
        
        {showPageHeader && pageTitle && (
          <PageHeader
            title={pageTitle}
            description={pageDescription}
            actions={pageActions}
            showSidebarToggle={!showHeader}
          />
        )}
        
        <main className="flex-1">
          {children}
        </main>
      </SidebarLayout>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {showHeader && (
        <Header 
          variant={headerVariant}
          showSidebarToggle={false}
        />
      )}
      
      {showPageHeader && pageTitle && (
        <PageHeader
          title={pageTitle}
          description={pageDescription}
          actions={pageActions}
          showSidebarToggle={false}
        />
      )}
      
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}

// Dashboard Layout Component
export function DashboardLayout({
  children,
  pageTitle,
  pageDescription,
  pageActions,
  showSidebar = true
}: {
  children: ReactNode
  pageTitle?: string
  pageDescription?: string
  pageActions?: ReactNode
  showSidebar?: boolean
}) {
  return (
    <AppLayout
      showHeader={true}
      showSidebar={showSidebar}
      showPageHeader={!!pageTitle}
      pageTitle={pageTitle}
      pageDescription={pageDescription}
      pageActions={pageActions}
      headerVariant="dashboard"
      sidebarVariant="dashboard"
      sidebarCollapsible="icon"
      defaultSidebarOpen={true}
    >
      {children}
    </AppLayout>
  )
}

// Site Layout Component (for landing pages)
export function SiteLayout({
  children,
  showHeader = true
}: {
  children: ReactNode
  showHeader?: boolean
}) {
  return (
    <AppLayout
      showHeader={showHeader}
      showSidebar={false}
      showPageHeader={false}
      headerVariant="default"
    >
      {children}
    </AppLayout>
  )
}

// Minimal Layout Component (for auth pages)
export function MinimalLayout({
  children,
  showHeader = false
}: {
  children: ReactNode
  showHeader?: boolean
}) {
  return (
    <AppLayout
      showHeader={showHeader}
      showSidebar={false}
      showPageHeader={false}
      headerVariant="minimal"
    >
      {children}
    </AppLayout>
  )
}