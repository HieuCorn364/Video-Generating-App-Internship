'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { 
  LayoutDashboard, 
  FileVideo, 
  TrendingUp, 
  FileText, 
  Settings, 
  HelpCircle,
  Home,
  ArrowLeft,
  Plus,
  History,
  Star,
  Users,
  BarChart3,
  Menu,
  PanelLeft
} from 'lucide-react'

import { Button, Badge } from '@/components/common'
import {
  Sidebar as SidebarPrimitive,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  SidebarProvider,
  SidebarInset,
  useSidebar
} from '@/components/common/sidebar'

interface SidebarProps {
  variant?: 'default' | 'dashboard' | 'minimal'
  collapsible?: 'offcanvas' | 'icon' | 'none'
  defaultOpen?: boolean
}

const navigationItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    description: 'Overview and analytics'
  },
  {
    title: 'Create New',
    href: '/create-new',
    icon: Plus,
    description: 'Create new video content'
  },
  {
    title: 'Script Generator',
    href: '/script-generator',
    icon: FileText,
    description: 'Generate video scripts',
    badge: 'New'
  },
  {
    title: 'Analytics',
    href: '/dashboard/analytics',
    icon: BarChart3,
    description: 'Performance insights'
  }
]

const secondaryItems = [
  {
    title: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
    description: 'Account preferences'
  },
  {
    title: 'Help & Support',
    href: '/dashboard/help',
    icon: HelpCircle,
    description: 'Get help and support'
  }
]

export function Sidebar({ 
  variant = 'default', 
  collapsible = 'icon',
  defaultOpen = true 
}: SidebarProps) {
  const pathname = usePathname()
  const { state, toggleSidebar } = useSidebar()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <SidebarPrimitive collapsible={collapsible} variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            {state === 'expanded' ? (
              // When expanded: Show "Back to Home" + toggle button
              <div className="flex items-center gap-2">
                <SidebarMenuButton asChild>
                  <Link href="/" className="text-primary hover:text-primary/80">
                    <Home className="h-4 w-4" />
                    <span>Back to Home</span>
                  </Link>
                </SidebarMenuButton>
                <SidebarToggle />
              </div>
            ) : (
              // When collapsed: Show toggle button that looks like home button
              <SidebarMenuButton 
                onClick={toggleSidebar}
                tooltip="Expand Sidebar"
                className="w-full"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {isHovered ? (
                  <PanelLeft className="h-4 w-4 transition duration-300" />
                ) : (
                  <Home className="h-4 w-4" />
                )}
                <span>Back to Home</span>
              </SidebarMenuButton>
            )}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => {
                const isActive = pathname === item.href || 
                  (item.href !== '/dashboard' && pathname.startsWith(item.href))
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      tooltip={item.description}
                    >
                      <Link href={item.href}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                        {item.badge && (
                          <Badge variant="secondary" className="ml-auto text-xs">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Secondary Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryItems.map((item) => {
                const isActive = pathname === item.href
                
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      tooltip={item.description}
                    >
                      <Link href={item.href}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="p-2">
          <div className="rounded-lg bg-muted p-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">AI Shorts Pro</p>
                <p className="text-xs text-muted-foreground truncate">Premium Plan</p>
              </div>
            </div>
          </div>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </SidebarPrimitive>
  )
}

// Sidebar Provider Component
export function SidebarLayout({ 
  children, 
  defaultOpen = true 
}: { 
  children: React.ReactNode
  defaultOpen?: boolean 
}) {
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <Sidebar defaultOpen={defaultOpen} />
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}

// Sidebar Trigger Component
export function SidebarToggle() {
  const { toggleSidebar } = useSidebar()
  
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleSidebar}
      className="h-8 w-8"
    >
      <SidebarTrigger />
    </Button>
  )
}