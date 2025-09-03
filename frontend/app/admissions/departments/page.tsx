"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { 
  Building2, 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  ArrowLeft,
  UserCheck
} from "lucide-react"
import Link from "next/link"
import api from '@/lib/api'

interface Department {
  id: number
  code: string
  name: string
  hodUserId: number | null
  hodName: string | null
}

export default function Departments() {
  const [departments, setDepartments] = useState<Department[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingDept, setEditingDept] = useState<any>(null)

  // Fetch departments from backend
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        setLoading(true)
        const response = await api.get('/api/admissions/departments')
        setDepartments(response.data)
        setError(null)
      } catch (err) {
        console.error('Failed to fetch departments:', err)
        setError('Failed to load departments')
        // Fallback to sample data if API fails
        setDepartments([
          {
            id: 1,
            code: "CSE",
            name: "Computer Science Engineering",
            hodUserId: null,
            hodName: null
          },
          {
            id: 2,
            code: "ECE",
            name: "Electronics & Communication",
            hodUserId: null,
            hodName: null
          },
          {
            id: 3,
            code: "EEE",
            name: "Electrical & Electronics",
            hodUserId: null,
            hodName: null
          },
          {
            id: 4,
            code: "ME",
            name: "Mechanical Engineering",
            hodUserId: null,
            hodName: null
          },
          {
            id: 5,
            code: "CE",
            name: "Civil Engineering",
            hodUserId: null,
            hodName: null
          }
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchDepartments()
  }, [])

  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddDepartment = () => {
    // TODO: Implement add department
    setShowAddForm(false)
  }

  const handleEditDepartment = (dept: any) => {
    setEditingDept(dept)
  }

  const handleDeleteDepartment = (deptId: number) => {
    if (confirm("Are you sure you want to delete this department?")) {
      setDepartments(prev => prev.filter(dept => dept.id !== deptId))
    }
  }

  const getHodStatus = (dept: any) => {
    if (dept.hodName) {
      return <Badge variant="default">HOD Assigned</Badge>
    } else {
      return <Badge variant="secondary">No HOD</Badge>
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Departments</h1>
        <p className="text-muted-foreground">
          Manage academic departments and their configurations
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Departments</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{departments.length}</div>
            <p className="text-xs text-muted-foreground">
              Active academic units
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">HODs Assigned</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {departments.filter(d => d.hodName).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Departments with HODs
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {departments.length}
            </div>
            <p className="text-xs text-muted-foreground">
              Total departments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {departments.length}
            </div>
            <p className="text-xs text-muted-foreground">
              All departments active
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Departments Grid */}
      {loading ? (
        <div className="text-center py-8">
          <div className="text-lg text-muted-foreground">Loading departments...</div>
        </div>
      ) : error ? (
        <div className="text-center py-8">
          <div className="text-lg text-red-600">{error}</div>
          <div className="text-sm text-muted-foreground mt-2">Showing fallback data</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDepartments.map(dept => (
          <Card key={dept.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-medium">{dept.code}</h3>
                    {getHodStatus(dept)}
                  </div>
                  <p className="text-sm text-muted-foreground">{dept.name}</p>
                </div>
                
                <div className="flex space-x-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditDepartment(dept)}
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteDepartment(dept.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              {dept.hodName ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <UserCheck className="h-4 w-4 text-green-600" />
                    <span className="font-medium">Head of Department</span>
                  </div>
                  <div className="pl-6 space-y-1 text-sm">
                    <p className="font-medium">{dept.hodName}</p>
                    <p className="text-muted-foreground">HOD Assigned</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <UserCheck className="h-4 w-4" />
                  <span>No HOD assigned</span>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4 pt-3 border-t">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">{dept.code}</div>
                  <div className="text-xs text-muted-foreground">Code</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">Active</div>
                  <div className="text-xs text-muted-foreground">Status</div>
                </div>
              </div>
              
              {!dept.hodName && (
                <Button variant="outline" size="sm" className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Assign HOD
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      )}

      {/* Add Department Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Department</CardTitle>
            <CardDescription>
              Create a new academic department
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="deptCode">Department Code</Label>
                <Input
                  id="deptCode"
                  placeholder="e.g., CSE, ECE"
                  maxLength={10}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="deptName">Department Name</Label>
                <Input
                  id="deptName"
                  placeholder="e.g., Computer Science Engineering"
                />
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button onClick={handleAddDepartment}>
                Add Department
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Edit Department Form */}
      {editingDept && (
        <Card>
          <CardHeader>
            <CardTitle>Edit Department</CardTitle>
            <CardDescription>
              Modify department information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editDeptCode">Department Code</Label>
                <Input
                  id="editDeptCode"
                  defaultValue={editingDept.code}
                  maxLength={10}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="editDeptName">Department Name</Label>
                <Input
                  id="editDeptName"
                  defaultValue={editingDept.name}
                />
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button onClick={() => setEditingDept(null)}>
                Save Changes
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setEditingDept(null)}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
