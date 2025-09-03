'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  Shield, 
  Calendar, 
  Bell, 
  Settings, 
  LogOut,
  Menu,
  X,
  Building2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import ThemeToggle from '@/components/theme-toggle'
import api from '@/lib/api'
import { logout } from '@/lib/auth'

interface UserData {
  id: number
  name: string
  email: string
  role: string
}

interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  roles: string[]
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: GraduationCap,
    roles: ['ADMIN', 'TEACHER', 'STUDENT']
  },
  {
    label: 'Admissions',
    href: '/admissions',
    icon: Users,
    roles: ['ADMIN', 'ADMISSIONS_OFFICER']
  },
  {
    label: 'Departments',
    href: '/dashboard/admin/departments',
    icon: Building2,
    roles: ['ADMIN']
  },
  {
    label: 'Faculty Management',
    href: '/dashboard/admin/faculty',
    icon: Users,
    roles: ['ADMIN']
  },
  {
    label: 'Programs & Branches',
    href: '/dashboard/admin/branches-courses',
    icon: BookOpen,
    roles: ['ADMIN']
  },
  {
    label: 'Courses',
    href: '/dashboard/admin/courses',
    icon: BookOpen,
    roles: ['ADMIN']
  },
  {
    label: 'Assignments',
    href: '/dashboard/assignments',
    icon: Calendar,
    roles: ['ADMIN', 'TEACHER', 'STUDENT']
  }
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const fetchUser = async () => {
      console.log('Dashboard Layout: Starting to fetch user...')
      try {
        // Check for student authentication via localStorage first
        const studentToken = localStorage.getItem('studentToken')
        const studentData = localStorage.getItem('studentData')
        
        if (studentToken && studentData) {
          console.log('Dashboard Layout: Found student authentication in localStorage')
          const parsedStudentData = JSON.parse(studentData)
          const user = {
            id: parsedStudentData.id,
            name: parsedStudentData.name,
            email: parsedStudentData.email,
            role: 'STUDENT'
          }
          setUser(user)
          
          // Redirect to student dashboard if on generic dashboard
          const currentPath = window.location.pathname
          if (currentPath === '/dashboard' || currentPath === '/dashboard/') {
            console.log('Dashboard Layout: Redirecting student to student dashboard')
            router.push('/dashboard/student')
          }
          return
        }
        
        // Try regular API authentication
        console.log('Dashboard Layout: Calling /api/me...')
        const response = await api.get('/api/me')
        console.log('Dashboard Layout: User data received:', response.data)
        setUser(response.data)
        
        // Redirect to role-specific dashboard if on generic dashboard
        const currentPath = window.location.pathname
        const expectedRolePath = getRoleDashboardPath(response.data.role)
        
        console.log('Dashboard Layout: Current path:', currentPath)
        console.log('Dashboard Layout: Expected role path:', expectedRolePath)
        
        if (currentPath === '/dashboard' || currentPath === '/dashboard/') {
          console.log('Dashboard Layout: On generic dashboard, redirecting...')
          console.log('Dashboard Layout: Redirecting to:', expectedRolePath)
          
          try {
            await router.push(expectedRolePath)
            console.log('Dashboard Layout: Redirect completed successfully')
          } catch (redirectError) {
            console.error('Dashboard Layout: Redirect failed:', redirectError)
            // Fallback: try to navigate manually
            window.location.href = expectedRolePath
          }
        } else if (currentPath !== expectedRolePath && 
                   !currentPath.startsWith('/dashboard/admin') && 
                   !currentPath.startsWith('/dashboard/teacher') && 
                   !currentPath.startsWith('/dashboard/student')) {
          // Only redirect if not already on a role-specific dashboard page
          console.log('Dashboard Layout: On wrong role dashboard, redirecting...')
          console.log('Dashboard Layout: Redirecting from', currentPath, 'to:', expectedRolePath)
          
          try {
            await router.push(expectedRolePath)
            console.log('Dashboard Layout: Redirect completed successfully')
          } catch (redirectError) {
            console.error('Dashboard Layout: Redirect failed:', redirectError)
            // Fallback: try to navigate manually
            window.location.href = expectedRolePath
          }
        } else {
          console.log('Dashboard Layout: Already on correct role dashboard or role-specific subpage:', currentPath)
        }
      } catch (error) {
        console.error('Dashboard Layout: Failed to fetch user:', error)
        // Only logout if not a student with localStorage token
        const studentToken = localStorage.getItem('studentToken')
        if (!studentToken) {
          logout()
        }
      } finally {
        console.log('Dashboard Layout: Setting loading to false')
        setLoading(false)
      }
    }

    fetchUser()
  }, [router])

  const getRoleDashboardPath = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return '/dashboard/admin'
      case 'ADMISSIONS_OFFICER':
        return '/admissions'
      case 'TEACHER':
        return '/dashboard/teacher'
      case 'STUDENT':
        return '/dashboard/student'
      default:
        return '/dashboard'
    }
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-red-600 text-white'
      case 'ADMISSIONS_OFFICER':
        return 'bg-purple-600 text-white'
      case 'TEACHER':
        return 'bg-green-600 text-white'
      case 'STUDENT':
        return 'bg-blue-600 text-white'
      default:
        return 'bg-gray-600 text-white'
    }
  }

  const getRoleSpecificNavItems = (role: string) => {
    return navItems.filter(item => item.roles.includes(role))
  }

  const handleLogout = () => {
    logout()
  }

  if (loading) {
    console.log('Dashboard Layout: Rendering loading state')
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    console.log('Dashboard Layout: No user, rendering null')
    return null
  }

  console.log('Dashboard Layout: Rendering dashboard with user:', user)
  const roleNavItems = getRoleSpecificNavItems(user.role)

  // For student routes, let the student layout handle everything
  if (pathname.startsWith('/dashboard/student')) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation Bar */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          {/* Left: Logo + Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="hidden font-bold sm:inline-block">Sri Vasavi Engineering College</span>
            </Link>
          </div>

          {/* Right: User Menu + Theme Toggle */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" alt={user.name} />
                    <AvatarFallback className="text-xs">
                      {user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    <Badge className={`w-fit mt-1 ${getRoleBadgeColor(user.role)}`}>
                      {user.role}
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
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar Navigation */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0 md:h-full
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="font-semibold text-sm">{user.name}</h2>
                  <Badge variant="outline" className="text-xs">
                    {user.role}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {roleNavItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href || 
                               (item.href !== '/dashboard' && pathname.startsWith(item.href))
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                      flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors
                      ${isActive 
                        ? 'bg-primary text-primary-foreground' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }
                    `}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-border">
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Bell className="h-3 w-3" />
                <span>Notifications</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 overflow-y-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
