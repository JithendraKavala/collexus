'use client'

import { useState, useEffect, useRef } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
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
  AlertCircle,
  Bell,
  BellRing,
  MessageSquare,
  Send,
  Loader2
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
  lastActive?: string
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
  permissions: 'view' | 'edit' | 'admin'
}

interface Notification {
  id: string
  type: 'invitation' | 'acceptance' | 'decline' | 'comment' | 'update'
  message: string
  timestamp: string
  read: boolean
  from: string
  fromRole: 'student' | 'faculty'
}

interface EnhancedContributorModalProps {
  isOpen: boolean
  onClose: () => void
  project: {
    id: number
    title: string
    members: string[]
  }
  onContributorsUpdated: (contributors: ProjectContributor[]) => void
}

export default function EnhancedContributorModal({ isOpen, onClose, project, onContributorsUpdated }: EnhancedContributorModalProps) {
  const [activeTab, setActiveTab] = useState<'current' | 'invite' | 'notifications' | 'chat'>('current')
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState<Contributor[]>([])
  const [searching, setSearching] = useState(false)
  const [currentContributors, setCurrentContributors] = useState<ProjectContributor[]>([])
  const [invitedContributors, setInvitedContributors] = useState<ProjectContributor[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [chatMessage, setChatMessage] = useState('')
  const [sendingMessage, setSendingMessage] = useState(false)
  const [searchRole, setSearchRole] = useState<'all' | 'student' | 'faculty'>('all')
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      fetchCurrentContributors()
      fetchNotifications()
    }
  }, [isOpen, project.id])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [notifications])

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
        acceptedAt: '2024-01-02',
        permissions: 'admin'
      },
      {
        id: '2',
        name: 'Alice Johnson',
        email: 'alice.johnson@student.college.edu',
        role: 'student',
        status: 'accepted',
        invitedAt: '2024-01-01',
        acceptedAt: '2024-01-02',
        permissions: 'edit'
      },
      {
        id: '3',
        name: 'Bob Smith',
        email: 'bob.smith@student.college.edu',
        role: 'student',
        status: 'pending',
        invitedAt: '2024-01-15',
        permissions: 'view'
      }
    ]
    setCurrentContributors(mockContributors)
    setInvitedContributors(mockContributors.filter(c => c.status === 'pending'))
  }

  const fetchNotifications = async () => {
    // Mock notifications - in real implementation, fetch from API
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'acceptance',
        message: 'Alice Johnson accepted your collaboration invitation',
        timestamp: '2024-01-20T10:30:00Z',
        read: false,
        from: 'Alice Johnson',
        fromRole: 'student'
      },
      {
        id: '2',
        type: 'comment',
        message: 'Dr. Sarah Johnson commented on your project',
        timestamp: '2024-01-20T09:15:00Z',
        read: true,
        from: 'Dr. Sarah Johnson',
        fromRole: 'faculty'
      },
      {
        id: '3',
        type: 'invitation',
        message: 'You have a new collaboration invitation from Charlie Wilson',
        timestamp: '2024-01-19T16:45:00Z',
        read: false,
        from: 'Charlie Wilson',
        fromRole: 'student'
      }
    ]
    setNotifications(mockNotifications)
  }

  const searchUsers = async (query: string) => {
    if (query.length < 2) {
      setSearchResults([])
      return
    }

    setSearching(true)
    try {
      // Mock search - in real implementation, search the database
      const mockResults = [
        { id: '4', name: 'Dr. Michael Chen', email: 'michael.chen@college.edu', role: 'faculty' as const, department: 'Computer Science', lastActive: '2024-01-20T08:00:00Z' },
        { id: '5', name: 'Dr. Lisa Brown', email: 'lisa.brown@college.edu', role: 'faculty' as const, department: 'Information Technology', lastActive: '2024-01-20T07:30:00Z' },
        { id: '6', name: 'Charlie Wilson', email: 'charlie.wilson@student.college.edu', role: 'student' as const, department: 'Computer Science', lastActive: '2024-01-20T09:15:00Z' },
        { id: '7', name: 'Diana Davis', email: 'diana.davis@student.college.edu', role: 'student' as const, department: 'Information Technology', lastActive: '2024-01-20T10:00:00Z' },
        { id: '8', name: 'Eve Martinez', email: 'eve.martinez@student.college.edu', role: 'student' as const, department: 'Computer Science', lastActive: '2024-01-19T18:30:00Z' }
      ].filter(person => {
        const matchesSearch = person.name.toLowerCase().includes(query.toLowerCase()) ||
          person.email.toLowerCase().includes(query.toLowerCase()) ||
          (person.department && person.department.toLowerCase().includes(query.toLowerCase()))
        
        const matchesRole = searchRole === 'all' || person.role === searchRole
        
        const notAlreadyAdded = !currentContributors.find(c => c.id === person.id) &&
          !project.members.includes(person.name)
        
        return matchesSearch && matchesRole && notAlreadyAdded
      })
      
      setSearchResults(mockResults)
    } catch (error) {
      console.error('Error searching users:', error)
      toast.error('Failed to search users')
    } finally {
      setSearching(false)
    }
  }

  const inviteContributor = async (contributor: Contributor, permissions: 'view' | 'edit' | 'admin' = 'view') => {
    try {
      const newContributor: ProjectContributor = {
        id: contributor.id,
        name: contributor.name,
        email: contributor.email,
        role: contributor.role,
        avatar: contributor.avatar,
        status: 'pending',
        invitedAt: new Date().toISOString(),
        permissions
      }

      // In real implementation, send invitation via API with real-time notification
      console.log('Sending invitation to:', contributor.email, 'with permissions:', permissions)
      
      setCurrentContributors(prev => [...prev, newContributor])
      setInvitedContributors(prev => [...prev, newContributor])
      setSearchResults(prev => prev.filter(r => r.id !== contributor.id))
      
      // Add notification
      const notification: Notification = {
        id: Date.now().toString(),
        type: 'invitation',
        message: `Invitation sent to ${contributor.name}`,
        timestamp: new Date().toISOString(),
        read: true,
        from: 'You',
        fromRole: 'student'
      }
      setNotifications(prev => [notification, ...prev])
      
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

  const updatePermissions = async (contributorId: string, permissions: 'view' | 'edit' | 'admin') => {
    try {
      setCurrentContributors(prev => 
        prev.map(c => c.id === contributorId ? { ...c, permissions } : c)
      )
      toast.success('Permissions updated')
    } catch (error) {
      console.error('Error updating permissions:', error)
      toast.error('Failed to update permissions')
    }
  }

  const sendChatMessage = async () => {
    if (!chatMessage.trim()) return

    setSendingMessage(true)
    try {
      // In real implementation, send via WebSocket or API
      const notification: Notification = {
        id: Date.now().toString(),
        type: 'comment',
        message: chatMessage,
        timestamp: new Date().toISOString(),
        read: true,
        from: 'You',
        fromRole: 'student'
      }
      setNotifications(prev => [notification, ...prev])
      setChatMessage('')
      
      toast.success('Message sent')
    } catch (error) {
      console.error('Error sending message:', error)
      toast.error('Failed to send message')
    } finally {
      setSendingMessage(false)
    }
  }

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    )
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

  const getPermissionColor = (permission: string) => {
    switch (permission) {
      case 'admin':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'edit':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'view':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Real-time Collaboration - {project.title}
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount} new
              </Badge>
            )}
          </DialogTitle>
          <DialogDescription>
            Manage contributors, send notifications, and collaborate in real-time
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="current" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Contributors ({currentContributors.length})
            </TabsTrigger>
            <TabsTrigger value="invite" className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              Invite
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Activity ({unreadCount})
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              Chat
            </TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-4">
            <div className="space-y-3">
              {currentContributors.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No contributors yet</p>
                </div>
              ) : (
                currentContributors.map((contributor) => (
                  <Card key={contributor.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={contributor.avatar} />
                            <AvatarFallback>
                              {contributor.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium">{contributor.name}</h4>
                              {contributor.role === 'faculty' ? (
                                <Badge variant="secondary">
                                  <GraduationCap className="h-3 w-3 mr-1" />
                                  Faculty
                                </Badge>
                              ) : (
                                <Badge variant="secondary">
                                  <User className="h-3 w-3 mr-1" />
                                  Student
                                </Badge>
                              )}
                              <Badge className={getStatusColor(contributor.status)}>
                                {getStatusIcon(contributor.status)}
                                <span className="ml-1">{contributor.status}</span>
                              </Badge>
                              <Badge className={getPermissionColor(contributor.permissions)}>
                                {contributor.permissions}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{contributor.email}</p>
                            <p className="text-xs text-muted-foreground">
                              Invited: {new Date(contributor.invitedAt).toLocaleDateString()}
                              {contributor.acceptedAt && (
                                <span> • Accepted: {new Date(contributor.acceptedAt).toLocaleDateString()}</span>
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Select
                            value={contributor.permissions}
                            onValueChange={(value: 'view' | 'edit' | 'admin') => updatePermissions(contributor.id, value)}
                          >
                            <SelectTrigger className="w-24">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="view">View</SelectItem>
                              <SelectItem value="edit">Edit</SelectItem>
                              <SelectItem value="admin">Admin</SelectItem>
                            </SelectContent>
                          </Select>
                          <a 
                            href={`/profiles/${contributor.role}/${contributor.id}`}
                            className="text-primary hover:text-primary/80 text-sm"
                          >
                            View Profile
                          </a>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeContributor(contributor.id)}
                            className="text-destructive hover:text-destructive"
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
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search for students or faculty..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value)
                      searchUsers(e.target.value)
                    }}
                    className="pl-8"
                  />
                </div>
                <Select value={searchRole} onValueChange={(value: any) => setSearchRole(value)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="student">Students</SelectItem>
                    <SelectItem value="faculty">Faculty</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {searching && (
                <div className="flex items-center justify-center py-4">
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span className="ml-2">Searching...</span>
                </div>
              )}

              {searchResults.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Search Results</h4>
                  {searchResults.map((person) => (
                    <Card key={person.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={person.avatar} />
                              <AvatarFallback>
                                {person.name.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-medium">{person.name}</h4>
                                {person.role === 'faculty' ? (
                                  <Badge variant="secondary">
                                    <GraduationCap className="h-3 w-3 mr-1" />
                                    Faculty
                                  </Badge>
                                ) : (
                                  <Badge variant="secondary">
                                    <User className="h-3 w-3 mr-1" />
                                    Student
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{person.email}</p>
                              {person.department && (
                                <p className="text-xs text-muted-foreground">{person.department}</p>
                              )}
                              {person.lastActive && (
                                <p className="text-xs text-muted-foreground">
                                  Last active: {new Date(person.lastActive).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <a 
                              href={`/profiles/${person.role}/${person.id}`}
                              className="text-primary hover:text-primary/80 text-sm"
                            >
                              View Profile
                            </a>
                            <Select onValueChange={(value: 'view' | 'edit' | 'admin') => inviteContributor(person, value)}>
                              <SelectTrigger className="w-24">
                                <SelectValue placeholder="Invite" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="view">View</SelectItem>
                                <SelectItem value="edit">Edit</SelectItem>
                                <SelectItem value="admin">Admin</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {searchTerm.length >= 2 && searchResults.length === 0 && !searching && (
                <div className="text-center py-8">
                  <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No users found matching your search</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <div className="space-y-3">
              {notifications.length === 0 ? (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No notifications yet</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <Card key={notification.id} className={!notification.read ? 'border-primary' : ''}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${!notification.read ? 'bg-primary' : 'bg-muted'}`} />
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="text-xs">
                                {notification.type}
                              </Badge>
                              {!notification.read && (
                                <Badge variant="destructive" className="text-xs">
                                  New
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm">{notification.message}</p>
                            <p className="text-xs text-muted-foreground">
                              From {notification.from} • {new Date(notification.timestamp).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        {!notification.read && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => markNotificationAsRead(notification.id)}
                          >
                            Mark as read
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="chat" className="space-y-4">
            <div className="space-y-4">
              <div className="h-64 overflow-y-auto border rounded-lg p-4 space-y-3">
                {notifications.filter(n => n.type === 'comment').map((notification) => (
                  <div key={notification.id} className="flex items-start gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {notification.from.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{notification.from}</span>
                        <Badge variant="outline" className="text-xs">
                          {notification.fromRole}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(notification.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm">{notification.message}</p>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
              
              <div className="flex gap-2">
                <Input
                  placeholder="Type a message..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                />
                <Button 
                  onClick={sendChatMessage} 
                  disabled={!chatMessage.trim() || sendingMessage}
                  size="sm"
                >
                  {sendingMessage ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
