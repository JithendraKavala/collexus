'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Search, 
  UserPlus, 
  X, 
  Users, 
  GraduationCap, 
  User,
  Mail,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface Contributor {
  id: string
  name: string
  email: string
  role: 'student' | 'faculty'
  avatar?: string
  department?: string
  status?: 'pending' | 'accepted' | 'declined'
}

interface ProjectContributor {
  id: string
  name: string
  email: string
  role: 'student' | 'faculty'
  avatar?: string
  status: 'pending' | 'accepted' | 'declined'
  invitedAt: string
  acceptedAt?: string
}

interface ContributorModalProps {
  isOpen: boolean
  onClose: () => void
  project: {
    id: number
    title: string
    members: string[]
  }
  onContributorsUpdated: (contributors: ProjectContributor[]) => void
}

export default function ContributorModal({ isOpen, onClose, project, onContributorsUpdated }: ContributorModalProps) {
  const [activeTab, setActiveTab] = useState<'current' | 'invite'>('current')
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<Contributor[]>([])
  const [searching, setSearching] = useState(false)
  const [currentContributors, setCurrentContributors] = useState<ProjectContributor[]>([])
  const [invitedContributors, setInvitedContributors] = useState<ProjectContributor[]>([])

  useEffect(() => {
    if (isOpen) {
      fetchCurrentContributors()
    }
  }, [isOpen, project.id])

  const fetchCurrentContributors = async () => {
    // Mock data - in real implementation, fetch from API
    const mockContributors: ProjectContributor[] = [
      {
        id: '1',
        name: 'Dr. Sarah Johnson',
        email: 'sarah.johnson@college.edu',
        role: 'faculty',
        status: 'accepted',
        invitedAt: '2024-01-01',
        acceptedAt: '2024-01-02'
      },
      {
        id: '2',
        name: 'Alice Johnson',
        email: 'alice.johnson@student.college.edu',
        role: 'student',
        status: 'accepted',
        invitedAt: '2024-01-01',
        acceptedAt: '2024-01-02'
      },
      {
        id: '3',
        name: 'Bob Smith',
        email: 'bob.smith@student.college.edu',
        role: 'student',
        status: 'pending',
        invitedAt: '2024-01-15'
      }
    ]
    setCurrentContributors(mockContributors)
    setInvitedContributors(mockContributors.filter(c => c.status === 'pending'))
  }

  const searchUsers = async (query: string) => {
    if (query.length < 2) {
      setSearchResults([])
      return
    }

    setSearching(true)
    try {
      // Mock search - in real implementation, search the database
      const mockResults: Contributor[] = [
        { id: '4', name: 'Dr. Michael Chen', email: 'michael.chen@college.edu', role: 'faculty', department: 'Computer Science' },
        { id: '5', name: 'Dr. Lisa Brown', email: 'lisa.brown@college.edu', role: 'faculty', department: 'Information Technology' },
        { id: '6', name: 'Charlie Wilson', email: 'charlie.wilson@student.college.edu', role: 'student', department: 'Computer Science' },
        { id: '7', name: 'Diana Davis', email: 'diana.davis@student.college.edu', role: 'student', department: 'Information Technology' },
        { id: '8', name: 'Eve Martinez', email: 'eve.martinez@student.college.edu', role: 'student', department: 'Computer Science' }
      ].filter(person => 
        person.name.toLowerCase().includes(query.toLowerCase()) ||
        person.email.toLowerCase().includes(query.toLowerCase()) ||
        (person.department && person.department.toLowerCase().includes(query.toLowerCase()))
      ).filter(person => 
        !currentContributors.find(c => c.id === person.id) &&
        !project.members.includes(person.name)
      )
      
      setSearchResults(mockResults)
    } catch (error) {
      console.error('Error searching users:', error)
      toast.error('Failed to search users')
    } finally {
      setSearching(false)
    }
  }

  const inviteContributor = async (contributor: Contributor) => {
    try {
      const newContributor: ProjectContributor = {
        id: contributor.id,
        name: contributor.name,
        email: contributor.email,
        role: contributor.role,
        avatar: contributor.avatar,
        status: 'pending',
        invitedAt: new Date().toISOString()
      }

      // In real implementation, send invitation via API
      console.log('Sending invitation to:', contributor.email)
      
      setCurrentContributors(prev => [...prev, newContributor])
      setInvitedContributors(prev => [...prev, newContributor])
      setSearchResults(prev => prev.filter(r => r.id !== contributor.id))
      
      toast.success(`Invitation sent to ${contributor.name}`)
    } catch (error) {
      console.error('Error sending invitation:', error)
      toast.error('Failed to send invitation')
    }
  }

  const removeContributor = async (contributorId: string) => {
    try {
      // In real implementation, remove via API
      setCurrentContributors(prev => prev.filter(c => c.id !== contributorId))
      setInvitedContributors(prev => prev.filter(c => c.id !== contributorId))
      
      toast.success('Contributor removed')
    } catch (error) {
      console.error('Error removing contributor:', error)
      toast.error('Failed to remove contributor')
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'declined':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'declined':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900 border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2">
            <Users className="h-5 w-5" />
            Manage Contributors - {project.title}
          </DialogTitle>
          <DialogDescription className="text-gray-300">
            Add students and faculty as contributors to your project
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'current' | 'invite')}>
          <TabsList className="grid w-full grid-cols-2 bg-gray-800">
            <TabsTrigger value="current" className="flex items-center gap-2 data-[state=active]:bg-gray-700">
              <Users className="h-4 w-4" />
              Current Contributors ({currentContributors.length})
            </TabsTrigger>
            <TabsTrigger value="invite" className="flex items-center gap-2 data-[state=active]:bg-gray-700">
              <UserPlus className="h-4 w-4" />
              Invite Contributors
            </TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-4">
            <div className="space-y-3">
              {currentContributors.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400">No contributors yet</p>
                </div>
              ) : (
                currentContributors.map((contributor) => (
                  <Card key={contributor.id} className="bg-gray-800 border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={contributor.avatar} />
                            <AvatarFallback className="bg-gray-600 text-white">
                              {contributor.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-white">{contributor.name}</h4>
                              {contributor.role === 'faculty' ? (
                                <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                                  <GraduationCap className="h-3 w-3 mr-1" />
                                  Faculty
                                </Badge>
                              ) : (
                                <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30">
                                  <User className="h-3 w-3 mr-1" />
                                  Student
                                </Badge>
                              )}
                              <Badge className={getStatusColor(contributor.status)}>
                                {getStatusIcon(contributor.status)}
                                <span className="ml-1">{contributor.status}</span>
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-400">{contributor.email}</p>
                            <p className="text-xs text-gray-500">
                              Invited: {new Date(contributor.invitedAt).toLocaleDateString()}
                              {contributor.acceptedAt && (
                                <span> • Accepted: {new Date(contributor.acceptedAt).toLocaleDateString()}</span>
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <a 
                            href={`/profiles/${contributor.role}/${contributor.name.toLowerCase().replace(/\s+/g, '-')}`}
                            className="text-green-400 hover:text-green-300 text-sm"
                          >
                            View Profile
                          </a>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeContributor(contributor.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="invite" className="space-y-4">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search for students or faculty..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value)
                    searchUsers(e.target.value)
                  }}
                  className="pl-8 bg-gray-800 border-gray-600 text-white placeholder:text-gray-400"
                />
              </div>

              {searching && (
                <div className="flex items-center justify-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-500"></div>
                  <span className="ml-2 text-gray-300">Searching...</span>
                </div>
              )}

              {searchResults.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-gray-300">Search Results</h4>
                  {searchResults.map((person) => (
                    <Card key={person.id} className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={person.avatar} />
                              <AvatarFallback className="bg-gray-600 text-white">
                                {person.name.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-medium text-white">{person.name}</h4>
                                {person.role === 'faculty' ? (
                                  <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                                    <GraduationCap className="h-3 w-3 mr-1" />
                                    Faculty
                                  </Badge>
                                ) : (
                                  <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30">
                                    <User className="h-3 w-3 mr-1" />
                                    Student
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-400">{person.email}</p>
                              {person.department && (
                                <p className="text-xs text-gray-500">{person.department}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <a 
                              href={`/profiles/${person.role}/${person.name.toLowerCase().replace(/\s+/g, '-')}`}
                              className="text-green-400 hover:text-green-300 text-sm"
                            >
                              View Profile
                            </a>
                            <Button
                              size="sm"
                              onClick={() => inviteContributor(person)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Mail className="h-4 w-4 mr-2" />
                              Invite
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {searchTerm.length >= 2 && searchResults.length === 0 && !searching && (
                <div className="text-center py-8">
                  <User className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400">No users found matching your search</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-gray-600 text-gray-300 hover:bg-gray-800">
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
