'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Textarea } from '@/components/ui/textarea'
import { Building2, GraduationCap, BookOpen, Plus, Edit, Trash2, Users } from 'lucide-react'
import api from '@/lib/api'
import toast, { Toaster } from 'react-hot-toast'

interface Department {
  id: number
  name: string
  code: string
  hodUserId?: number
}

interface Branch {
  id: number
  code: string
  name: string
  type: string
  duration: number
  departmentId: number
  departmentName?: string
  description?: string
  isActive: boolean
  totalCourses: number
  totalStudents: number
}



interface Stats {
  totalBranches: number
  totalPrograms: number
  branchesByType: Record<string, number>
  activeBranches: number
}

export default function BranchesCoursesPage() {
  const [departments, setDepartments] = useState<Department[]>([])
  const [branches, setBranches] = useState<Branch[]>([])
  const [stats, setStats] = useState<Stats>({
    totalBranches: 0,
    totalPrograms: 0,
    branchesByType: {},
    activeBranches: 0
  })
  const [loading, setLoading] = useState(true)
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all')
  const [selectedBranchType, setSelectedBranchType] = useState<string>('all')

  // Branch management state
  const [isBranchDialogOpen, setIsBranchDialogOpen] = useState(false)
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null)
  const [branchFormData, setBranchFormData] = useState({
    code: '',
    name: '',
    type: '',
    duration: 4,
    departmentId: '',
    description: '',
    isActive: true
  })
  const [submittingBranch, setSubmittingBranch] = useState(false)

  // Program management state
  const [isProgramDialogOpen, setIsProgramDialogOpen] = useState(false)
  const [editingProgram, setEditingProgram] = useState<{ type: string } | null>(null)
  const [programFormData, setProgramFormData] = useState({
    type: '',
    description: ''
  })
  const [submittingProgram, setSubmittingProgram] = useState(false)



  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      console.log('Fetching data from backend...')
      
      // Use the backend API endpoints for real data
      const [deptResponse, branchesResponse, statsResponse] = await Promise.all([
        api.get('/api/admin/departments'),
        api.get('/api/admin/departments/branches'),
        api.get('/api/admin/departments/stats')
      ])
      
      console.log('Department response:', deptResponse.data)
      console.log('Branches response:', branchesResponse.data)
      console.log('Stats response:', statsResponse.data)
      
      const fetchedDepartments = deptResponse.data || []
      const fetchedBranches = branchesResponse.data || []
      const fetchedStats = statsResponse.data || {}
      
      // Enhance branch data with department names
      const enhancedBranches = fetchedBranches.map((branch: Branch) => ({
        ...branch,
        departmentName: fetchedDepartments.find((d: Department) => d.id === branch.departmentId)?.name || 'Unknown Department'
      }))
      
      setDepartments(fetchedDepartments)
      setBranches(enhancedBranches)
      
      // Calculate stats from backend data
      const branchesByType = enhancedBranches.reduce((acc: Record<string, number>, branch: Branch) => {
        acc[branch.type] = (acc[branch.type] || 0) + 1
        return acc
      }, {} as Record<string, number>)

      // Calculate unique program types (B.Tech, M.Tech, Diploma, etc.)
      const uniqueProgramTypes = new Set(enhancedBranches.map((branch: Branch) => branch.type))
      
      console.log('Debug - enhancedBranches:', enhancedBranches)
      console.log('Debug - uniqueProgramTypes:', Array.from(uniqueProgramTypes))
      console.log('Debug - totalPrograms:', uniqueProgramTypes.size)
      
      setStats({
        totalBranches: enhancedBranches.length,
        totalPrograms: uniqueProgramTypes.size,
        branchesByType,
        activeBranches: enhancedBranches.filter((b: Branch) => b.isActive).length
      })
      
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch data from backend:', error)
      // Fallback to mock data if API fails
      loadMockData()
      setLoading(false)
    }
  }

  const loadMockData = () => {
    // Mock departments
    const mockDepartments: Department[] = [
      { id: 1, code: 'CSE', name: 'Computer Science Engineering' },
      { id: 2, code: 'ECE', name: 'Electronics & Communication Engineering' },
      { id: 3, code: 'MECH', name: 'Mechanical Engineering' },
      { id: 4, code: 'CIVIL', name: 'Civil Engineering' },
      { id: 5, code: 'IT', name: 'Information Technology' }
    ]
    setDepartments(mockDepartments)

    // Mock branches with real department relationships
    const mockBranches: Branch[] = [
      {
        id: 1,
        code: 'BTECH-CSE',
        name: 'Computer Science Engineering',
        type: 'B.Tech',
        duration: 4,
        departmentId: 1,
        departmentName: 'Computer Science Engineering',
        description: 'Bachelor of Technology in Computer Science Engineering',
        isActive: true,
        totalCourses: 24,
        totalStudents: 120
      },
      {
        id: 2,
        code: 'BTECH-ECE',
        name: 'Electronics & Communication Engineering',
        type: 'B.Tech',
        duration: 4,
        departmentId: 2,
        departmentName: 'Electronics & Communication Engineering',
        description: 'Bachelor of Technology in Electronics & Communication Engineering',
        isActive: true,
        totalCourses: 22,
        totalStudents: 95
      },
      {
        id: 3,
        code: 'BTECH-MECH',
        name: 'Mechanical Engineering',
        type: 'B.Tech',
        duration: 4,
        departmentId: 3,
        departmentName: 'Mechanical Engineering',
        description: 'Bachelor of Technology in Mechanical Engineering',
        isActive: true,
        totalCourses: 20,
        totalStudents: 80
      },
      {
        id: 4,
        code: 'BTECH-CIVIL',
        name: 'Civil Engineering',
        type: 'B.Tech',
        duration: 4,
        departmentId: 4,
        departmentName: 'Civil Engineering',
        description: 'Bachelor of Technology in Civil Engineering',
        isActive: true,
        totalCourses: 18,
        totalStudents: 65
      },
      {
        id: 5,
        code: 'BTECH-IT',
        name: 'Information Technology',
        type: 'B.Tech',
        duration: 4,
        departmentId: 5,
        departmentName: 'Information Technology',
        description: 'Bachelor of Technology in Information Technology',
        isActive: true,
        totalCourses: 21,
        totalStudents: 75
      },
      {
        id: 6,
        code: 'DIPLOMA-CSE',
        name: 'Computer Science Engineering',
        type: 'Diploma',
        duration: 3,
        departmentId: 1,
        departmentName: 'Computer Science Engineering',
        description: 'Diploma in Computer Science Engineering',
        isActive: true,
        totalCourses: 18,
        totalStudents: 60
      },
      {
        id: 7,
        code: 'DIPLOMA-ECE',
        name: 'Electronics & Communication Engineering',
        type: 'Diploma',
        duration: 3,
        departmentId: 2,
        departmentName: 'Electronics & Communication Engineering',
        description: 'Diploma in Electronics & Communication Engineering',
        isActive: true,
        totalCourses: 16,
        totalStudents: 45
      },
      {
        id: 8,
        code: 'MTECH-CSE',
        name: 'Computer Science Engineering',
        type: 'M.Tech',
        duration: 2,
        departmentId: 1,
        departmentName: 'Computer Science Engineering',
        description: 'Master of Technology in Computer Science Engineering',
        isActive: true,
        totalCourses: 12,
        totalStudents: 25
      }
    ]
    setBranches(mockBranches)
    
    // Calculate stats
    const branchesByType = mockBranches.reduce((acc, branch) => {
      acc[branch.type] = (acc[branch.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)

      // Calculate unique program types from mock data
      const mockUniqueProgramTypes = new Set(mockBranches.map(branch => branch.type))
      
      setStats({
        totalBranches: mockBranches.length,
        totalPrograms: mockUniqueProgramTypes.size,
        branchesByType,
        activeBranches: mockBranches.filter(b => b.isActive).length
      })
  }

  const filteredBranches = branches.filter(branch => {
    const matchesType = selectedBranchType === 'all' || branch.type === selectedBranchType
    const matchesDepartment = selectedDepartment === 'all' || branch.departmentId.toString() === selectedDepartment
    
    return matchesType && matchesDepartment
  })



  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading branches and courses...</p>
        </div>
      </div>
    )
  }

  // Branch management functions
  const resetBranchForm = () => {
    setBranchFormData({
      code: '',
      name: '',
      type: '',
      duration: 4,
      departmentId: '',
      description: '',
      isActive: true
    })
  }

  const openBranchDialog = (branch?: Branch) => {
    if (branch) {
      setEditingBranch(branch)
      setBranchFormData({
        code: branch.code,
        name: branch.name,
        type: branch.type,
        duration: branch.duration,
        departmentId: branch.departmentId.toString(),
        description: branch.description || '',
        isActive: branch.isActive
      })
    } else {
      setEditingBranch(null)
      resetBranchForm()
    }
    setIsBranchDialogOpen(true)
  }

  const handleBranchSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmittingBranch(true)

    try {
      if (editingBranch) {
        // Update existing branch
        await api.put(`/api/admin/departments/branches/${editingBranch.id}`, {
          ...branchFormData,
          departmentId: parseInt(branchFormData.departmentId),
          duration: parseInt(branchFormData.duration.toString()),
          isActive: editingBranch.isActive // Preserve the active status
        })
      } else {
        // Create new branch
        await api.post('/api/admin/departments/branches', {
          ...branchFormData,
          departmentId: parseInt(branchFormData.departmentId),
          duration: parseInt(branchFormData.duration.toString()),
          isActive: true // New branches are active by default
        })
      }

      // Refresh data
      await fetchData()

      // Show success message
      toast.success(editingBranch ? 'Branch updated successfully!' : 'Branch created successfully!')

      // Close dialog and reset form
      setIsBranchDialogOpen(false)
      setEditingBranch(null)
      resetBranchForm()
          } catch (error) {
        console.error('Failed to save branch:', error)
        toast.error('Failed to save branch. Please try again.')
      } finally {
      setSubmittingBranch(false)
    }
  }

  const handleBranchDelete = async (branchId: number) => {
    try {
      await api.delete(`/api/admin/departments/branches/${branchId}`)
      await fetchData()
      toast.success('Branch deleted successfully!')
    } catch (error) {
      console.error('Failed to delete branch:', error)
      toast.error('Failed to delete branch. Please try again.')
    }
  }

  // Program management functions
  const resetProgramForm = () => {
    setProgramFormData({
      type: '',
      description: ''
    })
  }

  const openProgramDialog = (program?: { type: string }) => {
    if (program) {
      setEditingProgram(program)
      setProgramFormData({
        type: program.type,
        description: ''
      })
    } else {
      setEditingProgram(null)
      resetProgramForm()
    }
    setIsProgramDialogOpen(true)
  }

  const handleProgramSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmittingProgram(true)

    try {
      if (editingProgram) {
        // Update existing program type (this would require backend changes)
        toast('Program type updates require backend changes. Please contact administrator.', { icon: 'ℹ️' })
      } else {
        // Create new program type (this would require backend changes)
        toast('Program type creation requires backend changes. Please contact administrator.', { icon: 'ℹ️' })
      }

      // Close dialog and reset form
      setIsProgramDialogOpen(false)
      setEditingProgram(null)
      resetProgramForm()
          } catch (error) {
        console.error('Failed to save program:', error)
        toast.error('Failed to save program. Please try again.')
      } finally {
      setSubmittingProgram(false)
    }
  }

  const handleProgramDelete = async (programType: string) => {
    try {
      // Check if program has branches
      const programBranches = branches.filter(branch => branch.type === programType)
              if (programBranches.length > 0) {
          toast.error(`Cannot delete program "${programType}" because it has ${programBranches.length} associated branches. Please delete the branches first.`)
          return
        }

        // This would require backend changes to delete program types
        toast('Program type deletion requires backend changes. Please contact administrator.', { icon: 'ℹ️' })
      } catch (error) {
        console.error('Failed to delete program:', error)
        toast.error('Failed to delete program. Please try again.')
      }
  }



  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Branches & Programs Management</h1>
          <p className="text-muted-foreground">
            Manage academic branches and programs across departments
          </p>
        </div>
      </div>
      


      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Branches</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalBranches}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeBranches} active branches
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Programs</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPrograms}</div>
            <p className="text-xs text-muted-foreground">
              Across all branches
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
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
            <CardTitle className="text-sm font-medium">Program Types</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Object.keys(stats.branchesByType).length}</div>
            <p className="text-xs text-muted-foreground">
              B.Tech, Diploma, etc.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="programs" className="space-y-4">
        <TabsList>
          <TabsTrigger value="programs">Programs</TabsTrigger>
          <TabsTrigger value="branches">Branches</TabsTrigger>
        </TabsList>

        {/* Programs Tab */}
        <TabsContent value="programs" className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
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
              
              <Select value={selectedBranchType} onValueChange={setSelectedBranchType}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by Program" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Programs</SelectItem>
                  {Object.keys(stats.branchesByType).map((programType) => (
                    <SelectItem key={programType} value={programType}>
                      {programType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={() => openProgramDialog()}>
              <Plus className="h-4 w-4 mr-2" />
              Add New Program
            </Button>
          </div>


          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(stats.branchesByType)
              .filter(([programType]) => {
                // Filter by program type
                if (selectedBranchType !== 'all' && programType !== selectedBranchType) {
                  return false;
                }
                return true;
              })
              .map(([programType, branchCount]) => {
                let programBranches = branches.filter(branch => branch.type === programType)
                
                // Filter by department
                if (selectedDepartment !== 'all') {
                  programBranches = programBranches.filter(branch => 
                    branch.departmentId.toString() === selectedDepartment
                  )
                }
                
                const activeBranches = programBranches.filter(branch => branch.isActive)
                
                // Skip if no branches after filtering
                if (programBranches.length === 0) {
                  return null;
                }
                
                return (
                <Card key={programType}>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{programType}</CardTitle>
                        <CardDescription className="text-sm">
                          {programBranches.length} branch{programBranches.length !== 1 ? 'es' : ''}
                        </CardDescription>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openProgramDialog({ type: programType })}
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
                              <AlertDialogTitle>Delete Program</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete "{programType}"? This will also delete all associated branches.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleProgramDelete(programType)}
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
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{programType}</Badge>
                      <Badge variant="outline">{activeBranches.length} active</Badge>
                    </div>
                    
                    {/* Department Summary */}
                    <div className="text-xs text-muted-foreground">
                      <span className="font-medium">Departments: </span>
                      {(() => {
                        const deptNames = programBranches
                          .map(b => departments.find(d => d.id === b.departmentId)?.name)
                          .filter(Boolean);
                        return Array.from(new Set(deptNames)).join(', ');
                      })()}
                    </div>
                    
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">Branches under this program:</p>
                      <div className="space-y-1">
                        {programBranches.map((branch) => (
                          <div key={branch.id} className="flex items-center justify-between text-sm p-2 bg-muted rounded">
                            <div className="flex flex-col">
                              <span className="font-medium">{branch.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {departments.find(d => d.id === branch.departmentId)?.name || 'Unknown Department'}
                              </span>
                            </div>
                            <Badge variant={branch.isActive ? "default" : "secondary"}>
                              {branch.isActive ? "Active" : "Inactive"}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building2 className="h-4 w-4" />
                      <span>Total: {programBranches.length} branches</span>
                    </div>
                  </CardContent>
                </Card>
              )
            })
            .filter(Boolean) // Remove null values from filtering
          }
          </div>
        </TabsContent>

        {/* Branches Tab */}
        <TabsContent value="branches" className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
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

              <Select value={selectedBranchType} onValueChange={setSelectedBranchType}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by Program" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Programs</SelectItem>
                  {Object.keys(stats.branchesByType).map((programType) => (
                    <SelectItem key={programType} value={programType}>
                      {programType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={() => openBranchDialog()}>
              <Plus className="h-4 w-4 mr-2" />
              Add Branch
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredBranches.map((branch) => (
              <Card key={branch.id}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{branch.name}</CardTitle>
                      <CardDescription className="text-sm">{branch.code}</CardDescription>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openBranchDialog(branch)}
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
                            <AlertDialogTitle>Delete Branch</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete "{branch.name}"? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleBranchDelete(branch.id)}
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
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{branch.type}</Badge>
                    <Badge variant="outline">{branch.duration} years</Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building2 className="h-4 w-4" />
                    <span>{branch.departmentName}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      <span>{branch.totalCourses} courses</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{branch.totalStudents} students</span>
                    </div>
                  </div>

                  {branch.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {branch.description}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>


      </Tabs>

      {/* Branch Management Dialog */}
      <Dialog open={isBranchDialogOpen} onOpenChange={setIsBranchDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingBranch ? 'Edit Branch' : 'Create New Branch'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleBranchSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="branchCode">Code</Label>
                <Input
                  id="branchCode"
                  value={branchFormData.code}
                  onChange={(e) => setBranchFormData({ ...branchFormData, code: e.target.value })}
                  placeholder="e.g., CSE"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="branchName">Name</Label>
                <Input
                  id="branchName"
                  value={branchFormData.name}
                  onChange={(e) => setBranchFormData({ ...branchFormData, name: e.target.value })}
                  placeholder="e.g., Computer Science"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="branchType">Program</Label>
                <Select
                  value={branchFormData.type}
                  onValueChange={(value) => setBranchFormData({ ...branchFormData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select program" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(stats.branchesByType).map((programType) => (
                      <SelectItem key={programType} value={programType}>
                        {programType}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="branchDuration">Duration (years)</Label>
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
              <Label htmlFor="branchDepartment">Department</Label>
              <Select
                value={branchFormData.departmentId}
                onValueChange={(value) => setBranchFormData({ ...branchFormData, departmentId: value })}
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
              <Label htmlFor="branchDescription">Description</Label>
              <Textarea
                id="branchDescription"
                value={branchFormData.description}
                onChange={(e) => setBranchFormData({ ...branchFormData, description: e.target.value })}
                placeholder="Optional description of the branch"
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
                  setEditingBranch(null)
                  resetBranchForm()
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submittingBranch}>
                {submittingBranch ? 'Saving...' : (editingBranch ? 'Update' : 'Create')}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>



      {/* Program Management Dialog */}
      <Dialog open={isProgramDialogOpen} onOpenChange={setIsProgramDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingProgram ? 'Edit Program Type' : 'Create New Program Type'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleProgramSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="programType">Program Type</Label>
              <Select
                value={programFormData.type}
                onValueChange={(value) => setProgramFormData({ ...programFormData, type: value })}
                disabled={!!editingProgram} // Disable editing of program type
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select program type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(stats.branchesByType).map((programType) => (
                    <SelectItem key={programType} value={programType}>
                      {programType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="programDescription">Description</Label>
              <Textarea
                id="programDescription"
                value={programFormData.description}
                onChange={(e) => setProgramFormData({ ...programFormData, description: e.target.value })}
                placeholder="Optional description of the program type"
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsProgramDialogOpen(false)
                  setEditingProgram(null)
                  resetProgramForm()
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submittingProgram}>
                {submittingProgram ? 'Saving...' : (editingProgram ? 'Update Program Type' : 'Create Program Type')}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      
      <Toaster />
    </div>
  )
}
