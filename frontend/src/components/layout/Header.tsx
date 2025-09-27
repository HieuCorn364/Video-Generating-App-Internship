'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BrainCircuit, Menu, Search, Bell, User } from 'lucide-react'

import { Button, Input, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, ConditionalRender } from '@/components/common'
import ThemeToggle from '@/components/site/ThemeToggle'
import { Logo } from '../common/logo'
import { useAuth } from '@/lib/authContext'
import { useRouter } from 'next/navigation'

interface HeaderProps {
  showSidebarToggle?: boolean
  onSidebarToggle?: () => void
  showSearch?: boolean
  showUserMenu?: boolean
  variant?: 'default' | 'dashboard' | 'minimal'
}

export function Header({ 
  showSidebarToggle = false, 
  onSidebarToggle,
  showSearch = false,
  showUserMenu = true,
  variant = 'default'
}: HeaderProps) {
  const { isAuthenticated, logout } = useAuth();
  const router = useRouter();
  
  const handleLogout = () => {
    // Xóa access_token và refresh_token từ localStorage
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    
    // Gọi logout function từ AuthContext để cập nhật state
    logout();
    
    // Chuyển hướng về trang gốc
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {showSidebarToggle && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onSidebarToggle}
              className="md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle sidebar</span>
            </Button>
          )}

          <Link href="/" className="flex items-center space-x-2">
            <Logo/>
          </Link>
        </div>

        {/* Center Section - Search */}
        {showSearch && (
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pl-9"
              />
            </div>
          </div>
        )}

        {/* ConditionalRender */}
        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* TEMPORARILY DISABLED: ConditionalRender */}
          <ConditionalRender requireAuth={true}>
            {showSearch && (
              <Button variant="ghost" size="icon" className="md:hidden">
                <Search className="h-4 w-4" />
                <span className="sr-only">Search</span>
              </Button>
            )}

            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
              <span className="sr-only">Notifications</span>
            </Button>
          </ConditionalRender>

          <ThemeToggle />

          {showUserMenu && (
            <>
              { isAuthenticated ? 
              (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <User className="h-4 w-4" />
                      <span className="sr-only">User menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">Dashboard</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/create-new">Create New</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/script-generator">Script Generator</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuItem>Help & Support</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>Sign out</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Button asChild variant="outline">
                    <Link href="/sign-up">Sign Up</Link>
                  </Button>
                  <Button asChild variant="default">
                    <Link href="/sign-in">Sign In</Link>
                  </Button>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  )
}