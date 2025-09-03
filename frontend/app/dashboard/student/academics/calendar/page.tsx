'use client'

import { useState, useEffect } from 'react'
import { 
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  GraduationCap,
  Users,
  AlertCircle,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface AcademicEvent {
  id: number
  title: string
  type: 'holiday' | 'exam' | 'assignment' | 'event' | 'deadline'
  date: string
  startTime?: string
  endTime?: string
  location?: string
  description: string
  status: 'upcoming' | 'ongoing' | 'completed'
  isImportant: boolean
}

export default function AcademicCalendarPage() {
  const [events, setEvents] = useState<AcademicEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMonth, setSelectedMonth] = useState<string>('all')

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const mockEvents: AcademicEvent[] = [
          {
            id: 1,
            title: 'Semester Start',
            type: 'event',
            date: '2024-01-15',
            description: 'Beginning of Spring Semester 2024',
            status: 'completed',
            isImportant: true
          },
          {
            id: 2,
            title: 'Mid-Semester Examinations',
            type: 'exam',
            date: '2024-02-20',
            startTime: '09:00',
            endTime: '12:00',
            location: 'Main Hall',
            description: 'Mid-semester examinations for all subjects',
            status: 'upcoming',
            isImportant: true
          },
          {
            id: 3,
            title: 'Data Structures Assignment Due',
            type: 'assignment',
            date: '2024-02-25',
            description: 'Final submission deadline for Data Structures project',
            status: 'upcoming',
            isImportant: true
          },
          {
            id: 4,
            title: 'Republic Day Holiday',
            type: 'holiday',
            date: '2024-01-26',
            description: 'College closed for Republic Day',
            status: 'completed',
            isImportant: false
          },
          {
            id: 5,
            title: 'Technical Symposium',
            type: 'event',
            date: '2024-03-10',
            startTime: '10:00',
            endTime: '17:00',
            location: 'Auditorium',
            description: 'Annual technical symposium and project showcase',
            status: 'upcoming',
            isImportant: true
          },
          {
            id: 6,
            title: 'Database Systems Quiz',
            type: 'exam',
            date: '2024-02-28',
            startTime: '14:00',
            endTime: '15:00',
            location: 'Lab 3',
            description: 'Internal assessment quiz for Database Systems',
            status: 'upcoming',
            isImportant: false
          },
          {
            id: 7,
            title: 'Spring Break',
            type: 'holiday',
            date: '2024-03-15',
            description: 'Spring break - no classes',
            status: 'upcoming',
            isImportant: false
          },
          {
            id: 8,
            title: 'Final Project Submission',
            type: 'deadline',
            date: '2024-04-20',
            description: 'Deadline for final year project submission',
            status: 'upcoming',
            isImportant: true
          }
        ]
        
        setEvents(mockEvents)
      } catch (error) {
        console.error('Failed to fetch academic events:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const filteredEvents = events.filter(event => {
    if (selectedMonth === 'all') return true
    const eventMonth = new Date(event.date).getMonth()
    const selectedMonthIndex = parseInt(selectedMonth)
    return eventMonth === selectedMonthIndex
  })

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'holiday':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'exam':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'assignment':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'event':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'deadline':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'holiday':
        return <Calendar className="h-4 w-4" />
      case 'exam':
        return <BookOpen className="h-4 w-4" />
      case 'assignment':
        return <GraduationCap className="h-4 w-4" />
      case 'event':
        return <Users className="h-4 w-4" />
      case 'deadline':
        return <AlertCircle className="h-4 w-4" />
      default:
        return <Calendar className="h-4 w-4" />
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'ongoing':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'upcoming':
        return <AlertCircle className="h-4 w-4 text-blue-600" />
      default:
        return <Calendar className="h-4 w-4" />
    }
  }

  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 3)
  const importantEvents = events.filter(e => e.isImportant && e.status === 'upcoming').slice(0, 5)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading academic calendar...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Academic Calendar</h1>
          <p className="text-muted-foreground">
            View important academic dates and events
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Download Calendar
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{events.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {events.filter(e => e.status === 'upcoming').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Important</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {events.filter(e => e.isImportant).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exams</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {events.filter(e => e.type === 'exam').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Upcoming Events */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>
              Next 3 important events
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="p-3 rounded-lg border">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm">{event.title}</h4>
                    <Badge className={getEventTypeColor(event.type)}>
                      {getEventTypeIcon(event.type)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {new Date(event.date).toLocaleDateString()}
                    {event.startTime && ` • ${event.startTime}`}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              ))}
              
              {upcomingEvents.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No upcoming events
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Main Calendar */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Academic Calendar</CardTitle>
                <CardDescription>
                  All academic events and important dates
                </CardDescription>
              </div>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Select Month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Months</SelectItem>
                  <SelectItem value="0">January</SelectItem>
                  <SelectItem value="1">February</SelectItem>
                  <SelectItem value="2">March</SelectItem>
                  <SelectItem value="3">April</SelectItem>
                  <SelectItem value="4">May</SelectItem>
                  <SelectItem value="5">June</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredEvents.map((event) => (
                <div key={event.id} className={`p-4 rounded-lg border ${event.isImportant ? 'border-orange-200 bg-orange-50 dark:bg-orange-900/10' : ''}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-medium">{event.title}</h4>
                        {event.isImportant && (
                          <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                            Important
                          </Badge>
                        )}
                        <Badge className={getEventTypeColor(event.type)}>
                          <span className="flex items-center space-x-1">
                            {getEventTypeIcon(event.type)}
                            <span className="capitalize">{event.type}</span>
                          </span>
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-medium">{new Date(event.date).toLocaleDateString()}</p>
                        </div>
                        {event.startTime && (
                          <div>
                            <p className="text-muted-foreground">Time</p>
                            <p className="font-medium">
                              {event.startTime}
                              {event.endTime && ` - ${event.endTime}`}
                            </p>
                          </div>
                        )}
                        {event.location && (
                          <div>
                            <p className="text-muted-foreground">Location</p>
                            <p className="font-medium">{event.location}</p>
                          </div>
                        )}
                        <div>
                          <p className="text-muted-foreground">Status</p>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(event.status)}
                            <span className="capitalize">{event.status}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mt-3">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {filteredEvents.length === 0 && (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No events found for the selected month.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

