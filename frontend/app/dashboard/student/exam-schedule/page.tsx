'use client'

import { useState, useEffect } from 'react'
import { 
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  User,
  AlertCircle,
  CheckCircle,
  Eye,
  Download,
  Search,
  Filter,
  TrendingUp,
  CalendarDays
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface Exam {
  id: number
  title: string
  subject: string
  subjectCode: string
  examType: 'mid-semester' | 'end-semester' | 'internal' | 'practical' | 'viva'
  date: string
  startTime: string
  endTime: string
  duration: number
  venue: string
  roomNo: string
  instructor: string
  maxMarks: number
  weightage: number
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
  instructions: string[]
  syllabus: string
  seatingArrangement?: {
    row: string
    seat: number
    hall: string
  }
}

interface ExamStats {
  totalExams: number
  upcomingExams: number
  completedExams: number
  cancelledExams: number
  nextExam: Exam | null
  examProgress: number
}

export default function ExamSchedulePage() {
  const [exams, setExams] = useState<Exam[]>([])
  const [stats, setStats] = useState<ExamStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedType, setSelectedType] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchExamSchedule = async () => {
      try {
        // Mock data - replace with actual API call
        const mockExams: Exam[] = [
          {
            id: 1,
            title: 'Mid-Semester Examination',
            subject: 'Data Structures and Algorithms',
            subjectCode: 'CS301',
            examType: 'mid-semester',
            date: '2024-02-15',
            startTime: '09:00 AM',
            endTime: '11:00 AM',
            duration: 120,
            venue: 'Main Campus',
            roomNo: 'A-101',
            instructor: 'Dr. Sarah Johnson',
            maxMarks: 100,
            weightage: 30,
            status: 'upcoming',
            instructions: [
              'Bring your own calculator',
              'No mobile phones allowed',
              'Show your ID card',
              'Arrive 15 minutes before exam'
            ],
            syllabus: 'Chapters 1-5: Arrays, Linked Lists, Stacks, Queues, Trees',
            seatingArrangement: {
              row: 'A',
              seat: 15,
              hall: 'Main Hall'
            }
          },
          {
            id: 2,
            title: 'Database Management Systems - Internal',
            subject: 'Database Management Systems',
            subjectCode: 'CS401',
            examType: 'internal',
            date: '2024-02-10',
            startTime: '02:00 PM',
            endTime: '03:30 PM',
            duration: 90,
            venue: 'Computer Lab',
            roomNo: 'CL-201',
            instructor: 'Prof. Michael Chen',
            maxMarks: 50,
            weightage: 20,
            status: 'upcoming',
            instructions: [
              'Practical exam on computers',
              'Bring your database files',
              'No internet access allowed'
            ],
            syllabus: 'SQL Queries, Database Design, Normalization'
          },
          {
            id: 3,
            title: 'Computer Networks - Practical',
            subject: 'Computer Networks',
            subjectCode: 'CS402',
            examType: 'practical',
            date: '2024-02-08',
            startTime: '10:00 AM',
            endTime: '12:00 PM',
            duration: 120,
            venue: 'Network Lab',
            roomNo: 'NL-301',
            instructor: 'Dr. Emily Davis',
            maxMarks: 100,
            weightage: 25,
            status: 'upcoming',
            instructions: [
              'Network configuration practical',
              'Bring your lab manual',
              'Group of 2 students allowed'
            ],
            syllabus: 'Network Protocols, Configuration, Troubleshooting'
          },
          {
            id: 4,
            title: 'Software Engineering - Viva',
            subject: 'Software Engineering',
            subjectCode: 'CS403',
            examType: 'viva',
            date: '2024-02-05',
            startTime: '11:00 AM',
            endTime: '12:00 PM',
            duration: 60,
            venue: 'Conference Room',
            roomNo: 'CR-101',
            instructor: 'Prof. Robert Wilson',
            maxMarks: 50,
            weightage: 15,
            status: 'completed',
            instructions: [
              'Oral examination',
              'Bring your project documentation',
              'Be prepared for technical questions'
            ],
            syllabus: 'Software Development Life Cycle, Project Management'
          },
          {
            id: 5,
            title: 'Machine Learning - End Semester',
            subject: 'Machine Learning',
            subjectCode: 'CS404',
            examType: 'end-semester',
            date: '2024-03-20',
            startTime: '09:00 AM',
            endTime: '12:00 PM',
            duration: 180,
            venue: 'Main Campus',
            roomNo: 'A-102',
            instructor: 'Dr. Lisa Brown',
            maxMarks: 150,
            weightage: 40,
            status: 'upcoming',
            instructions: [
              'Comprehensive examination',
              'Bring your own stationery',
              'No electronic devices allowed'
            ],
            syllabus: 'Complete course syllabus including algorithms, applications, and case studies'
          }
        ]
        
        const mockStats: ExamStats = {
          totalExams: mockExams.length,
          upcomingExams: mockExams.filter(e => e.status === 'upcoming').length,
          completedExams: mockExams.filter(e => e.status === 'completed').length,
          cancelledExams: mockExams.filter(e => e.status === 'cancelled').length,
          nextExam: mockExams.find(e => e.status === 'upcoming') || null,
          examProgress: Math.round((mockExams.filter(e => e.status === 'completed').length / mockExams.length) * 100)
        }
        
        setExams(mockExams)
        setStats(mockStats)
      } catch (error) {
        console.error('Failed to fetch exam schedule:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchExamSchedule()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'ongoing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'mid-semester':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'end-semester':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'internal':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'practical':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'viva':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <Calendar className="h-4 w-4 text-blue-600" />
      case 'ongoing':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'cancelled':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Calendar className="h-4 w-4 text-gray-600" />
    }
  }

  const getDaysUntil = (date: string) => {
    const today = new Date()
    const examDate = new Date(date)
    const diffTime = examDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const filteredExams = exams.filter(exam => {
    const matchesType = selectedType === 'all' || exam.examType === selectedType
    const matchesStatus = selectedStatus === 'all' || exam.status === selectedStatus
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesType && matchesStatus && matchesSearch
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading exam schedule...</p>
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Exam Schedule Not Found</h3>
        <p className="text-muted-foreground">Unable to load exam schedule information.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Exam Schedule</h1>
          <p className="text-muted-foreground">
            View your upcoming exams and schedule
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            View Calendar
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Download Schedule
          </Button>
        </div>
      </div>

      {/* Exam Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exams</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.totalExams}</div>
            <p className="text-xs text-muted-foreground">
              This semester
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.upcomingExams}</div>
            <p className="text-xs text-muted-foreground">
              Pending exams
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.completedExams}</div>
            <p className="text-xs text-muted-foreground">
              Finished exams
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{stats.examProgress}%</div>
            <p className="text-xs text-muted-foreground">
              Exam completion
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Next Exam Alert */}
      {stats.nextExam && (
        <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-blue-800 dark:text-blue-200">
              <AlertCircle className="h-5 w-5" />
              <span>Next Exam</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-blue-900 dark:text-blue-100">{stats.nextExam.title}</h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  {stats.nextExam.subject} • {stats.nextExam.instructor}
                </p>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  {new Date(stats.nextExam.date).toLocaleDateString()} • {stats.nextExam.startTime} - {stats.nextExam.endTime}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-800 dark:text-blue-200">
                  {getDaysUntil(stats.nextExam.date)} days
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">until exam</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Exam Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CalendarDays className="h-5 w-5" />
            <span>Exam Progress</span>
          </CardTitle>
          <CardDescription>
            Your exam completion progress for this semester
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Completion Progress</span>
              <span className="font-medium">{stats.examProgress}%</span>
            </div>
            <Progress value={stats.examProgress} className="h-2" />
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Completed</p>
              <p className="font-medium text-green-600">{stats.completedExams} exams</p>
            </div>
            <div>
              <p className="text-muted-foreground">Upcoming</p>
              <p className="font-medium text-yellow-600">{stats.upcomingExams} exams</p>
            </div>
            <div>
              <p className="text-muted-foreground">Cancelled</p>
              <p className="font-medium text-red-600">{stats.cancelledExams} exams</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exam Schedule List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Exam Schedule</CardTitle>
              <CardDescription>
                Complete list of your exams
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Exam Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="mid-semester">Mid-Semester</SelectItem>
                  <SelectItem value="end-semester">End-Semester</SelectItem>
                  <SelectItem value="internal">Internal</SelectItem>
                  <SelectItem value="practical">Practical</SelectItem>
                  <SelectItem value="viva">Viva</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search exams..."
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
            {filteredExams.map((exam) => (
              <div key={exam.id} className="p-4 rounded-lg border">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium">{exam.title}</h4>
                      {getStatusIcon(exam.status)}
                      <Badge className={getStatusColor(exam.status)}>
                        {exam.status.charAt(0).toUpperCase() + exam.status.slice(1)}
                      </Badge>
                      <Badge className={getTypeColor(exam.examType)}>
                        {exam.examType.charAt(0).toUpperCase() + exam.examType.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {exam.subject} ({exam.subjectCode}) • {exam.instructor}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(exam.date).toLocaleDateString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{exam.startTime} - {exam.endTime}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{exam.venue} ({exam.roomNo})</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-sm text-muted-foreground">Weightage</div>
                    <div className="font-medium">{exam.weightage}%</div>
                    <div className="text-sm text-muted-foreground mt-1">Max Marks</div>
                    <div className="font-medium">{exam.maxMarks}</div>
                    {exam.status === 'upcoming' && (
                      <div className="text-sm text-muted-foreground mt-1">
                        {getDaysUntil(exam.date)} days
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p className="font-medium">{exam.duration} minutes</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Venue</p>
                    <p className="font-medium">{exam.venue}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Room</p>
                    <p className="font-medium">{exam.roomNo}</p>
                  </div>
                  {exam.seatingArrangement && (
                    <div>
                      <p className="text-muted-foreground">Seat</p>
                      <p className="font-medium">{exam.seatingArrangement.row}-{exam.seatingArrangement.seat}</p>
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium mb-1">Syllabus:</p>
                    <p className="text-sm text-muted-foreground">{exam.syllabus}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-1">Instructions:</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {exam.instructions.map((instruction, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span>{instruction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                  {exam.status === 'upcoming' && (
                    <Button size="sm">
                      <Calendar className="h-4 w-4 mr-2" />
                      Add to Calendar
                    </Button>
                  )}
                </div>
              </div>
            ))}
            
            {filteredExams.length === 0 && (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No exams found for the selected criteria.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

