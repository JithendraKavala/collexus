'use client'

import { useState, useEffect } from 'react'
import { 
  FolderOpen,
  User,
  Calendar,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertCircle,
  Eye,
  Download,
  Search,
  Star,
  Code,
  Github,
  ExternalLink,
  GitFork,
  Plus,
  RefreshCw,
  Edit,
  Trash2,
  Users
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import CreateProjectModal from '../create-project-modal'
import EnhancedContributorModal from './enhanced-contributor-modal'


interface StudentProject {
  id: number
  title: string
  description: string
  category: string
  technology: string[]
  startDate: string
  endDate: string
  status: 'planning' | 'in-progress' | 'completed' | 'on-hold'
  progress: number
  grade?: number
  facultyGuide: string
  members: string[]
  // GitHub integration fields
  githubUrl?: string
  githubRepo?: string
  stars?: number
  forks?: number
  watchers?: number
  lastUpdated?: string
  topics?: string[]
}

interface ProjectStats {
  totalProjects: number
  activeProjects: number
  completedProjects: number
  averageGrade: number
}

export default function MyProjectsPage() {
  const [projects, setProjects] = useState<StudentProject[]>([])
  const [stats, setStats] = useState<ProjectStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingProject, setEditingProject] = useState<StudentProject | null>(null)
  const [showContributorModal, setShowContributorModal] = useState(false)
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null)


  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const mockProjects: StudentProject[] = [
          {
            id: 1,
            title: 'Smart Library Management System',
            description: 'A comprehensive library management system with RFID integration and mobile app.',
            category: 'Web Application',
            technology: ['React', 'Node.js', 'MongoDB', 'Express'],
            startDate: '2024-01-15',
            endDate: '2024-05-15',
            status: 'in-progress',
            progress: 65,
            facultyGuide: 'Dr. Sarah Johnson',
            members: ['John Doe', 'Jane Smith', 'Mike Wilson']
          },
          {
            id: 2,
            title: 'AI-Powered Student Performance Predictor',
            description: 'Machine learning model to predict student academic performance.',
            category: 'Machine Learning',
            technology: ['Python', 'TensorFlow', 'Scikit-learn'],
            startDate: '2024-02-01',
            endDate: '2024-06-01',
            status: 'planning',
            progress: 25,
            facultyGuide: 'Dr. Lisa Brown',
            members: ['John Doe', 'Alice Johnson']
          },
          {
            id: 3,
            title: 'IoT-Based Smart Campus Monitoring',
            description: 'Internet of Things system for monitoring campus infrastructure.',
            category: 'IoT',
            technology: ['Arduino', 'Raspberry Pi', 'Python'],
            startDate: '2023-09-01',
            endDate: '2024-01-15',
            status: 'completed',
            progress: 100,
            grade: 92,
            facultyGuide: 'Prof. Michael Chen',
            members: ['John Doe', 'Bob Davis']
          }
        ]

        // Add GitHub projects if available
        const storedAccount = localStorage.getItem('githubAccount')
        if (storedAccount) {
          try {
            const account = JSON.parse(storedAccount)
            const reposResponse = await fetch(`/api/projects/github/repos?visibility=all&access_token=${account.accessToken}`)
            if (reposResponse.ok) {
              const repos = await reposResponse.json()
              // Convert all GitHub repositories to projects (not just top 3)
              const githubProjects = repos.map((repo: any, index: number) => ({
                id: 1000 + index,
                title: repo.name,
                description: repo.description || 'GitHub repository project',
                category: 'GitHub Project',
                technology: [repo.language].filter(Boolean),
                startDate: new Date(repo.created_at).toISOString().split('T')[0],
                endDate: new Date().toISOString().split('T')[0],
                status: 'in-progress' as const,
                progress: 75,
                facultyGuide: 'Self-guided',
                members: [repo.owner.login],
                githubUrl: repo.html_url,
                githubRepo: repo.full_name,
                stars: repo.stargazers_count,
                forks: repo.forks_count,
                watchers: repo.watchers_count,
                lastUpdated: repo.updated_at,
                topics: repo.topics || []
              }))
              // Prioritize GitHub projects by putting them first
              mockProjects.unshift(...githubProjects)
            }
          } catch (error) {
            console.error('Error fetching GitHub repos for projects:', error)
          }
        }
        
        const mockStats: ProjectStats = {
          totalProjects: mockProjects.length,
          activeProjects: mockProjects.filter(p => p.status === 'in-progress' || p.status === 'planning').length,
          completedProjects: mockProjects.filter(p => p.status === 'completed').length,
          averageGrade: 92
        }
        
        setProjects(mockProjects)
        setStats(mockStats)
      } catch (error) {
        console.error('Failed to fetch projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const handleProjectCreated = (newProject: StudentProject) => {
    setProjects(prev => [newProject, ...prev])
    // Update stats
    setStats(prev => prev ? {
      ...prev,
      totalProjects: prev.totalProjects + 1,
      activeProjects: prev.activeProjects + 1
    } : null)
  }

  const handleEditProject = (project: StudentProject) => {
    setEditingProject(project)
  }

  const handleDeleteProject = (projectId: number) => {
    if (confirm('Are you sure you want to delete this project?')) {
      setProjects(prev => prev.filter(p => p.id !== projectId))
      // Update stats
      setStats(prev => prev ? {
        ...prev,
        totalProjects: prev.totalProjects - 1,
        activeProjects: prev.activeProjects - 1
      } : null)
    }
  }

  const handleProjectUpdated = (updatedProject: StudentProject) => {
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p))
    setEditingProject(null)
  }

  const handleAddContributors = (project: StudentProject) => {
    // Open contributor management modal
    setSelectedProject(project)
    setShowContributorModal(true)
  }



  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'on-hold':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'planning':
        return <Clock className="h-4 w-4 text-blue-600" />
      case 'in-progress':
        return <TrendingUp className="h-4 w-4 text-yellow-600" />
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'on-hold':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.facultyGuide.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesStatus && matchesSearch
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading projects...</p>
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <FolderOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Projects Not Found</h3>
        <p className="text-muted-foreground">Unable to load project information.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Projects</h1>
          <p className="text-muted-foreground">
            View and manage your academic projects
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            View All
          </Button>
          <Button size="sm" onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Project Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <FolderOpen className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.totalProjects}</div>
            <p className="text-xs text-muted-foreground">
              All projects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <TrendingUp className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.activeProjects}</div>
            <p className="text-xs text-muted-foreground">
              Currently working
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.completedProjects}</div>
            <p className="text-xs text-muted-foreground">
              Finished projects
            </p>
          </CardContent>
        </Card>


      </div>

      {/* Project List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Project List</CardTitle>
              <CardDescription>
                All your academic projects and their details
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="group hover:shadow-lg transition-all duration-200 border shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <a 
                          href={`/projects/${project.id}`}
                          className="text-lg font-semibold hover:text-primary transition-colors cursor-pointer group-hover:text-primary"
                        >
                          {project.title}
                        </a>
                        {getStatusIcon(project.status)}
                        <Badge className={getStatusColor(project.status)}>
                          {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{project.description}</p>
                      
                      {/* Project Details */}
                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <User className="h-3 w-3" />
                            <span>Guide:</span>
                            <a href={`/profiles/faculty/1`} className="text-primary hover:text-primary/80">
                              {project.facultyGuide}
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Code className="h-3 w-3" />
                            <span>Category:</span>
                            <span>{project.category}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>Duration:</span>
                            <span>
                              {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Users className="h-3 w-3" />
                            <span>Team:</span>
                            <span>{project.members.length} members</span>
                          </div>
                          {project.githubUrl && (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Github className="h-3 w-3" />
                              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80">
                                View on GitHub
                              </a>
                            </div>
                          )}
                          {project.lastUpdated && (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>Updated:</span>
                              <span>{new Date(project.lastUpdated).toLocaleDateString()}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  {/* Technology Stack */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technology.slice(0, 8).map((tech, index) => (
                        <Badge key={index} variant="secondary" className="text-xs px-2 py-1">
                          {tech}
                        </Badge>
                      ))}
                      {project.technology.length > 8 && (
                        <Badge variant="secondary" className="text-xs px-2 py-1">
                          +{project.technology.length - 8}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Team Members */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium mb-2">Team Members</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.members.slice(0, 4).map((member, index) => (
                        <div key={index} className="flex items-center gap-1 bg-muted rounded-full px-2 py-1">
                          <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center text-xs text-primary-foreground font-medium">
                            {member.charAt(0).toUpperCase()}
                          </div>
                          <a 
                            href={`/profiles/student/${index + 1}`} 
                            className="text-xs text-primary hover:text-primary/80"
                          >
                            {member}
                          </a>
                        </div>
                      ))}
                      {project.members.length > 4 && (
                        <div className="flex items-center gap-1 bg-muted rounded-full px-2 py-1">
                          <span className="text-xs text-muted-foreground">+{project.members.length - 4} more</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* GitHub Stats */}
                  {project.githubUrl && (
                    <div className="mb-4">
                      <h4 className="text-sm font-medium mb-2">GitHub Stats</h4>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        {project.stars !== undefined && (
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            <span>{project.stars} stars</span>
                          </span>
                        )}
                        {project.forks !== undefined && (
                          <span className="flex items-center gap-1">
                            <GitFork className="h-3 w-3" />
                            <span>{project.forks} forks</span>
                          </span>
                        )}
                        {project.watchers !== undefined && (
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            <span>{project.watchers} watchers</span>
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleEditProject(project)}
                        className="h-8 px-2"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleAddContributors(project)}
                        className="h-8 px-2"
                      >
                        <Users className="h-4 w-4" />
                      </Button>
                      {project.githubUrl && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => window.open(project.githubUrl, '_blank')}
                          className="h-8 px-2"
                        >
                          <Github className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDeleteProject(project.id)}
                        className="h-8 px-2 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {filteredProjects.length === 0 && (
              <div className="text-center py-8">
                <FolderOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No projects found for the selected criteria.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Create Project Modal */}
      <CreateProjectModal
        isOpen={showCreateModal || editingProject !== null}
        onClose={() => {
          setShowCreateModal(false)
          setEditingProject(null)
        }}
        onProjectCreated={handleProjectCreated}
        editingProject={editingProject}
        onProjectUpdated={handleProjectUpdated}
      />

              {/* Enhanced Contributor Management Modal */}
        {selectedProject && (
          <EnhancedContributorModal
            isOpen={showContributorModal}
            onClose={() => {
              setShowContributorModal(false)
              setSelectedProject(null)
            }}
            project={selectedProject}
            onContributorsUpdated={(contributors: any[]) => {
              // Update project with new contributors
              console.log('Contributors updated:', contributors)
            }}
          />
        )}

    </div>
  )
}
