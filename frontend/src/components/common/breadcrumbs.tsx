'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BreadcrumbItem {
  title: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
  separator?: React.ReactNode
  maxItems?: number
}

export function Breadcrumbs({ 
  items, 
  className,
  separator = <ChevronRight className="h-4 w-4 text-muted-foreground" />,
  maxItems
}: BreadcrumbsProps) {
  // Limit items if maxItems is specified
  const displayItems = maxItems ? items.slice(-maxItems) : items

  return (
    <nav className={cn("flex items-center gap-2", className)} aria-label="Breadcrumb">
      {displayItems.map((item, index) => (
        <div key={item.title} className="flex items-center gap-2">
          {index > 0 && separator}
          
          {item.href ? (
            <Link
              href={item.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.title}
            </Link>
          ) : (
            <span className="text-sm text-muted-foreground">
              {item.title}
            </span>
          )}
        </div>
      ))}
    </nav>
  )
}

// Default breadcrumbs for common pages
export const defaultBreadcrumbs = {
  home: [
    { title: 'Home', href: '/' }
  ],
  dashboard: [
    { title: 'Home', href: '/' },
    { title: 'Dashboard', href: '/dashboard' }
  ],
  scriptGenerator: [
    { title: 'Home', href: '/' },
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Script Generator', href: '/script-generator' }
  ],
  trends: [
    { title: 'Home', href: '/' },
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Trends', href: '/trends' }
  ],
  createNew: [
    { title: 'Home', href: '/' },
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Create New', href: '/dashboard/create-new' }
  ]
}