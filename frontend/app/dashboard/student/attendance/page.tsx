'use client'

import { useState, useEffect } from 'react'
import { 
  Clock,
  Calendar,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  AlertCircle,
  BarChart3,
  Eye,
  Download,
  Filter,
  Search,
  BookOpen,
  User
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface AttendanceRecord {
  id: number
  date: string
  subject: string
  subjectCode: string
  instructor: string
  status: 'present' | 'absent' | 'late' | 'excused'
  timeSlot: string
  remarks?: string
}

interface SubjectAttendance {
  subject: string
  subjectCode: string
  totalClasses: number
  present: number
  absent: number
  late: number
  excused: number
  attendancePercentage: number
  instructor: string
}

interface AttendanceStats {
  overallAttendance: number
  totalClasses: number
  present: number
  absent: number
  late: number
  excused: number
  subjects: SubjectAttendance[]
  recentRecords: AttendanceRecord[]
}

export default function AttendancePage() {
  const [attendanceStats, setAttendanceStats] = useState<AttendanceStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedSubject, setSelectedSubject] = useState<string>('all')
  const [selectedMonth, setSelectedMonth] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        // Mock data - replace with actual API call
        const mockAttendanceStats: AttendanceStats = {
          overallAttendance: 85,
          totalClasses: 120,
          present: 102,
          absent: 12,
          late: 4,
          excused: 2,
          subjects: [
            {
              subject: 'Data Structures and Algorithms',
              subjectCode: 'CS301',
              totalClasses: 30,
              present: 27,
              absent: 2,
              late: 1,
              excused: 0,
              attendancePercentage: 90,
              instructor: 'Dr. Sarah Johnson'
            },
            {
              subject: 'Database Management Systems',
              subjectCode: 'CS401',
              totalClasses: 25,
              present: 22,
              absent: 2,
              late: 1,
              excused: 0,
              attendancePercentage: 88,
              instructor: 'Prof. Michael Chen'
            },
            {
              subject: 'Computer Networks',
              subjectCode: 'CS402',
              totalClasses: 28,
              present: 24,
              absent: 3,
              late: 1,
              excused: 0,
              attendancePercentage: 85.7,
              instructor: 'Dr. Emily Davis'
            },
            {
              subject: 'Software Engineering',
              subjectCode: 'CS403',
              totalClasses: 20,
              present: 18,
              absent: 1,
              late: 1,
              excused: 0,
              attendancePercentage: 90,
              instructor: 'Prof. Robert Wilson'
            },
            {
              subject: 'Machine Learning',
              subjectCode: 'CS404',
              totalClasses: 17,
              present: 11,
              absent: 4,
              late: 0,
              excused: 2,
              attendancePercentage: 64.7,
              instructor: 'Dr. Lisa Brown'
            }
          ],
          recentRecords: [
            {
              id: 1,
              date: '2024-02-01',
              subject: 'Data Structures and Algorithms',
              subjectCode: 'CS301',
              instructor: 'Dr. Sarah Johnson',
              status: 'present',
              timeSlot: '09:00 AM - 10:00 AM',
              remarks: 'On time'
            },
            {
              id: 2,
              date: '2024-02-01',
              subject: 'Database Management Systems',
              subjectCode: 'CS401',
              instructor: 'Prof. Michael Chen',
              status: 'present',
              timeSlot: '10:15 AM - 11:15 AM'
            },
            {
              id: 3,
              date: '2024-02-01',
              subject: 'Computer Networks',
              subjectCode: 'CS402',
              instructor: 'Dr. Emily Davis',
              status: 'late',
              timeSlot: '11:30 AM - 12:30 PM',
              remarks: 'Arrived 10 minutes late'
            },
            {
              id: 4,
              date: '2024-01-31',
              subject: 'Software Engineering',
              subjectCode: 'CS403',
              instructor: 'Prof. Robert Wilson',
              status: 'present',
              timeSlot: '02:00 PM - 03:00 PM'
            },
            {
              id: 5,
              date: '2024-01-31',
              subject: 'Machine Learning',
              subjectCode: 'CS404',
              instructor: 'Dr. Lisa Brown',
              status: 'absent',
              timeSlot: '03:15 PM - 04:15 PM',
              remarks: 'Medical leave'
            }
          ]
        }
        
        setAttendanceStats(mockAttendanceStats)
      } catch (error) {
        console.error('Failed to fetch attendance:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAttendance()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'absent':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'late':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'excused':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'absent':
        return <XCircle className="h-4 w-4 text-red-600" />
      case 'late':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case 'excused':
        return <Clock className="h-4 w-4 text-blue-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600'
    if (percentage >= 80) return 'text-blue-600'
    if (percentage >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const filteredRecords = attendanceStats?.recentRecords.filter(record => {
    const matchesSubject = selectedSubject === 'all' || record.subjectCode === selectedSubject
    const matchesSearch = record.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesSubject && matchesSearch
  }) || []

  const months = [
    { value: 'all', label: 'All Months' },
    { value: '2024-02', label: 'February 2024' },
    { value: '2024-01', label: 'January 2024' },
    { value: '2023-12', label: 'December 2023' }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading attendance data...</p>
        </div>
      </div>
    )
  }

  if (!attendanceStats) {
    return (
      <div className="text-center py-12">
        <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Attendance Data Not Found</h3>
        <p className="text-muted-foreground">Unable to load attendance information.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
          <p className="text-muted-foreground">
            View your attendance records and statistics
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            View Report
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Attendance Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Attendance</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{attendanceStats.overallAttendance}%</div>
            <p className="text-xs text-muted-foreground">
              Total attendance rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{attendanceStats.totalClasses}</div>
            <p className="text-xs text-muted-foreground">
              Classes attended
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{attendanceStats.present}</div>
            <p className="text-xs text-muted-foreground">
              Classes attended
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{attendanceStats.absent}</div>
            <p className="text-xs text-muted-foreground">
              Classes missed
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>Attendance Progress</span>
          </CardTitle>
          <CardDescription>
            Your attendance breakdown and progress
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span className="font-medium">{attendanceStats.overallAttendance}%</span>
            </div>
            <Progress value={attendanceStats.overallAttendance} className="h-2" />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Late</p>
              <p className="font-medium text-yellow-600">{attendanceStats.late} classes</p>
            </div>
            <div>
              <p className="text-muted-foreground">Excused</p>
              <p className="font-medium text-blue-600">{attendanceStats.excused} classes</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subject-wise Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Subject-wise Attendance</CardTitle>
          <CardDescription>
            Detailed attendance for each subject
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {attendanceStats.subjects.map((subject) => (
              <div key={subject.subjectCode} className="p-4 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-medium">{subject.subject}</h4>
                    <p className="text-sm text-muted-foreground">
                      {subject.subjectCode} • {subject.instructor}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getAttendanceColor(subject.attendancePercentage)}`}>
                      {subject.attendancePercentage}%
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {subject.present}/{subject.totalClasses} classes
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Attendance Progress</span>
                    <span className="font-medium">{subject.attendancePercentage}%</span>
                  </div>
                  <Progress value={subject.attendancePercentage} className="h-2" />
                </div>
                
                <div className="grid grid-cols-4 gap-4 text-sm mt-3">
                  <div>
                    <p className="text-muted-foreground">Present</p>
                    <p className="font-medium text-green-600">{subject.present}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Absent</p>
                    <p className="font-medium text-red-600">{subject.absent}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Late</p>
                    <p className="font-medium text-yellow-600">{subject.late}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Excused</p>
                    <p className="font-medium text-blue-600">{subject.excused}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Attendance Records */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Attendance Records</CardTitle>
              <CardDescription>
                Your recent attendance history
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Select month" />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search records..."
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
            {filteredRecords.map((record) => (
              <div key={record.id} className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-medium">{record.subject}</h4>
                    <p className="text-sm text-muted-foreground">
                      {record.subjectCode} • {record.instructor}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(record.date).toLocaleDateString()} • {record.timeSlot}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(record.status)}
                  <Badge className={getStatusColor(record.status)}>
                    {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                  </Badge>
                  {record.remarks && (
                    <p className="text-xs text-muted-foreground max-w-32 truncate">
                      {record.remarks}
                    </p>
                  )}
                </div>
              </div>
            ))}
            
            {filteredRecords.length === 0 && (
              <div className="text-center py-8">
                <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No attendance records found for the selected criteria.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

