'use client'

import { useState, useEffect } from 'react'
import { 
  User,
  FileText,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Building,
  GraduationCap,
  Users,
  Heart,
  Eye,
  Printer,
  Edit,
  Save,
  X,
  Github,
  Link as LinkIcon,
  Unlink,
  ExternalLink,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'react-hot-toast'

interface BioData {
  id: number
  personalInfo: {
    firstName: string
    lastName: string
    middleName?: string
    dateOfBirth: string
    gender: string
    bloodGroup: string
    nationality: string
    religion: string
    category: string
    phone: string
    email: string
    address: {
      permanent: string
      correspondence: string
      city: string
      state: string
      pincode: string
      country: string
    }
    emergencyContact: {
      name: string
      relationship: string
      phone: string
      address: string
    }
  }
  academicInfo: {
    admissionNo: string
    rollNo: string
    branch: string
    semester: number
    yearOfAdmission: number
    currentYear: number
    previousInstitution: string
    boardOfStudy: string
    yearOfPassing: number
    percentage: number
  }
  parentInfo: {
    father: {
      name: string
      occupation: string
      phone: string
      email: string
      address: string
      income: number
    }
    mother: {
      name: string
      occupation: string
      phone: string
      email: string
      address: string
      income: number
    }
    guardian?: {
      name: string
      relationship: string
      phone: string
      email: string
      address: string
    }
  }
  documents: {
    photoUploaded: boolean
    signatureUploaded: boolean
    idProofUploaded: boolean
    addressProofUploaded: boolean
    incomeCertificateUploaded: boolean
    casteCertificateUploaded: boolean
  }
  githubAccount?: {
    id: string
    username: string
    avatarUrl?: string
    linkedAt: string
    lastSyncAt?: string
    revoked: boolean
  }
}

export default function BioDataPage() {
  const [bioData, setBioData] = useState<BioData | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editData, setEditData] = useState<BioData | null>(null)
  const [githubLoading, setGithubLoading] = useState(false)

  useEffect(() => {
    const fetchBioData = async () => {
      try {
        // Mock data - replace with actual API call
        const mockBioData: BioData = {
          id: 1,
          personalInfo: {
            firstName: 'John',
            lastName: 'Doe',
            middleName: 'Michael',
            dateOfBirth: '2002-05-15',
            gender: 'Male',
            bloodGroup: 'O+',
            nationality: 'Indian',
            religion: 'Hindu',
            category: 'General',
            phone: '+91 9876543210',
            email: 'john.doe@student.collexus.edu',
            address: {
              permanent: '123 Main Street, Hyderabad',
              correspondence: '123 Main Street, Hyderabad',
              city: 'Hyderabad',
              state: 'Telangana',
              pincode: '500001',
              country: 'India'
            },
            emergencyContact: {
              name: 'Jane Doe',
              relationship: 'Mother',
              phone: '+91 9876543211',
              address: '123 Main Street, Hyderabad'
            }
          },
          academicInfo: {
            admissionNo: '2024CS001',
            rollNo: 'CS2024001',
            branch: 'Computer Science Engineering',
            semester: 4,
            yearOfAdmission: 2022,
            currentYear: 2024,
            previousInstitution: 'Delhi Public School',
            boardOfStudy: 'CBSE',
            yearOfPassing: 2022,
            percentage: 85.5
          },
          parentInfo: {
            father: {
              name: 'Robert Doe',
              occupation: 'Software Engineer',
              phone: '+91 9876543212',
              email: 'robert.doe@email.com',
              address: '123 Main Street, Hyderabad',
              income: 1200000
            },
            mother: {
              name: 'Jane Doe',
              occupation: 'Teacher',
              phone: '+91 9876543211',
              email: 'jane.doe@email.com',
              address: '123 Main Street, Hyderabad',
              income: 800000
            }
          },
          documents: {
            photoUploaded: true,
            signatureUploaded: true,
            idProofUploaded: true,
            addressProofUploaded: true,
            incomeCertificateUploaded: false,
            casteCertificateUploaded: false
          },
          githubAccount: {
            id: '1',
            username: 'johndoe',
            avatarUrl: 'https://avatars.githubusercontent.com/u/12345?v=4',
            linkedAt: '2024-01-15T10:00:00Z',
            lastSyncAt: '2024-01-20T15:30:00Z',
            revoked: false
          }
        }
        
        setBioData(mockBioData)
        setEditData(mockBioData)
      } catch (error) {
        console.error('Failed to fetch bio data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBioData()
  }, [])

  const handleEdit = () => {
    setEditing(true)
  }

  const handleSave = async () => {
    try {
      // Save logic here
      console.log('Saving bio data:', editData)
      setEditing(false)
      setBioData(editData)
    } catch (error) {
      console.error('Failed to save bio data:', error)
    }
  }

  const handleCancel = () => {
    setEditing(false)
    setEditData(bioData)
  }

  const handleInputChange = (section: string, field: string, value: string) => {
    if (!editData) return
    
    setEditData(prev => {
      if (!prev) return prev
      
      const newData = { ...prev }
      if (section === 'personalInfo') {
        newData.personalInfo = { ...newData.personalInfo, [field]: value }
      } else if (section === 'academicInfo') {
        newData.academicInfo = { ...newData.academicInfo, [field]: value }
      } else if (section === 'parentInfo') {
        if (field.startsWith('father.')) {
          const fatherField = field.replace('father.', '')
          newData.parentInfo.father = { ...newData.parentInfo.father, [fatherField]: value }
        } else if (field.startsWith('mother.')) {
          const motherField = field.replace('mother.', '')
          newData.parentInfo.mother = { ...newData.parentInfo.mother, [motherField]: value }
        }
      }
      
      return newData
    })
  }

  const handleConnectGithub = async () => {
    setGithubLoading(true)
    try {
      const response = await fetch('/api/projects/oauth/github/start')
      if (response.ok) {
        const { authUrl } = await response.json()
        window.location.href = authUrl
      }
    } catch (error) {
      console.error('Error starting GitHub OAuth:', error)
      toast.error('Failed to start GitHub connection')
    } finally {
      setGithubLoading(false)
    }
  }

  const handleUnlinkGithub = async () => {
    if (!confirm('Are you sure you want to unlink your GitHub account?')) return

    setGithubLoading(true)
    try {
      const response = await fetch('/api/projects/github/unlink', {
        method: 'POST'
      })

      if (response.ok) {
        setBioData(prev => prev ? { ...prev, githubAccount: undefined } : null)
        setEditData(prev => prev ? { ...prev, githubAccount: undefined } : null)
        toast.success('GitHub account unlinked successfully')
      }
    } catch (error) {
      console.error('Error unlinking GitHub:', error)
      toast.error('Failed to unlink GitHub account')
    } finally {
      setGithubLoading(false)
    }
  }

  const handleSyncGithub = async () => {
    setGithubLoading(true)
    try {
      const response = await fetch('/api/projects/github/sync', {
        method: 'POST'
      })

      if (response.ok) {
        toast.success('GitHub repositories synced successfully')
        // Update last sync time
        setBioData(prev => prev && prev.githubAccount ? {
          ...prev,
          githubAccount: {
            ...prev.githubAccount,
            lastSyncAt: new Date().toISOString()
          }
        } : prev)
      }
    } catch (error) {
      console.error('Error syncing GitHub:', error)
      toast.error('Failed to sync GitHub repositories')
    } finally {
      setGithubLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading bio data...</p>
        </div>
      </div>
    )
  }

  if (!bioData) {
    return (
      <div className="text-center py-12">
        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Bio Data Not Found</h3>
        <p className="text-muted-foreground">Unable to load student bio data information.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bio Data</h1>
          <p className="text-muted-foreground">
            Your complete enrollment and personal information
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {editing ? (
            <>
              <Button onClick={handleSave} size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
              <Button variant="outline" onClick={handleCancel} size="sm">
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View
              </Button>
              <Button variant="outline" size="sm">
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button onClick={handleEdit} size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="" alt={`${bioData.personalInfo.firstName} ${bioData.personalInfo.lastName}`} />
              <AvatarFallback className="text-lg">
                {bioData.personalInfo.firstName[0]}{bioData.personalInfo.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-xl">
                {bioData.personalInfo.firstName} {bioData.personalInfo.middleName} {bioData.personalInfo.lastName}
              </CardTitle>
              <CardDescription className="text-base">
                {bioData.academicInfo.branch} • Semester {bioData.academicInfo.semester}
              </CardDescription>
              <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                <span>Admission: {bioData.academicInfo.admissionNo}</span>
                <span>Roll No: {bioData.academicInfo.rollNo}</span>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Bio Data Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Complete Bio Data</CardTitle>
          <CardDescription>
            All your enrollment and personal information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="academic">Academic Info</TabsTrigger>
              <TabsTrigger value="parents">Parent Info</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="github">GitHub</TabsTrigger>
            </TabsList>
            
            <TabsContent value="personal" className="space-y-6 mt-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={editData?.personalInfo.firstName || ''}
                      onChange={(e) => handleInputChange('personalInfo', 'firstName', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="middleName">Middle Name</Label>
                    <Input
                      id="middleName"
                      value={editData?.personalInfo.middleName || ''}
                      onChange={(e) => handleInputChange('personalInfo', 'middleName', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={editData?.personalInfo.lastName || ''}
                      onChange={(e) => handleInputChange('personalInfo', 'lastName', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={editData?.personalInfo.dateOfBirth || ''}
                      onChange={(e) => handleInputChange('personalInfo', 'dateOfBirth', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select
                      value={editData?.personalInfo.gender || ''}
                      onValueChange={(value) => handleInputChange('personalInfo', 'gender', value)}
                      disabled={!editing}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Blood Group</Label>
                    <Select
                      value={editData?.personalInfo.bloodGroup || ''}
                      onValueChange={(value) => handleInputChange('personalInfo', 'bloodGroup', value)}
                      disabled={!editing}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={editData?.personalInfo.phone || ''}
                      onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editData?.personalInfo.email || ''}
                      onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Permanent Address</Label>
                    <Textarea
                      id="address"
                      value={editData?.personalInfo.address.permanent || ''}
                      onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
                      disabled={!editing}
                      rows={3}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="academic" className="space-y-6 mt-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="admissionNo">Admission Number</Label>
                    <Input
                      id="admissionNo"
                      value={editData?.academicInfo.admissionNo || ''}
                      onChange={(e) => handleInputChange('academicInfo', 'admissionNo', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rollNo">Roll Number</Label>
                    <Input
                      id="rollNo"
                      value={editData?.academicInfo.rollNo || ''}
                      onChange={(e) => handleInputChange('academicInfo', 'rollNo', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="branch">Branch</Label>
                    <Input
                      id="branch"
                      value={editData?.academicInfo.branch || ''}
                      onChange={(e) => handleInputChange('academicInfo', 'branch', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="semester">Current Semester</Label>
                    <Input
                      id="semester"
                      type="number"
                      value={editData?.academicInfo.semester || ''}
                      onChange={(e) => handleInputChange('academicInfo', 'semester', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="previousInstitution">Previous Institution</Label>
                    <Input
                      id="previousInstitution"
                      value={editData?.academicInfo.previousInstitution || ''}
                      onChange={(e) => handleInputChange('academicInfo', 'previousInstitution', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="boardOfStudy">Board of Study</Label>
                    <Input
                      id="boardOfStudy"
                      value={editData?.academicInfo.boardOfStudy || ''}
                      onChange={(e) => handleInputChange('academicInfo', 'boardOfStudy', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="yearOfPassing">Year of Passing</Label>
                    <Input
                      id="yearOfPassing"
                      type="number"
                      value={editData?.academicInfo.yearOfPassing || ''}
                      onChange={(e) => handleInputChange('academicInfo', 'yearOfPassing', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="percentage">Percentage</Label>
                    <Input
                      id="percentage"
                      type="number"
                      step="0.1"
                      value={editData?.academicInfo.percentage || ''}
                      onChange={(e) => handleInputChange('academicInfo', 'percentage', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="parents" className="space-y-6 mt-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Father's Information</h3>
                  <div className="space-y-2">
                    <Label htmlFor="fatherName">Name</Label>
                    <Input
                      id="fatherName"
                      value={editData?.parentInfo.father.name || ''}
                      onChange={(e) => handleInputChange('parentInfo', 'father.name', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fatherOccupation">Occupation</Label>
                    <Input
                      id="fatherOccupation"
                      value={editData?.parentInfo.father.occupation || ''}
                      onChange={(e) => handleInputChange('parentInfo', 'father.occupation', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fatherPhone">Phone</Label>
                    <Input
                      id="fatherPhone"
                      value={editData?.parentInfo.father.phone || ''}
                      onChange={(e) => handleInputChange('parentInfo', 'father.phone', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fatherEmail">Email</Label>
                    <Input
                      id="fatherEmail"
                      type="email"
                      value={editData?.parentInfo.father.email || ''}
                      onChange={(e) => handleInputChange('parentInfo', 'father.email', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Mother's Information</h3>
                  <div className="space-y-2">
                    <Label htmlFor="motherName">Name</Label>
                    <Input
                      id="motherName"
                      value={editData?.parentInfo.mother.name || ''}
                      onChange={(e) => handleInputChange('parentInfo', 'mother.name', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="motherOccupation">Occupation</Label>
                    <Input
                      id="motherOccupation"
                      value={editData?.parentInfo.mother.occupation || ''}
                      onChange={(e) => handleInputChange('parentInfo', 'mother.occupation', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="motherPhone">Phone</Label>
                    <Input
                      id="motherPhone"
                      value={editData?.parentInfo.mother.phone || ''}
                      onChange={(e) => handleInputChange('parentInfo', 'mother.phone', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="motherEmail">Email</Label>
                    <Input
                      id="motherEmail"
                      type="email"
                      value={editData?.parentInfo.mother.email || ''}
                      onChange={(e) => handleInputChange('parentInfo', 'mother.email', e.target.value)}
                      disabled={!editing}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="documents" className="space-y-6 mt-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Required Documents</h3>
                  <div className="space-y-3">
                    {Object.entries(editData?.documents || {}).map(([key, uploaded]) => (
                      <div key={key} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${uploaded ? 'bg-green-500' : 'bg-red-500'}`} />
                          <span className="text-sm font-medium">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </span>
                        </div>
                        <Badge variant={uploaded ? 'default' : 'destructive'}>
                          {uploaded ? 'Uploaded' : 'Pending'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Document Upload</h3>
                  <p className="text-sm text-muted-foreground">
                    Upload your required documents to complete your profile. All documents should be in PDF or JPG format.
                  </p>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Upload Photo
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Upload Signature
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Upload ID Proof
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Upload Address Proof
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="github" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* GitHub Account Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Github className="h-5 w-5" />
                      GitHub Account
                    </CardTitle>
                    <CardDescription>
                      Connect your GitHub account to showcase your projects and repositories
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {bioData?.githubAccount ? (
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={bioData.githubAccount.avatarUrl} />
                            <AvatarFallback>
                              {bioData.githubAccount.username?.charAt(0) || 'G'}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="font-semibold">@{bioData.githubAccount.username}</h3>
                            <p className="text-sm text-muted-foreground">
                              Connected since {new Date(bioData.githubAccount.linkedAt).toLocaleDateString()}
                            </p>
                            {bioData.githubAccount.lastSyncAt && (
                              <p className="text-xs text-muted-foreground">
                                Last synced: {new Date(bioData.githubAccount.lastSyncAt).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                          <Badge variant="secondary">Connected</Badge>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            onClick={handleSyncGithub} 
                            disabled={githubLoading}
                          >
                            <RefreshCw className={`h-4 w-4 mr-2 ${githubLoading ? 'animate-spin' : ''}`} />
                            {githubLoading ? 'Syncing...' : 'Sync Repos'}
                          </Button>
                          <Button size="sm" variant="outline" asChild>
                            <a href={`https://github.com/${bioData.githubAccount.username}`} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              View Profile
                            </a>
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive" 
                            onClick={handleUnlinkGithub}
                            disabled={githubLoading}
                          >
                            <Unlink className="h-4 w-4 mr-2" />
                            Unlink
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Github className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">Connect Your GitHub Account</h3>
                        <p className="text-muted-foreground mb-6">
                          Link your GitHub account to showcase your repositories and projects in your profile.
                        </p>
                        <Button 
                          onClick={handleConnectGithub} 
                          disabled={githubLoading}
                          size="lg"
                        >
                          <LinkIcon className="h-5 w-5 mr-2" />
                          {githubLoading ? 'Connecting...' : 'Connect GitHub Account'}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* GitHub Benefits */}
                <Card>
                  <CardHeader>
                    <CardTitle>Benefits of GitHub Integration</CardTitle>
                    <CardDescription>
                      What you can do with a connected GitHub account
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-sm">Showcase Your Work</h4>
                          <p className="text-xs text-muted-foreground">
                            Display your repositories and projects on your student profile
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-sm">Import Projects</h4>
                          <p className="text-xs text-muted-foreground">
                            Easily import your GitHub repositories as projects
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-sm">Automatic Updates</h4>
                          <p className="text-xs text-muted-foreground">
                            Keep your project information synced with GitHub
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-sm">Portfolio Building</h4>
                          <p className="text-xs text-muted-foreground">
                            Build a comprehensive portfolio for future opportunities
                          </p>
                        </div>
                      </div>
                    </div>

                    {bioData?.githubAccount && (
                      <div className="pt-4 border-t">
                        <Button variant="outline" className="w-full" asChild>
                          <a href="/dashboard/student/github">
                            <Github className="h-4 w-4 mr-2" />
                            Manage GitHub Integration
                          </a>
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

