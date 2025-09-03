'use client'

import { useState, useEffect } from 'react'
import { 
  TrendingUp,
  BarChart3,
  Award,
  Calendar,
  BookOpen,
  Target,
  Eye,
  Printer,
  Download,
  Filter,
  Search
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface SemesterPerformance {
  semester: number
  gpa: number
  cgpa: number
  totalCredits: number
  completedCredits: number
  subjects: SubjectPerformance[]
}

interface SubjectPerformance {
  id: number
  name: string
  code: string
  credits: number
  internalMarks: number
  externalMarks: number
  totalMarks: number
  grade: string
  gradePoints: number
  attendance: number
  assignments: number
  status: 'completed' | 'ongoing' | 'backlog'
}

interface PerformanceStats {
  currentGPA: number
  overallCGPA: number
  totalSemesters: number
  completedSemesters: number
  totalCredits: number
  completedCredits: number
  backlogs: number
  attendance: number
  assignmentsCompleted: number
  totalAssignments: number
}

export default function PerformancePage() {
  const [performance, setPerformance] = useState<PerformanceStats | null>(null)
  const [semesters, setSemesters] = useState<SemesterPerformance[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedSemester, setSelectedSemester] = useState<number>(4)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        // Mock data - replace with actual API call
        const mockPerformance: PerformanceStats = {
          currentGPA: 8.5,
          overallCGPA: 8.2,
          totalSemesters: 8,
          completedSemesters: 3,
          totalCredits: 160,
          completedCredits: 120,
          backlogs: 0,
          attendance: 85,
          assignmentsCompleted: 45,
          totalAssignments: 50
        }
        
        const mockSemesters: SemesterPerformance[] = [
          {
            semester: 1,
            gpa: 8.0,
            cgpa: 8.0,
            totalCredits: 20,
            completedCredits: 20,
            subjects: [
              {
                id: 1,
                name: 'Engineering Mathematics I',
                code: 'MA101',
                credits: 4,
                internalMarks: 85,
                externalMarks: 82,
                totalMarks: 83.5,
                grade: 'A',
                gradePoints: 8.5,
                attendance: 90,
                assignments: 5,
                status: 'completed'
              },
              {
                id: 2,
                name: 'Engineering Physics',
                code: 'PH101',
                credits: 4,
                internalMarks: 88,
                externalMarks: 85,
                totalMarks: 86.5,
                grade: 'A',
                gradePoints: 9.0,
                attendance: 88,
                assignments: 4,
                status: 'completed'
              }
            ]
          },
          {
            semester: 2,
            gpa: 8.2,
            cgpa: 8.1,
            totalCredits: 20,
            completedCredits: 20,
            subjects: [
              {
                id: 3,
                name: 'Engineering Mathematics II',
                code: 'MA201',
                credits: 4,
                internalMarks: 82,
                externalMarks: 80,
                totalMarks: 81.0,
                grade: 'A',
                gradePoints: 8.0,
                attendance: 85,
                assignments: 5,
                status: 'completed'
              }
            ]
          },
          {
            semester: 3,
            gpa: 8.8,
            cgpa: 8.3,
            totalCredits: 20,
            completedCredits: 20,
            subjects: [
              {
                id: 4,
                name: 'Data Structures',
                code: 'CS301',
                credits: 4,
                internalMarks: 90,
                externalMarks: 88,
                totalMarks: 89.0,
                grade: 'A+',
                gradePoints: 9.5,
                attendance: 92,
                assignments: 6,
                status: 'completed'
              }
            ]
          },
          {
            semester: 4,
            gpa: 8.5,
            cgpa: 8.2,
            totalCredits: 20,
            completedCredits: 20,
            subjects: [
              {
                id: 5,
                name: 'Database Management Systems',
                code: 'CS401',
                credits: 4,
                internalMarks: 87,
                externalMarks: 85,
                totalMarks: 86.0,
                grade: 'A',
                gradePoints: 8.5,
                attendance: 88,
                assignments: 4,
                status: 'ongoing'
              },
              {
                id: 6,
                name: 'Computer Networks',
                code: 'CS402',
                credits: 4,
                internalMarks: 83,
                externalMarks: 80,
                totalMarks: 81.5,
                grade: 'A',
                gradePoints: 8.0,
                attendance: 85,
                assignments: 5,
                status: 'ongoing'
              }
            ]
          }
        ]
        
        setPerformance(mockPerformance)
        setSemesters(mockSemesters)
      } catch (error) {
        console.error('Failed to fetch performance:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPerformance()
  }, [])

  const getGradeColor = (grade: string) => {
    if (grade?.includes('A+')) return 'text-green-600 dark:text-green-400'
    if (grade?.includes('A')) return 'text-green-600 dark:text-green-400'
    if (grade?.includes('B+')) return 'text-blue-600 dark:text-blue-400'
    if (grade?.includes('B')) return 'text-blue-600 dark:text-blue-400'
    if (grade?.includes('C+')) return 'text-yellow-600 dark:text-yellow-400'
    if (grade?.includes('C')) return 'text-yellow-600 dark:text-yellow-400'
    if (grade?.includes('D') || grade?.includes('F')) return 'text-red-600 dark:text-red-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'ongoing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'backlog':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const filteredSubjects = semesters
    .find(sem => sem.semester === selectedSemester)
    ?.subjects.filter(subject => 
      subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subject.code.toLowerCase().includes(searchTerm.toLowerCase())
    ) || []

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading performance data...</p>
        </div>
      </div>
    )
  }

  if (!performance) {
    return (
      <div className="text-center py-12">
        <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Performance Data Not Found</h3>
        <p className="text-muted-foreground">Unable to load academic performance information.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Academic Performance</h1>
          <p className="text-muted-foreground">
            Your complete academic performance and grade history
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            View
          </Button>
          <Button variant="outline" size="sm">
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current GPA</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{performance.currentGPA}</div>
            <p className="text-xs text-muted-foreground">
              Semester {selectedSemester}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall CGPA</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{performance.overallCGPA}</div>
            <p className="text-xs text-muted-foreground">
              All semesters
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
            <Target className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{performance.attendance}%</div>
            <p className="text-xs text-muted-foreground">
              Overall attendance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Backlogs</CardTitle>
            <Award className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{performance.backlogs}</div>
            <p className="text-xs text-muted-foreground">
              Pending subjects
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5" />
              <span>Credit Progress</span>
            </CardTitle>
            <CardDescription>
              Your credit completion progress
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Credits Completed</span>
                <span className="font-medium">{performance.completedCredits}/{performance.totalCredits}</span>
              </div>
              <Progress value={(performance.completedCredits / performance.totalCredits) * 100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Semesters Completed</span>
                <span className="font-medium">{performance.completedSemesters}/{performance.totalSemesters}</span>
              </div>
              <Progress value={(performance.completedSemesters / performance.totalSemesters) * 100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Assignments</span>
                <span className="font-medium">{performance.assignmentsCompleted}/{performance.totalAssignments}</span>
              </div>
              <Progress value={(performance.assignmentsCompleted / performance.totalAssignments) * 100} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Semester Overview</span>
            </CardTitle>
            <CardDescription>
              GPA progression across semesters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {semesters.map((semester) => (
                <div key={semester.semester} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground text-sm font-medium">
                      {semester.semester}
                    </div>
                    <div>
                      <p className="font-medium">Semester {semester.semester}</p>
                      <p className="text-sm text-muted-foreground">
                        {semester.completedCredits}/{semester.totalCredits} credits
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-green-600">GPA: {semester.gpa}</p>
                    <p className="text-sm text-muted-foreground">CGPA: {semester.cgpa}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject Performance */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Subject Performance</span>
              </CardTitle>
              <CardDescription>
                Detailed performance for each subject
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={selectedSemester.toString()} onValueChange={(value) => setSelectedSemester(parseInt(value))}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Semester" />
                </SelectTrigger>
                <SelectContent>
                  {semesters.map((sem) => (
                    <SelectItem key={sem.semester} value={sem.semester.toString()}>
                      Semester {sem.semester}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search subjects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredSubjects.map((subject) => (
              <div key={subject.id} className="p-4 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-medium">{subject.name}</h4>
                    <p className="text-sm text-muted-foreground">{subject.code} • {subject.credits} credits</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(subject.status)}>
                      {subject.status.charAt(0).toUpperCase() + subject.status.slice(1)}
                    </Badge>
                    <Badge className={`${getGradeColor(subject.grade)}`}>
                      {subject.grade}
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Internal Marks</p>
                    <p className="font-medium">{subject.internalMarks}/100</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">External Marks</p>
                    <p className="font-medium">{subject.externalMarks}/100</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Marks</p>
                    <p className="font-medium">{subject.totalMarks}/100</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Attendance</p>
                    <p className="font-medium">{subject.attendance}%</p>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t">
                  <div className="flex justify-between text-sm">
                    <span>Grade Points: {subject.gradePoints}</span>
                    <span>Assignments: {subject.assignments}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredSubjects.length === 0 && (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No subjects found for the selected criteria.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

