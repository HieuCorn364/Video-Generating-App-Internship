'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Plus, Download, Share2, MoreHorizontal } from 'lucide-react'

import { Button, Badge, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/common'
import { Breadcrumbs, defaultBreadcrumbs } from '@/components/common'
import { SidebarToggle } from './Sidebar'

interface PageHeaderProps {
  title: string
  description?: string
  showSidebarToggle?: boolean
  actions?: React.ReactNode
  breadcrumbs?: Array<{
    title: string
    href?: string
  }>
  variant?: 'default' | 'dashboard' | 'minimal'
}

export function PageHeader({ 
  title, 
  description,
  showSidebarToggle = false,
  actions,
  breadcrumbs,
  variant = 'default'
}: PageHeaderProps) {
  const pathname = usePathname()

  // Auto-detect breadcrumbs based on current path
  const getAutoBreadcrumbs = () => {
    if (pathname.startsWith('/script-generator')) {
      return defaultBreadcrumbs.scriptGenerator
    }
    if (pathname.startsWith('/trends')) {
      return defaultBreadcrumbs.trends
    }
    if (pathname.startsWith('/dashboard/create-new')) {
      return defaultBreadcrumbs.createNew
    }
    if (pathname.startsWith('/dashboard')) {
      return defaultBreadcrumbs.dashboard
    }
    return defaultBreadcrumbs.home
  }

  const currentBreadcrumbs = breadcrumbs || getAutoBreadcrumbs()

  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {showSidebarToggle && <SidebarToggle />}
            
            <Breadcrumbs items={currentBreadcrumbs} />
          </div>

          {actions && (
            <div className="flex items-center gap-2">
              {actions}
            </div>
          )}
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
              {description && (
                <p className="text-muted-foreground mt-1">{description}</p>
              )}
            </div>

            {variant === 'dashboard' && (
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Quick Action Buttons Component
export function QuickActions({ 
  onCreate,
  onExport,
  onShare,
  showCreate = true,
  showExport = false,
  showShare = false
}: {
  onCreate?: () => void
  onExport?: () => void
  onShare?: () => void
  showCreate?: boolean
  showExport?: boolean
  showShare?: boolean
}) {
  return (
    <div className="flex items-center gap-2">
      {showCreate && onCreate && (
        <Button onClick={onCreate}>
          <Plus className="h-4 w-4 mr-2" />
          Create New
        </Button>
      )}
      {showExport && onExport && (
        <Button variant="outline" size="sm" onClick={onExport}>
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      )}
      {showShare && onShare && (
        <Button variant="outline" size="sm" onClick={onShare}>
          <Share2 className="h-4 w-4 mr-2" />
          Share
        </Button>
      )}
    </div>
  )
}