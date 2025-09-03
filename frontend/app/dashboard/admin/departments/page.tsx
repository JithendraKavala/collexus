'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Building2, Plus, Edit, Trash2, Users, BookOpen, GraduationCap, Eye, PlusCircle, UserPlus, UserMinus } from 'lucide-react'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import api from '@/lib/api'
import { toast, Toaster } from 'react-hot-toast'

interface User {
  id: number
  name: string
  email: string
  role: string
  isHodProposed?: boolean
  departmentId?: number
  departmentName?: string
  designation?: string
  experienceYears?: number
}

interface Branch {
  id: number
  code: string
  name: string
  type: string
  duration: number
  departmentId: number
  description?: string
  isActive: boolean
}

interface Department {
  id: number
  code: string
  name: string
  hodUserId?: number
  hodName?: string
  totalBranches?: number
  totalCourses?: number
  createdAt: string
  updatedAt: string
  branches?: Branch[]
}

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null)
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    hodUserId: 'none'
  })
  const [submitting, setSubmitting] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null)
  const [isBranchDialogOpen, setIsBranchDialogOpen] = useState(false)
  const [isBranchEditDialogOpen, setIsBranchEditDialogOpen] = useState(false)
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null)
  const [isFacultyDialogOpen, setIsFacultyDialogOpen] = useState(false)
  const [selectedDepartmentForFaculty, setSelectedDepartmentForFaculty] = useState<Department | null>(null)
  const [departmentFaculty, setDepartmentFaculty] = useState<any[]>([])
  const [currentFacultyPage, setCurrentFacultyPage] = useState(1)
  const [facultyPerPage] = useState(10)
  const [branchFormData, setBranchFormData] = useState({
    code: '',
    name: '',
    type: '',
    duration: 4,
    description: '',
    isActive: true
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [deptResponse, branchesResponse, facultyResponse] = await Promise.all([
        api.get('/api/admin/departments'),
        api.get('/api/admin/departments/branches'),
        api.get('/api/admin/faculty')
      ])
      
      const departments = deptResponse.data || []
      const branches = branchesResponse.data || []
      const faculty = facultyResponse.data || []
      
      // Use faculty data directly since it has all the information we need
      // Convert faculty to users format for compatibility
      const enrichedUsers = faculty.map((facultyMember: any) => ({
        id: facultyMember.id,
        name: facultyMember.name,
        email: facultyMember.email,
        phone: facultyMember.phone,
        role: 'FACULTY', // All faculty members have FACULTY role
        isHodProposed: facultyMember.isHodProposed || false,
        departmentId: facultyMember.departmentId,
        departmentName: facultyMember.departmentName,
        designation: facultyMember.designation,
        experienceYears: facultyMember.experienceYears
      }))
      
      // Add admin user if not already present
      const adminUser = {
        id: 999999, // Use a high ID to avoid conflicts
        name: 'Admin User',
        email: 'admin@demo.edu',
        phone: '',
        role: 'ADMIN',
        isHodProposed: false,
        departmentId: null,
        departmentName: '',
        designation: 'Administrator',
        experienceYears: 0
      }
      
      // Check if admin user already exists in faculty list
      const adminExists = enrichedUsers.some((user: any) => user.role === 'ADMIN')
      if (!adminExists) {
        enrichedUsers.push(adminUser)
      }
      
      console.log('Faculty data converted to users:', enrichedUsers.map((u: any) => ({ 
        name: u.name, 
        role: u.role, 
        isHodProposed: u.isHodProposed,
        departmentName: u.departmentName
      })))
      
      // Enrich departments with branch information
      const enrichedDepartments = departments.map((dept: Department) => {
        const deptBranches = branches.filter((branch: Branch) => branch.departmentId === dept.id)
        return {
          ...dept,
          branches: deptBranches,
          totalBranches: deptBranches.length
        }
      })
      
      setDepartments(enrichedDepartments)
      setUsers(enrichedUsers)
    } catch (error) {
      console.error('Failed to fetch data:', error)
      toast.error('Failed to fetch data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      code: '',
      name: '',
      hodUserId: 'none'
    })
  }

  const resetBranchForm = () => {
    setBranchFormData({
      code: '',
      name: '',
      type: '',
      duration: 4,
      description: '',
      isActive: true
    })
  }

  const openDialog = (department?: Department) => {
    if (department) {
      setEditingDepartment(department)
      setFormData({
        code: department.code,
        name: department.name,
        hodUserId: department.hodUserId?.toString() || 'none'
      })
    } else {
      setEditingDepartment(null)
      resetForm()
    }
    setIsDialogOpen(true)
  }

  const openBranchDialog = (department: Department) => {
    setSelectedDepartment(department)
    resetBranchForm()
    setIsBranchDialogOpen(true)
  }

  const openBranchEditDialog = (branch: Branch, department: Department) => {
    setEditingBranch(branch)
    setSelectedDepartment(department)
    setBranchFormData({
      code: branch.code,
      name: branch.name,
      type: branch.type,
      duration: branch.duration,
      description: branch.description || '',
      isActive: branch.isActive
    })
    setIsBranchEditDialogOpen(true)
  }

  const openFacultyDialog = async (department: Department) => {
    setSelectedDepartmentForFaculty(department)
    setCurrentFacultyPage(1) // Reset to first page
    try {
      const response = await api.get(`/api/admin/faculty/departments/${department.id}`)
      setDepartmentFaculty(response.data)
    } catch (error) {
      console.error('Failed to fetch department faculty:', error)
      toast.error('Failed to fetch department faculty')
    }
    setIsFacultyDialogOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      if (editingDepartment) {
        // Update existing department
        await api.put(`/api/admin/departments/${editingDepartment.id}`, {
          ...formData,
          hodUserId: formData.hodUserId && formData.hodUserId !== 'none' ? parseInt(formData.hodUserId) : null
        })
        toast.success('Department updated successfully!')
      } else {
        // Create new department
        await api.post('/api/admin/departments', {
          ...formData,
          hodUserId: formData.hodUserId && formData.hodUserId !== 'none' ? parseInt(formData.hodUserId) : null
        })
        toast.success('Department created successfully!')
      }

      // Refresh data
      await fetchData()

      // Close dialog and reset form
      setIsDialogOpen(false)
      setEditingDepartment(null)
      resetForm()
    } catch (error) {
      console.error('Failed to save department:', error)
      toast.error('Failed to save department. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleBranchSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDepartment) return

    try {
      await api.post('/api/admin/departments/branches', {
        ...branchFormData,
        departmentId: selectedDepartment.id
      })
      
      toast.success('Branch created successfully!')
      await fetchData()
      setIsBranchDialogOpen(false)
      setSelectedDepartment(null)
      resetBranchForm()
    } catch (error) {
      console.error('Failed to create branch:', error)
      toast.error('Failed to create branch. Please try again.')
    }
  }

  const handleBranchUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingBranch || !selectedDepartment) return

    try {
      await api.put(`/api/admin/departments/branches/${editingBranch.id}`, {
        ...branchFormData,
        departmentId: selectedDepartment.id
      })
      
      toast.success('Branch updated successfully!')
      await fetchData()
      setIsBranchEditDialogOpen(false)
      setEditingBranch(null)
      setSelectedDepartment(null)
      resetBranchForm()
    } catch (error) {
      console.error('Failed to update branch:', error)
      toast.error('Failed to update branch. Please try again.')
    }
  }

  const handleDelete = async (departmentId: number) => {
    try {
      await api.delete(`/api/admin/departments/${departmentId}`)
      toast.success('Department deleted successfully!')
      await fetchData()
    } catch (error) {
      console.error('Failed to delete department:', error)
      toast.error('Failed to delete department. Please try again.')
    }
  }

  const handleProposeHOD = async (facultyId: number, departmentId: number) => {
    try {
      const response = await api.post(`/api/admin/faculty/${facultyId}/propose-hod?departmentId=${departmentId}`)
      toast.success('Faculty proposed as HOD successfully!')
      await fetchData()
      if (selectedDepartmentForFaculty) openFacultyDialog(selectedDepartmentForFaculty) // Refresh faculty list in dialog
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
      if (selectedDepartmentForFaculty) openFacultyDialog(selectedDepartmentForFaculty) // Refresh faculty list in dialog
    } catch (error) {
      console.error('Failed to remove HOD proposal:', error)
      toast.error('Failed to remove HOD proposal. Please try again.')
    }
  }

  const handleDeleteBranch = async (branchId: number) => {
    try {
      await api.delete(`/api/admin/departments/branches/${branchId}`)
      toast.success('Branch deleted successfully!')
      await fetchData()
    } catch (error) {
      console.error('Failed to delete branch:', error)
      toast.error('Failed to delete branch. Please try again.')
    }
  }

  const assignHOD = async (departmentId: number, userId: string | null) => {
    try {
      console.log('Assigning HOD:', { departmentId, userId })
      
      // Find the current department to get existing data
      const currentDepartment = departments.find(d => d.id === departmentId)
      if (!currentDepartment) {
        toast.error('Department not found')
        return
      }
      
      // Validate that the user exists if we're assigning an HOD
      if (userId && userId !== 'none') {
        const selectedUser = users.find(u => u.id.toString() === userId)
        if (!selectedUser) {
          toast.error('Selected user not found')
          return
        }
        console.log('Selected user:', selectedUser)
      }
      
      const payload = {
        code: currentDepartment.code,
        name: currentDepartment.name,
        hodUserId: userId && userId !== 'none' ? parseInt(userId) : null
      }
      console.log('Payload:', payload)
      
      const response = await api.put(`/api/admin/departments/${departmentId}`, payload)
      console.log('Response:', response)
      
      toast.success('HOD assigned successfully!')
      await fetchData()
    } catch (error: any) {
      console.error('Failed to assign HOD:', error)
      console.error('Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      })
      
      const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message || 'Failed to assign HOD. Please try again.'
      toast.error(`HOD Assignment Failed: ${errorMessage}`)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading departments...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Department Management</h1>
          <p className="text-muted-foreground">
            Manage academic departments, assign Heads of Department (HODs), and organize branches
          </p>
        </div>
        <Button onClick={() => openDialog()}>
          <Plus className="h-4 w-4 mr-2" />
          Add Department
        </Button>
      </div>



      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Departments</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{departments.length}</div>
            <p className="text-xs text-muted-foreground">
              Academic departments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Departments with HODs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {departments.filter(d => d.hodUserId).length}
            </div>
            <p className="text-xs text-muted-foreground">
              HODs assigned
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Branches</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {departments.reduce((sum, d) => sum + (d.totalBranches || 0), 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all departments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {departments.reduce((sum, d) => sum + (d.totalCourses || 0), 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all departments
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Departments List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {departments.map((department) => (
          <Card key={department.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{department.name}</CardTitle>
                  <CardDescription className="text-sm">{department.code}</CardDescription>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openBranchDialog(department)}
                    title="Add Branch"
                  >
                    <PlusCircle className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openFacultyDialog(department)}
                    title="Manage Faculty"
                  >
                    <Users className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openDialog(department)}
                    title="Edit Department"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="sm" title="Delete Department">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Department</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{department.name}"? 
                          {department.totalBranches && department.totalBranches > 0 && (
                            <span className="block mt-2 text-red-600">
                              Warning: This department has {department.totalBranches} branches. 
                              You must delete all branches first.
                            </span>
                          )}
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(department.id)}
                          disabled={Boolean(department.totalBranches && department.totalBranches > 0)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* HOD Assignment */}
              <div className="space-y-3 p-3 bg-muted/30 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Head of Department</span>
                  </div>
                  {department.hodUserId && (
                    <Badge variant="outline" className="text-xs">
                      Current HOD
                    </Badge>
                  )}
                </div>
                
                <div className="text-sm text-muted-foreground mb-2">
                  {department.hodName ? (
                    <span className="font-medium text-foreground">{department.hodName}</span>
                  ) : (
                    <span className="italic">No HOD assigned</span>
                  )}
                  {users.filter(user => user.role === 'FACULTY' || user.role === 'ADMIN').length === 0 && (
                    <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                      ⚠️ No faculty members available. Add faculty members first to assign HODs.
                    </div>
                  )}

                </div>
                
                <Select
                  value={department.hodUserId?.toString() || 'none'}
                  onValueChange={(value) => assignHOD(department.id, value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Change HOD assignment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>Remove HOD</span>
                      </div>
                    </SelectItem>
                    {users.filter(user => 
                      (user.role === 'FACULTY' || user.role === 'ADMIN') && 
                      (user.departmentId === department.id || user.role === 'ADMIN')
                    ).length > 0 ? (
                      users
                        .filter(user => 
                          (user.role === 'FACULTY' || user.role === 'ADMIN') && 
                          (user.departmentId === department.id || user.role === 'ADMIN')
                        )
                        .map((user) => (
                          <SelectItem key={user.id} value={user.id.toString()}>
                            <div className="flex items-center justify-between w-full">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{user.name}</span>
                                {user.id === department.hodUserId && (
                                  <Badge variant="outline" className="text-xs bg-primary/10 text-primary">
                                    Current
                                  </Badge>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                {user.isHodProposed && (
                                  <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                                    Proposed
                                  </Badge>
                                )}
                                {user.role === 'ADMIN' && (
                                  <Badge variant="outline" className="text-xs bg-orange-100 text-orange-800">
                                    Admin
                                  </Badge>
                                )}

                              </div>
                            </div>
                          </SelectItem>
                        ))
                    ) : (
                      <div className="px-2 py-1.5 text-sm text-muted-foreground">
                        No faculty members from this department available
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  <span>{department.totalBranches || 0} branches</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  <span>{department.totalCourses || 0} courses</span>
                </div>
              </div>

              {/* Branches List */}
              {department.branches && department.branches.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-medium text-muted-foreground">Branches:</div>
                  <div className="space-y-1">
                    {department.branches.map((branch) => (
                      <div key={branch.id} className="flex items-center justify-between bg-muted/50 rounded px-2 py-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {branch.type}
                          </Badge>
                          <span className="text-xs">{branch.name}</span>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openBranchEditDialog(branch, department)}
                            className="h-6 w-6 p-0 text-blue-600 hover:text-blue-700"
                            title="Edit Branch"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteBranch(branch.id)}
                            className="h-6 w-6 p-0 text-destructive hover:text-destructive"
                            title="Delete Branch"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>Created: {new Date(department.createdAt).toLocaleDateString()}</span>
                <span>•</span>
                <span>Updated: {new Date(department.updatedAt).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add/Edit Department Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingDepartment ? 'Edit Department' : 'Create New Department'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="deptCode">Code</Label>
                <Input
                  id="deptCode"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="e.g., CSE"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="deptName">Name</Label>
                <Input
                  id="deptName"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Computer Science"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="deptHOD">Head of Department</Label>
              <Select
                value={formData.hodUserId}
                onValueChange={(value) => setFormData({ ...formData, hodUserId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select HOD (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No HOD assigned</SelectItem>
                  {users
                    .filter(user => user.role === 'FACULTY' || user.role === 'ADMIN')
                    .map((user) => (
                      <SelectItem key={user.id} value={user.id.toString()}>
                        {user.name} ({user.email})
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsDialogOpen(false)
                  setEditingDepartment(null)
                  resetForm()
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Saving...' : (editingDepartment ? 'Update' : 'Create')}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Branch Dialog */}
      <Dialog open={isBranchDialogOpen} onOpenChange={setIsBranchDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              Add Branch to {selectedDepartment?.name}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleBranchSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="branchCode">Branch Code</Label>
                <Input
                  id="branchCode"
                  value={branchFormData.code}
                  onChange={(e) => setBranchFormData({ ...branchFormData, code: e.target.value })}
                  placeholder="e.g., CSE-BT"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="branchName">Branch Name</Label>
                <Input
                  id="branchName"
                  value={branchFormData.name}
                  onChange={(e) => setBranchFormData({ ...branchFormData, name: e.target.value })}
                  placeholder="e.g., Computer Science Engineering"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="branchType">Program Type</Label>
                <Select
                  value={branchFormData.type}
                  onValueChange={(value) => setBranchFormData({ ...branchFormData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select program type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="B.Tech">B.Tech</SelectItem>
                    <SelectItem value="M.Tech">M.Tech</SelectItem>
                    <SelectItem value="Diploma">Diploma</SelectItem>
                    <SelectItem value="Pharmacy">Pharmacy</SelectItem>
                    <SelectItem value="MBA">MBA</SelectItem>
                    <SelectItem value="MCA">MCA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="branchDuration">Duration (Years)</Label>
                <Input
                  id="branchDuration"
                  type="number"
                  min="1"
                  max="6"
                  value={branchFormData.duration}
                  onChange={(e) => setBranchFormData({ ...branchFormData, duration: parseInt(e.target.value) })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="branchDescription">Description (Optional)</Label>
              <Textarea
                id="branchDescription"
                value={branchFormData.description}
                onChange={(e) => setBranchFormData({ ...branchFormData, description: e.target.value })}
                placeholder="Brief description of the branch..."
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="branchActive"
                checked={branchFormData.isActive}
                onChange={(e) => setBranchFormData({ ...branchFormData, isActive: e.target.checked })}
                className="rounded border-gray-300"
              />
              <Label htmlFor="branchActive">Active</Label>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsBranchDialogOpen(false)
                  setSelectedDepartment(null)
                  resetBranchForm()
                }}
              >
                Cancel
              </Button>
              <Button type="submit">
                Create Branch
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Branch Dialog */}
      <Dialog open={isBranchEditDialogOpen} onOpenChange={setIsBranchEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              Edit Branch in {selectedDepartment?.name}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleBranchUpdate} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editBranchCode">Branch Code</Label>
                <Input
                  id="editBranchCode"
                  value={branchFormData.code}
                  onChange={(e) => setBranchFormData({ ...branchFormData, code: e.target.value })}
                  placeholder="e.g., CSE-BT"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editBranchName">Branch Name</Label>
                <Input
                  id="editBranchName"
                  value={branchFormData.name}
                  onChange={(e) => setBranchFormData({ ...branchFormData, name: e.target.value })}
                  placeholder="e.g., Computer Science Engineering"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editBranchType">Program Type</Label>
                <Select
                  value={branchFormData.type}
                  onValueChange={(value) => setBranchFormData({ ...branchFormData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select program type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="B.Tech">B.Tech</SelectItem>
                    <SelectItem value="M.Tech">M.Tech</SelectItem>
                    <SelectItem value="Diploma">Diploma</SelectItem>
                    <SelectItem value="Pharmacy">Pharmacy</SelectItem>
                    <SelectItem value="MBA">MBA</SelectItem>
                    <SelectItem value="MCA">MCA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editBranchDuration">Duration (Years)</Label>
                <Input
                  id="editBranchDuration"
                  type="number"
                  min="1"
                  max="6"
                  value={branchFormData.duration}
                  onChange={(e) => setBranchFormData({ ...branchFormData, duration: parseInt(e.target.value) })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="editBranchDescription">Description (Optional)</Label>
              <Textarea
                id="editBranchDescription"
                value={branchFormData.description}
                onChange={(e) => setBranchFormData({ ...branchFormData, description: e.target.value })}
                placeholder="Brief description of the branch..."
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="editBranchActive"
                checked={branchFormData.isActive}
                onChange={(e) => setBranchFormData({ ...branchFormData, isActive: e.target.checked })}
                className="rounded border-gray-300"
              />
              <Label htmlFor="editBranchActive">Active</Label>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsBranchEditDialogOpen(false)
                  setEditingBranch(null)
                  setSelectedDepartment(null)
                  resetBranchForm()
                }}
              >
                Cancel
              </Button>
              <Button type="submit">
                Update Branch
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Faculty Management Dialog */}
      <Dialog open={isFacultyDialogOpen} onOpenChange={setIsFacultyDialogOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Faculty Management - {selectedDepartmentForFaculty?.name}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Department HOD Summary */}
            <div className="p-4 bg-muted/30 rounded-lg border">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">Department Leadership</h3>
                <Badge variant="outline">
                  {departmentFaculty.length} Faculty Members
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">Current HOD</div>
                  <div className="flex items-center gap-2">
                    {selectedDepartmentForFaculty?.hodName ? (
                      <>
                        <Users className="h-4 w-4 text-primary" />
                        <span className="font-medium">{selectedDepartmentForFaculty.hodName}</span>
                        <Badge variant="outline" className="text-xs">Active</Badge>
                      </>
                    ) : (
                      <>
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground italic">No HOD assigned</span>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">Proposed HODs</div>
                  <div className="flex items-center gap-2">
                    {departmentFaculty.filter(f => f.isHodProposed).length > 0 ? (
                      <>
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {departmentFaculty.filter(f => f.isHodProposed).length} Proposed
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {departmentFaculty.filter(f => f.isHodProposed).map(f => f.name).join(', ')}
                        </span>
                      </>
                    ) : (
                      <span className="text-muted-foreground italic">No proposals</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-sm text-muted-foreground">
              Manage faculty members and HOD assignments for this department.
            </div>
            
            {/* Faculty Search and Filter */}
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search faculty by name or designation..."
                  className="max-w-sm"
                  onChange={(e) => {
                    // Add search functionality here if needed
                  }}
                />
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                  All ({departmentFaculty.length})
                </Badge>
                <Badge 
                  variant="outline" 
                  className="cursor-pointer hover:bg-muted"
                  onClick={() => {
                    // Filter by proposed HODs
                  }}
                >
                  Proposed ({departmentFaculty.filter(f => f.isHodProposed).length})
                </Badge>
              </div>
            </div>
            
            {departmentFaculty.length > 0 ? (
              <div className="space-y-3">
                {/* Faculty List with Pagination */}
                {departmentFaculty
                  .slice((currentFacultyPage - 1) * facultyPerPage, currentFacultyPage * facultyPerPage)
                  .map((faculty) => (
                    <Card key={faculty.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <Users className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <div className="font-semibold text-base">{faculty.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {faculty.designation} • {faculty.experienceYears} years experience
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {faculty.isHodProposed ? (
                            <Badge variant="secondary" className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                              <Users className="h-3 w-3 mr-1" />
                              HOD Proposed
                            </Badge>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleProposeHOD(faculty.id, selectedDepartmentForFaculty?.id!)}
                              className="text-green-600 hover:text-green-700 border-green-200 hover:bg-green-50"
                            >
                              <UserPlus className="h-4 w-4 mr-1" />
                              Propose HOD
                            </Button>
                          )}
                          {faculty.isHodProposed && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRemoveHODProposal(faculty.id)}
                              className="text-red-600 hover:text-red-700 border-red-200 hover:bg-red-50"
                            >
                              <UserMinus className="h-4 w-4 mr-1" />
                              Remove HOD
                            </Button>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                
                {/* Pagination Controls */}
                {departmentFaculty.length > facultyPerPage && (
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="text-sm text-muted-foreground">
                          Showing {((currentFacultyPage - 1) * facultyPerPage) + 1} to {Math.min(currentFacultyPage * facultyPerPage, departmentFaculty.length)} of {departmentFaculty.length} faculty
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Page {currentFacultyPage} of {Math.ceil(departmentFaculty.length / facultyPerPage)}
                        </div>
                      </div>
                    </div>
                    <Pagination>
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious 
                            onClick={() => setCurrentFacultyPage(prev => Math.max(1, prev - 1))}
                            className={currentFacultyPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                          />
                        </PaginationItem>
                        
                        {/* Page Numbers */}
                        {(() => {
                          const totalPages = Math.ceil(departmentFaculty.length / facultyPerPage)
                          
                          if (totalPages <= 7) {
                            // Show all pages if 7 or fewer
                            return Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                              <PaginationItem key={page}>
                                <PaginationLink
                                  isActive={currentFacultyPage === page}
                                  onClick={() => setCurrentFacultyPage(page)}
                                  className={`cursor-pointer ${
                                    currentFacultyPage === page 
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
                                  isActive={currentFacultyPage === 1}
                                  onClick={() => setCurrentFacultyPage(1)}
                                  className="cursor-pointer"
                                >
                                  1
                                </PaginationLink>
                              </PaginationItem>
                            )
                            
                            // Always show second page
                            pages.push(
                              <PaginationItem key={2}>
                                <PaginationLink
                                  isActive={currentFacultyPage === 2}
                                  onClick={() => setCurrentFacultyPage(2)}
                                  className="cursor-pointer"
                                >
                                  2
                                </PaginationLink>
                              </PaginationItem>
                            )
                            
                            // Add ellipsis if needed
                            if (currentFacultyPage > 4) {
                              pages.push(
                                <PaginationItem key="ellipsis1">
                                  <span className="flex h-9 w-9 items-center justify-center text-sm text-muted-foreground">
                                    ...
                                  </span>
                                </PaginationItem>
                              )
                            }
                            
                            // Show pages around current page (current-1, current, current+1)
                            for (let page = Math.max(3, currentFacultyPage - 1); 
                                 page <= Math.min(totalPages - 2, currentFacultyPage + 1); 
                                 page++) {
                              pages.push(
                                <PaginationItem key={page}>
                                  <PaginationLink
                                    isActive={currentFacultyPage === page}
                                    onClick={() => setCurrentFacultyPage(page)}
                                    className="cursor-pointer"
                                  >
                                    {page}
                                  </PaginationLink>
                                </PaginationItem>
                              )
                            }
                            
                            // Add ellipsis if needed
                            if (currentFacultyPage < totalPages - 3) {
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
                                  isActive={currentFacultyPage === totalPages - 1}
                                  onClick={() => setCurrentFacultyPage(totalPages - 1)}
                                  className="cursor-pointer"
                                >
                                  {totalPages - 1}
                                </PaginationLink>
                              </PaginationItem>
                            )
                            
                            // Always show last page
                            pages.push(
                              <PaginationItem key={totalPages}>
                                <PaginationLink
                                  isActive={currentFacultyPage === totalPages}
                                  onClick={() => setCurrentFacultyPage(totalPages)}
                                  className="cursor-pointer"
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
                            onClick={() => setCurrentFacultyPage(prev => Math.min(Math.ceil(departmentFaculty.length / facultyPerPage), prev + 1))}
                            className={currentFacultyPage >= Math.ceil(departmentFaculty.length / facultyPerPage) ? "pointer-events-none opacity-50" : "cursor-pointer"}
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-muted-foreground mb-4">
                  No faculty members found in this department.
                </div>
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
                  <p className="font-medium mb-2">To assign HODs, you need faculty members:</p>
                  <ul className="text-left space-y-1">
                    <li>• Add faculty members through the Faculty Management page</li>
                    <li>• Ensure faculty have the correct role (FACULTY or ADMIN)</li>
                    <li>• Faculty will then appear in the HOD selection dropdown</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Toaster />
    </div>
  )
}
