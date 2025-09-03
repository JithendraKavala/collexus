'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Textarea } from '@/components/ui/textarea'
import { BookOpen, Plus, Edit, Trash2, Search, Filter, GraduationCap, Building2, Eye } from 'lucide-react'
import api from '@/lib/api'
import toast, { Toaster } from 'react-hot-toast'

interface CourseSyllabus {
  id: number
  code: string
  name: string
  title: string
  regulation: string
  semester: number
  branchName: string
  departmentName: string
  branchId?: number
  departmentId?: number
  lectures: number
  tutorials: number
  practicals: number
  credits: number
  description: string
  courseType: string
  courseOutcomes: CourseOutcome[]
  units: Unit[]
  textbooks: string[]
  referenceBooks: string[]
  isActive: boolean
}

interface CourseOutcome {
  code: string
  description: string
  level: string
}

interface Unit {
  number: string
  title: string
  topics: string[]
}

interface Department {
  id: number
  name: string
  code: string
}

interface Branch {
  id: number
  code: string
  name: string
  type: string
  departmentId: number
  departmentName: string
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<CourseSyllabus[]>([])
  const [departments, setDepartments] = useState<Department[]>([])
  const [branches, setBranches] = useState<Branch[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all')
  const [selectedBranch, setSelectedBranch] = useState<string>('all')
  const [selectedSemester, setSelectedSemester] = useState<string>('all')

  // Course management state
  const [isCourseDialogOpen, setIsCourseDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<CourseSyllabus | null>(null)
  const [editingCourse, setEditingCourse] = useState<CourseSyllabus | null>(null)
  const [courseFormData, setCourseFormData] = useState({
    code: '',
    name: '',
    title: '',
    regulation: 'V20',
    semester: 1,
    branchId: '',
    departmentId: '',
    lectures: 3,
    tutorials: 0,
    practicals: 0,
    credits: 3,
    description: '',
    courseType: 'Theory',
    courseOutcomes: [] as CourseOutcome[],
    units: [] as Unit[],
    textbooks: [] as string[],
    referenceBooks: [] as string[]
  })
  const [submittingCourse, setSubmittingCourse] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      const [coursesResponse, deptResponse, branchesResponse] = await Promise.all([
        api.get('/api/admin/courses/syllabus'),
        api.get('/api/admin/departments'),
        api.get('/api/admin/departments/branches')
      ])
      
      setCourses(coursesResponse.data)
      setDepartments(deptResponse.data)
      setBranches(branchesResponse.data)
    } catch (error) {
      console.error('Failed to fetch data:', error)
      toast.error('Failed to fetch data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.title.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = selectedDepartment === 'all' || 
                             course.departmentName?.toLowerCase().includes(selectedDepartment.toLowerCase())
    
    const matchesBranch = selectedBranch === 'all' || 
                         course.branchName?.toLowerCase().includes(selectedBranch.toLowerCase())
    
    const matchesSemester = selectedSemester === 'all' || 
                           course.semester.toString() === selectedSemester
    
    return matchesSearch && matchesDepartment && matchesBranch && matchesSemester
  })

  const openCourseDialog = (course?: CourseSyllabus) => {
    if (course) {
      setEditingCourse(course)
      setCourseFormData({
        code: course.code,
        name: course.name,
        title: course.title,
        regulation: course.regulation,
        semester: course.semester,
        branchId: course.branchId?.toString() || '',
        departmentId: course.departmentId?.toString() || '',
        lectures: course.lectures,
        tutorials: course.tutorials,
        practicals: course.practicals,
        credits: course.credits,
        description: course.description,
        courseType: course.courseType,
        courseOutcomes: course.courseOutcomes,
        units: course.units,
        textbooks: course.textbooks,
        referenceBooks: course.referenceBooks
      })
    } else {
      setEditingCourse(null)
      resetCourseForm()
    }
    setIsCourseDialogOpen(true)
  }

  const openViewDialog = (course: CourseSyllabus) => {
    setSelectedCourse(course)
    setIsViewDialogOpen(true)
  }

  const resetCourseForm = () => {
    setCourseFormData({
      code: '',
      name: '',
      title: '',
      regulation: 'V20',
      semester: 1,
      branchId: '',
      departmentId: '',
      lectures: 3,
      tutorials: 0,
      practicals: 0,
      credits: 3,
      description: '',
      courseType: 'Theory',
      courseOutcomes: [],
      units: [],
      textbooks: [],
      referenceBooks: []
    })
  }

  const handleCourseSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmittingCourse(true)

    try {
      console.log('Submitting course data:', courseFormData)
      console.log('Editing course:', editingCourse)

      // Validate required fields
      if (!courseFormData.code || !courseFormData.name || !courseFormData.title) {
        toast.error('Please fill in all required fields (Code, Name, Title)')
        setSubmittingCourse(false)
        return
      }

      if (!courseFormData.branchId || !courseFormData.departmentId) {
        toast.error('Please select both Department and Branch')
        setSubmittingCourse(false)
        return
      }

      // Convert string IDs to numbers for the backend
      const submitData = {
        ...courseFormData,
        branchId: parseInt(courseFormData.branchId),
        departmentId: parseInt(courseFormData.departmentId)
      }

      console.log('Submit data:', submitData)

      if (editingCourse) {
        console.log('Updating course with ID:', editingCourse.id)
        const response = await api.put(`/api/admin/courses/${editingCourse.id}`, submitData)
        console.log('Update response:', response.data)
        toast.success('Course updated successfully!')
      } else {
        console.log('Creating new course')
        const response = await api.post('/api/admin/courses', submitData)
        console.log('Create response:', response.data)
        toast.success('Course created successfully!')
      }

      setIsCourseDialogOpen(false)
      setEditingCourse(null)
      resetCourseForm()
      fetchData()
    } catch (error: any) {
      console.error('Failed to save course:', error)
      console.error('Error details:', error.response?.data || error.message)
      toast.error(`Failed to save course: ${error.response?.data?.message || error.message}`)
    } finally {
      setSubmittingCourse(false)
    }
  }

  const handleCourseDelete = async (courseId: number) => {
    try {
      await api.delete(`/api/admin/courses/${courseId}`)
      toast.success('Course deleted successfully!')
      fetchData()
    } catch (error) {
      console.error('Failed to delete course:', error)
      toast.error('Failed to delete course. Please try again.')
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-4">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-muted-foreground">Loading courses...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Course Management</h1>
          <p className="text-muted-foreground">
            Manage course syllabi and academic content
          </p>
        </div>
        <Button onClick={() => openCourseDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Course
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            {departments.map((dept) => (
              <SelectItem key={dept.id} value={dept.id.toString()}>
                {dept.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select value={selectedBranch} onValueChange={setSelectedBranch}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by Branch" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Branches</SelectItem>
            {branches.map((branch) => (
              <SelectItem key={branch.id} value={branch.id.toString()}>
                {branch.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select value={selectedSemester} onValueChange={setSelectedSemester}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Filter by Semester" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Semesters</SelectItem>
            {Array.from({ length: 8 }, (_, i) => i + 1).map((sem) => (
              <SelectItem key={sem} value={sem.toString()}>
                Semester {sem}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Courses Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{course.name}</CardTitle>
                  <CardDescription className="text-sm">
                    {course.title}
                  </CardDescription>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">{course.code}</Badge>
                    <Badge variant="outline">Sem {course.semester}</Badge>
                    <Badge variant="outline">{course.regulation}</Badge>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openViewDialog(course)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openCourseDialog(course)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Course</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{course.name}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleCourseDelete(course.id)}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="font-medium">L:</span> {course.lectures}
                </div>
                <div>
                  <span className="font-medium">T:</span> {course.tutorials}
                </div>
                <div>
                  <span className="font-medium">P:</span> {course.practicals}
                </div>
                <div>
                  <span className="font-medium">C:</span> {course.credits}
                </div>
              </div>
              
              <div className="text-sm text-muted-foreground">
                <div><strong>Branch:</strong> {course.branchName}</div>
                <div><strong>Department:</strong> {course.departmentName}</div>
                <div><strong>Type:</strong> {course.courseType}</div>
              </div>
              
              {course.description && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {course.description}
                </p>
              )}
              
              <div className="flex flex-wrap gap-1">
                {course.courseOutcomes?.slice(0, 3).map((co, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {co.code}
                  </Badge>
                ))}
                {course.courseOutcomes?.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{course.courseOutcomes.length - 3} more
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No courses found</h3>
          <p className="text-muted-foreground">
            {searchTerm || selectedDepartment !== 'all' || selectedBranch !== 'all' || selectedSemester !== 'all'
              ? 'Try adjusting your filters or search terms.'
              : 'Get started by adding your first course.'}
          </p>
        </div>
      )}

      {/* Course View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Course Syllabus Details</DialogTitle>
          </DialogHeader>
          
          {selectedCourse && (
            <div className="space-y-6">
              {/* Course Details Table - Matching the image format */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-bold">Syllabus Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-lg border">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex justify-between">
                        <span className="font-semibold">Semester:</span>
                        <span>{selectedCourse.semester}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Regulation:</span>
                        <span>{selectedCourse.regulation}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Name of the Course:</span>
                        <span>{selectedCourse.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Branch:</span>
                        <span>{selectedCourse.branchName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">L (Lectures):</span>
                        <span>{selectedCourse.lectures}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">T (Tutorials):</span>
                        <span>{selectedCourse.tutorials}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">P (Practicals):</span>
                        <span>{selectedCourse.practicals}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">C (Credits):</span>
                        <span>{selectedCourse.credits}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">COURSE CODE:</span>
                        <span>{selectedCourse.code}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Course Outcomes - Matching the image format */}
              {selectedCourse.courseOutcomes && selectedCourse.courseOutcomes.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Course Outcomes: After Successful completion of the Course, the student will be able to:</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                                              {selectedCourse.courseOutcomes.map((co, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">{co.code}:</span>
                            <span className="text-sm flex-1">{co.description}</span>
                            {co.level && (
                              <Badge variant="outline" className="text-xs">({co.level})</Badge>
                            )}
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Units - Matching the image format */}
              {selectedCourse.units && selectedCourse.units.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Unit-wise Syllabus Breakdown:</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {selectedCourse.units.map((unit, index) => (
                        <div key={index} className="border-l-4 border-emerald-500 pl-4">
                          <h4 className="font-bold text-lg mb-3">
                            <span className="text-emerald-600 dark:text-emerald-400">{unit.number}:</span> {unit.title}
                          </h4>
                          <ul className="space-y-2 text-sm">
                            {unit.topics.map((topic, topicIndex) => (
                              <li key={topicIndex} className="flex items-start gap-2">
                                <span className="text-emerald-500 mt-1">•</span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Textbooks - Matching the image format */}
              {selectedCourse.textbooks && selectedCourse.textbooks.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Text Books:</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      {selectedCourse.textbooks.map((textbook, index) => (
                        <li key={index} className="pl-2">{textbook}</li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              )}

              {/* Reference Books - Matching the image format */}
              {selectedCourse.referenceBooks && selectedCourse.referenceBooks.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Reference Books:</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      {selectedCourse.referenceBooks.map((refBook, index) => (
                        <li key={index} className="pl-2">{refBook}</li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Course Dialog */}
      <Dialog open={isCourseDialogOpen} onOpenChange={setIsCourseDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingCourse ? 'Edit Course' : 'Add New Course'}
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleCourseSubmit} className="space-y-6">
            {/* Basic Course Information */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="code">Course Code *</Label>
                <Input
                  id="code"
                  value={courseFormData.code}
                  onChange={(e) => setCourseFormData({...courseFormData, code: e.target.value})}
                  placeholder="e.g., V20MAT10"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="name">Course Name *</Label>
                <Input
                  id="name"
                  value={courseFormData.name}
                  onChange={(e) => setCourseFormData({...courseFormData, name: e.target.value})}
                  placeholder="e.g., Integral Transformations and Vector Calculus"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="title">Course Title *</Label>
                <Input
                  id="title"
                  value={courseFormData.title}
                  onChange={(e) => setCourseFormData({...courseFormData, title: e.target.value})}
                  placeholder="e.g., Integral Transformations and Vector Calculus"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="regulation">Regulation *</Label>
                <Input
                  id="regulation"
                  value={courseFormData.regulation}
                  onChange={(e) => setCourseFormData({...courseFormData, regulation: e.target.value})}
                  placeholder="e.g., V20"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="semester">Semester *</Label>
                <Select
                  value={courseFormData.semester.toString()}
                  onValueChange={(value) => setCourseFormData({...courseFormData, semester: parseInt(value)})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 8 }, (_, i) => i + 1).map((sem) => (
                      <SelectItem key={sem} value={sem.toString()}>
                        Semester {sem}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="departmentId">Department *</Label>
                <Select
                  value={courseFormData.departmentId}
                  onValueChange={(value) => setCourseFormData({...courseFormData, departmentId: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.id.toString()}>
                        {dept.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="branchId">Branch *</Label>
                <Select
                  value={courseFormData.branchId}
                  onValueChange={(value) => setCourseFormData({...courseFormData, branchId: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Branch" />
                  </SelectTrigger>
                  <SelectContent>
                    {branches
                      .filter(branch => !courseFormData.departmentId || branch.departmentId.toString() === courseFormData.departmentId)
                      .map((branch) => (
                        <SelectItem key={branch.id} value={branch.id.toString()}>
                          {branch.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="courseType">Course Type *</Label>
                <Select
                  value={courseFormData.courseType}
                  onValueChange={(value) => setCourseFormData({...courseFormData, courseType: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Theory">Theory</SelectItem>
                    <SelectItem value="Lab">Lab</SelectItem>
                    <SelectItem value="Project">Project</SelectItem>
                    <SelectItem value="Seminar">Seminar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Credits Information */}
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="lectures">Lectures (L)</Label>
                <Input
                  id="lectures"
                  type="number"
                  min="0"
                  value={courseFormData.lectures}
                  onChange={(e) => setCourseFormData({...courseFormData, lectures: parseInt(e.target.value) || 0})}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="tutorials">Tutorials (T)</Label>
                <Input
                  id="tutorials"
                  type="number"
                  min="0"
                  value={courseFormData.tutorials}
                  onChange={(e) => setCourseFormData({...courseFormData, tutorials: parseInt(e.target.value) || 0})}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="practicals">Practicals (P)</Label>
                <Input
                  id="practicals"
                  type="number"
                  min="0"
                  value={courseFormData.practicals}
                  onChange={(e) => setCourseFormData({...courseFormData, practicals: parseInt(e.target.value) || 0})}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="credits">Credits (C)</Label>
                <Input
                  id="credits"
                  type="number"
                  min="1"
                  value={courseFormData.credits}
                  onChange={(e) => setCourseFormData({...courseFormData, credits: parseInt(e.target.value) || 1})}
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Course Description</Label>
              <Textarea
                id="description"
                value={courseFormData.description}
                onChange={(e) => setCourseFormData({...courseFormData, description: e.target.value})}
                placeholder="Enter course description..."
                rows={3}
              />
            </div>

            {/* Course Outcomes */}
            <div className="space-y-2">
              <Label>Course Outcomes (COs)</Label>
              <div className="space-y-2">
                {courseFormData.courseOutcomes.map((co, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="CO1"
                      value={co.code}
                      onChange={(e) => {
                        const newCOs = [...courseFormData.courseOutcomes]
                        newCOs[index].code = e.target.value
                        setCourseFormData({...courseFormData, courseOutcomes: newCOs})
                      }}
                      className="w-20"
                    />
                    <Input
                      placeholder="Description"
                      value={co.description}
                      onChange={(e) => {
                        const newCOs = [...courseFormData.courseOutcomes]
                        newCOs[index].description = e.target.value
                        setCourseFormData({...courseFormData, courseOutcomes: newCOs})
                      }}
                      className="flex-1"
                    />
                    <Input
                      placeholder="K3"
                      value={co.level}
                      onChange={(e) => {
                        const newCOs = [...courseFormData.courseOutcomes]
                        newCOs[index].level = e.target.value
                        setCourseFormData({...courseFormData, courseOutcomes: newCOs})
                      }}
                      className="w-16"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newCOs = courseFormData.courseOutcomes.filter((_, i) => i !== index)
                        setCourseFormData({...courseFormData, courseOutcomes: newCOs})
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const newCOs = [...courseFormData.courseOutcomes, { code: '', description: '', level: '' }]
                    setCourseFormData({...courseFormData, courseOutcomes: newCOs})
                  }}
                >
                  Add Course Outcome
                </Button>
              </div>
            </div>

            {/* Units */}
            <div className="space-y-2">
              <Label>Units</Label>
              <div className="space-y-2">
                {courseFormData.units.map((unit, index) => (
                  <div key={index} className="border p-3 rounded-lg space-y-2">
                    <div className="flex gap-2">
                      <Input
                        placeholder="UNIT - I"
                        value={unit.number}
                        onChange={(e) => {
                          const newUnits = [...courseFormData.units]
                          newUnits[index].number = e.target.value
                          setCourseFormData({...courseFormData, units: newUnits})
                        }}
                        className="w-24"
                      />
                      <Input
                        placeholder="Unit Title"
                        value={unit.title}
                        onChange={(e) => {
                          const newUnits = [...courseFormData.units]
                          newUnits[index].title = e.target.value
                          setCourseFormData({...courseFormData, units: newUnits})
                        }}
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newUnits = courseFormData.units.filter((_, i) => i !== index)
                          setCourseFormData({...courseFormData, units: newUnits})
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                    <div className="space-y-1">
                      {unit.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="flex gap-2">
                          <Input
                            placeholder="Topic description"
                            value={topic}
                            onChange={(e) => {
                              const newUnits = [...courseFormData.units]
                              newUnits[index].topics[topicIndex] = e.target.value
                              setCourseFormData({...courseFormData, units: newUnits})
                            }}
                            className="flex-1"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const newUnits = [...courseFormData.units]
                              newUnits[index].topics = newUnits[index].topics.filter((_, i) => i !== topicIndex)
                              setCourseFormData({...courseFormData, units: newUnits})
                            }}
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newUnits = [...courseFormData.units]
                          newUnits[index].topics = [...newUnits[index].topics, '']
                          setCourseFormData({...courseFormData, units: newUnits})
                        }}
                      >
                        Add Topic
                      </Button>
                    </div>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const newUnits = [...courseFormData.units, { number: '', title: '', topics: [] }]
                    setCourseFormData({...courseFormData, units: newUnits})
                  }}
                >
                  Add Unit
                </Button>
              </div>
            </div>

            {/* Textbooks */}
            <div className="space-y-2">
              <Label>Textbooks</Label>
              <div className="space-y-2">
                {courseFormData.textbooks.map((textbook, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Textbook title, author, edition, publisher"
                      value={textbook}
                      onChange={(e) => {
                        const newTextbooks = [...courseFormData.textbooks]
                        newTextbooks[index] = e.target.value
                        setCourseFormData({...courseFormData, textbooks: newTextbooks})
                      }}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newTextbooks = courseFormData.textbooks.filter((_, i) => i !== index)
                        setCourseFormData({...courseFormData, textbooks: newTextbooks})
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const newTextbooks = [...courseFormData.textbooks, '']
                    setCourseFormData({...courseFormData, textbooks: newTextbooks})
                  }}
                >
                  Add Textbook
                </Button>
              </div>
            </div>

            {/* Reference Books */}
            <div className="space-y-2">
              <Label>Reference Books</Label>
              <div className="space-y-2">
                {courseFormData.referenceBooks.map((refBook, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Reference book title, author, edition, publisher"
                      value={refBook}
                      onChange={(e) => {
                        const newRefBooks = [...courseFormData.referenceBooks]
                        newRefBooks[index] = e.target.value
                        setCourseFormData({...courseFormData, referenceBooks: newRefBooks})
                      }}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newRefBooks = courseFormData.referenceBooks.filter((_, i) => i !== index)
                        setCourseFormData({...courseFormData, referenceBooks: newRefBooks})
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const newRefBooks = [...courseFormData.referenceBooks, '']
                    setCourseFormData({...courseFormData, referenceBooks: newRefBooks})
                  }}
                >
                  Add Reference Book
                </Button>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsCourseDialogOpen(false)
                  setEditingCourse(null)
                  resetCourseForm()
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submittingCourse}>
                {submittingCourse ? 'Saving...' : (editingCourse ? 'Update Course' : 'Create Course')}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  )
}
