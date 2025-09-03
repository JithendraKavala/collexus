'use client'

import { useState, useEffect } from 'react'
import { 
  Users, 
  Shield, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  BookOpen,
  FileText,
  BarChart3,
  Settings,
  Plus,
  Eye,
  Edit,
  Trash2,
  UserPlus,
  Activity,
  Building2,
  GraduationCap
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface SystemStats {
  totalUsers: number
  activeUsers: number
  totalCourses: number
  totalAssignments: number
  systemHealth: 'excellent' | 'good' | 'warning' | 'critical'
  lastBackup: string
}

interface User {
  id: number
  name: string
  email: string
  role: string
  status: 'active' | 'inactive' | 'pending'
  lastLogin: string
  courses: number
}

interface Approval {
  id: number
  type: 'user_registration' | 'course_creation' | 'assignment_approval'
  title: string
  description: string
  requester: string
  timestamp: string
  status: 'pending' | 'approved' | 'rejected'
}

interface Report {
  id: number
  title: string
  type: 'user_activity' | 'course_performance' | 'system_usage'
  generatedAt: string
  status: 'ready' | 'generating' | 'failed'
  downloadUrl?: string
}

export default function AdminDashboard() {
  const [systemStats, setSystemStats] = useState<SystemStats>({
    totalUsers: 1247,
    activeUsers: 892,
    totalCourses: 156,
    totalAssignments: 2341,
    systemHealth: 'excellent',
    lastBackup: '2024-01-15 02:00 AM'
  })

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice.johnson@demo.edu',
      role: 'STUDENT',
      status: 'active',
      lastLogin: '2024-01-15 10:30 AM',
      courses: 4
    },
    {
      id: 2,
      name: 'Dr. Sarah Wilson',
      email: 'sarah.wilson@demo.edu',
      role: 'TEACHER',
      status: 'active',
      lastLogin: '2024-01-15 09:15 AM',
      courses: 3
    },
    {
      id: 3,
      name: 'Bob Smith',
      email: 'bob.smith@demo.edu',
      role: 'STUDENT',
      status: 'pending',
      lastLogin: '2024-01-14 03:45 PM',
      courses: 0
    },
    {
      id: 4,
      name: 'Prof. Michael Chen',
      email: 'michael.chen@demo.edu',
      role: 'TEACHER',
      status: 'active',
      lastLogin: '2024-01-15 08:00 AM',
      courses: 2
    }
  ])

  const [approvals, setApprovals] = useState<Approval[]>([
    {
      id: 1,
      type: 'user_registration',
      title: 'New Student Registration',
      description: 'Emily Davis requests access to Computer Science program',
      requester: 'Emily Davis',
      timestamp: '2024-01-15 11:00 AM',
      status: 'pending'
    },
    {
      id: 2,
      type: 'course_creation',
      title: 'New Course Proposal',
      description: 'Advanced Machine Learning course by Dr. Johnson',
      requester: 'Dr. Robert Johnson',
      timestamp: '2024-01-15 09:30 AM',
      status: 'pending'
    },
    {
      id: 3,
      type: 'assignment_approval',
      title: 'Assignment Review Request',
      description: 'Final project guidelines for CS301',
      requester: 'Prof. Chen',
      timestamp: '2024-01-14 04:15 PM',
      status: 'approved'
    }
  ])

  const [reports, setReports] = useState<Report[]>([
    {
      id: 1,
      title: 'Monthly User Activity Report',
      type: 'user_activity',
      generatedAt: '2024-01-15 12:00 AM',
      status: 'ready',
      downloadUrl: '/reports/user-activity-jan-2024.pdf'
    },
    {
      id: 2,
      title: 'Course Performance Analytics',
      type: 'course_performance',
      generatedAt: '2024-01-14 12:00 AM',
      status: 'ready',
      downloadUrl: '/reports/course-performance-jan-2024.pdf'
    },
    {
      id: 3,
      title: 'System Usage Statistics',
      type: 'system_usage',
      generatedAt: '2024-01-15 01:00 PM',
      status: 'generating'
    }
  ])

  const getSystemHealthColor = (health: string) => {
    switch (health) {
      case 'excellent':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'good':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-red-600 text-white'
      case 'TEACHER':
        return 'bg-green-600 text-white'
      case 'STUDENT':
        return 'bg-blue-600 text-white'
      default:
        return 'bg-gray-600 text-white'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getApprovalStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'approved':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getReportStatusColor = (status: string) => {
    switch (status) {
      case 'ready':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'generating':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          System overview, user management, and administrative controls.
        </p>
      </div>

      {/* System Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.totalUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {systemStats.activeUsers} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.totalCourses}</div>
            <p className="text-xs text-muted-foreground">
              Active courses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemStats.totalAssignments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Across all courses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Badge className={getSystemHealthColor(systemStats.systemHealth)}>
                {systemStats.systemHealth.charAt(0).toUpperCase() + systemStats.systemHealth.slice(1)}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Last backup: {systemStats.lastBackup}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* User Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Recent Users</span>
            </CardTitle>
            <CardDescription>
              Manage user accounts and permissions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{user.name}</h4>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge className={getRoleBadgeColor(user.role)}>
                      {user.role}
                    </Badge>
                    <Badge className={getStatusColor(user.status)}>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <p className="text-xs text-muted-foreground">
                    {user.courses} courses
                  </p>
                  <div className="flex space-x-1">
                    <Button size="sm" variant="outline">
                      <Eye className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              <UserPlus className="h-4 w-4 mr-2" />
              Add New User
            </Button>
          </CardContent>
        </Card>

        {/* Pending Approvals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Pending Approvals</span>
            </CardTitle>
            <CardDescription>
              Review and approve requests
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {approvals.filter(a => a.status === 'pending').map((approval) => (
              <div key={approval.id} className="p-3 rounded-lg border">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{approval.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{approval.description}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <span className="text-xs text-muted-foreground">By: {approval.requester}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{approval.timestamp}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <Button size="sm" variant="outline">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {approvals.filter(a => a.status === 'pending').length === 0 && (
              <div className="text-center py-6 text-muted-foreground">
                <CheckCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No pending approvals</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>System Reports</span>
          </CardTitle>
          <CardDescription>
            Generate and download system analytics and reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{report.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Generated: {report.generatedAt}
                  </p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge variant="outline" className="text-xs">
                      {report.type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Badge>
                    <Badge className={getReportStatusColor(report.status)}>
                      {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {report.status === 'ready' && report.downloadUrl ? (
                    <Button size="sm">
                      <FileText className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  ) : report.status === 'generating' ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      <span className="text-sm text-muted-foreground">Generating...</span>
                    </div>
                  ) : (
                    <Button size="sm" variant="outline" disabled>
                      Failed
                    </Button>
                  )}
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Generate New Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Quick Actions</span>
          </CardTitle>
          <CardDescription>
            Common administrative tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-20 flex-col">
              <UserPlus className="h-6 w-6 mb-2" />
              <span className="text-sm">Add User</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BookOpen className="h-6 w-6 mb-2" />
              <span className="text-sm">Create Course</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BarChart3 className="h-6 w-6 mb-2" />
              <span className="text-sm">View Analytics</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Shield className="h-6 w-6 mb-2" />
              <span className="text-sm">System Settings</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Department Management Quick Access */}
      <Card>
        <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
          <Building2 className="h-5 w-5" />
          <span>Academic Structure Management</span>
        </CardTitle>
        <CardDescription>
          Quick access to departments, branches, and programs
        </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link href="/dashboard/admin/departments">
                <Building2 className="h-6 w-6 mb-2" />
                <span className="text-sm">Manage Departments</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col" asChild>
              <Link href="/dashboard/admin/branches-courses">
                <GraduationCap className="h-6 w-6 mb-2" />
                <span className="text-sm">Programs & Branches</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Users className="h-6 w-6 mb-2" />
              <span className="text-sm">Assign HODs</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
