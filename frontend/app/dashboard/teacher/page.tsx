'use client'

import { useState, useEffect } from 'react'
import { 
  BookOpen, 
  Users, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp,
  Bell,
  MessageSquare,
  Calendar,
  Star,
  Plus
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface Course {
  id: number
  name: string
  code: string
  students: number
  assignments: number
  nextClass: string
  status: 'active' | 'upcoming' | 'ended'
}

interface Assignment {
  id: number
  title: string
  course: string
  dueDate: string
  submissions: number
  totalStudents: number
  status: 'draft' | 'published' | 'grading' | 'completed'
}

interface Submission {
  id: number
  studentName: string
  course: string
  assignment: string
  submittedAt: string
  status: 'submitted' | 'graded' | 'late'
  grade?: number
}

interface Announcement {
  id: number
  title: string
  course: string
  content: string
  timestamp: string
  readCount: number
}

export default function TeacherDashboard() {
  const [courses, setCourses] = useState<Course[]>([
    {
      id: 1,
      name: 'Advanced Mathematics',
      code: 'MATH301',
      students: 24,
      assignments: 8,
      nextClass: 'Today, 2:00 PM',
      status: 'active'
    },
    {
      id: 2,
      name: 'Calculus II',
      code: 'MATH202',
      students: 32,
      assignments: 6,
      nextClass: 'Tomorrow, 10:00 AM',
      status: 'active'
    },
    {
      id: 3,
      name: 'Linear Algebra',
      code: 'MATH203',
      students: 28,
      assignments: 5,
      nextClass: 'Wednesday, 3:30 PM',
      status: 'upcoming'
    }
  ])

  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: 1,
      title: 'Calculus Problem Set 5',
      course: 'Advanced Mathematics',
      dueDate: '2024-01-15',
      submissions: 18,
      totalStudents: 24,
      status: 'grading'
    },
    {
      id: 2,
      title: 'Midterm Exam',
      course: 'Calculus II',
      dueDate: '2024-01-20',
      submissions: 0,
      totalStudents: 32,
      status: 'published'
    },
    {
      id: 3,
      title: 'Linear Algebra Quiz 1',
      course: 'Linear Algebra',
      dueDate: '2024-01-25',
      submissions: 0,
      totalStudents: 28,
      status: 'draft'
    }
  ])

  const [submissions, setSubmissions] = useState<Submission[]>([
    {
      id: 1,
      studentName: 'Alice Johnson',
      course: 'Advanced Mathematics',
      assignment: 'Calculus Problem Set 5',
      submittedAt: '2024-01-14',
      status: 'submitted'
    },
    {
      id: 2,
      studentName: 'Bob Smith',
      course: 'Advanced Mathematics',
      assignment: 'Calculus Problem Set 5',
      submittedAt: '2024-01-13',
      status: 'graded',
      grade: 85
    },
    {
      id: 3,
      studentName: 'Carol Davis',
      course: 'Advanced Mathematics',
      assignment: 'Calculus Problem Set 5',
      submittedAt: '2024-01-15',
      status: 'late'
    }
  ])

  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: 1,
      title: 'Office Hours Update',
      course: 'Advanced Mathematics',
      content: 'Office hours this week will be held on Tuesday and Thursday from 2-4 PM.',
      timestamp: '2 hours ago',
      readCount: 18
    },
    {
      id: 2,
      title: 'Assignment Extension',
      course: 'Calculus II',
      content: 'The deadline for Assignment 3 has been extended to Friday.',
      timestamp: '1 day ago',
      readCount: 25
    }
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'upcoming':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'ended':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'published':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'grading':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getSubmissionStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'graded':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'late':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getSubmissionPercentage = (submissions: number, total: number) => {
    return total > 0 ? Math.round((submissions / total) * 100) : 0
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Teacher Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your courses, assignments, and student progress.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {courses.filter(c => c.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              This semester
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {courses.reduce((sum, course) => sum + course.students, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all courses
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Grades</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {assignments.filter(a => a.status === 'grading').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Need attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Submissions</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {submissions.filter(s => s.status === 'submitted').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Today
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* My Courses */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5" />
              <span>My Courses</span>
            </CardTitle>
            <CardDescription>
              Courses you're currently teaching
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {courses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium">{course.name}</h4>
                    <Badge variant="outline" className="text-xs">{course.code}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {course.students} students • {course.assignments} assignments
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Next: {course.nextClass}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getStatusColor(course.status)}>
                    {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
                  </Badge>
                  <Button size="sm" variant="outline">
                    <Users className="h-4 w-4 mr-1" />
                    View
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Assignments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Assignments</span>
            </CardTitle>
            <CardDescription>
              Manage and grade student work
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {assignments.map((assignment) => (
              <div key={assignment.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{assignment.title}</h4>
                  <p className="text-xs text-muted-foreground">{assignment.course}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${getSubmissionPercentage(assignment.submissions, assignment.totalStudents)}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {assignment.submissions}/{assignment.totalStudents}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getStatusColor(assignment.status)}>
                    {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                  </Badge>
                  {assignment.status === 'grading' && (
                    <Button size="sm">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Grade
                    </Button>
                  )}
                </div>
              </div>
            ))}
            <Button className="w-full mt-4" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Create New Assignment
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Submissions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Recent Submissions</span>
          </CardTitle>
          <CardDescription>
            Student work that needs your attention
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {submissions.map((submission) => (
              <div key={submission.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{submission.studentName}</h4>
                  <p className="text-xs text-muted-foreground">{submission.course}</p>
                  <p className="text-xs text-muted-foreground">{submission.assignment}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Submitted: {new Date(submission.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getSubmissionStatusColor(submission.status)}>
                    {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                  </Badge>
                  {submission.grade && (
                    <Badge variant="outline">{submission.grade}%</Badge>
                  )}
                  {submission.status === 'submitted' && (
                    <Button size="sm">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Grade
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Announcements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Recent Announcements</span>
          </CardTitle>
          <CardDescription>
            Keep your students informed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="p-3 rounded-lg border">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium text-sm">{announcement.title}</h4>
                      <Badge variant="outline" className="text-xs">{announcement.course}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{announcement.content}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>{announcement.timestamp}</span>
                      <span>{announcement.readCount} students read</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    <MessageSquare className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
            <Button className="w-full" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Create New Announcement
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

