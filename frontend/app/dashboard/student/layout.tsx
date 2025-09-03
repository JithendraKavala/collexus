'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { 
  User,
  BookOpen,
  Calendar,
  FileText,
  GraduationCap,
  Library,
  CreditCard,
  Home,
  FolderOpen,
  MessageSquare,
  Download,
  LogOut,
  Settings,
  Bell,
  Menu,
  X,
  BarChart3,
  Clock,
  Award,
  Users,
  Building,
  FileCheck,
  BookMarked,
  Calculator,
  MapPin,
  Shield,
  Heart,
  Star,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Eye,
  Printer,
  Search,
  Github
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import ThemeToggle from '@/components/theme-toggle'
import api from '@/lib/api'
import { logout } from '@/lib/auth'

interface UserData {
  id: number
  name: string
  email: string
  role: string
  studentData?: {
    admissionNo: string
    rollNo: string
    branch: string
    semester: number
    gpa: number
    attendance: number
    feesDue: number
  }
}

interface NavSection {
  title: string
  items: NavItem[]
}

interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
  badgeColor?: string
}

const studentNavSections: NavSection[] = [
  {
    title: 'Profile',
    items: [
      { label: 'Profile Overview', href: '/dashboard/student', icon: User },
      { label: 'Bio-Data', href: '/dashboard/student/bio-data', icon: FileText },
      { label: 'Performance', href: '/dashboard/student/performance', icon: TrendingUp },
      { label: 'Fee Details', href: '/dashboard/student/fees', icon: CreditCard, badge: 'Due', badgeColor: 'bg-red-500' },
      { label: 'Backlogs', href: '/dashboard/student/backlogs', icon: AlertCircle },
      { label: 'Outings', href: '/dashboard/student/outings', icon: MapPin },
      { label: 'Counseling', href: '/dashboard/student/counseling', icon: MessageSquare },
      { label: 'Disciplinary Action', href: '/dashboard/student/disciplinary', icon: Shield }
    ]
  },
  {
    title: 'Academics',
    items: [
      { label: 'Academic Register', href: '/dashboard/student/academic-register', icon: BookOpen },
      { label: 'Academic Calendar', href: '/dashboard/student/academic-calendar', icon: Calendar },
      { label: 'Assignments Report', href: '/dashboard/student/assignments', icon: FileCheck },
      { label: 'Attendance', href: '/dashboard/student/attendance', icon: Clock },
      { label: 'Exam Schedule', href: '/dashboard/student/exam-schedule', icon: Calendar },
      { label: 'Marks', href: '/dashboard/student/marks', icon: Award },
      { label: 'Grade Card', href: '/dashboard/student/grade-card', icon: BarChart3 },
      { label: 'My Exam Seating', href: '/dashboard/student/exam-seating', icon: MapPin },
      { label: 'Resources', href: '/dashboard/student/resources', icon: BookMarked },
      { label: 'Topics Covered', href: '/dashboard/student/topics', icon: CheckCircle }
    ]
  },
  {
    title: 'Library',
    items: [
      { label: 'Book Search', href: '/dashboard/student/library/search', icon: Search },
      { label: 'My Borrowed Books', href: '/dashboard/student/library/borrowed', icon: BookOpen }
    ]
  },
  {
    title: 'Finance',
    items: [
      { label: 'Online Payment', href: '/dashboard/student/finance/payment', icon: CreditCard },
      { label: 'Fee Refund Request', href: '/dashboard/student/finance/refund', icon: Calculator }
    ]
  },
  {
    title: 'Hostel',
    items: [
      { label: 'Hostel Outing Request', href: '/dashboard/student/hostel/outing', icon: MapPin },
      { label: 'Hostel Allotment', href: '/dashboard/student/hostel/allotment', icon: Home }
    ]
  },
  {
    title: 'Projects',
    items: [
      { label: 'Project Search', href: '/dashboard/student/projects/search', icon: Search },
      { label: 'My Projects', href: '/dashboard/student/projects/my-projects', icon: FolderOpen },
      { label: 'GitHub Management', href: '/dashboard/student/github', icon: Github }
    ]
  },
  {
    title: 'General',
    items: [
      { label: 'Feedback', href: '/dashboard/student/feedback', icon: MessageSquare },
      { label: 'Receipts', href: '/dashboard/student/receipts', icon: Download },
      { label: 'Outings', href: '/dashboard/student/general/outings', icon: MapPin },
      { label: 'Disciplinary Records', href: '/dashboard/student/general/disciplinary', icon: Shield }
    ]
  }
]

export default function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifications, setNotifications] = useState<any[]>([])

  useEffect(() => {
    const fetchUser = async () => {
      console.log('🔍 Student Layout: Starting authentication check')
      try {
        // Check if student is logged in via localStorage
        const studentToken = localStorage.getItem('studentToken')
        const studentData = localStorage.getItem('studentData')
        
        console.log('🔍 Student Layout: Student token exists:', !!studentToken)
        console.log('🔍 Student Layout: Student data exists:', !!studentData)
        
        if (studentToken && studentData) {
          console.log('✅ Student Layout: Student authentication found')
          // Student is logged in via localStorage
          const parsedStudentData = JSON.parse(studentData)
          console.log('🔍 Student Layout: Parsed student data:', parsedStudentData)
          
          setUser({
            id: parsedStudentData.id,
            name: parsedStudentData.name,
            email: parsedStudentData.email,
            role: 'STUDENT',
            studentData: {
              admissionNo: parsedStudentData.rollNumber,
              rollNo: parsedStudentData.rollNumber,
              branch: parsedStudentData.branch,
              semester: parsedStudentData.semester,
              gpa: 8.5, // Default value
              attendance: 85, // Default value
              feesDue: 0 // Default value
            }
          })
          setLoading(false)
          console.log('✅ Student Layout: User set, loading set to false')
          return
        }
        
        // Try regular API authentication
        const response = await api.get('/api/me')
        setUser(response.data)
        
        // Fetch student-specific data
        if (response.data.role === 'STUDENT') {
          try {
            const studentResponse = await api.get('/api/student/profile')
            setUser(prev => prev ? { ...prev, studentData: studentResponse.data } : null)
          } catch (error) {
            console.log('Student data not available yet')
          }
        }
      } catch (error) {
        console.error('❌ Student Layout: Failed to fetch user:', error)
        // Only logout if not a student with localStorage token
        const studentToken = localStorage.getItem('studentToken')
        console.log('🔍 Student Layout: Error occurred, checking for student token:', !!studentToken)
        if (!studentToken) {
          console.log('❌ Student Layout: No student token, calling logout')
          logout()
        } else {
          console.log('✅ Student Layout: Student token exists, not logging out')
        }
      } finally {
        console.log('🔍 Student Layout: Setting loading to false')
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  const handleLogout = () => {
    // Clear student data from localStorage
    localStorage.removeItem('studentToken')
    localStorage.removeItem('studentData')
    // Also call regular logout to clear any other auth data
    logout()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading Student Dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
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

          {/* Right: Notifications + User Menu + Theme Toggle */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-5 w-5" />
                  {notifications.length > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">
                      {notifications.length}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80" align="end" forceMount>
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <DropdownMenuItem key={notification.id} className="flex flex-col items-start p-3">
                      <div className="flex items-center space-x-2">
                        <Bell className="h-4 w-4" />
                        <span className="font-medium">{notification.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                    </DropdownMenuItem>
                  ))
                ) : (
                  <DropdownMenuItem disabled>
                    <span className="text-muted-foreground">No new notifications</span>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            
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
                    {user.studentData && (
                      <div className="text-xs text-muted-foreground">
                        <p>Admission: {user.studentData.admissionNo}</p>
                        <p>Roll No: {user.studentData.rollNo}</p>
                      </div>
                    )}
                    <Badge className="w-fit mt-1 bg-blue-600 text-white">
                      {user.role}
                    </Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/student" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile Overview</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile" className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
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
          fixed inset-y-0 left-0 z-50 w-80 bg-card border-r border-border transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0 md:h-full overflow-y-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-7 w-7 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold text-sm">{user.name}</h2>
                  <Badge variant="outline" className="text-xs">
                    {user.role}
                  </Badge>
                  {user.studentData && (
                    <div className="text-xs text-muted-foreground mt-1">
                      <p>Branch: {user.studentData.branch}</p>
                      <p>Semester: {user.studentData.semester}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
              {studentNavSections.map((section) => (
                <div key={section.title}>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    {section.title}
                  </h3>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon
                      const isActive = pathname === item.href || 
                                     (item.href !== '/dashboard/student' && pathname.startsWith(item.href))
                      
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`
                            flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors relative
                            ${isActive 
                              ? 'bg-primary text-primary-foreground' 
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                            }
                          `}
                        >
                          <Icon className="h-4 w-4" />
                          <span className="flex-1">{item.label}</span>
                          {item.badge && (
                            <Badge className={`text-xs ${item.badgeColor || 'bg-primary'}`}>
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </nav>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-border">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Bell className="h-3 w-3" />
                  <span>Notifications</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {notifications.length}
                </Badge>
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

