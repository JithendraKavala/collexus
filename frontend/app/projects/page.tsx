'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Github, 
  ExternalLink, 
  Search, 
  Star, 
  GitFork, 
  Eye, 
  Calendar,
  Code,
  Lock,
  Globe,
  Users,
  TrendingUp,
  Filter
} from 'lucide-react'

interface PublicProject {
  id: number
  title: string
  description: string
  category: string
  technology: string[]
  status: 'planning' | 'in-progress' | 'completed' | 'on-hold'
  progress: number
  grade?: number
  facultyGuide: string
  members: string[]
  githubUrl?: string
  githubRepo?: string
  stars?: number
  forks?: number
  watchers?: number
  lastUpdated?: string
  topics?: string[]
  isPublic: boolean
  author: string
  createdAt: string
}

export default function PublicProjectsPage() {
  const [projects, setProjects] = useState<PublicProject[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('recent')

  useEffect(() => {
    const fetchPublicProjects = async () => {
      try {
        setLoading(true)
        
        // Mock public projects data - in real implementation, this would come from API
        const mockProjects: PublicProject[] = [
          {
            id: 1,
            title: 'Smart Library Management System',
            description: 'A comprehensive library management system with RFID integration and mobile app.',
            category: 'Web Application',
            technology: ['React', 'Node.js', 'MongoDB', 'Express'],
            status: 'completed',
            progress: 100,
            grade: 92,
            facultyGuide: 'Dr. Sarah Johnson',
            members: ['John Doe', 'Jane Smith', 'Mike Wilson'],
            githubUrl: 'https://github.com/example/library-management',
            githubRepo: 'example/library-management',
            stars: 45,
            forks: 12,
            watchers: 8,
            lastUpdated: '2024-01-15',
            topics: ['library', 'management', 'rfid', 'mobile'],
            isPublic: true,
            author: 'John Doe',
            createdAt: '2023-09-01'
          },
          {
            id: 2,
            title: 'AI-Powered Student Performance Predictor',
            description: 'Machine learning model to predict student academic performance using various factors.',
            category: 'Machine Learning',
            technology: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas'],
            status: 'in-progress',
            progress: 75,
            facultyGuide: 'Dr. Lisa Brown',
            members: ['Alice Johnson', 'Bob Smith'],
            githubUrl: 'https://github.com/example/student-predictor',
            githubRepo: 'example/student-predictor',
            stars: 23,
            forks: 5,
            watchers: 12,
            lastUpdated: '2024-01-20',
            topics: ['ai', 'machine-learning', 'education', 'prediction'],
            isPublic: true,
            author: 'Alice Johnson',
            createdAt: '2023-10-15'
          },
          {
            id: 3,
            title: 'IoT-Based Smart Campus Monitoring',
            description: 'Internet of Things system for monitoring campus infrastructure and environment.',
            category: 'IoT',
            technology: ['Arduino', 'Raspberry Pi', 'Python', 'MQTT'],
            status: 'completed',
            progress: 100,
            grade: 88,
            facultyGuide: 'Prof. Michael Chen',
            members: ['Charlie Davis', 'Diana Wilson'],
            githubUrl: 'https://github.com/example/smart-campus',
            githubRepo: 'example/smart-campus',
            stars: 67,
            forks: 18,
            watchers: 15,
            lastUpdated: '2024-01-10',
            topics: ['iot', 'sensors', 'monitoring', 'campus'],
            isPublic: true,
            author: 'Charlie Davis',
            createdAt: '2023-08-20'
          },
          {
            id: 4,
            title: 'Blockchain Voting System',
            description: 'Secure and transparent voting system using blockchain technology.',
            category: 'Blockchain',
            technology: ['Solidity', 'Web3.js', 'React', 'Ethereum'],
            status: 'in-progress',
            progress: 60,
            facultyGuide: 'Dr. Emily Rodriguez',
            members: ['Eve Martinez', 'Frank Thompson'],
            githubUrl: 'https://github.com/example/blockchain-voting',
            githubRepo: 'example/blockchain-voting',
            stars: 89,
            forks: 25,
            watchers: 22,
            lastUpdated: '2024-01-18',
            topics: ['blockchain', 'voting', 'security', 'ethereum'],
            isPublic: true,
            author: 'Eve Martinez',
            createdAt: '2023-11-01'
          }
        ]
        
        setProjects(mockProjects)
      } catch (error) {
        console.error('Failed to fetch public projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPublicProjects()
  }, [])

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
        return <Calendar className="h-4 w-4 text-blue-600" />
      case 'in-progress':
        return <TrendingUp className="h-4 w-4 text-yellow-600" />
      case 'completed':
        return <Star className="h-4 w-4 text-green-600" />
      case 'on-hold':
        return <Lock className="h-4 w-4 text-red-600" />
      default:
        return <Calendar className="h-4 w-4 text-gray-600" />
    }
  }

  const filteredAndSortedProjects = projects
    .filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.technology.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesCategory = categoryFilter === 'all' || project.category === categoryFilter
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter
      
      return matchesSearch && matchesCategory && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.lastUpdated || b.createdAt).getTime() - new Date(a.lastUpdated || a.createdAt).getTime()
        case 'stars':
          return (b.stars || 0) - (a.stars || 0)
        case 'progress':
          return b.progress - a.progress
        case 'alphabetical':
          return a.title.localeCompare(b.title)
        default:
          return 0
      }
    })

  const categories = Array.from(new Set(projects.map(p => p.category)))

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-center space-y-4">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-muted-foreground">Loading public projects...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Public Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore amazing projects created by students and researchers. Get inspired and learn from real-world implementations.
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{projects.length}</div>
              <p className="text-xs text-muted-foreground">Public projects</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Stars</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {projects.reduce((sum, p) => sum + (p.stars || 0), 0)}
              </div>
              <p className="text-xs text-muted-foreground">GitHub stars</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {projects.filter(p => p.status === 'in-progress').length}
              </div>
              <p className="text-xs text-muted-foreground">In development</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {projects.filter(p => p.status === 'completed').length}
              </div>
              <p className="text-xs text-muted-foreground">Finished projects</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters & Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects, technologies, or descriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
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
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="stars">Most Stars</SelectItem>
                  <SelectItem value="progress">Progress</SelectItem>
                  <SelectItem value="alphabetical">A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAndSortedProjects.map((project) => (
            <Card key={project.id} className="h-full flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
                  <div className="flex items-center gap-1 ml-2">
                    {getStatusIcon(project.status)}
                    <Badge className={getStatusColor(project.status)}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </Badge>
                  </div>
                </div>
                <CardDescription className="line-clamp-3">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col">
                {/* Technology Stack */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {project.technology.slice(0, 4).map((tech, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technology.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technology.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* GitHub Stats */}
                {project.githubUrl && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          <span>{project.stars || 0}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <GitFork className="h-3 w-3" />
                          <span>{project.forks || 0}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{project.watchers || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                {/* Author and Date */}
                <div className="text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1 mb-1">
                    <Users className="h-3 w-3" />
                    <span>By {project.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>Updated {new Date(project.lastUpdated || project.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-auto">
                  {project.githubUrl && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                      className="flex-1"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      View Code
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => window.open(`/projects/${project.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAndSortedProjects.length === 0 && (
          <div className="text-center py-12">
            <Globe className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Projects Found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or filters to find more projects.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}