'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { 
  ArrowLeft,
  Edit,
  Download,
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  Building2,
  BookOpen,
  GraduationCap,
  CreditCard,
  Home,
  FileText,
  Award,
  Activity,
  Eye,
  EyeOff
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

interface Student {
  id: number
  name: string
  email: string
  rollNumber: string
  admissionNumber: string
  branch: string
  program: string
  semester: number
  batchYear: number
  gender: string
  phone: string
  status: 'active' | 'inactive' | 'graduated' | 'suspended'
  hostelAssigned: boolean
  photoUrl?: string
  dateOfBirth: string
  religion: string
  nationality: string
  caste: string
  category: string
  bloodGroup: string
  address: {
    line1: string
    line2: string
    city: string
    state: string
    pincode: string
  }
  parents: {
    father: {
      name: string
      occupation: string
      phone: string
      email: string
    }
    mother: {
      name: string
      occupation: string
      phone: string
      email: string
    }
    annualIncome: number
  }
  education: {
    qualification: string
    board: string
    year: number
    institute: string
    percentage: number
    gradePoints: number
  }
  createdAt: string
}

export default function StudentDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [student, setStudent] = useState<Student | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        // Fetch real data from API
        const response = await fetch(`/api/admin/students/${params.id}`)
        if (!response.ok) {
          throw new Error('Failed to fetch student')
        }
        const data = await response.json()
        
        // Transform API data to match our interface
        const studentData: Student = {
          id: data.user_id,
          name: data.name,
          email: data.email,
          rollNumber: data.roll_number,
          admissionNumber: data.admission_number,
          branch: data.branch,
          program: data.program,
          semester: data.semester,
          batchYear: data.batch_year,
          gender: data.gender,
          phone: data.phone_number,
          status: data.status === 'ACTIVE' ? 'active' : 
                  data.status === 'INACTIVE' ? 'inactive' :
                  data.status === 'GRADUATED' ? 'graduated' : 'suspended',
          hostelAssigned: data.hostel_assigned || false,
          photoUrl: data.photo_url,
          dateOfBirth: data.date_of_birth,
          religion: data.religion,
          nationality: data.nationality,
          caste: data.caste,
          category: data.category,
          bloodGroup: data.blood_group,
          address: {
            line1: data.address_line1,
            line2: data.address_line2,
            city: data.city,
            state: data.state,
            pincode: data.pincode
          },
          parents: {
            father: {
              name: data.parent_father_name,
              occupation: data.parent_father_occupation,
              phone: data.parent_father_phone,
              email: data.parent_father_email
            },
            mother: {
              name: data.parent_mother_name,
              occupation: data.parent_mother_occupation,
              phone: data.parent_mother_phone,
              email: data.parent_mother_email
            },
            annualIncome: data.parent_annual_income
          },
          education: {
            qualification: 'Higher Secondary',
            board: 'CBSE',
            year: 2021,
            institute: 'Delhi Public School',
            percentage: 92.5,
            gradePoints: 9.2
          },
          createdAt: data.created_at
        }
        
        setStudent(studentData)
      } catch (error) {
        console.error('Failed to fetch student:', error)
        // Fallback to mock data if API fails
        const mockStudent: Student = {
          id: parseInt(params.id as string),
          name: 'Aarav Sharma',
          email: 'student1@collexus.edu',
          rollNumber: '24A81A0101',
          admissionNumber: 'ADM000001',
          branch: 'Computer Science and Engineering',
          program: 'B.Tech',
          semester: 3,
          batchYear: 2024,
          gender: 'Male',
          phone: '+91 9876543210',
          status: 'active',
          hostelAssigned: true,
          dateOfBirth: '2005-06-15',
          religion: 'Hindu',
          nationality: 'Indian',
          caste: 'General',
          category: 'General',
          bloodGroup: 'B+',
          address: {
            line1: '123 Main Street',
            line2: 'Apartment 45',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001'
          },
          parents: {
            father: {
              name: 'Mr. Rajesh Sharma',
              occupation: 'Engineer',
              phone: '+91 9876543211',
              email: 'rajesh.sharma@gmail.com'
            },
            mother: {
              name: 'Mrs. Priya Sharma',
              occupation: 'Teacher',
              phone: '+91 9876543212',
              email: 'priya.sharma@gmail.com'
            },
            annualIncome: 1200000
          },
          education: {
            qualification: 'Higher Secondary',
            board: 'CBSE',
            year: 2021,
            institute: 'Delhi Public School',
            percentage: 92.5,
            gradePoints: 9.2
          },
          createdAt: '2024-07-15'
        }
        setStudent(mockStudent)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchStudent()
    }
  }, [params.id])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      case 'graduated':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading student details...</p>
        </div>
      </div>
    )
  }

  if (!student) {
    return (
      <div className="text-center py-8">
        <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">Student not found.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Student Details</h1>
            <p className="text-muted-foreground">
              Comprehensive information about {student.name}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit Student
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Student Profile Card */}
        <Card className="md:col-span-1">
          <CardHeader className="text-center">
            <Avatar className="h-24 w-24 mx-auto mb-4">
              <AvatarImage src={student.photoUrl} />
              <AvatarFallback className="text-lg">{getInitials(student.name)}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-xl">{student.name}</CardTitle>
            <CardDescription>{student.email}</CardDescription>
            <Badge className={getStatusColor(student.status)}>
              {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Roll Number</p>
                <p className="font-medium">{student.rollNumber}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Admission No</p>
                <p className="font-medium">{student.admissionNumber}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Branch</p>
                <p className="font-medium">{student.branch}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Program</p>
                <p className="font-medium">{student.program}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Semester</p>
                <p className="font-medium">Semester {student.semester}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Batch Year</p>
                <p className="font-medium">{student.batchYear}</p>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{student.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{student.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>DOB: {new Date(student.dateOfBirth).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{student.gender}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Information */}
        <div className="md:col-span-2">
          <Tabs defaultValue="personal" className="space-y-4">
            <TabsList>
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="academic">Academic Info</TabsTrigger>
              <TabsTrigger value="family">Family Info</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Religion</p>
                        <p className="font-medium">{student.religion}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Nationality</p>
                        <p className="font-medium">{student.nationality}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Caste</p>
                        <p className="font-medium">{student.caste}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Category</p>
                        <p className="font-medium">{student.category}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Blood Group</p>
                        <p className="font-medium">{student.bloodGroup}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Address</p>
                        <div className="font-medium">
                          <p>{student.address.line1}</p>
                          <p>{student.address.line2}</p>
                          <p>{student.address.city}, {student.address.state}</p>
                          <p>{student.address.pincode}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="academic" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Academic Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Current Program</p>
                        <p className="font-medium">{student.program}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Branch</p>
                        <p className="font-medium">{student.branch}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Current Semester</p>
                        <p className="font-medium">Semester {student.semester}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Batch Year</p>
                        <p className="font-medium">{student.batchYear}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Admission Date</p>
                        <p className="font-medium">{new Date(student.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Previous Education</p>
                        <div className="font-medium">
                          <p>{student.education.qualification}</p>
                          <p>{student.education.board} - {student.education.year}</p>
                          <p>{student.education.institute}</p>
                          <p>Percentage: {student.education.percentage}%</p>
                          <p>Grade Points: {student.education.gradePoints}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="family" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Family Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Father's Name</p>
                        <p className="font-medium">{student.parents.father.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Father's Occupation</p>
                        <p className="font-medium">{student.parents.father.occupation}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Father's Phone</p>
                        <p className="font-medium">{student.parents.father.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Father's Email</p>
                        <p className="font-medium">{student.parents.father.email}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Mother's Name</p>
                        <p className="font-medium">{student.parents.mother.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mother's Occupation</p>
                        <p className="font-medium">{student.parents.mother.occupation}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mother's Phone</p>
                        <p className="font-medium">{student.parents.mother.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Mother's Email</p>
                        <p className="font-medium">{student.parents.mother.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Annual Income</p>
                        <p className="font-medium">₹{student.parents.annualIncome.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Documents & Records</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 border rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <FileText className="h-4 w-4" />
                          <span className="font-medium">Admission Form</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Submitted on {new Date(student.createdAt).toLocaleDateString()}</p>
                        <Button variant="outline" size="sm" className="mt-2">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <Award className="h-4 w-4" />
                          <span className="font-medium">Academic Records</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Previous education certificates</p>
                        <Button variant="outline" size="sm" className="mt-2">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

