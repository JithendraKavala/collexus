"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  ArrowRight, 
  Save, 
  CheckCircle, 
  AlertCircle,
  User,
  Building2,
  GraduationCap,
  Home,
  FileText,
  Trash2,
  RefreshCw,
  Download,
  Upload,
  Eye,
  Edit
} from "lucide-react"
import Link from "next/link"
import api from '@/lib/api'
import toast, { Toaster } from 'react-hot-toast'
import { useRouter } from "next/navigation"
import Cookies from 'js-cookie'
import { useAuth } from "@/lib/hooks/useAuth"

const steps = [
  { id: "identity", title: "Identity", icon: User },
  { id: "employment", title: "Employment", icon: Building2 },
  { id: "academic", title: "Academic", icon: GraduationCap },
  { id: "review", title: "Review", icon: CheckCircle }
]

export default function AddFaculty() {
  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [authChecked, setAuthChecked] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)
  const router = useRouter()
  const { isAuthenticated, role: useAuthRole, isLoading: useAuthLoading } = useAuth()
  
  // Draft management state
  const [drafts, setDrafts] = useState<any[]>([])
  const [loadingDrafts, setLoadingDrafts] = useState(false)
  const [showDrafts, setShowDrafts] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [autoSaving, setAutoSaving] = useState(false)
  const [deletingDraftId, setDeletingDraftId] = useState<number | null>(null)
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    departmentCode: "",
    designation: "",
    highestQualification: "",
    specializations: [] as string[],
    experienceYears: "",
    joiningDate: "",
    researchInterests: [] as string[],
    publicationsCount: "",
    proposeAsHod: false
  })

  // Check authentication on component mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = Cookies.get('collexus_token')
        console.log('🔍 AddFaculty: Token found:', token ? 'Yes' : 'No')
        console.log('🔍 AddFaculty: Token preview:', token ? `${token.substring(0, 20)}...` : 'None')
        
        if (!token) {
          console.log('❌ AddFaculty: No token found, redirecting to login')
          router.push('/auth/login')
          return
        }

        console.log('🔍 AddFaculty: Making API call to /api/me')
        const response = await api.get('/api/me')
        console.log('🔍 AddFaculty: API response status:', response.status)
        console.log('🔍 AddFaculty: API response data:', response.data)
        const user = response.data
        
        console.log('🔍 AddFaculty: User data received:', user)
        console.log('🔍 AddFaculty: User role:', user.role)
        console.log('🔍 AddFaculty: Expected roles: ADMIN, ADMISSIONS_OFFICER')
        console.log('🔍 AddFaculty: Role comparison:', {
          isAdmin: user.role === 'ADMIN',
          isAdmissionsOfficer: user.role === 'ADMISSIONS_OFFICER',
          roleMatches: user.role === 'ADMIN' || user.role === 'ADMISSIONS_OFFICER'
        })
        
        // Check for exact role match and also log the actual role value
        console.log('🔍 AddFaculty: Role type:', typeof user.role)
        console.log('🔍 AddFaculty: Role length:', user.role?.length)
        console.log('🔍 AddFaculty: Role trimmed:', user.role?.trim())
        console.log('🔍 AddFaculty: Role in quotes:', `"${user.role}"`)
        
        if (user.role !== 'ADMIN' && user.role !== 'ADMISSIONS_OFFICER') {
          console.log('❌ AddFaculty: Access denied. User role:', user.role)
          console.log('❌ AddFaculty: Redirecting to /admissions')
          router.push('/admissions')
          return
        }
        
        console.log('✅ AddFaculty: Access granted for role:', user.role)
        setUserRole(user.role)
        setAuthChecked(true)
      } catch (error: any) {
        console.error('❌ AddFaculty: Auth check failed:', error)
        console.log('❌ AddFaculty: Error details:', {
          message: error?.message || 'Unknown error',
          status: error?.response?.status || 'No status',
          data: error?.response?.data || 'No data'
        })
        router.push('/auth/login')
      }
    }

    checkAuth()
  }, [router])

  // Load drafts when auth is checked
  useEffect(() => {
    if (!authChecked) return // Don't load drafts until auth is checked
    loadDraftsFromStorage()
  }, [authChecked])

  // Auto-save draft when form data changes
  useEffect(() => {
    if (!authChecked || !hasUnsavedChanges) return
    
    const autoSaveTimer = setTimeout(() => {
      if (hasUnsavedChanges) {
        handleAutoSave()
      }
    }, 3000) // Auto-save after 3 seconds of inactivity

    return () => clearTimeout(autoSaveTimer)
  }, [hasUnsavedChanges, formData, authChecked])

  // Load drafts
  const loadDraftsFromStorage = () => {
    try {
      setLoadingDrafts(true)
      // Load drafts from localStorage instead of API
      const storedDrafts = localStorage.getItem('collexus_faculty_drafts')
      const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
      setDrafts(drafts)
    } catch (error) {
      console.error('Failed to load drafts:', error)
      setDrafts([])
    } finally {
      setLoadingDrafts(false)
    }
  }

  // Function to reload drafts (used by other functions)
  const reloadDrafts = () => {
    loadDraftsFromStorage()
  }

  // Update existing draft
  const updateDraft = async (draftId: number) => {
    try {
      const loadingToast = toast.loading('Updating draft...')
      
      // Update existing draft in localStorage
      const storedDrafts = localStorage.getItem('collexus_faculty_drafts')
      const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
      const draftIndex = drafts.findIndex((draft: any) => draft.id === draftId)
      
      if (draftIndex !== -1) {
        // Update the existing draft
        drafts[draftIndex] = {
          ...drafts[draftIndex],
          ...formData,
          updatedAt: new Date().toISOString()
        }
        localStorage.setItem('collexus_faculty_drafts', JSON.stringify(drafts))
        
        toast.success('Draft updated successfully!')
        setLastSaved(new Date())
        setHasUnsavedChanges(false)
        
        // Refresh drafts list
        reloadDrafts()
      } else {
        toast.error('Draft not found')
      }
      
      toast.dismiss(loadingToast)
    } catch (error) {
      console.error('Failed to update draft:', error)
      toast.error('Failed to update draft. Please try again.')
    }
  }

  // Check if current form data matches an existing draft
  const getCurrentDraftId = () => {
    try {
      const storedDrafts = localStorage.getItem('collexus_faculty_drafts')
      const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
      
      // Try to find existing draft with available data
      let existingDraft = null
      
      // First try to match by name and department
      if (formData.name && formData.departmentCode) {
        existingDraft = drafts.find((draft: any) =>
          draft.name === formData.name &&
          draft.departmentCode === formData.departmentCode
        )
      }
      
      // If no match, try by name only
      if (!existingDraft && formData.name) {
        existingDraft = drafts.find((draft: any) =>
          draft.name === formData.name
        )
      }
      
      // If still no match, try by email
      if (!existingDraft && formData.email) {
        existingDraft = drafts.find((draft: any) =>
          draft.email === formData.email
        )
      }
      
      return existingDraft ? existingDraft.id : null
    } catch (error) {
      console.error('Error checking for existing draft:', error)
      return null
    }
  }

  const currentDraftId = getCurrentDraftId()

  // Auto-save function
  const handleAutoSave = () => {
    if (!hasUnsavedChanges) return
    
    // Use updateDraft if editing existing draft, otherwise use handleSaveDraft
    if (currentDraftId) {
      updateDraft(currentDraftId)
    } else {
      handleSaveDraft()
    }
  }

  // Manual save draft
  const handleSaveDraft = () => {
    try {
      const draftId = Date.now()
      const draftData = {
        id: draftId,
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isDraft: true
      }
      
      const storedDrafts = localStorage.getItem('collexus_faculty_drafts')
      const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
      drafts.push(draftData)
      localStorage.setItem('collexus_faculty_drafts', JSON.stringify(drafts))
      
      setDrafts(drafts)
      setLastSaved(new Date())
      setHasUnsavedChanges(false)
      toast.success('Draft saved successfully!')
    } catch (error) {
      console.error('Failed to save draft:', error)
      toast.error('Failed to save draft. Please try again.')
    }
  }

  // Load draft into form
  const loadDraft = (draft: any) => {
    setFormData({
      name: draft.name || "",
      email: draft.email || "",
      phone: draft.phone || "",
      dateOfBirth: draft.dateOfBirth || "",
      departmentCode: draft.departmentCode || "",
      designation: draft.designation || "",
      highestQualification: draft.highestQualification || "",
      specializations: draft.specializations || [],
      experienceYears: draft.experienceYears || "",
      joiningDate: draft.joiningDate || "",
      researchInterests: draft.researchInterests || [],
      publicationsCount: draft.publicationsCount || "",
      proposeAsHod: draft.proposeAsHod || false
    })
    setHasUnsavedChanges(false)
    setShowDrafts(false)
    toast.success('Draft loaded successfully!')
  }

  // Delete draft
  const deleteDraft = async (draftId: number) => {
    if (!confirm('Are you sure you want to delete this draft? This action cannot be undone.')) {
      return
    }
    
    try {
      setDeletingDraftId(draftId)
      const storedDrafts = localStorage.getItem('collexus_faculty_drafts')
      const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
      const updatedDrafts = drafts.filter((draft: any) => draft.id !== draftId)
      localStorage.setItem('collexus_faculty_drafts', JSON.stringify(updatedDrafts))
      
      setDrafts(updatedDrafts)
      toast.success('Draft deleted successfully!')
    } catch (error) {
      console.error('Failed to delete draft:', error)
      toast.error('Failed to delete draft. Please try again.')
    } finally {
      setDeletingDraftId(null)
    }
  }

  // Export drafts
  const exportDrafts = () => {
    try {
      const dataStr = JSON.stringify(drafts, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `faculty_drafts_${new Date().toISOString().split('T')[0]}.json`
      link.click()
      URL.revokeObjectURL(url)
      toast.success('Drafts exported successfully!')
    } catch (error) {
      console.error('Failed to export drafts:', error)
      toast.error('Failed to export drafts. Please try again.')
    }
  }

  // Import drafts
  const importDrafts = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedDrafts = JSON.parse(e.target?.result as string)
        const storedDrafts = localStorage.getItem('collexus_faculty_drafts')
        const existingDrafts = storedDrafts ? JSON.parse(storedDrafts) : []
        
        // Merge imported drafts with existing ones, avoiding duplicates
        const mergedDrafts = [...existingDrafts]
        importedDrafts.forEach((importedDraft: any) => {
          const exists = existingDrafts.some((existing: any) => existing.id === importedDraft.id)
          if (!exists) {
            mergedDrafts.push(importedDraft)
          }
        })
        
        localStorage.setItem('collexus_faculty_drafts', JSON.stringify(mergedDrafts))
        setDrafts(mergedDrafts)
        toast.success('Drafts imported successfully!')
      } catch (error) {
        console.error('Failed to import drafts:', error)
        toast.error('Invalid draft file format. Please try again.')
      }
    }
    reader.readAsText(file)
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setHasUnsavedChanges(true)
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    try {
      setLoading(true)
      console.log("Submitting faculty enrollment:", formData)
      
      // Transform form data to match backend DTO
      const enrollmentData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth || null,
        departmentCode: formData.departmentCode,
        designation: formData.designation,
        highestQualification: formData.highestQualification,
        specializations: formData.specializations,
        experienceYears: parseInt(formData.experienceYears) || 0,
        joiningDate: formData.joiningDate || null,
        researchInterests: formData.researchInterests,
        publicationsCount: parseInt(formData.publicationsCount) || 0,
        proposeAsHod: formData.proposeAsHod || false,
        // Optional fields
        orcidId: null,
        googleScholarId: null,
        linkedinUrl: null,
        addressLine1: null,
        addressLine2: null,
        city: null,
        state: null,
        pincode: null,
        photoUrl: null,
        documents: [],
        idempotencyKey: `faculty_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      }
      
      console.log("Transformed enrollment data:", enrollmentData)
      
      // Call the backend API
      const response = await api.post('/api/admissions/enrollments/faculty/commit', enrollmentData)
      
      console.log("Backend response:", response.data)
      
      if (response.data.success) {
        toast.success('Faculty enrolled successfully!')
        
        // Clear form and redirect
        setFormData({
          name: "",
          email: "",
          phone: "",
          dateOfBirth: "",
          departmentCode: "",
          designation: "",
          highestQualification: "",
          specializations: [],
          experienceYears: "",
          joiningDate: "",
          researchInterests: [],
          publicationsCount: "",
          proposeAsHod: false
        })
        setCurrentStep(0)
        setHasUnsavedChanges(false)
        
        // Redirect to faculty records
        router.push('/admissions/records?tab=faculty')
      } else {
        toast.error(response.data.message || 'Enrollment failed. Please try again.')
      }
    } catch (error: any) {
      console.error("Enrollment failed:", error)
      
      // Show specific error message
      if (error.response?.data?.message) {
        toast.error(`Enrollment failed: ${error.response.data.message}`)
      } else if (error.response?.status === 400) {
        toast.error('Invalid data provided. Please check all required fields.')
      } else if (error.response?.status === 401) {
        toast.error('Authentication failed. Please log in again.')
        router.push('/auth/login')
      } else if (error.response?.status === 403) {
        toast.error('Access denied. You do not have permission to enroll faculty.')
      } else if (error.response?.status >= 500) {
        toast.error('Server error. Please try again later.')
      } else {
        toast.error('Enrollment failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Don't render until auth is checked
  if (!authChecked) {
    // Fallback: check if useAuth has valid authentication
    if (useAuthLoading) {
      return (
        <div className="container mx-auto p-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
      )
    }
    
    // If useAuth has authentication, use it
    if (isAuthenticated && useAuthRole) {
      console.log('🔍 AddFaculty: Using useAuth fallback authentication')
      console.log('🔍 AddFaculty: useAuth role:', useAuthRole)
      
      if (useAuthRole === 'ADMIN' || useAuthRole === 'ADMISSIONS_OFFICER') {
        console.log('✅ AddFaculty: Access granted via useAuth for role:', useAuthRole)
        setUserRole(useAuthRole)
        setAuthChecked(true)
      } else {
        console.log('❌ AddFaculty: Access denied via useAuth for role:', useAuthRole)
        router.push('/admissions')
        return null
      }
    } else {
      console.log('❌ AddFaculty: No authentication found via useAuth')
      router.push('/auth/login')
      return null
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Identity
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Enter full name"
                className="border-border bg-background text-foreground"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter email address"
                className="border-border bg-background text-foreground"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="Enter phone number"
                className="border-border bg-background text-foreground"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                className="border-border bg-background text-foreground"
              />
            </div>
          </div>
        )
        
      case 1: // Employment
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="departmentCode">Department *</Label>
              <Select value={formData.departmentCode} onValueChange={(value) => handleInputChange("departmentCode", value)}>
                <SelectTrigger className="border-border bg-background text-foreground">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="CSE" className="text-popover-foreground hover:bg-accent">Computer Science Engineering</SelectItem>
                  <SelectItem value="ECE" className="text-popover-foreground hover:bg-accent">Electronics & Communication</SelectItem>
                  <SelectItem value="EEE" className="text-popover-foreground hover:bg-accent">Electrical & Electronics</SelectItem>
                  <SelectItem value="ME" className="text-popover-foreground hover:bg-accent">Mechanical Engineering</SelectItem>
                  <SelectItem value="CE" className="text-popover-foreground hover:bg-accent">Civil Engineering</SelectItem>
                  <SelectItem value="BSH" className="text-popover-foreground hover:bg-accent">Basic Sciences & Humanities</SelectItem>
                  <SelectItem value="MBA" className="text-popover-foreground hover:bg-accent">Master of Business Administration</SelectItem>
                  <SelectItem value="MCA" className="text-popover-foreground hover:bg-accent">Master of Computer Applications</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="designation">Designation *</Label>
              <Select value={formData.designation} onValueChange={(value) => handleInputChange("designation", value)}>
                <SelectTrigger className="border-border bg-background text-foreground">
                  <SelectValue placeholder="Select designation" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="ASSISTANT_PROFESSOR" className="text-popover-foreground hover:bg-accent">Assistant Professor</SelectItem>
                  <SelectItem value="ASSOCIATE_PROFESSOR" className="text-popover-foreground hover:bg-accent">Associate Professor</SelectItem>
                  <SelectItem value="PROFESSOR" className="text-popover-foreground hover:bg-accent">Professor</SelectItem>
                  <SelectItem value="HOD" className="text-popover-foreground hover:bg-accent">Head of Department</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="experienceYears">Experience Years *</Label>
              <Input
                id="experienceYears"
                type="number"
                value={formData.experienceYears}
                onChange={(e) => handleInputChange("experienceYears", e.target.value)}
                placeholder="Enter experience in years"
                min="0"
                max="50"
                className="border-border bg-background text-foreground"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="joiningDate">Joining Date *</Label>
              <Input
                id="joiningDate"
                type="date"
                value={formData.joiningDate}
                onChange={(e) => handleInputChange("joiningDate", e.target.value)}
                className="border-border bg-background text-foreground"
              />
            </div>
          </div>
        )
        
      case 2: // Academic
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="highestQualification">Highest Qualification *</Label>
                <Select value={formData.highestQualification} onValueChange={(value) => handleInputChange("highestQualification", value)}>
                  <SelectTrigger className="border-border bg-background text-foreground">
                    <SelectValue placeholder="Select qualification" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="B.TECH" className="text-popover-foreground hover:bg-accent">B.Tech</SelectItem>
                    <SelectItem value="M.TECH" className="text-popover-foreground hover:bg-accent">M.Tech</SelectItem>
                    <SelectItem value="PHD" className="text-popover-foreground hover:bg-accent">Ph.D</SelectItem>
                    <SelectItem value="MBA" className="text-popover-foreground hover:bg-accent">MBA</SelectItem>
                    <SelectItem value="MCA" className="text-popover-foreground hover:bg-accent">MCA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="publicationsCount">Publications Count</Label>
                <Input
                  id="publicationsCount"
                  type="number"
                  value={formData.publicationsCount}
                  onChange={(e) => handleInputChange("publicationsCount", e.target.value)}
                  placeholder="Enter number of publications"
                  min="0"
                  className="border-border bg-background text-foreground"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Specializations</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {["Machine Learning", "Data Science", "Web Development", "Cybersecurity", "AI", "Cloud Computing", "IoT", "Blockchain"].map((spec) => (
                  <div key={spec} className="flex items-center space-x-2">
                    <Checkbox
                      id={spec}
                      checked={formData.specializations.includes(spec)}
                      onCheckedChange={(checked: boolean | "indeterminate") => {
                        if (checked === true) {
                          handleInputChange("specializations", [...formData.specializations, spec])
                        } else {
                          handleInputChange("specializations", formData.specializations.filter(s => s !== spec))
                        }
                      }}
                      className="border-border"
                    />
                    <Label htmlFor={spec} className="text-sm text-foreground">{spec}</Label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Research Interests</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {["Computer Vision", "NLP", "Robotics", "Quantum Computing", "Biotechnology", "Renewable Energy", "Smart Cities", "Healthcare"].map((interest) => (
                  <div key={interest} className="flex items-center space-x-2">
                    <Checkbox
                      id={interest}
                      checked={formData.researchInterests.includes(interest)}
                      onCheckedChange={(checked: boolean | "indeterminate") => {
                        if (checked === true) {
                          handleInputChange("researchInterests", [...formData.researchInterests, interest])
                        } else {
                          handleInputChange("researchInterests", formData.researchInterests.filter(i => i !== interest))
                        }
                      }}
                      className="border-border"
                    />
                    <Label htmlFor={interest} className="text-sm text-foreground">{interest}</Label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="proposeAsHod"
                checked={formData.proposeAsHod}
                onCheckedChange={(checked: boolean | "indeterminate") => handleInputChange("proposeAsHod", checked === true)}
                className="border-border"
              />
              <Label htmlFor="proposeAsHod" className="text-foreground">Propose as HOD for this department</Label>
            </div>
            
            {formData.proposeAsHod && (
              <Alert className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20">
                <AlertCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <AlertDescription className="text-blue-800 dark:text-blue-200">
                  This will create an HOD proposal that will be reviewed by administrators.
                </AlertDescription>
              </Alert>
            )}
          </div>
        )
        
      case 3: // Review
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="border-border bg-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-card-foreground">Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="text-card-foreground"><strong>Name:</strong> {formData.name || 'Not provided'}</div>
                  <div className="text-card-foreground"><strong>Email:</strong> {formData.email || 'Not provided'}</div>
                  <div className="text-card-foreground"><strong>Phone:</strong> {formData.phone || 'Not provided'}</div>
                  <div className="text-card-foreground"><strong>DOB:</strong> {formData.dateOfBirth || 'Not provided'}</div>
                </CardContent>
              </Card>
              
              <Card className="border-border bg-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-card-foreground">Employment Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="text-card-foreground"><strong>Department:</strong> {formData.departmentCode || 'Not provided'}</div>
                  <div className="text-card-foreground"><strong>Designation:</strong> {formData.designation || 'Not provided'}</div>
                  <div className="text-card-foreground"><strong>Experience:</strong> {formData.experienceYears ? `${formData.experienceYears} years` : 'Not provided'}</div>
                  <div className="text-card-foreground"><strong>Joining Date:</strong> {formData.joiningDate || 'Not provided'}</div>
                </CardContent>
              </Card>
            </div>
            
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-card-foreground">Academic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="text-card-foreground"><strong>Qualification:</strong> {formData.highestQualification || 'Not provided'}</div>
                <div className="text-card-foreground"><strong>Publications:</strong> {formData.publicationsCount || 'Not provided'}</div>
                <div className="text-card-foreground"><strong>Specializations:</strong> {formData.specializations.length > 0 ? formData.specializations.join(", ") : "None"}</div>
                <div className="text-card-foreground"><strong>Research Interests:</strong> {formData.researchInterests.length > 0 ? formData.researchInterests.join(", ") : "None"}</div>
                <div className="text-card-foreground"><strong>HOD Proposal:</strong> {formData.proposeAsHod ? "Yes" : "No"}</div>
              </CardContent>
            </Card>
            
            <Button onClick={handleSubmit} disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white">
              {loading ? 'Enrolling...' : 'Enroll Faculty'}
            </Button>
          </div>
        )
        
      default:
        return null
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header with Draft Management */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Add New Faculty Member</h1>
          <p className="text-muted-foreground">
            Complete the multi-step process to add a new faculty member
          </p>
        </div>
        
        {/* Draft Management Buttons */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => setShowDrafts(!showDrafts)}
            className="border-border text-foreground hover:bg-accent"
          >
            <FileText className="h-4 w-4 mr-2" />
            {showDrafts ? 'Hide' : 'Show'} Drafts ({drafts.length})
          </Button>
          
          {drafts.length > 0 && (
            <>
              <Button
                variant="outline"
                onClick={exportDrafts}
                className="border-border text-foreground hover:bg-accent"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              
              <div className="relative">
                <input
                  type="file"
                  accept=".json"
                  onChange={importDrafts}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Button
                  variant="outline"
                  className="border-border text-foreground hover:bg-accent"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Import
                </Button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Drafts Panel */}
      {showDrafts && (
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-card-foreground">Saved Drafts</CardTitle>
            <CardDescription className="text-muted-foreground">
              Your saved faculty enrollment drafts
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loadingDrafts ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              </div>
            ) : drafts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No drafts saved yet</p>
                <p className="text-sm">Start filling out the form and save drafts as you go</p>
              </div>
            ) : (
              <div className="space-y-3">
                {drafts.map((draft) => (
                  <div
                    key={draft.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg bg-muted"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-card-foreground truncate">
                          {draft.name || 'Unnamed Faculty'}
                        </h4>
                        <Badge variant="outline" className="text-xs">
                          {draft.departmentCode || 'No Dept'}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {draft.email || 'No email'} • {draft.designation || 'No designation'}
                      </div>
                      <div className="text-xs text-muted-foreground/70 mt-1">
                        Created: {new Date(draft.createdAt).toLocaleDateString()}
                        {draft.updatedAt !== draft.createdAt && (
                          <span> • Updated: {new Date(draft.updatedAt).toLocaleDateString()}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 ml-4">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => loadDraft(draft)}
                        className="border-border text-foreground hover:bg-accent"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Load
                      </Button>
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => loadDraft(draft)}
                        className="border-border text-foreground hover:bg-accent"
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => deleteDraft(draft.id)}
                        disabled={deletingDraftId === draft.id}
                        className="border-destructive text-destructive hover:bg-destructive/10"
                      >
                        {deletingDraftId === draft.id ? (
                          <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4 mr-1" />
                        )}
                        {deletingDraftId === draft.id ? 'Deleting...' : 'Delete'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step Progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center space-x-2">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                index <= currentStep 
                  ? "bg-primary border-primary text-primary-foreground" 
                  : "border-muted-foreground text-muted-foreground"
              }`}>
                {index < currentStep ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <step.icon className="h-4 w-4" />
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 h-0.5 ${
                  index < currentStep ? "bg-primary" : "bg-muted-foreground"
                }`} />
              )}
            </div>
          ))}
        </div>
        
        <div className="flex justify-center">
          <div className="text-sm text-muted-foreground">
            Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">{steps[currentStep].title}</CardTitle>
          <CardDescription className="text-muted-foreground">
            {currentStep === 0 && "Enter faculty's personal information and contact details"}
            {currentStep === 1 && "Provide employment and department information"}
            {currentStep === 2 && "Enter academic qualifications and research interests"}
            {currentStep === 3 && "Review all information and submit enrollment"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation and Draft Status */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="border-border text-foreground hover:bg-accent"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          
          {/* Draft Status */}
          {lastSaved && (
            <div className="text-sm text-muted-foreground">
              Last saved: {lastSaved.toLocaleTimeString()}
            </div>
          )}
          
          {hasUnsavedChanges && (
            <div className="text-sm text-orange-600 flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              Unsaved changes
            </div>
          )}
        </div>
        
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            onClick={currentDraftId ? () => updateDraft(currentDraftId) : handleSaveDraft}
            className="border-border text-foreground hover:bg-accent"
          >
            <Save className="mr-2 h-4 w-4" />
            {currentDraftId ? 'Update Draft' : 'Save Draft'}
          </Button>
          
          {currentStep < steps.length - 1 && (
            <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 text-white">
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Toaster */}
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
