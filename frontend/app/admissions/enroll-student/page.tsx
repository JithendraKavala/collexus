'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'

import { GraduationCap, User, BookOpen, Users, MapPin, FileText, Save, Send, Building2, Home, Phone, Mail, CreditCard, Camera, CheckCircle, Upload, RefreshCw, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import api from '@/lib/api'
import toast, { Toaster } from 'react-hot-toast'
import { useRouter } from "next/navigation"

interface CourseBranch {
  courseCode: string
  courseName: string
  branches: Branch[]
}

interface Branch {
  branchCode: string
  branchName: string
  hasIntermediate: boolean
  maxSemesters: number
}

interface Address {
  streetAddress: string
  city: string
  state: string
  pinCode: string
  district: string
  country: string
  landmark: string
}

export default function EnrollStudent() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [coursesBranches, setCoursesBranches] = useState<CourseBranch[]>([])
  const [authChecked, setAuthChecked] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)
  const router = useRouter()
  
  // Draft management state
  const [drafts, setDrafts] = useState<any[]>([])
  const [loadingDrafts, setLoadingDrafts] = useState(false)
  const [showDrafts, setShowDrafts] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [autoSaving, setAutoSaving] = useState(false)
  const [deletingDraftId, setDeletingDraftId] = useState<number | null>(null)
  
  const [data, setData] = useState({
    // Name fields
    firstName: '',
    middleName: '',
    lastName: '',
    
    // Academic fields
    course: '',
    branch: '',
    semester: 1,
    batchYear: new Date().getFullYear(),
    
    // Intermediate education
    hasIntermediate: true,
    intermediateBoard: '',
    intermediateHtNo: '',
    intermediateYearOfPass: new Date().getFullYear(),
    intermediateInstitute: '',
    intermediateMaxMarks: 600,
    intermediateObtainedMarks: 0,
    intermediatePercentage: 0,
    intermediateGradePoints: 0,
    
    // Personal fields
    dateOfBirth: '',
    gender: '',
    religion: '',
    nationality: 'Indian',
    casteCategory: '',
    entranceType: '',
    cetRank: '',
    seatType: '',
    lastStudiedInstitute: '',
    dateOfJoining: '',
    
    // Contact fields
    phoneNumber: '',
    personalEmail: '',
    linkedinProfile: '',
    
    // Government IDs
    aadhaarNumber: '',
    abcId: '',
    bankAccountNo: '',
    rationCardNo: '',
    
    // Financial & Hostel
    reimbursement: false,
    hostelNeeded: false,
    hostelName: '',
    hostelBlock: '',
    hostelRoomNo: '',
    
    // Address fields
    correspondenceAddress: {
      streetAddress: '',
      city: '',
      state: '',
      pinCode: '',
      district: '',
      country: 'India',
      landmark: ''
    } as Address,
    permanentAddress: {
      streetAddress: '',
      city: '',
      state: '',
      pinCode: '',
      district: '',
      country: 'India',
      landmark: ''
    } as Address,
    sameAsCorrespondence: false,
    
    // Parent fields
    parentFatherName: '',
    parentFatherOccupation: '',
    parentFatherPhone: '',
    parentFatherEmail: '',
    parentMotherName: '',
    parentMotherOccupation: '',
    parentMotherPhone: '',
    parentMotherEmail: '',
    parentAnnualIncome: 0,
    
    // Guardian fields
    guardianName: '',
    guardianPhone: '',
    guardianAddress: '',
    
    // Education records
    educationRecords: [{
      qualification: 'SSC',
      board: '',
      htNo: '',
      yearOfPass: new Date().getFullYear(),
      institute: '',
      maxMarks: 100,
      obtainedMarks: 0,
      percentage: 0,
      gradePoints: 0,
      documentUrl: ''
    }],
    
    // Documents
    photoUrl: '',
    
    // Draft status
    isDraft: true
  })

  // Check authentication once when component mounts
  useEffect(() => {
    console.log('🔍 EnrollStudent: Auth check useEffect triggered')
    
    const checkAuthDirectly = async () => {
      try {
        console.log('🔍 EnrollStudent: Starting auth check...')
        // Simple token check
        const { getToken } = await import('@/lib/auth')
        const token = getToken()
        
        if (!token) {
          console.log('❌ EnrollStudent: No token found, redirecting to login')
          router.push('/auth/login')
          return
        }

        console.log('🔍 EnrollStudent: Token found, checking user info...')
        // Try to get user info
        const response = await api.get('/api/me')
        const user = response.data
        console.log('✅ EnrollStudent: User authenticated:', user)
        
        // Check if user has required role
        if (user.role === 'ADMIN' || user.role === 'ADMISSIONS_OFFICER') {
          console.log('✅ EnrollStudent: User has required role:', user.role)
          setAuthChecked(true)
          setUserRole(user.role)
          console.log('✅ EnrollStudent: Auth state updated successfully')
        } else {
          console.log('❌ EnrollStudent: User does not have required role:', user.role)
          console.log('❌ EnrollStudent: Redirecting to login due to insufficient permissions')
          router.push('/auth/login')
        }
        
      } catch (error) {
        console.error('❌ EnrollStudent: Auth check failed:', error)
        console.log('❌ EnrollStudent: Redirecting to login due to auth failure')
        router.push('/auth/login')
      }
    }

    // Add a small delay to ensure token is properly set
    const timer = setTimeout(checkAuthDirectly, 100)
    
    return () => clearTimeout(timer)
  }, []) // Empty dependency array - only run once

  // Fetch course and branch data
  useEffect(() => {
    if (!authChecked) return // Don't fetch until auth is checked
    
    const fetchCoursesBranches = async () => {
      try {
        setLoading(true)
        const response = await api.get('/api/admissions/courses-branches')
        setCoursesBranches(response.data)
      } catch (error) {
        console.error('Failed to fetch courses and branches:', error)
        // Fallback data
        setCoursesBranches([
          {
            courseCode: 'BTECH',
            courseName: 'B.Tech',
            branches: [
              { branchCode: 'CSE', branchName: 'Computer Science Engineering', hasIntermediate: true, maxSemesters: 8 },
              { branchCode: 'CST', branchName: 'Computer Science & Technology', hasIntermediate: true, maxSemesters: 8 },
              { branchCode: 'AID', branchName: 'Artificial Intelligence & Data Science', hasIntermediate: true, maxSemesters: 8 },
              { branchCode: 'AIML', branchName: 'Artificial Intelligence & Machine Learning', hasIntermediate: true, maxSemesters: 8 },
              { branchCode: 'CAI', branchName: 'Computer Science & Artificial Intelligence', hasIntermediate: true, maxSemesters: 8 },
              { branchCode: 'ECE', branchName: 'Electronics & Communication Engineering', hasIntermediate: true, maxSemesters: 8 },
              { branchCode: 'EEE', branchName: 'Electrical & Electronics Engineering', hasIntermediate: true, maxSemesters: 8 },
              { branchCode: 'MECH', branchName: 'Mechanical Engineering', hasIntermediate: true, maxSemesters: 8 },
              { branchCode: 'CIVL', branchName: 'Civil Engineering', hasIntermediate: true, maxSemesters: 8 }
            ]
          },
          {
            courseCode: 'MTECH',
            courseName: 'M.Tech',
            branches: [
              { branchCode: 'CSE', branchName: 'Computer Science Engineering', hasIntermediate: true, maxSemesters: 4 },
              { branchCode: 'ECE', branchName: 'Electronics & Communication Engineering', hasIntermediate: true, maxSemesters: 4 },
              { branchCode: 'EEE', branchName: 'Electrical & Electronics Engineering', hasIntermediate: true, maxSemesters: 4 },
              { branchCode: 'MECH', branchName: 'Mechanical Engineering', hasIntermediate: true, maxSemesters: 4 },
              { branchCode: 'CIVL', branchName: 'Civil Engineering', hasIntermediate: true, maxSemesters: 4 }
            ]
          },
          {
            courseCode: 'PHARMACY',
            courseName: 'Pharmacy',
            branches: [
              { branchCode: 'B.PHARM', branchName: 'Bachelor of Pharmacy', hasIntermediate: true, maxSemesters: 8 }
            ]
          },
          {
            courseCode: 'DIPLOMA',
            courseName: 'Diploma',
            branches: [
              { branchCode: 'CSE', branchName: 'Computer Science Engineering', hasIntermediate: false, maxSemesters: 6 },
              { branchCode: 'ECE', branchName: 'Electronics & Communication Engineering', hasIntermediate: false, maxSemesters: 6 },
              { branchCode: 'EEE', branchName: 'Electrical & Electronics Engineering', hasIntermediate: false, maxSemesters: 6 },
              { branchCode: 'MECH', branchName: 'Mechanical Engineering', hasIntermediate: false, maxSemesters: 6 }
            ]
          }
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchCoursesBranches()
  }, [authChecked]) // Only run when auth is checked

  // Load drafts
  const loadDraftsFromStorage = () => {
    try {
      setLoadingDrafts(true)
      // Load drafts from localStorage instead of API
      const storedDrafts = localStorage.getItem('collexus_student_drafts')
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

  useEffect(() => {
    if (!authChecked) return // Don't load drafts until auth is checked
    loadDraftsFromStorage()
  }, [authChecked]) // Only run when auth is checked

  // Warn about unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault()
        e.returnValue = 'You have unsaved changes. Are you sure you want to leave?'
        return 'You have unsaved changes. Are you sure you want to leave?'
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [hasUnsavedChanges])

  const updateDraft = async (draftId: number) => {
    try {
      const loadingToast = toast.loading('Updating draft...')
      
      // Update existing draft in localStorage
      const storedDrafts = localStorage.getItem('collexus_student_drafts')
      const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
      const draftIndex = drafts.findIndex((draft: any) => draft.id === draftId)
      
      if (draftIndex !== -1) {
        // Update the existing draft
        drafts[draftIndex] = {
          ...drafts[draftIndex],
          ...data,
          updatedAt: new Date().toISOString()
        }
        localStorage.setItem('collexus_student_drafts', JSON.stringify(drafts))
        
        toast.dismiss(loadingToast)
        toast.success('Draft updated successfully!')
        
        // Update last saved timestamp
        setLastSaved(new Date())
        
        // Clear unsaved changes flag
        setHasUnsavedChanges(false)
        
        // Refresh drafts list
        reloadDrafts()
      } else {
        toast.dismiss(loadingToast)
        toast.error('Draft not found')
      }
    } catch (error) {
      console.error('Failed to update draft:', error)
      toast.error('Failed to update draft. Please try again.')
    }
  }

  // Check if current form data matches an existing draft
  const getCurrentDraftId = () => {
    // Allow matching with partial data
    const storedDrafts = localStorage.getItem('collexus_student_drafts')
    const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
    
    // Try to find existing draft with available data
    let existingDraft = null
    
    // First try: full match (name + course + branch)
    if (data.firstName && data.lastName && data.course && data.branch) {
      existingDraft = drafts.find((draft: any) => 
        draft.firstName === data.firstName && 
        draft.lastName === data.lastName && 
        draft.course === data.course && 
        draft.branch === data.branch
      )
    }
    
    // Second try: name match only
    if (!existingDraft && data.firstName && data.lastName) {
      existingDraft = drafts.find((draft: any) => 
        draft.firstName === data.firstName && 
        draft.lastName === data.lastName
      )
    }
    
    // Third try: email match only
    if (!existingDraft && data.personalEmail) {
      existingDraft = drafts.find((draft: any) => 
        draft.personalEmail === data.personalEmail
      )
    }
    
    return existingDraft ? existingDraft.id : null
  }

  const currentDraftId = getCurrentDraftId()

  // Helper function to check if there's any meaningful data
  const hasAnyMeaningfulData = () => {
    return Object.values(data).some(value => {
      if (typeof value === 'string') return value.trim() !== ''
      if (typeof value === 'number') return value !== 0
      if (typeof value === 'boolean') return true
      if (Array.isArray(value)) return value.length > 0
      if (value && typeof value === 'object') {
        return Object.values(value).some(v => {
          if (typeof v === 'string') return v.trim() !== ''
          if (typeof v === 'number') return v !== 0
          return v !== null && v !== undefined
        })
      }
      return value !== null && value !== undefined
    })
  }

  // Auto-save every 2 minutes
  useEffect(() => {
    if (!hasUnsavedChanges) return
    
    const interval = setInterval(() => {
      if (hasUnsavedChanges && hasAnyMeaningfulData()) {
        setAutoSaving(true)
        
        // Use updateDraft if editing existing draft, otherwise use handleSaveDraft
        if (currentDraftId) {
          updateDraft(currentDraftId)
        } else {
          handleSaveDraft()
        }
        
        setTimeout(() => setAutoSaving(false), 1000)
      }
    }, 120000) // 2 minutes
    
    return () => clearInterval(interval)
  }, [hasUnsavedChanges, data, currentDraftId])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 's') {
          e.preventDefault()
          if (currentDraftId) {
            updateDraft(currentDraftId)
          } else {
            handleSaveDraft()
          }
        } else if (e.key === 'l') {
          e.preventDefault()
          setShowDrafts(!showDrafts)
        }
      }
    }
    
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [currentDraftId, showDrafts])



  const loadDraft = async (draftId: number) => {
    try {
      // Load draft from localStorage instead of API
      const storedDrafts = localStorage.getItem('collexus_student_drafts')
      const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
      const draftData = drafts.find((draft: any) => draft.id === draftId)
      
      if (draftData) {
        // Map the draft data to the form state
        setData({
          // Name fields
          firstName: draftData.firstName || '',
          middleName: draftData.middleName || '',
          lastName: draftData.lastName || '',
          
          // Academic fields
          course: draftData.course || '',
          branch: draftData.branch || '',
          semester: draftData.semester || 1,
          batchYear: draftData.batchYear || new Date().getFullYear(),
          
          // Intermediate education
          hasIntermediate: draftData.hasIntermediate ?? true,
          intermediateBoard: draftData.intermediateBoard || '',
          intermediateHtNo: draftData.intermediateHtNo || '',
          intermediateYearOfPass: draftData.intermediateYearOfPass || new Date().getFullYear(),
          intermediateInstitute: draftData.intermediateInstitute || '',
          intermediateMaxMarks: draftData.intermediateMaxMarks || 600,
          intermediateObtainedMarks: draftData.intermediateObtainedMarks || 0,
          intermediatePercentage: draftData.intermediatePercentage || 0,
          intermediateGradePoints: draftData.intermediateGradePoints || 0,
          
          // Personal fields
          dateOfBirth: draftData.dateOfBirth || '',
          gender: draftData.gender || '',
          religion: draftData.religion || '',
          nationality: draftData.nationality || 'Indian',
          casteCategory: draftData.casteCategory || '',
          entranceType: draftData.entranceType || '',
          cetRank: draftData.cetRank || '',
          seatType: draftData.seatType || '',
          lastStudiedInstitute: draftData.lastStudiedInstitute || '',
          dateOfJoining: draftData.dateOfJoining || '',
          
          // Contact fields
          phoneNumber: draftData.phoneNumber || '',
          personalEmail: draftData.personalEmail || '',
          linkedinProfile: draftData.linkedinProfile || '',
          
          // Government IDs
          aadhaarNumber: draftData.aadhaarNumber || '',
          abcId: draftData.abcId || '',
          bankAccountNo: draftData.bankAccountNo || '',
          rationCardNo: draftData.rationCardNo || '',
          
          // Financial & Hostel
          reimbursement: draftData.reimbursement || false,
          hostelNeeded: draftData.hostelNeeded || false,
          hostelName: draftData.hostelName || '',
          hostelBlock: draftData.hostelBlock || '',
          hostelRoomNo: draftData.hostelRoomNo || '',
          
          // Address fields
          correspondenceAddress: {
            streetAddress: draftData.correspondenceAddress?.streetAddress || '',
            city: draftData.correspondenceAddress?.city || '',
            state: draftData.correspondenceAddress?.state || '',
            pinCode: draftData.correspondenceAddress?.pinCode || '',
            district: draftData.correspondenceAddress?.district || '',
            country: draftData.correspondenceAddress?.country || 'India',
            landmark: draftData.correspondenceAddress?.landmark || ''
          } as Address,
          permanentAddress: {
            streetAddress: draftData.permanentAddress?.streetAddress || '',
            city: draftData.permanentAddress?.city || '',
            state: draftData.permanentAddress?.state || '',
            pinCode: draftData.permanentAddress?.pinCode || '',
            district: draftData.permanentAddress?.district || '',
            country: draftData.permanentAddress?.country || 'India',
            landmark: draftData.permanentAddress?.landmark || ''
          } as Address,
          sameAsCorrespondence: draftData.sameAsCorrespondence || false,
          
          // Parent fields
          parentFatherName: draftData.parentFatherName || '',
          parentFatherOccupation: draftData.parentFatherOccupation || '',
          parentFatherPhone: draftData.parentFatherPhone || '',
          parentFatherEmail: draftData.parentFatherEmail || '',
          parentMotherName: draftData.parentMotherName || '',
          parentMotherOccupation: draftData.parentMotherOccupation || '',
          parentMotherPhone: draftData.parentMotherPhone || '',
          parentMotherEmail: draftData.parentMotherEmail || '',
          parentAnnualIncome: draftData.parentAnnualIncome || 0,
          
          // Guardian fields
          guardianName: draftData.guardianName || '',
          guardianPhone: draftData.guardianPhone || '',
          guardianAddress: draftData.guardianAddress || '',
          
          // Education records
          educationRecords: draftData.educationRecords?.length > 0 ? draftData.educationRecords.map((record: any) => ({
            qualification: record.qualification || 'SSC',
            board: record.board || '',
            htNo: record.htNo || '',
            yearOfPass: record.yearOfPass || new Date().getFullYear(),
            institute: record.institute || '',
            maxMarks: record.maxMarks || 100,
            obtainedMarks: record.obtainedMarks || 0,
            percentage: record.percentage || 0,
            gradePoints: record.gradePoints || 0,
            documentUrl: record.documentUrl || ''
          })) : [{
            qualification: 'SSC',
            board: '',
            htNo: '',
            yearOfPass: new Date().getFullYear(),
            institute: '',
            maxMarks: 100,
            obtainedMarks: 0,
            percentage: 0,
            gradePoints: 0,
            documentUrl: ''
          }],
          
          // Documents
          photoUrl: draftData.photoUrl || '',
          
          // Draft status
          isDraft: true
        })
        
        toast.success('Draft loaded successfully!')
        setShowDrafts(false)
        
        // Set current step based on what's filled
        if (draftData.firstName && draftData.lastName && draftData.course && draftData.branch) {
          if (draftData.phoneNumber && draftData.personalEmail && draftData.aadhaarNumber) {
            if (draftData.educationRecords?.[0]?.board && draftData.educationRecords?.[0]?.institute) {
              if (draftData.parentFatherName && draftData.parentMotherName) {
                setCurrentStep(5) // Review step
              } else {
                setCurrentStep(4) // Parents step
              }
            } else {
              setCurrentStep(3) // Education step
            }
          } else {
            setCurrentStep(2) // Contact step
          }
        } else {
          setCurrentStep(1) // Personal step
        }
      }
    } catch (error) {
      console.error('Failed to load draft:', error)
      toast.error('Failed to load draft. Please try again.')
    }
  }

  const deleteDraft = async (draftId: number) => {
    if (!confirm('Are you sure you want to delete this draft? This action cannot be undone.')) {
      return
    }
    
    try {
      // Delete draft from localStorage
      const storedDrafts = localStorage.getItem('collexus_student_drafts')
      const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
      const updatedDrafts = drafts.filter((draft: any) => draft.id !== draftId)
      localStorage.setItem('collexus_student_drafts', JSON.stringify(updatedDrafts))
      
      toast.success('Draft deleted successfully!')
              reloadDrafts() // Reload drafts
    } catch (error) {
      console.error('Failed to delete draft:', error)
      toast.error('Failed to delete draft. Please try again.')
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setData(prev => ({ ...prev, [field]: value }))
    setHasUnsavedChanges(true)
  }

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5))
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1))

  const handleSaveDraft = async () => {
    try {
      // Allow saving draft even with minimal data - just check if there's any meaningful content
      if (!hasAnyMeaningfulData()) {
        toast.error('Please fill in at least some information before saving draft')
        return
      }

      const loadingToast = toast.loading('Saving draft...')
      
      // Check if we're updating an existing draft or creating a new one
      const storedDrafts = localStorage.getItem('collexus_student_drafts')
      const drafts = storedDrafts ? JSON.parse(storedDrafts) : []
      
      // Look for existing draft with same key fields (if available)
      let existingDraftIndex = -1
      if (data.firstName && data.lastName && data.course && data.branch) {
        existingDraftIndex = drafts.findIndex((draft: any) => 
          draft.firstName === data.firstName && 
          draft.lastName === data.lastName && 
          draft.course === data.course && 
          draft.branch === data.branch
        )
      } else if (data.firstName && data.lastName) {
        // If only name is available, try to match by name
        existingDraftIndex = drafts.findIndex((draft: any) => 
          draft.firstName === data.firstName && 
          draft.lastName === data.lastName
        )
      } else if (data.personalEmail) {
        // If only email is available, try to match by email
        existingDraftIndex = drafts.findIndex((draft: any) => 
          draft.personalEmail === data.personalEmail
        )
      }
      
      if (existingDraftIndex !== -1) {
        // Update existing draft
        drafts[existingDraftIndex] = {
          ...drafts[existingDraftIndex],
          ...data,
          updatedAt: new Date().toISOString()
        }
        localStorage.setItem('collexus_student_drafts', JSON.stringify(drafts))
        toast.dismiss(loadingToast)
        toast.success('Draft updated successfully!')
      } else {
        // Create new draft
        const draft = {
          id: Date.now(), // Use timestamp as ID
          ...data,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
        drafts.push(draft)
        localStorage.setItem('collexus_student_drafts', JSON.stringify(drafts))
        toast.dismiss(loadingToast)
        toast.success('Student data saved as draft successfully!')
      }
      
      // Update last saved timestamp
      setLastSaved(new Date())
      
      // Clear unsaved changes flag
      setHasUnsavedChanges(false)
      
      // Refresh drafts list
      reloadDrafts()
      
      // Don't reset form - let user continue working
      // setCurrentStep(1)
      // setData({...}) - removed this
    } catch (error: any) {
      console.error('Failed to save draft:', error)
      toast.error('Failed to save draft. Please try again.')
    }
  }

  const handleSubmit = async () => {
    try {
      // Comprehensive validation
      const validationErrors = []
      
      if (!data.firstName || !data.lastName) {
        validationErrors.push('Student name is required')
      }
      if (!data.course || !data.branch) {
        validationErrors.push('Course and branch selection is required')
      }
      if (!data.dateOfBirth) {
        validationErrors.push('Date of birth is required')
      }
      if (!data.gender) {
        validationErrors.push('Gender is required')
      }
      if (!data.phoneNumber) {
        validationErrors.push('Phone number is required')
      }
      if (!data.personalEmail) {
        validationErrors.push('Personal email is required')
      }
      if (!data.aadhaarNumber) {
        validationErrors.push('Aadhaar number is required')
      }
      if (!data.correspondenceAddress.streetAddress || !data.correspondenceAddress.city || !data.correspondenceAddress.state || !data.correspondenceAddress.pinCode) {
        validationErrors.push('Correspondence address is incomplete')
      }
      if (!data.parentFatherName || !data.parentFatherPhone) {
        validationErrors.push('Father\'s name and phone are required')
      }
      if (!data.parentMotherName || !data.parentMotherPhone) {
        validationErrors.push('Mother\'s name and phone are required')
      }
      if (!data.educationRecords[0].board || !data.educationRecords[0].htNo || !data.educationRecords[0].institute) {
        validationErrors.push('SSC education details are incomplete')
      }
      
      // Check intermediate education if required
      if (data.course && data.branch && coursesBranches.find(c => c.courseCode === data.course)?.branches.find(b => b.branchCode === data.branch)?.hasIntermediate) {
        if (!data.intermediateBoard || !data.intermediateHtNo || !data.intermediateInstitute) {
          validationErrors.push('Intermediate education details are incomplete')
        }
      }
      
      if (validationErrors.length > 0) {
        toast.error(`Please fix the following errors:\n${validationErrors.join('\n')}`)
        return
      }

      const loadingToast = toast.loading('Submitting enrollment...')
      
      // Map the data to match the backend DTO structure
      const enrollmentData = {
        // Basic Academic Information
        firstName: data.firstName,
        middleName: data.middleName,
        lastName: data.lastName,
        course: data.course,
        branch: data.branch,
        semester: data.semester,
        batchYear: data.batchYear,
        
        // Intermediate Education
        hasIntermediate: data.hasIntermediate,
        intermediateBoard: data.intermediateBoard,
        intermediateHtNo: data.intermediateHtNo,
        intermediateYearOfPass: data.intermediateYearOfPass,
        intermediateInstitute: data.intermediateInstitute,
        intermediateMaxMarks: data.intermediateMaxMarks,
        intermediateObtainedMarks: data.intermediateObtainedMarks,
        intermediatePercentage: data.intermediatePercentage,
        intermediateGradePoints: data.intermediateGradePoints,
        
        // Personal Information
        dateOfBirth: data.dateOfBirth,
        gender: data.gender,
        religion: data.religion,
        nationality: data.nationality,
        casteCategory: data.casteCategory,
        entranceType: data.entranceType,
        cetRank: data.cetRank,
        seatType: data.seatType,
        lastStudiedInstitute: data.lastStudiedInstitute,
        dateOfJoining: data.dateOfJoining,
        
        // Contact Information
        phoneNumber: data.phoneNumber,
        personalEmail: data.personalEmail,
        linkedinProfile: data.linkedinProfile,
        
        // Government IDs
        aadhaarNumber: data.aadhaarNumber,
        abcId: data.abcId,
        bankAccountNo: data.bankAccountNo,
        rationCardNo: data.rationCardNo,
        
        // Financial & Hostel
        reimbursement: data.reimbursement,
        hostelNeeded: data.hostelNeeded,
        hostelName: data.hostelName,
        hostelRoomNo: data.hostelRoomNo,
        
        // Address Information - Convert to AddressRequest format
        correspondenceAddress: {
          streetAddress: data.correspondenceAddress.streetAddress,
          city: data.correspondenceAddress.city,
          state: data.correspondenceAddress.state,
          pinCode: data.correspondenceAddress.pinCode,
          district: data.correspondenceAddress.district,
          country: data.correspondenceAddress.country,
          landmark: data.correspondenceAddress.landmark
        },
        permanentAddress: data.sameAsCorrespondence ? {
          streetAddress: data.correspondenceAddress.streetAddress,
          city: data.correspondenceAddress.city,
          state: data.correspondenceAddress.state,
          pinCode: data.correspondenceAddress.pinCode,
          district: data.correspondenceAddress.district,
          country: data.correspondenceAddress.country,
          landmark: data.correspondenceAddress.landmark
        } : {
          streetAddress: data.permanentAddress.streetAddress,
          city: data.permanentAddress.city,
          state: data.permanentAddress.state,
          pinCode: data.permanentAddress.pinCode,
          district: data.permanentAddress.district,
          country: data.permanentAddress.country,
          landmark: data.permanentAddress.landmark
        },
        
        // Parent Information
        parentFatherName: data.parentFatherName,
        parentFatherOccupation: data.parentFatherOccupation,
        parentFatherPhone: data.parentFatherPhone,
        parentFatherEmail: data.parentFatherEmail,
        parentMotherName: data.parentMotherName,
        parentMotherOccupation: data.parentMotherOccupation,
        parentMotherPhone: data.parentMotherPhone,
        parentMotherEmail: data.parentMotherEmail,
        parentAnnualIncome: data.parentAnnualIncome,
        
        // Guardian Information
        guardianName: data.guardianName,
        guardianPhone: data.guardianPhone,
        guardianAddress: data.guardianAddress,
        
        // Education Records
        educationRecords: data.educationRecords.map(record => ({
          qualification: record.qualification,
          board: record.board,
          htNo: record.htNo,
          yearOfPass: record.yearOfPass,
          institute: record.institute,
          maxMarks: record.maxMarks,
          obtainedMarks: record.obtainedMarks,
          percentage: record.percentage,
          gradePoints: record.gradePoints,
          documentUrl: record.documentUrl
        })),
        
        // Documents
        photoUrl: data.photoUrl,
        
        // Validation and Draft
        isDraft: false
      }
      
      const response = await api.post('/api/admissions/enrollments/students/commit', enrollmentData)
      
      toast.dismiss(loadingToast)
      toast.success('Student enrollment submitted successfully!')
      
      // Reset form
      setCurrentStep(1)
      setData({
        // Name fields
        firstName: '',
        middleName: '',
        lastName: '',

        // Academic fields
        course: '',
        branch: '',
        semester: 1,
        batchYear: new Date().getFullYear(),

        // Intermediate education
        hasIntermediate: true,
        intermediateBoard: '',
        intermediateHtNo: '',
        intermediateYearOfPass: new Date().getFullYear(),
        intermediateInstitute: '',
        intermediateMaxMarks: 600,
        intermediateObtainedMarks: 0,
        intermediatePercentage: 0,
        intermediateGradePoints: 0,

        // Personal fields
        dateOfBirth: '',
        gender: '',
        religion: '',
        nationality: 'Indian',
        casteCategory: '',
        entranceType: '',
        cetRank: '',
        seatType: '',
        lastStudiedInstitute: '',
        dateOfJoining: '',

        // Contact fields
        phoneNumber: '',
        personalEmail: '',
        linkedinProfile: '',

        // Government IDs
        aadhaarNumber: '',
        abcId: '',
        bankAccountNo: '',
        rationCardNo: '',

        // Financial & Hostel
        reimbursement: false,
        hostelNeeded: false,
        hostelName: '',
        hostelBlock: '',
        hostelRoomNo: '',

        // Address fields
        correspondenceAddress: {
          streetAddress: '',
          city: '',
          state: '',
          pinCode: '',
          district: '',
          country: 'India',
          landmark: ''
        } as Address,
        permanentAddress: {
          streetAddress: '',
          city: '',
          state: '',
          pinCode: '',
          district: '',
          country: 'India',
          landmark: ''
        } as Address,
        sameAsCorrespondence: false,

        // Parent fields
        parentFatherName: '',
        parentFatherOccupation: '',
        parentFatherPhone: '',
        parentFatherEmail: '',
        parentMotherName: '',
        parentMotherOccupation: '',
        parentMotherPhone: '',
        parentMotherEmail: '',
        parentAnnualIncome: 0,

        // Guardian fields
        guardianName: '',
        guardianPhone: '',
        guardianAddress: '',

        // Education records
        educationRecords: [{
          qualification: 'SSC',
          board: '',
          htNo: '',
          yearOfPass: new Date().getFullYear(),
          institute: '',
          maxMarks: 100,
          obtainedMarks: 0,
          percentage: 0,
          gradePoints: 0,
          documentUrl: ''
        }],

        // Documents
        photoUrl: '',

        // Draft status
        isDraft: true
      })
    } catch (error: any) {
      console.error('Failed to submit enrollment:', error)
      
      let errorMessage = 'Failed to submit enrollment. Please try again.'
      
      if (error.response) {
        // Server responded with error
        const { status, data } = error.response
        if (status === 400) {
          errorMessage = `Validation Error: ${data.message || 'Please check your input data'}`
        } else if (status === 401) {
          errorMessage = 'Authentication failed. Please login again.'
        } else if (status === 403) {
          errorMessage = 'Access denied. You do not have permission to perform this action.'
        } else if (status === 500) {
          errorMessage = 'Server error. Please try again later.'
        } else {
          errorMessage = `Error ${status}: ${data.message || 'Something went wrong'}`
        }
      } else if (error.request) {
        // Network error
        errorMessage = 'Network error. Please check your internet connection.'
      } else {
        // Other error
        errorMessage = error.message || 'An unexpected error occurred'
      }
      
      toast.error(errorMessage)
    }
  }

  const generateSlug = (firstName: string, lastName: string) => {
    return `${firstName}-${lastName}`.toLowerCase().replace(/\s+/g, '-')
  }

  // Don't render anything until authentication is checked
  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying access...</p>
        </div>
      </div>
    )
  }

  // Check if user has required role
  if (userRole && userRole !== 'ADMIN' && userRole !== 'ADMISSIONS_OFFICER') {
    // Redirect unauthorized users to login immediately
    router.push('/auth/login')
    return null
  }

  // Security check: Double-check role before rendering content
  if (!userRole || (userRole !== 'ADMIN' && userRole !== 'ADMISSIONS_OFFICER')) {
    console.error('Security violation: User role check failed', { userRole })
    // Redirect to login for any security issues
    router.push('/auth/login')
    return null
  }

  // Final verification: Ensure we have all required data
  if (!authChecked || !userRole) {
    console.log('🔍 EnrollStudent: Waiting for auth to complete...', { authChecked, userRole })
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Finalizing access verification...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-6 px-4">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 5000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 4000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 6000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      
      {/* Security Note - Only show for unauthorized users */}
      {userRole && userRole !== 'ADMIN' && userRole !== 'ADMISSIONS_OFFICER' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div>
              <p className="font-medium text-red-900">Access Denied</p>
              <p className="text-sm text-red-700">
                You don't have permission to access this page. Your role: <strong>{userRole}</strong>
              </p>
            </div>
          </div>
        </div>
      )}
      
      {/* Header */}
      <div className="mb-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Enroll New Student</h1>
          <p className="text-gray-600">Complete the student enrollment process step by step</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="mb-6">
        {/* Role and Draft Controls */}
        <div className="flex items-center justify-between mb-4">
          {/* Role Indicator */}
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 font-medium">
            <User className="h-3 w-3 mr-1" />
            {userRole === 'ADMIN' ? 'Administrator' : 'Admissions Officer'}
          </Badge>
          
          {/* Draft Controls */}
          <div className="flex items-center space-x-3">
            {/* Draft Status */}
            {lastSaved && (
              <div className="flex items-center space-x-2 text-sm">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  <Save className="h-3 w-3 mr-1" />
                  Draft Mode
                </Badge>
                <span className="text-gray-500">
                  Last saved: {lastSaved.toLocaleTimeString()}
                </span>
                {hasUnsavedChanges && (
                  <Badge variant="secondary" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Unsaved changes
                  </Badge>
                )}
              </div>
            )}
            
            {/* Load Draft Button */}
            <Button
              variant="outline"
              onClick={() => setShowDrafts(!showDrafts)}
              className="relative"
            >
              <FileText className="h-4 w-4 mr-2" />
              Load Draft
              {drafts.length > 0 && (
                <Badge variant="secondary" className="ml-2 h-5 w-5 rounded-full p-0 text-xs">
                  {drafts.length}
                </Badge>
              )}
            </Button>
          </div>
        </div>
        
        {/* Progress Steps */}
        <div className="flex items-center justify-center space-x-4">
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step <= currentStep 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                {step}
              </div>
              {step < 5 && (
                <div className={`w-16 h-1 mx-2 ${
                  step < currentStep ? 'bg-primary' : 'bg-muted'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Drafts Section */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center space-x-2">
              <Save className="h-5 w-5" />
              <span>Saved Drafts</span>
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDrafts(!showDrafts)}
            >
              {showDrafts ? 'Hide Drafts' : 'Show Drafts'}
            </Button>
          </CardTitle>
          <CardDescription>
            Access your previously saved enrollment drafts
          </CardDescription>
        </CardHeader>
        {showDrafts && (
          <CardContent>
            {loadingDrafts ? (
              <div className="flex items-center justify-center py-4">
                <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-2 text-muted-foreground">Loading drafts...</span>
              </div>
            ) : drafts.length === 0 ? (
              <div className="text-center py-4 text-muted-foreground">
                <Save className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No saved drafts found</p>
                <p className="text-sm mb-4">Save your progress as a draft to continue later</p>
                <Button variant="outline" onClick={() => handleSaveDraft()}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Current Form as Draft
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {drafts.map((draft, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">
                        {draft.firstName} {draft.middleName} {draft.lastName}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {draft.course} - {draft.branch} • {draft.personalEmail}
                      </div>
                      {draft.updatedAt && (
                        <div className="text-xs text-muted-foreground mt-1">
                          Last updated: {new Date(draft.updatedAt).toLocaleString()}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => loadDraft(draft.id || index)}
                      >
                        Load Draft
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteDraft(draft.id || index)}
                        className="text-destructive hover:text-destructive"
                        disabled={deletingDraftId === (draft.id || index)}
                      >
                        {deletingDraftId === (draft.id || index) ? (
                          <div className="w-4 h-4 border-2 border-destructive border-t-transparent rounded-full animate-spin" />
                        ) : (
                          'Delete'
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        )}
      </Card>

      {/* Quick Save Draft Button */}
      <div className="mb-6 flex justify-center">
        <Button
          onClick={currentDraftId ? () => updateDraft(currentDraftId) : handleSaveDraft}
          disabled={!hasAnyMeaningfulData() || autoSaving}
          className="px-8 py-3 text-lg"
          variant={currentDraftId ? "outline" : "default"}
        >
          {autoSaving ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              Auto-saving...
            </div>
          ) : (
            <>
              <Save className="h-5 w-5 mr-2" />
              {currentDraftId ? 'Update Draft' : 'Save Draft'}
            </>
          )}
        </Button>
        {!hasAnyMeaningfulData() && (
          <p className="text-sm text-muted-foreground mt-2 text-center">
            Fill in at least one field to save a draft
          </p>
        )}
      </div>

      {/* Form Steps */}
      <div className="space-y-6">
        {/* Draft Status Banner */}
        {currentDraftId && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-blue-900">Editing Existing Draft</p>
                <p className="text-sm text-blue-700">
                  You're editing a draft for {data.firstName} {data.lastName} ({data.course} - {data.branch})
                </p>
              </div>
            </div>
          </div>
        )}
        
        <Tabs value={currentStep.toString()} onValueChange={(value) => setCurrentStep(parseInt(value))} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="1">Personal</TabsTrigger>
            <TabsTrigger value="2">Contact</TabsTrigger>
            <TabsTrigger value="3">Education</TabsTrigger>
            <TabsTrigger value="4">Parents</TabsTrigger>
            <TabsTrigger value="5">Review</TabsTrigger>
          </TabsList>

          {/* Step 1: Personal Details */}
          <TabsContent value="1" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Personal Details</span>
                </CardTitle>
                <CardDescription>
                  Enter the student's personal and academic information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      placeholder="Enter first name"
                      value={data.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="middleName">Middle Name</Label>
                    <Input
                      id="middleName"
                      placeholder="Enter middle name (optional)"
                      value={data.middleName}
                      onChange={(e) => handleInputChange("middleName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      placeholder="Enter last name"
                      value={data.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                    />
                  </div>
                </div>

                {/* Academic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="course">Program *</Label>
                    <Select value={data.course} onValueChange={(value) => handleInputChange("course", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Program" />
                      </SelectTrigger>
                      <SelectContent>
                        {coursesBranches.map(course => (
                          <SelectItem key={course.courseCode} value={course.courseCode}>{course.courseName}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="branch">Branch *</Label>
                    <Select 
                      value={data.branch} 
                      onValueChange={(value) => handleInputChange("branch", value)}
                      disabled={!data.course}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Branch" />
                      </SelectTrigger>
                      <SelectContent>
                        {coursesBranches.find(course => course.courseCode === data.course)?.branches.map(branch => (
                          <SelectItem key={branch.branchCode} value={branch.branchCode}>{branch.branchName}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="semester">Semester *</Label>
                    <Select value={data.semester.toString()} onValueChange={(value) => handleInputChange("semester", parseInt(value))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: coursesBranches.find(course => course.courseCode === data.course)?.branches.find(branch => branch.branchCode === data.branch)?.maxSemesters || 8 }, (_, i) => i + 1).map(sem => (
                          <SelectItem key={sem} value={sem.toString()}>{sem}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="batchYear">Batch Year *</Label>
                    <Input
                      id="batchYear"
                      type="number"
                      value={data.batchYear}
                      onChange={(e) => handleInputChange("batchYear", parseInt(e.target.value))}
                      min="2000"
                      max="2030"
                    />
                  </div>
                </div>

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={data.dateOfBirth}
                      onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select value={data.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Gender" />
                      </SelectTrigger>
                      <SelectContent>
                        {GENDERS.map(gender => (
                          <SelectItem key={gender} value={gender}>{gender}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="religion">Religion</Label>
                    <Select value={data.religion} onValueChange={(value) => handleInputChange("religion", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Religion" />
                      </SelectTrigger>
                      <SelectContent>
                        {RELIGIONS.map(religion => (
                          <SelectItem key={religion} value={religion}>{religion}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nationality">Nationality *</Label>
                    <Input
                      id="nationality"
                      value={data.nationality}
                      onChange={(e) => handleInputChange("nationality", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="casteCategory">Caste Category</Label>
                    <Select value={data.casteCategory} onValueChange={(value) => handleInputChange("casteCategory", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Caste Category" />
                      </SelectTrigger>
                      <SelectContent>
                        {CASTE_CATEGORIES.map(category => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="entranceType">Entrance Type *</Label>
                    <Select value={data.entranceType} onValueChange={(value) => handleInputChange("entranceType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Entrance Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {ENTRANCE_TYPES.map(type => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cetRank">CET Rank</Label>
                    <Input
                      id="cetRank"
                      placeholder="CET rank (if applicable)"
                      value={data.cetRank}
                      onChange={(e) => handleInputChange("cetRank", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="seatType">Seat Type *</Label>
                    <Select value={data.seatType} onValueChange={(value) => handleInputChange("seatType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Seat Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {SEAT_TYPES.map(type => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="lastStudiedInstitute">Last Studied Institute</Label>
                    <Input
                      id="lastStudiedInstitute"
                      placeholder="Institute name"
                      value={data.lastStudiedInstitute}
                      onChange={(e) => handleInputChange("lastStudiedInstitute", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfJoining">Date of Joining *</Label>
                    <Input
                      id="dateOfJoining"
                      type="date"
                      value={data.dateOfJoining}
                      onChange={(e) => handleInputChange("dateOfJoining", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 2: Contact & Address Information */}
          <TabsContent value="2" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Phone className="h-5 w-5" />
                  <span>Contact Information</span>
                </CardTitle>
                <CardDescription>
                  Enter the student's contact details and address information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number *</Label>
                    <Input
                      id="phoneNumber"
                      placeholder="10-digit number"
                      value={data.phoneNumber}
                      onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                      maxLength={10}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="personalEmail">Personal Email *</Label>
                    <Input
                      id="personalEmail"
                      type="email"
                      placeholder="Enter personal email"
                      value={data.personalEmail}
                      onChange={(e) => handleInputChange("personalEmail", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="linkedinProfile">LinkedIn Profile</Label>
                  <Input
                    id="linkedinProfile"
                    type="url"
                    placeholder="LinkedIn profile URL (optional)"
                    value={data.linkedinProfile}
                    onChange={(e) => handleInputChange("linkedinProfile", e.target.value)}
                  />
                </div>

                {/* Government IDs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="aadhaarNumber">Aadhaar Number *</Label>
                    <Input
                      id="aadhaarNumber"
                      placeholder="12-digit number"
                      maxLength={12}
                      value={data.aadhaarNumber}
                      onChange={(e) => handleInputChange("aadhaarNumber", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="abcId">ABC ID</Label>
                    <Input
                      id="abcId"
                      placeholder="ABC ID (if applicable)"
                      value={data.abcId}
                      onChange={(e) => handleInputChange("abcId", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankAccountNo">Bank Account Number</Label>
                    <Input
                      id="bankAccountNo"
                      placeholder="Bank account number"
                      value={data.bankAccountNo}
                      onChange={(e) => handleInputChange("bankAccountNo", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rationCardNo">Ration Card Number</Label>
                    <Input
                      id="rationCardNo"
                      placeholder="Ration card number"
                      value={data.rationCardNo}
                      onChange={(e) => handleInputChange("rationCardNo", e.target.value)}
                    />
                  </div>
                </div>

                {/* Financial & Hostel */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="reimbursement"
                      checked={data.reimbursement}
                      onCheckedChange={(checked) => handleInputChange("reimbursement", checked)}
                    />
                    <Label htmlFor="reimbursement">Reimbursement Required</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hostelNeeded"
                      checked={data.hostelNeeded}
                      onCheckedChange={(checked) => handleInputChange("hostelNeeded", checked)}
                    />
                    <Label htmlFor="hostelNeeded">Hostel Accommodation Needed</Label>
                  </div>
                </div>

                {data.hostelNeeded && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="hostelName">Hostel Name</Label>
                      <Input
                        id="hostelName"
                        placeholder="Hostel name"
                        value={data.hostelName}
                        onChange={(e) => handleInputChange("hostelName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="hostelBlock">Hostel Block</Label>
                      <Input
                        id="hostelBlock"
                        placeholder="Block A, B, C, etc."
                        value={data.hostelBlock}
                        onChange={(e) => handleInputChange("hostelBlock", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="hostelRoomNo">Room Number</Label>
                      <Input
                        id="hostelRoomNo"
                        placeholder="Room number"
                        value={data.hostelRoomNo}
                        onChange={(e) => handleInputChange("hostelRoomNo", e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Address Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Home className="h-5 w-5" />
                  <span>Address Information</span>
                </CardTitle>
                <CardDescription>
                  Enter correspondence and permanent address details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Same as Correspondence Toggle */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sameAsCorrespondence"
                    checked={data.sameAsCorrespondence}
                    onCheckedChange={(checked) => {
                      handleInputChange("sameAsCorrespondence", checked)
                      if (checked) {
                        setData(prev => ({
                          ...prev,
                          permanentAddress: { ...prev.correspondenceAddress }
                        }))
                      }
                    }}
                  />
                  <Label htmlFor="sameAsCorrespondence">Same as Correspondence Address</Label>
                </div>

                {/* Correspondence Address */}
                <div className="space-y-4">
                  <h4 className="font-medium text-lg">Correspondence Address *</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="corrStreetAddress">Street Address *</Label>
                      <Input
                        id="corrStreetAddress"
                        placeholder="House/Flat number, Street name"
                        value={data.correspondenceAddress.streetAddress}
                        onChange={(e) => handleInputChange("correspondenceAddress", {
                          ...data.correspondenceAddress,
                          streetAddress: e.target.value
                        })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="corrCity">City *</Label>
                      <Input
                        id="corrCity"
                        placeholder="City name"
                        value={data.correspondenceAddress.city}
                        onChange={(e) => handleInputChange("correspondenceAddress", {
                          ...data.correspondenceAddress,
                          city: e.target.value
                        })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="corrState">State *</Label>
                      <Select 
                        value={data.correspondenceAddress.state} 
                        onValueChange={(value) => handleInputChange("correspondenceAddress", {
                          ...data.correspondenceAddress,
                          state: value
                        })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select State" />
                        </SelectTrigger>
                        <SelectContent>
                          {STATES.map(state => (
                            <SelectItem key={state} value={state}>{state}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="corrDistrict">District</Label>
                      <Input
                        id="corrDistrict"
                        placeholder="District name"
                        value={data.correspondenceAddress.district}
                        onChange={(e) => handleInputChange("correspondenceAddress", {
                          ...data.correspondenceAddress,
                          district: e.target.value
                        })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="corrPinCode">PIN Code *</Label>
                      <Input
                        id="corrPinCode"
                        placeholder="6-digit PIN code"
                        maxLength={6}
                        value={data.correspondenceAddress.pinCode}
                        onChange={(e) => handleInputChange("correspondenceAddress", {
                          ...data.correspondenceAddress,
                          pinCode: e.target.value
                        })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="corrLandmark">Landmark</Label>
                    <Input
                      id="corrLandmark"
                      placeholder="Near hospital, school, etc."
                      value={data.correspondenceAddress.landmark}
                      onChange={(e) => handleInputChange("correspondenceAddress", {
                        ...data.correspondenceAddress,
                        landmark: e.target.value
                      })}
                    />
                  </div>
                </div>

                {/* Permanent Address */}
                {!data.sameAsCorrespondence && (
                  <div className="space-y-4 border-t pt-4">
                    <h4 className="font-medium text-lg">Permanent Address</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="permStreetAddress">Street Address</Label>
                        <Input
                          id="permStreetAddress"
                          placeholder="House/Flat number, Street name"
                          value={data.permanentAddress.streetAddress}
                          onChange={(e) => handleInputChange("permanentAddress", {
                            ...data.permanentAddress,
                            streetAddress: e.target.value
                          })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="permCity">City</Label>
                        <Input
                          id="permCity"
                          placeholder="City name"
                          value={data.permanentAddress.city}
                          onChange={(e) => handleInputChange("permanentAddress", {
                            ...data.permanentAddress,
                            city: e.target.value
                          })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="permState">State</Label>
                        <Select 
                          value={data.permanentAddress.state} 
                          onValueChange={(value) => handleInputChange("permanentAddress", {
                            ...data.permanentAddress,
                            state: value
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select State" />
                          </SelectTrigger>
                          <SelectContent>
                            {STATES.map(state => (
                              <SelectItem key={state} value={state}>{state}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="permDistrict">District</Label>
                        <Input
                          id="permDistrict"
                          placeholder="District name"
                          value={data.permanentAddress.district}
                          onChange={(e) => handleInputChange("permanentAddress", {
                            ...data.permanentAddress,
                            district: e.target.value
                          })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="permPinCode">PIN Code</Label>
                        <Input
                          id="permPinCode"
                          placeholder="6-digit PIN code"
                          maxLength={6}
                          value={data.permanentAddress.pinCode}
                          onChange={(e) => handleInputChange("permanentAddress", {
                            ...data.permanentAddress,
                            pinCode: e.target.value
                          })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="permLandmark">Landmark</Label>
                      <Input
                        id="permLandmark"
                        placeholder="Near hospital, school, etc."
                        value={data.permanentAddress.landmark}
                        onChange={(e) => handleInputChange("permanentAddress", {
                          ...data.permanentAddress,
                          landmark: e.target.value
                        })}
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 3: Education Details */}
          <TabsContent value="3" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5" />
                  <span>Education Details</span>
                </CardTitle>
                <CardDescription>
                  Enter the student's current academic details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Current Academic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentCourse">Current Course *</Label>
                    <Select value={data.course} onValueChange={(value) => handleInputChange("course", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Current Course" />
                      </SelectTrigger>
                      <SelectContent>
                        {coursesBranches.map(course => (
                          <SelectItem key={course.courseCode} value={course.courseCode}>{course.courseName}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currentBranch">Current Branch *</Label>
                    <Select 
                      value={data.branch} 
                      onValueChange={(value) => handleInputChange("branch", value)}
                      disabled={!data.course}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Current Branch" />
                      </SelectTrigger>
                      <SelectContent>
                        {coursesBranches.find(course => course.courseCode === data.course)?.branches.map(branch => (
                          <SelectItem key={branch.branchCode} value={branch.branchCode}>{branch.branchName}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentSemester">Current Semester *</Label>
                    <Select value={data.semester.toString()} onValueChange={(value) => handleInputChange("semester", parseInt(value))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: coursesBranches.find(course => course.courseCode === data.course)?.branches.find(branch => branch.branchCode === data.branch)?.maxSemesters || 8 }, (_, i) => i + 1).map(sem => (
                          <SelectItem key={sem} value={sem.toString()}>{sem}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currentBatchYear">Current Batch Year *</Label>
                    <Input
                      id="currentBatchYear"
                      type="number"
                      value={data.batchYear}
                      onChange={(e) => handleInputChange("batchYear", parseInt(e.target.value))}
                      min="2000"
                      max="2030"
                    />
                  </div>
                </div>

                {/* Current Education Records */}
                <div className="space-y-4 border-t pt-4">
                  <h4 className="font-medium text-lg flex items-center space-x-2">
                    <BookOpen className="h-4 w-4" />
                    <span>Previous Education Records</span>
                  </h4>
                  
                  {/* SSC (10th Standard) */}
                  <div className="border rounded-lg p-4 space-y-4">
                    <h5 className="font-medium text-base">SSC (10th Standard) *</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="sscBoard">Board *</Label>
                        <Input
                          id="sscBoard"
                          placeholder="Board name (e.g., CBSE, State Board)"
                          value={data.educationRecords[0].board}
                          onChange={(e) => {
                            const newRecords = [...data.educationRecords]
                            newRecords[0].board = e.target.value
                            handleInputChange("educationRecords", newRecords)
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sscHtNo">Hall Ticket Number *</Label>
                        <Input
                          id="sscHtNo"
                          placeholder="Hall ticket number"
                          value={data.educationRecords[0].htNo}
                          onChange={(e) => {
                            const newRecords = [...data.educationRecords]
                            newRecords[0].htNo = e.target.value
                            handleInputChange("educationRecords", newRecords)
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sscYear">Year of Pass *</Label>
                        <Input
                          id="sscYear"
                          type="number"
                          min="1990"
                          max="2030"
                          placeholder="Year"
                          value={data.educationRecords[0].yearOfPass}
                          onChange={(e) => {
                            const newRecords = [...data.educationRecords]
                            newRecords[0].yearOfPass = parseInt(e.target.value) || new Date().getFullYear()
                            handleInputChange("educationRecords", newRecords)
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sscInstitute">Institute *</Label>
                        <Input
                          id="sscInstitute"
                          placeholder="School/Institute name"
                          value={data.educationRecords[0].institute}
                          onChange={(e) => {
                            const newRecords = [...data.educationRecords]
                            newRecords[0].institute = e.target.value
                            handleInputChange("educationRecords", newRecords)
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sscMaxMarks">Maximum Marks *</Label>
                        <Input
                          id="sscMaxMarks"
                          type="number"
                          min="1"
                          placeholder="Maximum marks"
                          value={data.educationRecords[0].maxMarks}
                          onChange={(e) => {
                            const newRecords = [...data.educationRecords]
                            newRecords[0].maxMarks = parseInt(e.target.value) || 100
                            // Recalculate percentage
                            const obtained = newRecords[0].obtainedMarks
                            newRecords[0].percentage = (obtained / newRecords[0].maxMarks) * 100
                            handleInputChange("educationRecords", newRecords)
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sscObtainedMarks">Obtained Marks *</Label>
                        <Input
                          id="sscObtainedMarks"
                          type="number"
                          min="0"
                          placeholder="Obtained marks"
                          value={data.educationRecords[0].obtainedMarks}
                          onChange={(e) => {
                            const newRecords = [...data.educationRecords]
                            newRecords[0].obtainedMarks = parseInt(e.target.value) || 0
                            // Recalculate percentage
                            const maxMarks = newRecords[0].maxMarks
                            newRecords[0].percentage = (newRecords[0].obtainedMarks / maxMarks) * 100
                            handleInputChange("educationRecords", newRecords)
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sscPercentage">Percentage</Label>
                        <Input
                          id="sscPercentage"
                          type="number"
                          min="0"
                          max="100"
                          step="0.01"
                          placeholder="Percentage"
                          value={data.educationRecords[0].percentage}
                          disabled
                          className="bg-muted/50"
                        />
                        <p className="text-xs text-muted-foreground">Calculated automatically</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sscGradePoints">Grade Points</Label>
                        <Input
                          id="sscGradePoints"
                          type="number"
                          min="0"
                          max="10"
                          step="0.1"
                          placeholder="Grade points (0-10)"
                          value={data.educationRecords[0].gradePoints}
                          onChange={(e) => {
                            const newRecords = [...data.educationRecords]
                            newRecords[0].gradePoints = parseFloat(e.target.value) || 0
                            handleInputChange("educationRecords", newRecords)
                          }}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sscMarksheet">SSC Marksheet Upload</Label>
                      <Input
                        id="sscMarksheet"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => {
                          // Handle file upload logic here
                          console.log('File selected:', e.target.files?.[0])
                        }}
                      />
                      <p className="text-xs text-muted-foreground">Upload SSC marksheet (PDF, JPG, PNG)</p>
                    </div>
                  </div>

                  {/* Intermediate Education (12th Standard) */}
                  {data.course && data.branch && coursesBranches.find(course => course.courseCode === data.course)?.branches.find(branch => branch.branchCode === data.branch)?.hasIntermediate && (
                    <div className="border rounded-lg p-4 space-y-4">
                      <h5 className="font-medium text-base">Intermediate (12th Standard) *</h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="intermediateBoard">Board *</Label>
                          <Input
                            id="intermediateBoard"
                            placeholder="Board name (e.g., BIEAP, CBSE)"
                            value={data.intermediateBoard}
                            onChange={(e) => handleInputChange("intermediateBoard", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="intermediateHtNo">Hall Ticket Number *</Label>
                          <Input
                            id="intermediateHtNo"
                            placeholder="Hall ticket number"
                            value={data.intermediateHtNo}
                            onChange={(e) => handleInputChange("intermediateHtNo", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="intermediateYear">Year of Pass *</Label>
                          <Input
                            id="intermediateYear"
                            type="number"
                            min="1990"
                            max="2030"
                            placeholder="Year"
                            value={data.intermediateYearOfPass}
                            onChange={(e) => handleInputChange("intermediateYearOfPass", parseInt(e.target.value) || new Date().getFullYear())}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="intermediateInstitute">Institute *</Label>
                          <Input
                            id="intermediateInstitute"
                            placeholder="College/Institute name"
                            value={data.intermediateInstitute}
                            onChange={(e) => handleInputChange("intermediateInstitute", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="intermediateMaxMarks">Maximum Marks *</Label>
                          <Input
                            id="intermediateMaxMarks"
                            type="number"
                            min="1"
                            placeholder="Maximum marks (usually 600)"
                            value={data.intermediateMaxMarks}
                            onChange={(e) => {
                              const maxMarks = parseInt(e.target.value) || 600
                              handleInputChange("intermediateMaxMarks", maxMarks)
                              // Recalculate percentage
                              const obtained = data.intermediateObtainedMarks
                              const percentage = (obtained / maxMarks) * 100
                              handleInputChange("intermediatePercentage", percentage)
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="intermediateObtainedMarks">Obtained Marks *</Label>
                          <Input
                            id="intermediateObtainedMarks"
                            type="number"
                            min="0"
                            placeholder="Obtained marks"
                            value={data.intermediateObtainedMarks}
                            onChange={(e) => {
                              const obtainedMarks = parseInt(e.target.value) || 0
                              handleInputChange("intermediateObtainedMarks", obtainedMarks)
                              // Recalculate percentage
                              const maxMarks = data.intermediateMaxMarks
                              const percentage = (obtainedMarks / maxMarks) * 100
                              handleInputChange("intermediatePercentage", percentage)
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="intermediatePercentage">Percentage</Label>
                          <Input
                            id="intermediatePercentage"
                            type="number"
                            min="0"
                            max="100"
                            step="0.01"
                            placeholder="Percentage"
                            value={data.intermediatePercentage}
                            disabled
                            className="bg-muted/50"
                          />
                          <p className="text-xs text-muted-foreground">Calculated automatically</p>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="intermediateGradePoints">Grade Points</Label>
                          <Input
                            id="intermediateGradePoints"
                            type="number"
                            min="0"
                            max="10"
                            step="0.1"
                            placeholder="Grade points (0-10)"
                            value={data.intermediateGradePoints || 0}
                            onChange={(e) => handleInputChange("intermediateGradePoints", parseFloat(e.target.value) || 0)}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="intermediateMarksheet">Intermediate Marksheet Upload</Label>
                        <Input
                          id="intermediateMarksheet"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => {
                            // Handle file upload logic here
                            console.log('File selected:', e.target.files?.[0])
                          }}
                        />
                        <p className="text-xs text-muted-foreground">Upload Intermediate marksheet (PDF, JPG, PNG)</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 4: Parent Information */}
          <TabsContent value="4" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Parent Information</span>
                </CardTitle>
                <CardDescription>
                  Enter details about the student's parents
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Father's Information */}
                <div className="space-y-4">
                  <h4 className="font-medium text-lg">Father's Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="parentFatherName">Father's Name *</Label>
                      <Input
                        id="parentFatherName"
                        placeholder="Father's full name"
                        value={data.parentFatherName}
                        onChange={(e) => handleInputChange("parentFatherName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentFatherOccupation">Occupation</Label>
                      <Input
                        id="parentFatherOccupation"
                        placeholder="Father's occupation"
                        value={data.parentFatherOccupation}
                        onChange={(e) => handleInputChange("parentFatherOccupation", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="parentFatherPhone">Phone Number *</Label>
                      <Input
                        id="parentFatherPhone"
                        placeholder="10-digit number"
                        maxLength={10}
                        value={data.parentFatherPhone}
                        onChange={(e) => handleInputChange("parentFatherPhone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentFatherEmail">Email</Label>
                      <Input
                        id="parentFatherEmail"
                        type="email"
                        placeholder="Father's email address"
                        value={data.parentFatherEmail}
                        onChange={(e) => handleInputChange("parentFatherEmail", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Mother's Information */}
                <div className="space-y-4 border-t pt-4">
                  <h4 className="font-medium text-lg">Mother's Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="parentMotherName">Mother's Name *</Label>
                      <Input
                        id="parentMotherName"
                        placeholder="Mother's full name"
                        value={data.parentMotherName}
                        onChange={(e) => handleInputChange("parentMotherName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentMotherOccupation">Occupation</Label>
                      <Input
                        id="parentMotherOccupation"
                        placeholder="Mother's occupation"
                        value={data.parentMotherOccupation}
                        onChange={(e) => handleInputChange("parentMotherOccupation", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="parentMotherPhone">Phone Number *</Label>
                      <Input
                        id="parentMotherPhone"
                        placeholder="10-digit number"
                        maxLength={10}
                        value={data.parentMotherPhone}
                        onChange={(e) => handleInputChange("parentMotherPhone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentMotherEmail">Email</Label>
                      <Input
                        id="parentMotherEmail"
                        type="email"
                        placeholder="Mother's email address"
                        value={data.parentMotherEmail}
                        onChange={(e) => handleInputChange("parentMotherEmail", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Family Income */}
                <div className="space-y-4 border-t pt-4">
                  <h4 className="font-medium text-lg">Family Financial Information</h4>
                  <div className="space-y-2">
                    <Label htmlFor="parentAnnualIncome">Annual Family Income *</Label>
                    <Input
                      id="parentAnnualIncome"
                      type="number"
                      placeholder="Annual income in rupees"
                      min="0"
                      value={data.parentAnnualIncome}
                      onChange={(e) => handleInputChange("parentAnnualIncome", parseFloat(e.target.value) || 0)}
                    />
                    <p className="text-sm text-muted-foreground">
                      This information is required for scholarship and fee structure calculations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 5: Guardian Information */}
          <TabsContent value="5" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Guardian Information</span>
                </CardTitle>
                <CardDescription>
                  Enter details about the student's guardian (if different from parents)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    <strong>Note:</strong> Guardian information is optional. If the student's parents are the primary guardians, 
                    you can leave this section blank or fill it with the same information as parents.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="guardianName">Guardian Name</Label>
                    <Input
                      id="guardianName"
                      placeholder="Guardian's full name"
                      value={data.guardianName}
                      onChange={(e) => handleInputChange("guardianName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guardianPhone">Phone Number</Label>
                    <Input
                      id="guardianPhone"
                      placeholder="10-digit number"
                      maxLength={10}
                      value={data.guardianPhone}
                      onChange={(e) => handleInputChange("guardianPhone", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="guardianAddress">Guardian Address</Label>
                  <Textarea
                    id="guardianAddress"
                    placeholder="Guardian's complete address"
                    rows={3}
                    value={data.guardianAddress}
                    onChange={(e) => handleInputChange("guardianAddress", e.target.value)}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="useParentAsGuardian"
                    checked={!data.guardianName && !data.guardianPhone && !data.guardianAddress}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setData(prev => ({
                          ...prev,
                          guardianName: prev.parentFatherName || prev.parentMotherName,
                          guardianPhone: prev.parentFatherPhone || prev.parentMotherPhone,
                          guardianAddress: prev.correspondenceAddress.streetAddress + ', ' + 
                                          prev.correspondenceAddress.city + ', ' + 
                                          prev.correspondenceAddress.state + ' - ' + 
                                          prev.correspondenceAddress.pinCode
                        }))
                      } else {
                        setData(prev => ({
                          ...prev,
                          guardianName: '',
                          guardianPhone: '',
                          guardianAddress: ''
                        }))
                      }
                    }}
                  />
                  <Label htmlFor="useParentAsGuardian">Use Parent Information as Guardian</Label>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Step 5: Review & Validation */}
          <TabsContent value="5" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Review & Validation</span>
                </CardTitle>
                <CardDescription>
                  Review all information before submitting the enrollment
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Personal & Academic Information */}
                <div className="space-y-4">
                  <h4 className="font-medium text-lg flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>Personal & Academic Information</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div><strong>Full Name:</strong> {data.firstName} {data.middleName} {data.lastName}</div>
                    <div><strong>Program:</strong> {coursesBranches.find(c => c.courseCode === data.course)?.courseName || data.course}</div>
                    <div><strong>Branch:</strong> {coursesBranches.find(c => c.courseCode === data.course)?.branches.find(b => b.branchCode === data.branch)?.branchName || data.branch}</div>
                    <div><strong>Semester:</strong> {data.semester}</div>
                    <div><strong>Batch Year:</strong> {data.batchYear}</div>
                    <div><strong>Date of Birth:</strong> {data.dateOfBirth}</div>
                    <div><strong>Gender:</strong> {data.gender}</div>
                    <div><strong>Religion:</strong> {data.religion || 'Not specified'}</div>
                    <div><strong>Nationality:</strong> {data.nationality}</div>
                    <div><strong>Caste Category:</strong> {data.casteCategory || 'Not specified'}</div>
                    <div><strong>Entrance Type:</strong> {data.entranceType}</div>
                    <div><strong>CET Rank:</strong> {data.cetRank || 'Not applicable'}</div>
                    <div><strong>Seat Type:</strong> {data.seatType}</div>
                    <div><strong>Last Studied Institute:</strong> {data.lastStudiedInstitute || 'Not specified'}</div>
                    <div><strong>Date of Joining:</strong> {data.dateOfJoining}</div>
                  </div>
                </div>

                {/* Intermediate Education */}
                {data.course && data.branch && coursesBranches.find(c => c.courseCode === data.course)?.branches.find(b => b.branchCode === data.branch)?.hasIntermediate && (
                  <div className="space-y-4 border-t pt-4">
                    <h4 className="font-medium text-lg flex items-center space-x-2">
                      <BookOpen className="h-4 w-4" />
                      <span>Intermediate Education (12th Standard)</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div><strong>Board:</strong> {data.intermediateBoard || 'Not specified'}</div>
                      <div><strong>Hall Ticket No:</strong> {data.intermediateHtNo || 'Not specified'}</div>
                      <div><strong>Year of Pass:</strong> {data.intermediateYearOfPass}</div>
                      <div><strong>Institute:</strong> {data.intermediateInstitute || 'Not specified'}</div>
                      <div><strong>Maximum Marks:</strong> {data.intermediateMaxMarks}</div>
                      <div><strong>Obtained Marks:</strong> {data.intermediateObtainedMarks}</div>
                      <div><strong>Percentage:</strong> {data.intermediatePercentage.toFixed(2)}%</div>
                      <div><strong>Grade Points:</strong> {data.intermediateGradePoints || 'Not specified'}</div>
                    </div>
                  </div>
                )}

                {/* Contact Information */}
                <div className="space-y-4 border-t pt-4">
                  <h4 className="font-medium text-lg flex items-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>Contact Information</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div><strong>Phone Number:</strong> {data.phoneNumber}</div>
                    <div><strong>Personal Email:</strong> {data.personalEmail}</div>
                    <div><strong>LinkedIn Profile:</strong> {data.linkedinProfile || 'Not provided'}</div>
                    <div><strong>Aadhaar Number:</strong> {data.aadhaarNumber}</div>
                    <div><strong>ABC ID:</strong> {data.abcId || 'Not provided'}</div>
                    <div><strong>Bank Account:</strong> {data.bankAccountNo || 'Not provided'}</div>
                    <div><strong>Ration Card:</strong> {data.rationCardNo || 'Not provided'}</div>
                    <div><strong>Reimbursement:</strong> {data.reimbursement ? 'Yes' : 'No'}</div>
                    <div><strong>Hostel Needed:</strong> {data.hostelNeeded ? 'Yes' : 'No'}</div>
                    {data.hostelNeeded && (
                      <>
                        <div><strong>Hostel Name:</strong> {data.hostelName || 'Not specified'}</div>
                        <div><strong>Hostel Block:</strong> {data.hostelBlock || 'Not specified'}</div>
                        <div><strong>Room Number:</strong> {data.hostelRoomNo || 'Not specified'}</div>
                      </>
                    )}
                  </div>
                </div>

                {/* Address Information */}
                <div className="space-y-4 border-t pt-4">
                  <h4 className="font-medium text-lg flex items-center space-x-2">
                    <Home className="h-4 w-4" />
                    <span>Address Information</span>
                  </h4>
                  
                  {/* Correspondence Address */}
                  <div className="space-y-2">
                    <h5 className="font-medium">Correspondence Address</h5>
                    <div className="bg-muted/50 dark:bg-muted p-3 rounded text-sm">
                      <div>{data.correspondenceAddress.streetAddress}</div>
                      <div>{data.correspondenceAddress.city}, {data.correspondenceAddress.district || ''}</div>
                      <div>{data.correspondenceAddress.state} - {data.correspondenceAddress.pinCode}</div>
                      {data.correspondenceAddress.landmark && (
                        <div className="text-muted-foreground">Near: {data.correspondenceAddress.landmark}</div>
                      )}
                    </div>
                  </div>

                  {/* Permanent Address */}
                  {!data.sameAsCorrespondence ? (
                    <div className="space-y-2">
                      <h5 className="font-medium">Permanent Address</h5>
                      <div className="bg-muted/50 dark:bg-muted p-3 rounded text-sm">
                        <div>{data.permanentAddress.streetAddress}</div>
                        <div>{data.permanentAddress.city}, {data.permanentAddress.district || ''}</div>
                        <div>{data.permanentAddress.state} - {data.permanentAddress.pinCode}</div>
                        {data.permanentAddress.landmark && (
                          <div className="text-muted-foreground">Near: {data.permanentAddress.landmark}</div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground">
                      <strong>Note:</strong> Same as correspondence address
                    </div>
                  )}
                </div>

                {/* Parent Information */}
                <div className="space-y-4 border-t pt-4">
                  <h4 className="font-medium text-lg flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>Parent Information</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div><strong>Father's Name:</strong> {data.parentFatherName}</div>
                    <div><strong>Father's Occupation:</strong> {data.parentFatherOccupation || 'Not specified'}</div>
                    <div><strong>Father's Phone:</strong> {data.parentFatherPhone}</div>
                    <div><strong>Father's Email:</strong> {data.parentFatherEmail || 'Not provided'}</div>
                    <div><strong>Mother's Name:</strong> {data.parentMotherName}</div>
                    <div><strong>Mother's Occupation:</strong> {data.parentMotherOccupation || 'Not specified'}</div>
                    <div><strong>Mother's Phone:</strong> {data.parentMotherPhone}</div>
                    <div><strong>Mother's Email:</strong> {data.parentMotherEmail || 'Not provided'}</div>
                    <div><strong>Annual Family Income:</strong> ₹{data.parentAnnualIncome.toLocaleString()}</div>
                  </div>
                </div>

                {/* Guardian Information */}
                {(data.guardianName || data.guardianPhone || data.guardianAddress) && (
                  <div className="space-y-4 border-t pt-4">
                    <h4 className="font-medium text-lg flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>Guardian Information</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div><strong>Guardian Name:</strong> {data.guardianName}</div>
                      <div><strong>Guardian Phone:</strong> {data.guardianPhone}</div>
                      <div className="md:col-span-2"><strong>Guardian Address:</strong> {data.guardianAddress}</div>
                    </div>
                  </div>
                )}

                {/* Education Records */}
                <div className="space-y-4 border-t pt-4">
                  <h4 className="font-medium text-lg flex items-center space-x-2">
                    <BookOpen className="h-4 w-4" />
                    <span>Education Records</span>
                  </h4>
                  
                  {/* SSC Details */}
                  <div className="border rounded p-3 space-y-2">
                    <h6 className="font-medium">SSC (10th Standard)</h6>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                      <div><strong>Board:</strong> {data.educationRecords[0].board || 'Not specified'}</div>
                      <div><strong>HT No:</strong> {data.educationRecords[0].htNo || 'Not specified'}</div>
                      <div><strong>Year:</strong> {data.educationRecords[0].yearOfPass}</div>
                      <div><strong>Institute:</strong> {data.educationRecords[0].institute || 'Not specified'}</div>
                      <div><strong>Max Marks:</strong> {data.educationRecords[0].maxMarks}</div>
                      <div><strong>Obtained:</strong> {data.educationRecords[0].obtainedMarks}</div>
                      <div><strong>Percentage:</strong> {data.educationRecords[0].percentage.toFixed(2)}%</div>
                      <div><strong>Grade Points:</strong> {data.educationRecords[0].gradePoints || 'Not specified'}</div>
                    </div>
                  </div>

                  {/* Intermediate Education (12th Standard) */}
                  {data.course && data.branch && coursesBranches.find(course => course.courseCode === data.course)?.branches.find(branch => branch.branchCode === data.branch)?.hasIntermediate && (
                    <div className="border rounded p-3 space-y-2">
                      <h6 className="font-medium">Intermediate (12th Standard)</h6>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                        <div><strong>Board:</strong> {data.intermediateBoard || 'Not specified'}</div>
                        <div><strong>HT No:</strong> {data.intermediateHtNo || 'Not specified'}</div>
                        <div><strong>Year:</strong> {data.intermediateYearOfPass}</div>
                        <div><strong>Institute:</strong> {data.intermediateInstitute || 'Not specified'}</div>
                        <div><strong>Max Marks:</strong> {data.intermediateMaxMarks}</div>
                        <div><strong>Obtained:</strong> {data.intermediateObtainedMarks}</div>
                        <div><strong>Percentage:</strong> {data.intermediatePercentage.toFixed(2)}%</div>
                        <div><strong>Grade Points:</strong> {data.intermediateGradePoints || 'Not specified'}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Final Validation */}
                <div className="space-y-4 border-t pt-4">
                  <h4 className="font-medium text-lg">Final Validation</h4>
                  <div className="bg-yellow-50 dark:bg-yellow-950 p-4 rounded-lg">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      <strong>Please verify:</strong>
                    </p>
                    <ul className="text-sm text-yellow-800 dark:text-yellow-200 mt-2 space-y-1">
                      <li>• All required fields are filled</li>
                      <li>• Contact information is correct</li>
                      <li>• Address details are accurate</li>
                      <li>• Parent information is complete</li>
                      <li>• Education records are verified</li>
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-center space-x-4 pt-6">
                  {/* Save Draft Button */}
                  <button
                    type="button"
                    onClick={currentDraftId ? () => updateDraft(currentDraftId) : handleSaveDraft}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    disabled={autoSaving}
                  >
                    {autoSaving ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Auto-saving...
                      </div>
                    ) : (
                      currentDraftId ? 'Update Draft' : 'Save Draft'
                    )}
                  </button>
                  <Button className="bg-green-600 hover:bg-green-700" onClick={() => handleSubmit()}>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Enrollment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <Button
            onClick={prevStep}
            disabled={currentStep === 1}
            variant="outline"
          >
            Previous
          </Button>
          
          <div className="flex items-center space-x-2">
            {currentStep < 5 ? (
              <Button onClick={nextStep}>
                Next
              </Button>
            ) : (
              <Button variant="outline" onClick={() => setCurrentStep(4)}>
                Previous
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Constants
const GENDERS = ['MALE', 'FEMALE', 'OTHER']
const RELIGIONS = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other']
const CASTE_CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS']
const ENTRANCE_TYPES = ['EAPCET', 'Management', 'Lateral', 'Direct']
const SEAT_TYPES = ['Convener', 'Management']
const STATES = [
  'Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Kerala', 'Maharashtra',
  'Delhi', 'Uttar Pradesh', 'Gujarat', 'Rajasthan', 'Madhya Pradesh', 'West Bengal'
]
