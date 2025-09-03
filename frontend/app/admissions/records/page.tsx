"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Mail, 
  UserCheck,
  GraduationCap,
  Users,
  ArrowLeft,
  Trash2,
  MoreHorizontal,
  X,
  Save
} from "lucide-react"
import api from '@/lib/api'
import Link from "next/link"
import { useAuth } from "@/lib/hooks/useAuth"
import RoleGuard from "@/components/RoleGuard"
import { useRouter } from "next/navigation"
import toast, { Toaster } from 'react-hot-toast'

interface StudentRecord {
  id: number
  name: string
  email: string
  rollNumber: string
  department: string
  batchYear: number
  semester: number
  section: string
  status: string
  hostelNeeded: boolean
  _isEditing?: boolean
}

interface FacultyRecord {
  id: number
  name: string
  email: string
  employeeCode: string
  department: string
  designation: string
  experienceYears: number
  isHodProposed: boolean
  status: string
  _isEditing?: boolean
}

interface Department {
  id: number
  code: string
  name: string
}

// Student Modal Component
function StudentModal({ 
  student, 
  isOpen, 
  onClose, 
  onSave, 
  departments 
}: { 
  student: StudentRecord | null
  isOpen: boolean
  onClose: () => void
  onSave: (updatedStudent: StudentRecord) => void
  departments: Department[]
}) {
  const [formData, setFormData] = useState<StudentRecord | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (student) {
      setFormData({ ...student })
    }
  }, [student])

  if (!isOpen || !student || !formData) return null

  // Use the _isEditing flag from the student object
  const isEditing = (student as any)._isEditing || false

  const handleSave = async () => {
    if (!formData) return
    
    setSaving(true)
    try {
      await onSave(formData)
      toast.success('Student updated successfully')
    } catch (error) {
      toast.error('Failed to update student')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 dark:border-gray-700" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEditing ? 'Edit Student' : 'View Student'} - {student.name}
          </h2>
          <div className="flex gap-2">
            {!isEditing && (
              <Button onClick={() => {
                // Update the student object to enable editing
                if (formData) {
                  setFormData({ ...formData, _isEditing: true } as any)
                }
              }} variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            )}
            <Button onClick={onClose} variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700">
              <X className="h-4 w-4" />
              Close
            </Button>
          </div>
        </div>

        {/* Student ID - Read Only */}
        <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Student ID</div>
          <div className="text-lg font-mono text-gray-900 dark:text-white">{formData.id}</div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name" className="text-gray-700 dark:text-gray-300">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter full name"
            />
          </div>
          
          <div>
            <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">Email Address</Label>
            <Input
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter email address"
            />
          </div>
          
          <div>
            <Label htmlFor="rollNumber" className="text-gray-700 dark:text-gray-300">Roll Number</Label>
            <Input
              id="rollNumber"
              value={formData.rollNumber}
              onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter roll number"
            />
          </div>
          
          <div>
            <Label htmlFor="department" className="text-gray-700 dark:text-gray-300">Department</Label>
            <Select 
              value={formData.department} 
              onValueChange={(value) => setFormData({ ...formData, department: value })}
              disabled={!isEditing}
            >
              <SelectTrigger className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                {departments.map((dept) => (
                                      <SelectItem key={dept.id} value={dept.code} className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                      {dept.code} - {dept.name}
                    </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="batchYear" className="text-gray-700 dark:text-gray-300">Batch Year</Label>
            <Input
              id="batchYear"
              type="number"
              value={formData.batchYear}
              onChange={(e) => setFormData({ ...formData, batchYear: parseInt(e.target.value) })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter batch year"
              min="2020"
              max="2030"
            />
          </div>
          
          <div>
            <Label htmlFor="semester" className="text-gray-700 dark:text-gray-300">Current Semester</Label>
            <Input
              id="semester"
              type="number"
              value={formData.semester}
              onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter semester"
              min="1"
              max="8"
            />
          </div>
          
          <div>
            <Label htmlFor="section" className="text-gray-700 dark:text-gray-300">Section</Label>
            <Input
              id="section"
              value={formData.section}
              onChange={(e) => setFormData({ ...formData, section: e.target.value })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter section (A, B, C, etc.)"
            />
          </div>
          
          <div>
            <Label htmlFor="status" className="text-gray-700 dark:text-gray-300">Student Status</Label>
            <Select 
              value={formData.status} 
              onValueChange={(value) => setFormData({ ...formData, status: value })}
              disabled={!isEditing}
            >
              <SelectTrigger className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                <SelectItem value="ACTIVE" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                <SelectItem value="INACTIVE" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Inactive</SelectItem>
                <SelectItem value="SUSPENDED" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Suspended</SelectItem>
                <SelectItem value="GRADUATED" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Graduated</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="col-span-2">
            <Label htmlFor="hostelNeeded" className="text-gray-700 dark:text-gray-300">Hostel Accommodation</Label>
            <Select 
              value={formData.hostelNeeded ? "true" : "false"} 
              onValueChange={(value) => setFormData({ ...formData, hostelNeeded: value === "true" })}
              disabled={!isEditing}
            >
              <SelectTrigger className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <SelectValue placeholder="Select hostel requirement" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                <SelectItem value="true" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Yes - Hostel Required</SelectItem>
                <SelectItem value="false" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">No - External Accommodation</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Additional Information Section */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">Academic Information</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-blue-800 dark:text-blue-200">Academic Year:</span>
              <span className="ml-2 text-blue-900 dark:text-blue-100">{formData.batchYear} - {formData.batchYear + 4}</span>
            </div>
            <div>
              <span className="font-medium text-blue-800 dark:text-blue-200">Progress:</span>
              <span className="ml-2 text-blue-900 dark:text-blue-100">Semester {formData.semester} of 8</span>
            </div>
            <div>
              <span className="font-medium text-blue-800 dark:text-blue-200">Department Code:</span>
              <span className="ml-2 text-blue-900 dark:text-blue-100">{formData.department}</span>
            </div>
            <div>
              <span className="font-medium text-blue-800 dark:text-blue-200">Section:</span>
              <span className="ml-2 text-blue-900 dark:text-blue-100">{formData.section}</span>
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="flex gap-2 mt-6">
            <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Save className="h-4 w-4 mr-2" />
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
            <Button onClick={() => {
              // Update the student object to disable editing
              if (formData) {
                setFormData({ ...formData, _isEditing: false } as any)
              }
            }} variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

// Faculty Modal Component
function FacultyModal({ 
  faculty, 
  isOpen, 
  onClose, 
  onSave, 
  departments 
}: { 
  faculty: FacultyRecord | null
  isOpen: boolean
  onClose: () => void
  onSave: (updatedFaculty: FacultyRecord) => void
  departments: Department[]
}) {
  const [formData, setFormData] = useState<FacultyRecord | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (faculty) {
      setFormData({ ...faculty })
    }
  }, [faculty])

  if (!isOpen || !faculty || !formData) return null

  // Use the _isEditing flag from the faculty object
  const isEditing = (faculty as any)._isEditing || false

  const handleSave = async () => {
    if (!formData) return
    
    setSaving(true)
    try {
      await onSave(formData)
      toast.success('Faculty updated successfully')
    } catch (error) {
      toast.error('Failed to update faculty')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 dark:border-gray-700" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEditing ? 'Edit Faculty' : 'View Faculty'} - {faculty.name}
          </h2>
          <div className="flex gap-2">
            {!isEditing && (
              <Button onClick={() => {
                // Update the faculty object to enable editing
                if (formData) {
                  setFormData({ ...formData, _isEditing: true } as any)
                }
              }} variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            )}
            <Button onClick={onClose} variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700">
              <X className="h-4 w-4" />
              Close
            </Button>
          </div>
        </div>

        {/* Faculty ID - Read Only */}
        <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Faculty ID</div>
          <div className="text-lg font-mono text-gray-900 dark:text-white">{formData.id}</div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="faculty-name" className="text-gray-700 dark:text-gray-300">Full Name</Label>
            <Input
              id="faculty-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter full name"
            />
          </div>
          
          <div>
            <Label htmlFor="faculty-email" className="text-gray-700 dark:text-gray-300">Email Address</Label>
            <Input
              id="faculty-email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter email address"
            />
          </div>
          
          <div>
            <Label htmlFor="faculty-employeeCode" className="text-gray-700 dark:text-gray-300">Employee Code</Label>
            <Input
              id="faculty-employeeCode"
              value={formData.employeeCode}
              onChange={(e) => setFormData({ ...formData, employeeCode: e.target.value })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter employee code"
            />
          </div>
          
          <div>
            <Label htmlFor="faculty-department" className="text-gray-700 dark:text-gray-300">Department</Label>
            <Select 
              value={formData.department} 
              onValueChange={(value) => setFormData({ ...formData, department: value })}
              disabled={!isEditing}
            >
              <SelectTrigger className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                {departments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.code} className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">
                    {dept.code} - {dept.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="faculty-designation" className="text-gray-700 dark:text-gray-300">Designation</Label>
            <Input
              id="faculty-designation"
              value={formData.designation}
              onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter designation (e.g., Professor, Assistant Professor)"
            />
          </div>
          
          <div>
            <Label htmlFor="faculty-experience" className="text-gray-700 dark:text-gray-300">Years of Experience</Label>
            <Input
              id="faculty-experience"
              type="number"
              value={formData.experienceYears}
              onChange={(e) => setFormData({ ...formData, experienceYears: parseInt(e.target.value) })}
              disabled={!isEditing}
              className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Enter years of experience"
              min="0"
              max="50"
            />
          </div>
          
          <div>
            <Label htmlFor="faculty-status" className="text-gray-700 dark:text-gray-300">Employment Status</Label>
            <Select 
              value={formData.status} 
              onValueChange={(value) => setFormData({ ...formData, status: value })}
              disabled={!isEditing}
            >
              <SelectTrigger className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                <SelectItem value="ACTIVE" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Active</SelectItem>
                <SelectItem value="INACTIVE" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Inactive</SelectItem>
                <SelectItem value="SUSPENDED" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Suspended</SelectItem>
                <SelectItem value="RETIRED" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Retired</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="col-span-2">
            <Label htmlFor="faculty-hod" className="text-gray-700 dark:text-gray-300">HOD Proposal Status</Label>
            <Select 
              value={formData.isHodProposed ? "true" : "false"} 
              onValueChange={(value) => setFormData({ ...formData, isHodProposed: value === "true" })}
              disabled={!isEditing}
            >
              <SelectTrigger className="border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <SelectValue placeholder="Select HOD proposal status" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600">
                <SelectItem value="true" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">Yes - Proposed as HOD</SelectItem>
                <SelectItem value="false" className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700">No - Not Proposed as HOD</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Professional Information Section */}
        <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">Professional Information</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-green-800 dark:text-green-200">Department:</span>
              <span className="ml-2 text-green-900 dark:text-green-100">{formData.department}</span>
            </div>
            <div>
              <span className="font-medium text-green-800 dark:text-green-200">Designation:</span>
              <span className="ml-2 text-green-900 dark:text-green-100">{formData.designation}</span>
            </div>
            <div>
              <span className="font-medium text-green-800 dark:text-green-200">Experience:</span>
              <span className="ml-2 text-green-900 dark:text-green-100">{formData.experienceYears} years</span>
            </div>
            <div>
              <span className="font-medium text-green-800 dark:text-green-200">HOD Status:</span>
              <span className="ml-2 text-green-900 dark:text-green-100">{formData.isHodProposed ? 'Proposed' : 'Not Proposed'}</span>
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="flex gap-2 mt-6">
            <Button onClick={handleSave} disabled={saving} className="bg-green-600 hover:bg-green-700 text-white">
              <Save className="h-4 w-4 mr-2" />
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
            <Button onClick={() => {
              // Update the faculty object to disable editing
              if (formData) {
                setFormData({ ...formData, _isEditing: false } as any)
              }
            }} variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Records() {
  const { isAdmin, isAdmissionsOfficer } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("students")
  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [batchFilter, setBatchFilter] = useState("all")
  const [students, setStudents] = useState<StudentRecord[]>([])
  const [faculty, setFaculty] = useState<FacultyRecord[]>([])
  const [departments, setDepartments] = useState<Department[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<number | null>(null)
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null)
  const [studentModalOpen, setStudentModalOpen] = useState(false)
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyRecord | null>(null)
  const [facultyModalOpen, setFacultyModalOpen] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const [studentsResponse, facultyResponse, departmentsResponse] = await Promise.all([
          api.get('/api/admissions/students'),
          api.get('/api/admissions/faculty'),
          api.get('/api/admissions/departments')
        ])
        setStudents(studentsResponse.data)
        setFaculty(facultyResponse.data)
        setDepartments(departmentsResponse.data)
      } catch (error) {
        console.error('Failed to fetch records:', error)
        toast.error('Failed to fetch records')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Filter students based on search and filters
  const filteredStudents = students.filter(student => {
    const matchesSearch = searchTerm === "" || 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = departmentFilter === "all" || student.department === departmentFilter
    const matchesBatch = batchFilter === "all" || student.batchYear.toString() === batchFilter
    
    return matchesSearch && matchesDepartment && matchesBatch
  })

  // Filter faculty based on search and filters
  const filteredFaculty = faculty.filter(faculty => {
    const matchesSearch = searchTerm === "" || 
      faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.employeeCode.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = departmentFilter === "all" || faculty.department === departmentFilter
    
    return matchesSearch && matchesDepartment
  })

  // Student Actions
  const handleViewStudent = async (student: StudentRecord) => {
    try {
      const response = await api.get(`/api/admissions/students/${student.id}`)
      setSelectedStudent(response.data)
      setStudentModalOpen(true)
      // Set modal to view mode (not editing)
      setSelectedStudent(prev => prev ? { ...prev, _isEditing: false } : null)
    } catch (error) {
      console.error('Failed to fetch student details:', error)
      toast.error('Failed to fetch student details')
    }
  }

  const handleEditStudent = async (student: StudentRecord) => {
    try {
      const response = await api.get(`/api/admissions/students/${student.id}`)
      setSelectedStudent(response.data)
      setStudentModalOpen(true)
      // Set modal to edit mode
      setSelectedStudent(prev => prev ? { ...prev, _isEditing: true } : null)
    } catch (error) {
      console.error('Failed to fetch student details:', error)
      toast.error('Failed to fetch student details')
    }
  }

  const handleSaveStudent = async (updatedStudent: StudentRecord) => {
    try {
      const response = await api.put(`/api/admissions/students/${updatedStudent.id}`, {
        name: updatedStudent.name,
        email: updatedStudent.email,
        rollNumber: updatedStudent.rollNumber,
        department: updatedStudent.department,
        batchYear: updatedStudent.batchYear,
        semester: updatedStudent.semester,
        section: updatedStudent.section,
        status: updatedStudent.status,
        hostelNeeded: updatedStudent.hostelNeeded
      })
      
      if (response.status === 200) {
        // Update local state
        setStudents(students.map(s => 
          s.id === updatedStudent.id ? updatedStudent : s
        ))
        setSelectedStudent(updatedStudent)
        return Promise.resolve()
      } else {
        throw new Error('Failed to update student')
      }
    } catch (error) {
      console.error('Failed to update student:', error)
      throw error
    }
  }

  const handleEmailStudent = (student: StudentRecord) => {
    toast.success(`Opening email client for ${student.email}`)
    window.open(`mailto:${student.email}?subject=Regarding your enrollment at Collexus`, '_blank')
  }

  const handleDeleteStudent = async (student: StudentRecord) => {
    if (!confirm(`Are you sure you want to delete ${student.name}? This action cannot be undone.`)) {
      return
    }

    try {
      setActionLoading(student.id)
      const response = await api.delete(`/api/admissions/students/${student.id}`)
      
      if (response.status === 204) {
        // Remove from local state
        setStudents(students.filter(s => s.id !== student.id))
        toast.success(`${student.name} has been removed`)
      } else {
        toast.error('Failed to delete student')
      }
    } catch (error) {
      console.error('Failed to delete student:', error)
      toast.error('Failed to delete student')
    } finally {
      setActionLoading(null)
    }
  }

  // Faculty Actions
  const handleViewFaculty = async (faculty: FacultyRecord) => {
    try {
      const response = await api.get(`/api/admissions/faculty/${faculty.id}`)
      setSelectedFaculty(response.data)
      setFacultyModalOpen(true)
      // Set modal to view mode (not editing)
      setSelectedFaculty(prev => prev ? { ...prev, _isEditing: false } : null)
    } catch (error) {
      console.error('Failed to fetch faculty details:', error)
      toast.error('Failed to fetch faculty details')
    }
  }

  const handleEditFaculty = async (faculty: FacultyRecord) => {
    try {
      const response = await api.get(`/api/admissions/faculty/${faculty.id}`)
      setSelectedFaculty(response.data)
      setFacultyModalOpen(true)
      // Set modal to edit mode
      setSelectedFaculty(prev => prev ? { ...prev, _isEditing: true } : null)
    } catch (error) {
      console.error('Failed to fetch faculty details:', error)
      toast.error('Failed to fetch faculty details')
    }
  }

  const handleSaveFaculty = async (updatedFaculty: FacultyRecord) => {
    try {
      const response = await api.put(`/api/admissions/faculty/${updatedFaculty.id}`, {
        name: updatedFaculty.name,
        email: updatedFaculty.email,
        employeeCode: updatedFaculty.employeeCode,
        department: updatedFaculty.department,
        designation: updatedFaculty.designation,
        experienceYears: updatedFaculty.experienceYears,
        status: updatedFaculty.status,
        isHodProposed: updatedFaculty.isHodProposed
      })
      
      if (response.status === 200) {
        // Update local state
        setFaculty(prevFaculty => prevFaculty.map(f => 
          f.id === updatedFaculty.id ? updatedFaculty : f
        ))
        setSelectedFaculty(updatedFaculty)
        return Promise.resolve()
      } else {
        throw new Error('Failed to update faculty')
      }
    } catch (error) {
      console.error('Failed to update faculty:', error)
      throw error
    }
  }

  const handleEmailFaculty = (faculty: FacultyRecord) => {
    toast.success(`Opening email client for ${faculty.email}`)
    window.open(`mailto:${faculty.email}?subject=Regarding your faculty position at Collexus`, '_blank')
  }

  const handleHodAction = async (facultyRecord: FacultyRecord) => {
    try {
      const response = await api.post(`/api/admissions/faculty/${facultyRecord.id}/status`, {
        isHodProposed: !facultyRecord.isHodProposed,
        notes: facultyRecord.isHodProposed ? 'HOD proposal removed' : 'HOD proposal added'
      })
      
      if (response.status === 200) {
        // Update local state
        setFaculty(faculty.map(f => 
          f.id === facultyRecord.id 
            ? { ...f, isHodProposed: !f.isHodProposed }
            : f
        ))
        toast.success(`HOD proposal ${facultyRecord.isHodProposed ? 'removed' : 'added'} for ${facultyRecord.name}`)
      }
    } catch (error) {
      console.error('Failed to update HOD status:', error)
      toast.error('Failed to update HOD status')
    }
  }

  const handleDeleteFaculty = async (facultyRecord: FacultyRecord) => {
    if (!confirm(`Are you sure you want to delete ${facultyRecord.name}? This action cannot be undone.`)) {
      return
    }

    try {
      setActionLoading(facultyRecord.id)
      const response = await api.delete(`/api/admissions/faculty/${facultyRecord.id}`)
      
      if (response.status === 204) {
        // Remove from local state
        setFaculty(faculty.filter(f => f.id !== facultyRecord.id))
        toast.success(`${facultyRecord.name} has been removed`)
      } else {
        toast.error('Failed to delete faculty')
      }
    } catch (error) {
      console.error('Failed to delete faculty:', error)
      toast.error('Failed to delete faculty')
    } finally {
      setActionLoading(null)
    }
  }

  const exportData = (type: 'students' | 'faculty') => {
    toast.success(`Exporting ${type} data...`)
    // TODO: Implement CSV export functionality
  }

  if (!isAdmin && !isAdmissionsOfficer) {
    router.push('/auth/login')
    return null // Prevent rendering content if not authorized
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Records Management</h1>
          <p className="text-muted-foreground">View and manage student and faculty records</p>
        </div>
        <Link href="/admissions">
          <Button variant="outline" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Admissions Dashboard
          </Button>
        </Link>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="students" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            Students ({filteredStudents.length})
          </TabsTrigger>
          <TabsTrigger value="faculty" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Faculty ({filteredFaculty.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="students" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Student Records</CardTitle>
              <CardDescription>
                Manage student enrollment records and information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <Label htmlFor="search">Search</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Search by name, email, or roll number..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="w-full sm:w-48">
                  <Label htmlFor="department">Department</Label>
                  <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      {departments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.code}>
                          {dept.code} - {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="w-full sm:w-48">
                  <Label htmlFor="batch">Batch Year</Label>
                  <Select value={batchFilter} onValueChange={setBatchFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Batches" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Batches</SelectItem>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button onClick={() => exportData('students')} className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  <p className="mt-2 text-muted-foreground">Loading student records...</p>
                </div>
              ) : filteredStudents.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No students found matching your criteria.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredStudents.map((student) => (
                    <Card key={student.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">{student.name}</h3>
                              <Badge variant={student.status === 'ACTIVE' ? 'default' : 'secondary'}>
                                {student.status}
                              </Badge>
                              {student.hostelNeeded && (
                                <Badge variant="outline">Hostel</Badge>
                              )}
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-muted-foreground">
                              <div>
                                <span className="font-medium">Email:</span> {student.email}
                              </div>
                              <div>
                                <span className="font-medium">Roll No:</span> {student.rollNumber}
                              </div>
                              <div>
                                <span className="font-medium">Department:</span> {student.department}
                              </div>
                              <div>
                                <span className="font-medium">Batch:</span> {student.batchYear} - Sem {student.semester}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleViewStudent(student)}
                              className="flex items-center gap-1"
                            >
                              <Eye className="h-4 w-4" />
                              View
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditStudent(student)}
                              className="flex items-center gap-1"
                            >
                              <Edit className="h-4 w-4" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEmailStudent(student)}
                              className="flex items-center gap-1"
                            >
                              <Mail className="h-4 w-4" />
                              Email
                            </Button>

                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faculty" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Faculty Records</CardTitle>
              <CardDescription>
                Manage faculty employment records and information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <Label htmlFor="faculty-search">Search</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="faculty-search"
                      placeholder="Search by name, email, or employee code..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="w-full sm:w-48">
                  <Label htmlFor="faculty-department">Department</Label>
                  <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      {departments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.code}>
                          {dept.code} - {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button onClick={() => exportData('faculty')} className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  <p className="mt-2 text-muted-foreground">Loading faculty records...</p>
                </div>
              ) : filteredFaculty.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No faculty found matching your criteria.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredFaculty.map((faculty) => (
                    <Card key={faculty.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">{faculty.name}</h3>
                              <Badge variant={faculty.status === 'ACTIVE' ? 'default' : 'secondary'}>
                                {faculty.status}
                              </Badge>
                              {faculty.isHodProposed && (
                                <Badge variant="outline">HOD Proposed</Badge>
                              )}
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-muted-foreground">
                              <div>
                                <span className="font-medium">Email:</span> {faculty.email}
                              </div>
                              <div>
                                <span className="font-medium">Employee Code:</span> {faculty.employeeCode}
                              </div>
                              <div>
                                <span className="font-medium">Department:</span> {faculty.department}
                              </div>
                              <div>
                                <span className="font-medium">Designation:</span> {faculty.designation}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleViewFaculty(faculty)}
                              className="flex items-center gap-1"
                            >
                              <Eye className="h-4 w-4" />
                              View
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEditFaculty(faculty)}
                              className="flex items-center gap-1"
                            >
                              <Edit className="h-4 w-4" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEmailFaculty(faculty)}
                              className="flex items-center gap-1"
                            >
                              <Mail className="h-4 w-4" />
                              Email
                            </Button>
                            <Button
                              size="sm"
                              variant={faculty.isHodProposed ? "destructive" : "default"}
                              onClick={() => handleHodAction(faculty)}
                              className="flex items-center gap-1"
                            >
                              <UserCheck className="h-4 w-4" />
                              {faculty.isHodProposed ? 'Remove HOD' : 'Propose HOD'}
                            </Button>

                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Student Modal */}
      <StudentModal
        student={selectedStudent}
        isOpen={studentModalOpen}
        onClose={() => {
          setStudentModalOpen(false)
          setSelectedStudent(null)
        }}
        onSave={handleSaveStudent}
        departments={departments}
      />

      {/* Faculty Modal */}
      <FacultyModal
        faculty={selectedFaculty}
        isOpen={facultyModalOpen}
        onClose={() => {
          setFacultyModalOpen(false)
          setSelectedFaculty(null)
        }}
        onSave={handleSaveFaculty}
        departments={departments}
      />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  )
}
