'use client'

import { useState, useEffect } from 'react'
import { 
  FileText,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Upload,
  Download,
  Eye,
  Search,
  Filter,
  BookOpen,
  User,
  Star,
  TrendingUp
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface Assignment {
  id: number
  title: string
  description: string
  subject: string
  subjectCode: string
  instructor: string
  assignedDate: string
  dueDate: string
  maxMarks: number
  obtainedMarks?: number
  status: 'pending' | 'submitted' | 'graded' | 'overdue'
  submissionDate?: string
  feedback?: string
  attachments: string[]
  submittedFiles?: string[]
  grade?: string
  weightage: number
}

interface AssignmentStats {
  total: number
  pending: number
  submitted: number
  graded: number
  overdue: number
  averageScore: number
  completionRate: number
}

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [stats, setStats] = useState<AssignmentStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [selectedSubject, setSelectedSubject] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        // Mock data - replace with actual API call
        const mockAssignments: Assignment[] = [
          {
            id: 1,
            title: 'Data Structures Implementation',
            description: 'Implement a binary search tree with insertion, deletion, and traversal operations.',
            subject: 'Data Structures and Algorithms',
            subjectCode: 'CS301',
            instructor: 'Dr. Sarah Johnson',
            assignedDate: '2024-01-10',
            dueDate: '2024-01-25',
            maxMarks: 100,
            obtainedMarks: 92,
            status: 'graded',
            submissionDate: '2024-01-23',
            feedback: 'Excellent implementation with good code structure and documentation.',
            attachments: ['assignment1.pdf', 'sample_data.txt'],
            submittedFiles: ['bst_implementation.cpp', 'README.md'],
            grade: 'A',
            weightage: 15
          },
          {
            id: 2,
            title: 'Database Design Project',
            description: 'Design and implement a database schema for a library management system.',
            subject: 'Database Management Systems',
            subjectCode: 'CS401',
            instructor: 'Prof. Michael Chen',
            assignedDate: '2024-01-15',
            dueDate: '2024-02-05',
            maxMarks: 150,
            status: 'submitted',
            submissionDate: '2024-02-03',
            attachments: ['project_requirements.pdf', 'database_guidelines.pdf'],
            submittedFiles: ['schema.sql', 'erd_diagram.pdf', 'project_report.pdf'],
            weightage: 20
          },
          {
            id: 3,
            title: 'Network Protocol Analysis',
            description: 'Analyze TCP/IP protocols and create a network simulation.',
            subject: 'Computer Networks',
            subjectCode: 'CS402',
            instructor: 'Dr. Emily Davis',
            assignedDate: '2024-01-20',
            dueDate: '2024-02-10',
            maxMarks: 100,
            status: 'pending',
            attachments: ['protocol_analysis.pdf', 'simulation_tools.pdf'],
            weightage: 12
          },
          {
            id: 4,
            title: 'Software Engineering Case Study',
            description: 'Analyze a real-world software project and document the development process.',
            subject: 'Software Engineering',
            subjectCode: 'CS403',
            instructor: 'Prof. Robert Wilson',
            assignedDate: '2024-01-12',
            dueDate: '2024-01-30',
            maxMarks: 80,
            obtainedMarks: 75,
            status: 'graded',
            submissionDate: '2024-01-28',
            feedback: 'Good analysis but could include more technical details.',
            attachments: ['case_study_guidelines.pdf'],
            submittedFiles: ['case_study_report.pdf', 'presentation.pptx'],
            grade: 'B+',
            weightage: 10
          },
          {
            id: 5,
            title: 'Machine Learning Assignment',
            description: 'Implement a simple classification algorithm using Python.',
            subject: 'Machine Learning',
            subjectCode: 'CS404',
            instructor: 'Dr. Lisa Brown',
            assignedDate: '2024-01-18',
            dueDate: '2024-02-08',
            maxMarks: 120,
            status: 'overdue',
            attachments: ['ml_assignment.pdf', 'dataset.csv'],
            weightage: 18
          }
        ]
        
        const mockStats: AssignmentStats = {
          total: mockAssignments.length,
          pending: mockAssignments.filter(a => a.status === 'pending').length,
          submitted: mockAssignments.filter(a => a.status === 'submitted').length,
          graded: mockAssignments.filter(a => a.status === 'graded').length,
          overdue: mockAssignments.filter(a => a.status === 'overdue').length,
          averageScore: 83.5,
          completionRate: 80
        }
        
        setAssignments(mockAssignments)
        setStats(mockStats)
      } catch (error) {
        console.error('Failed to fetch assignments:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAssignments()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'submitted':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'graded':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getGradeColor = (grade: string) => {
    if (grade?.includes('A')) return 'text-green-600 dark:text-green-400'
    if (grade?.includes('B')) return 'text-blue-600 dark:text-blue-400'
    if (grade?.includes('C')) return 'text-yellow-600 dark:text-yellow-400'
    if (grade?.includes('D') || grade?.includes('F')) return 'text-red-600 dark:text-red-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'submitted':
        return <Upload className="h-4 w-4 text-blue-600" />
      case 'graded':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'overdue':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredAssignments = assignments.filter(assignment => {
    const matchesStatus = selectedStatus === 'all' || assignment.status === selectedStatus
    const matchesSubject = selectedSubject === 'all' || assignment.subjectCode === selectedSubject
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesStatus && matchesSubject && matchesSearch
  })

  const subjects = Array.from(new Set(assignments.map(a => a.subjectCode)))

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading assignments...</p>
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Assignments Not Found</h3>
        <p className="text-muted-foreground">Unable to load assignment information.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Assignments</h1>
          <p className="text-muted-foreground">
            View and manage your course assignments
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            View All
          </Button>
          <Button size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Submit Assignment
          </Button>
        </div>
      </div>

      {/* Assignment Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              All assignments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">
              To be submitted
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Graded</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.graded}</div>
            <p className="text-xs text-muted-foreground">
              Completed assignments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{stats.averageScore}%</div>
            <p className="text-xs text-muted-foreground">
              Overall performance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Star className="h-5 w-5" />
            <span>Assignment Progress</span>
          </CardTitle>
          <CardDescription>
            Your assignment completion progress
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Completion Rate</span>
              <span className="font-medium">{stats.completionRate}%</span>
            </div>
            <Progress value={stats.completionRate} className="h-2" />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Submitted</p>
              <p className="font-medium">{stats.submitted} assignments</p>
            </div>
            <div>
              <p className="text-muted-foreground">Overdue</p>
              <p className="font-medium text-red-600">{stats.overdue} assignments</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Assignment List</CardTitle>
          <CardDescription>
            View and manage your assignments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search assignments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="submitted">Submitted</SelectItem>
                <SelectItem value="graded">Graded</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {subjects.map((subject) => (
                  <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {filteredAssignments.map((assignment) => (
              <div key={assignment.id} className="p-4 rounded-lg border">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium">{assignment.title}</h4>
                      {getStatusIcon(assignment.status)}
                      <Badge className={getStatusColor(assignment.status)}>
                        {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                      </Badge>
                      {assignment.grade && (
                        <Badge className={`${getGradeColor(assignment.grade)}`}>
                          {assignment.grade}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{assignment.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <BookOpen className="h-3 w-3" />
                        <span>{assignment.subject} ({assignment.subjectCode})</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{assignment.instructor}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-sm text-muted-foreground">Weightage</div>
                    <div className="font-medium">{assignment.weightage}%</div>
                    {assignment.obtainedMarks && (
                      <>
                        <div className="text-sm text-muted-foreground mt-1">Score</div>
                        <div className="font-medium text-green-600">
                          {assignment.obtainedMarks}/{assignment.maxMarks}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                  <div>
                    <p className="text-muted-foreground">Assigned Date</p>
                    <p className="font-medium">{new Date(assignment.assignedDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Due Date</p>
                    <p className="font-medium">{new Date(assignment.dueDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Max Marks</p>
                    <p className="font-medium">{assignment.maxMarks}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Attachments</p>
                    <p className="font-medium">{assignment.attachments.length} files</p>
                  </div>
                </div>
                
                {assignment.feedback && (
                  <div className="mb-4 p-3 bg-muted rounded-lg">
                    <p className="text-sm font-medium mb-1">Feedback:</p>
                    <p className="text-sm text-muted-foreground">{assignment.feedback}</p>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    {assignment.attachments.length > 0 && (
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download Files
                      </Button>
                    )}
                  </div>
                  {assignment.status === 'pending' && (
                    <Button size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Submit Assignment
                    </Button>
                  )}
                </div>
              </div>
            ))}
            
            {filteredAssignments.length === 0 && (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No assignments found for the selected criteria.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

