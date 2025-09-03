"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  Plus, 
  Edit, 
  Trash2, 
  Users, 
  Building2, 
  GraduationCap, 
  Award,
  FileText,
  Eye,
  Search,
  Filter,
  Download,
  Upload,
  UserPlus,
  UserMinus
} from "lucide-react"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import api from '@/lib/api'
import { toast, Toaster } from 'react-hot-toast'

interface Department {
  id: number
  name: string
  code: string
}

interface Faculty {
  id: number
  name: string
  email: string
  phone: string
  employeeCode: string
  designation: string
  departmentId: number
  departmentName: string
  experienceYears: number
  dateOfJoining: string
  presentStatus: string
  numberOfPromotions: number
  academicExperienceYears: number
  industryExperienceYears: number
  totalExperienceYears: number
  internationalJournalsCount: number
  conferencePapersCount: number
  nationalJournalsCount: number
  booksBookChaptersCount: number
  conferenceReviewerCount: number
  nptelCertificationsCount: number
  patentsGrantedCount: number
  patentsPublishedCount: number
  workshopsConductedCount: number
  workshopsAttendedCount: number
  phdSupervisedCount: number
  phdSupervisingCount: number
  professionalMembershipsCount: number
  photoUrl: string
  signatureUrl: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  pincode: string
  orcidId: string
  googleScholarId: string
  linkedinUrl: string
  researchInterests: string
  specializations: string
  isHodProposed: boolean
  active: boolean
}

export default function FacultyManagement() {
  const [faculty, setFaculty] = useState<Faculty[]>([])
  const [departments, setDepartments] = useState<Department[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingFaculty, setEditingFaculty] = useState<Faculty | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [facultyPerPage] = useState(10)
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    employeeCode: "",
    designation: "",
    departmentId: "",
    experienceYears: "",
    dateOfJoining: "",
    presentStatus: "",
    numberOfPromotions: "",
    academicExperienceYears: "",
    industryExperienceYears: "",
    totalExperienceYears: "",
    internationalJournalsCount: "",
    conferencePapersCount: "",
    nationalJournalsCount: "",
    booksBookChaptersCount: "",
    conferenceReviewerCount: "",
    nptelCertificationsCount: "",
    patentsGrantedCount: "",
    patentsPublishedCount: "",
    workshopsConductedCount: "",
    workshopsAttendedCount: "",
    phdSupervisedCount: "",
    phdSupervisingCount: "",
    professionalMembershipsCount: "",
    photoUrl: "",
    signatureUrl: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    orcidId: "",
    googleScholarId: "",
    linkedinUrl: "",
    researchInterests: "",
    specializations: "",
    isHodProposed: false
  })

  useEffect(() => {
    fetchData()
  }, [])

  // Reset to first page when search or department filter changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, selectedDepartment])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [facultyResponse, departmentsResponse] = await Promise.all([
        api.get('/api/admin/faculty'),
        api.get('/api/admin/departments')
      ])
      
      setFaculty(facultyResponse.data)
      setDepartments(departmentsResponse.data)
    } catch (error) {
      console.error('Failed to fetch data:', error)
      toast.error('Failed to fetch data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      employeeCode: "",
      designation: "",
      departmentId: "",
      experienceYears: "",
      dateOfJoining: "",
      presentStatus: "",
      numberOfPromotions: "",
      academicExperienceYears: "",
      industryExperienceYears: "",
      totalExperienceYears: "",
      internationalJournalsCount: "",
      conferencePapersCount: "",
      nationalJournalsCount: "",
      booksBookChaptersCount: "",
      conferenceReviewerCount: "",
      nptelCertificationsCount: "",
      patentsGrantedCount: "",
      patentsPublishedCount: "",
      workshopsConductedCount: "",
      workshopsAttendedCount: "",
      phdSupervisedCount: "",
      phdSupervisingCount: "",
      professionalMembershipsCount: "",
      photoUrl: "",
      signatureUrl: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      pincode: "",
      orcidId: "",
      googleScholarId: "",
      linkedinUrl: "",
      researchInterests: "",
      specializations: "",
      isHodProposed: false
    })
  }

  const openDialog = (faculty?: Faculty) => {
    if (faculty) {
      setEditingFaculty(faculty)
      setFormData({
        name: faculty.name,
        email: faculty.email,
        phone: faculty.phone,
        employeeCode: faculty.employeeCode || "",
        designation: faculty.designation || "",
        departmentId: faculty.departmentId?.toString() || "",
        experienceYears: faculty.experienceYears?.toString() || "",
        dateOfJoining: faculty.dateOfJoining || "",
        presentStatus: faculty.presentStatus || "",
        numberOfPromotions: faculty.numberOfPromotions?.toString() || "",
        academicExperienceYears: faculty.academicExperienceYears?.toString() || "",
        industryExperienceYears: faculty.industryExperienceYears?.toString() || "",
        totalExperienceYears: faculty.totalExperienceYears?.toString() || "",
        internationalJournalsCount: faculty.internationalJournalsCount?.toString() || "",
        conferencePapersCount: faculty.conferencePapersCount?.toString() || "",
        nationalJournalsCount: faculty.nationalJournalsCount?.toString() || "",
        booksBookChaptersCount: faculty.booksBookChaptersCount?.toString() || "",
        conferenceReviewerCount: faculty.conferenceReviewerCount?.toString() || "",
        nptelCertificationsCount: faculty.nptelCertificationsCount?.toString() || "",
        patentsGrantedCount: faculty.patentsGrantedCount?.toString() || "",
        patentsPublishedCount: faculty.patentsPublishedCount?.toString() || "",
        workshopsConductedCount: faculty.workshopsConductedCount?.toString() || "",
        workshopsAttendedCount: faculty.workshopsAttendedCount?.toString() || "",
        phdSupervisedCount: faculty.phdSupervisedCount?.toString() || "",
        phdSupervisingCount: faculty.phdSupervisingCount?.toString() || "",
        professionalMembershipsCount: faculty.professionalMembershipsCount?.toString() || "",
        photoUrl: faculty.photoUrl || "",
        signatureUrl: faculty.signatureUrl || "",
        addressLine1: faculty.addressLine1 || "",
        addressLine2: faculty.addressLine2 || "",
        city: faculty.city || "",
        state: faculty.state || "",
        pincode: faculty.pincode || "",
        orcidId: faculty.orcidId || "",
        googleScholarId: faculty.googleScholarId || "",
        linkedinUrl: faculty.linkedinUrl || "",
        researchInterests: faculty.researchInterests || "",
        specializations: faculty.specializations || "",
        isHodProposed: faculty.isHodProposed || false
      })
    } else {
      setEditingFaculty(null)
      resetForm()
    }
    setIsDialogOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      if (editingFaculty) {
        await api.put(`/api/admin/faculty/${editingFaculty.id}`, formData)
        toast.success('Faculty updated successfully!')
      } else {
        await api.post('/api/admin/faculty', formData)
        toast.success('Faculty created successfully!')
      }
      
      await fetchData()
      setIsDialogOpen(false)
      setEditingFaculty(null)
      resetForm()
    } catch (error) {
      console.error('Failed to save faculty:', error)
      toast.error('Failed to save faculty. Please try again.')
    }
  }

  const handleDelete = async (facultyId: number) => {
    try {
      await api.delete(`/api/admin/faculty/${facultyId}`)
      toast.success('Faculty deleted successfully!')
      await fetchData()
    } catch (error) {
      console.error('Failed to delete faculty:', error)
      toast.error('Failed to delete faculty. Please try again.')
    }
  }

  const handleProposeHOD = async (facultyId: number, departmentId: number) => {
    try {
      const response = await api.post(`/api/admin/faculty/${facultyId}/propose-hod?departmentId=${departmentId}`)
      toast.success('Faculty proposed as HOD successfully!')
      await fetchData()
    } catch (error: any) {
      console.error('Failed to propose HOD:', error)
      const errorMessage = error.response?.data?.error || 'Failed to propose HOD. Please try again.'
      toast.error(errorMessage)
    }
  }

  const handleRemoveHODProposal = async (facultyId: number) => {
    try {
      await api.post(`/api/admin/faculty/${facultyId}/remove-hod-proposal`)
      toast.success('HOD proposal removed successfully!')
      await fetchData()
    } catch (error) {
      console.error('Failed to remove HOD proposal:', error)
      toast.error('Failed to remove HOD proposal. Please try again.')
    }
  }

  const filteredFaculty = faculty.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         f.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         f.employeeCode.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment === "all" || f.departmentId.toString() === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading faculty data...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Faculty Management</h1>
          <p className="text-muted-foreground">
            Manage faculty profiles, academic achievements, and department assignments
          </p>
        </div>
        <Button onClick={() => openDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Add Faculty
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search faculty by name, email, or employee code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Departments" />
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
          </div>
        </CardContent>
      </Card>

      {/* Faculty List */}
      <div className="grid gap-6">
        {filteredFaculty
          .slice((currentPage - 1) * facultyPerPage, currentPage * facultyPerPage)
          .map((faculty) => (
          <Card key={faculty.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {faculty.name}
                    {faculty.isHodProposed && (
                      <Badge variant="secondary">HOD Proposed</Badge>
                    )}
                    {!faculty.active && (
                      <Badge variant="destructive">Inactive</Badge>
                    )}
                  </CardTitle>
                  <CardDescription>
                    {faculty.employeeCode} • {faculty.designation} • {faculty.departmentName}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => openDialog(faculty)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  {!faculty.isHodProposed ? (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleProposeHOD(faculty.id, faculty.departmentId)}
                      className="text-green-600 hover:text-green-700"
                    >
                      <UserPlus className="h-4 w-4 mr-1" />
                      Propose HOD
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleRemoveHODProposal(faculty.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <UserMinus className="h-4 w-4 mr-1" />
                      Remove HOD
                    </Button>
                  )}
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Faculty</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete {faculty.name}? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(faculty.id)}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="font-medium">Experience:</span> {faculty.experienceYears} years
                </div>
                <div>
                  <span className="font-medium">Joined:</span> {faculty.dateOfJoining}
                </div>
                <div>
                  <span className="font-medium">Publications:</span> {faculty.internationalJournalsCount + faculty.conferencePapersCount}
                </div>
                <div>
                  <span className="font-medium">Workshops:</span> {faculty.workshopsConductedCount} conducted, {faculty.workshopsAttendedCount} attended
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {/* Pagination Controls */}
        {filteredFaculty.length > facultyPerPage && (
          <div className="pt-6 border-t">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-muted-foreground">
                Showing {((currentPage - 1) * facultyPerPage) + 1} to {Math.min(currentPage * facultyPerPage, filteredFaculty.length)} of {filteredFaculty.length} faculty
              </div>
              <div className="text-sm text-muted-foreground">
                Page {currentPage} of {Math.ceil(filteredFaculty.length / facultyPerPage)}
              </div>
            </div>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious 
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>
                
                {/* Page Numbers */}
                {(() => {
                  const totalPages = Math.ceil(filteredFaculty.length / facultyPerPage)
                  
                  if (totalPages <= 7) {
                    // Show all pages if 7 or fewer
                    return Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          isActive={currentPage === page}
                          onClick={() => setCurrentPage(page)}
                          className={`cursor-pointer ${
                            currentPage === page 
                              ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                              : 'hover:bg-muted'
                          }`}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))
                  } else {
                    // Show: 1 2 ... current-1 current current+1 ... last-1 last
                    const pages = []
                    
                    // Always show first page
                    pages.push(
                      <PaginationItem key={1}>
                        <PaginationLink
                          isActive={currentPage === 1}
                          onClick={() => setCurrentPage(1)}
                          className={`cursor-pointer ${
                            currentPage === 1 
                              ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                              : 'hover:bg-muted'
                          }`}
                        >
                          1
                        </PaginationLink>
                      </PaginationItem>
                    )
                    
                    // Always show second page
                    pages.push(
                      <PaginationItem key={2}>
                        <PaginationLink
                          isActive={currentPage === 2}
                          onClick={() => setCurrentPage(2)}
                          className={`cursor-pointer ${
                            currentPage === 2 
                              ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                              : 'hover:bg-muted'
                          }`}
                        >
                          2
                        </PaginationLink>
                      </PaginationItem>
                    )
                    
                    // Add ellipsis if needed
                    if (currentPage > 4) {
                      pages.push(
                        <PaginationItem key="ellipsis1">
                          <span className="flex h-9 w-9 items-center justify-center text-sm text-muted-foreground">
                            ...
                          </span>
                        </PaginationItem>
                      )
                    }
                    
                    // Show pages around current page (current-1, current, current+1)
                    for (let page = Math.max(3, currentPage - 1); 
                         page <= Math.min(totalPages - 2, currentPage + 1); 
                         page++) {
                      pages.push(
                        <PaginationItem key={page}>
                          <PaginationLink
                            isActive={currentPage === page}
                            onClick={() => setCurrentPage(page)}
                            className={`cursor-pointer ${
                              currentPage === page 
                                ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                                : 'hover:bg-muted'
                            }`}
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      )
                    }
                    
                    // Add ellipsis if needed
                    if (currentPage < totalPages - 3) {
                      pages.push(
                        <PaginationItem key="ellipsis2">
                          <span className="flex h-9 w-9 items-center justify-center text-sm text-muted-foreground">
                            ...
                          </span>
                        </PaginationItem>
                      )
                    }
                    
                    // Show second to last page
                    pages.push(
                      <PaginationItem key={totalPages - 1}>
                        <PaginationLink
                          isActive={currentPage === totalPages - 1}
                          onClick={() => setCurrentPage(totalPages - 1)}
                          className={`cursor-pointer ${
                            currentPage === totalPages - 1 
                              ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                              : 'hover:bg-muted'
                          }`}
                        >
                          {totalPages - 1}
                        </PaginationLink>
                      </PaginationItem>
                    )
                    
                    // Always show last page
                    pages.push(
                      <PaginationItem key={totalPages}>
                        <PaginationLink
                          isActive={currentPage === totalPages}
                          onClick={() => setCurrentPage(totalPages)}
                          className={`cursor-pointer ${
                            currentPage === totalPages 
                              ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                              : 'hover:bg-muted'
                          }`}
                        >
                          {totalPages}
                        </PaginationLink>
                      </PaginationItem>
                    )
                    
                    return pages
                  }
                })()}
                
                <PaginationItem>
                  <PaginationNext 
                    onClick={() => setCurrentPage(prev => Math.min(Math.ceil(filteredFaculty.length / facultyPerPage), prev + 1))}
                    className={currentPage >= Math.ceil(filteredFaculty.length / facultyPerPage) ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>

      {/* Add/Edit Faculty Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingFaculty ? 'Edit Faculty' : 'Add New Faculty'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="employment">Employment</TabsTrigger>
                <TabsTrigger value="academic">Academic</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employeeCode">Employee Code</Label>
                    <Input
                      id="employeeCode"
                      value={formData.employeeCode}
                      onChange={(e) => setFormData({ ...formData, employeeCode: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="addressLine1">Address Line 1</Label>
                  <Input
                    id="addressLine1"
                    value={formData.addressLine1}
                    onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input
                      id="pincode"
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="employment" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="departmentId">Department *</Label>
                    <Select
                      value={formData.departmentId}
                      onValueChange={(value) => setFormData({ ...formData, departmentId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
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
                    <Label htmlFor="designation">Designation *</Label>
                    <Input
                      id="designation"
                      value={formData.designation}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfJoining">Date of Joining *</Label>
                    <Input
                      id="dateOfJoining"
                      type="date"
                      value={formData.dateOfJoining}
                      onChange={(e) => setFormData({ ...formData, dateOfJoining: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="presentStatus">Present Status</Label>
                    <Input
                      id="presentStatus"
                      value={formData.presentStatus}
                      onChange={(e) => setFormData({ ...formData, presentStatus: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="experienceYears">Total Experience (Years) *</Label>
                    <Input
                      id="experienceYears"
                      type="number"
                      value={formData.experienceYears}
                      onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="academicExperienceYears">Academic Experience (Years)</Label>
                    <Input
                      id="academicExperienceYears"
                      type="number"
                      value={formData.academicExperienceYears}
                      onChange={(e) => setFormData({ ...formData, academicExperienceYears: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="industryExperienceYears">Industry Experience (Years)</Label>
                    <Input
                      id="industryExperienceYears"
                      type="number"
                      value={formData.industryExperienceYears}
                      onChange={(e) => setFormData({ ...formData, industryExperienceYears: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numberOfPromotions">Number of Promotions</Label>
                  <Input
                    id="numberOfPromotions"
                    type="number"
                    value={formData.numberOfPromotions}
                    onChange={(e) => setFormData({ ...formData, numberOfPromotions: e.target.value })}
                  />
                </div>
              </TabsContent>

              <TabsContent value="academic" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="specializations">Specializations</Label>
                  <Textarea
                    id="specializations"
                    value={formData.specializations}
                    onChange={(e) => setFormData({ ...formData, specializations: e.target.value })}
                    placeholder="e.g., Computer Science, Machine Learning, Data Structures"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="researchInterests">Research Interests</Label>
                  <Textarea
                    id="researchInterests"
                    value={formData.researchInterests}
                    onChange={(e) => setFormData({ ...formData, researchInterests: e.target.value })}
                    placeholder="Research areas and interests..."
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="orcidId">ORCID ID</Label>
                    <Input
                      id="orcidId"
                      value={formData.orcidId}
                      onChange={(e) => setFormData({ ...formData, orcidId: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="googleScholarId">Google Scholar ID</Label>
                    <Input
                      id="googleScholarId"
                      value={formData.googleScholarId}
                      onChange={(e) => setFormData({ ...formData, googleScholarId: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
                  <Input
                    id="linkedinUrl"
                    value={formData.linkedinUrl}
                    onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                  />
                </div>
              </TabsContent>

              <TabsContent value="achievements" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="internationalJournalsCount">International Journals</Label>
                    <Input
                      id="internationalJournalsCount"
                      type="number"
                      value={formData.internationalJournalsCount}
                      onChange={(e) => setFormData({ ...formData, internationalJournalsCount: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="conferencePapersCount">Conference Papers</Label>
                    <Input
                      id="conferencePapersCount"
                      type="number"
                      value={formData.conferencePapersCount}
                      onChange={(e) => setFormData({ ...formData, conferencePapersCount: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="workshopsConductedCount">Workshops Conducted</Label>
                    <Input
                      id="workshopsConductedCount"
                      type="number"
                      value={formData.workshopsConductedCount}
                      onChange={(e) => setFormData({ ...formData, workshopsConductedCount: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="workshopsAttendedCount">Workshops Attended</Label>
                    <Input
                      id="workshopsAttendedCount"
                      type="number"
                      value={formData.workshopsAttendedCount}
                      onChange={(e) => setFormData({ ...formData, workshopsAttendedCount: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phdSupervisedCount">PhD Students Supervised</Label>
                    <Input
                      id="phdSupervisedCount"
                      type="number"
                      value={formData.phdSupervisedCount}
                      onChange={(e) => setFormData({ ...formData, phdSupervisedCount: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phdSupervisingCount">PhD Students Currently Supervising</Label>
                    <Input
                      id="phdSupervisingCount"
                      type="number"
                      value={formData.phdSupervisingCount}
                      onChange={(e) => setFormData({ ...formData, phdSupervisingCount: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nptelCertificationsCount">NPTEL Certifications</Label>
                  <Input
                    id="nptelCertificationsCount"
                    type="number"
                    value={formData.nptelCertificationsCount}
                    onChange={(e) => setFormData({ ...formData, nptelCertificationsCount: e.target.value })}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isHodProposed"
                    checked={formData.isHodProposed}
                    onCheckedChange={(checked) => setFormData({ ...formData, isHodProposed: checked as boolean })}
                  />
                  <Label htmlFor="isHodProposed">Propose as HOD</Label>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingFaculty ? 'Update Faculty' : 'Add Faculty'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  )
}
