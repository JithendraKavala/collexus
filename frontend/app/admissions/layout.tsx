'use client'

import { useEffect, useState } from 'react'
import Link from "next/link"
import { 
  GraduationCap, 
  Users, 
  FileSpreadsheet, 
  Search,
  Settings,
  LogOut,
  ArrowLeft
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import ThemeToggle from "@/components/theme-toggle"
import api from '@/lib/api'
import { logout } from '@/lib/auth'

interface UserData {
  id: number
  name: string
  email: string
  role: string
}

export default function AdmissionsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [user, setUser] = useState<UserData | null>(null)
  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('/api/me')
        setUser(response.data)
      } catch (error) {
        console.error('Failed to fetch user:', error)
      }
    }
    fetchUser()
  }, [])
  
  const navItems = [
    {
      href: "/admissions/enroll-student",
      label: "Enroll Student",
      icon: GraduationCap
    },
    {
      href: "/admissions/add-faculty",
      label: "Add Faculty",
      icon: Users
    },
    {
      href: "/admissions/bulk-import",
      label: "Bulk Import",
      icon: FileSpreadsheet
    },
    {
      href: "/admissions/records",
      label: "Records",
      icon: Search
    }
  ]

  const getDashboardPath = () => {
    // Both Admin and Registrar go back to admissions dashboard
    return '/admissions'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Single Clean Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          {/* Left: Logo */}
          <div className="flex items-center space-x-4">
            <Link href="/admissions" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="hidden font-bold sm:inline-block">Sri Vasavi Engineering College</span>
            </Link>
          </div>

          {/* Right: Back Button (Admin & Registrar) + User Menu + Theme Toggle */}
          <div className="flex items-center space-x-4">
            {/* Back to Dashboard Button - For Admin and Registrar */}
            {(user?.role === 'ADMIN' || user?.role === 'ADMISSIONS_OFFICER') && (
              <Link 
                href={getDashboardPath()} 
                className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Dashboard</span>
              </Link>
            )}
            
            <ThemeToggle />
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user?.name || 'User'}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user?.email || 'user@example.com'}</p>
                    <Badge className={`w-fit mt-1 ${user?.role === 'ADMIN' ? 'bg-red-600 text-white' : 'bg-purple-600 text-white'}`}>
                      {user?.role || 'USER'}
                    </Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile" className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Profile & Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Admissions Sidebar */}
        <div className="w-64 min-h-screen bg-muted/50 border-r flex-shrink-0 sticky top-16">
          <div className="p-6">
            <h2 className="text-lg font-semibold mb-6">Admissions</h2>
            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {children}
        </div>
      </div>
    </div>
  )
}
