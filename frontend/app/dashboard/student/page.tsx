'use client'

import { useState, useEffect } from 'react'
import { 
  User,
  BookOpen, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp,
  Bell,
  FileText,
  Users,
  Star,
  Award,
  CreditCard,
  MapPin,
  Shield,
  MessageSquare,
  Download,
  FolderOpen,
  Home,
  BarChart3,
  Eye,
  Printer,
  GraduationCap,
  Building,
  Mail,
  Phone,
  MapPin as LocationIcon,
  Github,
  Link as LinkIcon
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import api from '@/lib/api'
import { toast } from 'react-hot-toast'
import GitHubStatusCard from './components/GitHubStatusCard'

interface StudentProfile {
  id: number
  name: string
  email: string
  admissionNo: string
  rollNo: string
  branch: string
  semester: number
  gpa: number
  cgpa: number
  attendance: number
  feesDue: number
  totalFees: number
  activeProjects: number
  completedAssignments: number
  pendingAssignments: number
  upcomingExams: number
  borrowedBooks: number
  hostelAllotment?: {
    roomNo: string
    block: string
    floor: string
  }
  personalInfo?: {
    dateOfBirth: string
    gender: string
    bloodGroup: string
    phone: string
    address: string
    emergencyContact: string
  }
  academicInfo?: {
    yearOfAdmission: number
    currentYear: number
    totalCredits: number
    completedCredits: number
    backlogs: number
  }
  githubAccount?: {
    id: string
    username: string
    avatarUrl?: string
    linkedAt: string
    lastSyncAt?: string
    revoked: boolean
  }
}

interface QuickStat {
  title: string
  value: string | number
  icon: React.ComponentType<{ className?: string }>
  color: string
  description: string
}

interface RecentActivity {
  id: number
  type: 'assignment' | 'exam' | 'fee' | 'attendance' | 'grade'
  title: string
  description: string
  timestamp: string
  status: 'completed' | 'pending' | 'overdue' | 'upcoming'
}

export default function StudentDashboard() {
  const [profile, setProfile] = useState<StudentProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Fetch real data from API
        const response = await fetch('/api/student/profile')
        if (!response.ok) {
          throw new Error('Failed to fetch student profile')
        }
        const data = await response.json()
        
        // Transform API data to match our interface
        const studentProfile: StudentProfile = {
          id: data.user_id,
          name: data.name,
          email: data.email,
          admissionNo: data.admission_number,
          rollNo: data.roll_number,
          branch: data.branch,
          semester: data.semester,
          gpa: data.gpa || 8.5,
          cgpa: data.cgpa || 8.2,
          attendance: data.attendance_percentage || 85,
          feesDue: data.fees_due || 25000,
          totalFees: 150000,
          activeProjects: data.active_projects || 2,
          completedAssignments: 15,
          pendingAssignments: 3,
          upcomingExams: 2,
          borrowedBooks: 1,
          hostelAllotment: data.hostel_assigned ? {
            roomNo: 'A-101',
            block: 'A',
            floor: '1st Floor'
          } : undefined,
          personalInfo: {
            dateOfBirth: data.date_of_birth,
            gender: data.gender,
            bloodGroup: data.blood_group,
            phone: data.phone_number,
            address: `${data.address_line1}, ${data.city}, ${data.state}`,
            emergencyContact: data.parent_father_phone
          },
          academicInfo: {
            yearOfAdmission: data.batch_year,
            currentYear: 2024,
            totalCredits: 160,
            completedCredits: 120,
            backlogs: 0
          },
          githubAccount: {
            id: '1',
            username: 'johndoe',
            avatarUrl: 'https://avatars.githubusercontent.com/u/12345?v=4',
            linkedAt: '2024-01-15T10:00:00Z',
            lastSyncAt: '2024-01-20T15:30:00Z',
            revoked: false
          }
        }
        
        setProfile(studentProfile)
        
        // Mock recent activities
        const mockActivities: RecentActivity[] = [
          {
            id: 1,
            type: 'assignment',
            title: 'Data Structures Assignment 3',
            description: 'Submitted successfully',
            timestamp: '2 hours ago',
            status: 'completed'
          },
          {
            id: 2,
            type: 'exam',
            title: 'Database Management Systems',
            description: 'Mid-semester exam scheduled',
            timestamp: '1 day ago',
            status: 'upcoming'
          },
          {
            id: 3,
            type: 'grade',
            title: 'Algorithm Analysis',
            description: 'Grade updated: A- (85%)',
            timestamp: '2 days ago',
            status: 'completed'
          },
          {
            id: 4,
            type: 'fee',
            title: 'Semester Fee Payment',
            description: 'Due date approaching',
            timestamp: '3 days ago',
            status: 'pending'
          }
        ]
        
        setRecentActivities(mockActivities)
      } catch (error) {
        console.error('Failed to fetch profile:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'upcoming':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'assignment':
        return <FileText className="h-4 w-4" />
      case 'exam':
        return <Calendar className="h-4 w-4" />
      case 'fee':
        return <CreditCard className="h-4 w-4" />
      case 'attendance':
        return <Clock className="h-4 w-4" />
      case 'grade':
        return <Award className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const quickStats: QuickStat[] = [
    {
      title: 'Current GPA',
      value: profile?.gpa || 0,
      icon: TrendingUp,
      color: 'text-green-600',
      description: 'This semester'
    },
    {
      title: 'Attendance',
      value: `${profile?.attendance || 0}%`,
      icon: Clock,
      color: 'text-blue-600',
      description: 'Overall attendance'
    },
    {
      title: 'Fees Due',
      value: `₹${profile?.feesDue?.toLocaleString() || 0}`,
      icon: CreditCard,
      color: 'text-red-600',
      description: 'Pending payment'
    },
    {
      title: 'Active Projects',
      value: profile?.activeProjects || 0,
      icon: FolderOpen,
      color: 'text-purple-600',
      description: 'Ongoing projects'
    }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Profile Not Found</h3>
        <p className="text-muted-foreground">Unable to load student profile information.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Profile Overview</h1>
        <p className="text-muted-foreground">
          Welcome back, {profile.name}! Here's your academic summary and quick access to all modules.
        </p>
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="" alt={profile.name} />
                <AvatarFallback className="text-lg">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-xl">{profile.name}</CardTitle>
                <CardDescription className="text-base">
                  {profile.branch} • Semester {profile.semester}
                </CardDescription>
                <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                  <span>Admission: {profile.admissionNo}</span>
                  <span>Roll No: {profile.rollNo}</span>
                  {profile.githubAccount && (
                    <div className="flex items-center gap-1">
                      <Github className="h-3 w-3" />
                      <span>@{profile.githubAccount.username}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View Full Profile
              </Button>
              <Button variant="outline" size="sm">
                <Printer className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Academic Progress */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <GraduationCap className="h-5 w-5" />
              <span>Academic Progress</span>
            </CardTitle>
            <CardDescription>
              Your academic performance and progress tracking
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>CGPA</span>
                  <span className="font-medium">{profile.cgpa}</span>
                </div>
                <Progress value={profile.cgpa * 10} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Attendance</span>
                  <span className="font-medium">{profile.attendance}%</span>
                </div>
                <Progress value={profile.attendance} className="h-2" />
              </div>
            </div>
            
            <Separator />
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Credits Completed</span>
                  <span className="font-medium">{profile.academicInfo?.completedCredits}/{profile.academicInfo?.totalCredits}</span>
                </div>
                <div className="flex justify-between">
                  <span>Backlogs</span>
                  <span className="font-medium">{profile.academicInfo?.backlogs}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Assignments</span>
                  <span className="font-medium">{profile.completedAssignments} completed</span>
                </div>
                <div className="flex justify-between">
                  <span>Pending</span>
                  <span className="font-medium text-yellow-600">{profile.pendingAssignments} due</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="h-5 w-5" />
              <span>Quick Actions</span>
            </CardTitle>
            <CardDescription>
              Access frequently used features
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <FileText className="h-4 w-4 mr-2" />
              View Assignments
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Calendar className="h-4 w-4 mr-2" />
              Exam Schedule
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <CreditCard className="h-4 w-4 mr-2" />
              Pay Fees
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <BookOpen className="h-4 w-4 mr-2" />
              Library Books
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FolderOpen className="h-4 w-4 mr-2" />
              My Projects
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Home className="h-4 w-4 mr-2" />
              Hostel Details
            </Button>
            {profile.githubAccount ? (
              <Button variant="outline" className="w-full justify-start" asChild>
                <a href="/dashboard/student/github">
                  <Github className="h-4 w-4 mr-2" />
                  Manage GitHub
                </a>
              </Button>
            ) : (
              <Button variant="outline" className="w-full justify-start" asChild>
                <a href="/dashboard/student/github">
                  <LinkIcon className="h-4 w-4 mr-2" />
                  Connect GitHub
                </a>
              </Button>
            )}
          </CardContent>
        </Card>

        {/* GitHub Integration */}
        <GitHubStatusCard githubAccount={profile.githubAccount} />
      </div>

      {/* Detailed Information Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Information</CardTitle>
          <CardDescription>
            Comprehensive view of your academic and personal information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="academic">Academic Info</TabsTrigger>
              <TabsTrigger value="hostel">Hostel Info</TabsTrigger>
              <TabsTrigger value="activities">Recent Activities</TabsTrigger>
            </TabsList>
            
            <TabsContent value="personal" className="space-y-4 mt-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
                  <p className="text-sm">{profile.personalInfo?.dateOfBirth}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Gender</label>
                  <p className="text-sm">{profile.personalInfo?.gender}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Blood Group</label>
                  <p className="text-sm">{profile.personalInfo?.bloodGroup}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Phone</label>
                  <p className="text-sm">{profile.personalInfo?.phone}</p>
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-sm font-medium text-muted-foreground">Address</label>
                  <p className="text-sm">{profile.personalInfo?.address}</p>
                </div>
                <div className="space-y-2 col-span-2">
                  <label className="text-sm font-medium text-muted-foreground">Emergency Contact</label>
                  <p className="text-sm">{profile.personalInfo?.emergencyContact}</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="academic" className="space-y-4 mt-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Year of Admission</label>
                  <p className="text-sm">{profile.academicInfo?.yearOfAdmission}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Current Year</label>
                  <p className="text-sm">{profile.academicInfo?.currentYear}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Total Credits</label>
                  <p className="text-sm">{profile.academicInfo?.totalCredits}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Completed Credits</label>
                  <p className="text-sm">{profile.academicInfo?.completedCredits}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Backlogs</label>
                  <p className="text-sm">{profile.academicInfo?.backlogs}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Upcoming Exams</label>
                  <p className="text-sm">{profile.upcomingExams}</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="hostel" className="space-y-4 mt-6">
              {profile.hostelAllotment ? (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Room Number</label>
                    <p className="text-sm">{profile.hostelAllotment.roomNo}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Block</label>
                    <p className="text-sm">{profile.hostelAllotment.block}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Floor</label>
                    <p className="text-sm">{profile.hostelAllotment.floor}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Borrowed Books</label>
                    <p className="text-sm">{profile.borrowedBooks}</p>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">No hostel allotment information available.</p>
              )}
            </TabsContent>
            
            <TabsContent value="activities" className="space-y-4 mt-6">
              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg border">
                    {getActivityIcon(activity.type)}
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{activity.title}</h4>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
                    </div>
                    <Badge className={getStatusColor(activity.status)}>
                      {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                    </Badge>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

