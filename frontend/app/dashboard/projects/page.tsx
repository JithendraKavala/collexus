'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Plus, Search, Github, Star, Eye, EyeOff, Archive, Edit, Trash2, ExternalLink } from 'lucide-react'
import { Project } from '@/lib/types/projects'
import { useAuth } from '@/lib/hooks/useAuth'
import { toast } from 'react-hot-toast'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import GitHubIntegrationCard from './components/GitHubIntegrationCard'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }
    fetchProjects()
  }, [isAuthenticated, router])

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects/mine?page=0&size=100')
      if (!response.ok) throw new Error('Failed to fetch projects')
      
      const data = await response.json()
      setProjects(data.content || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
      toast.error('Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProject = async (projectId: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('Failed to delete project')

      setProjects(prev => prev.filter(p => p.id !== projectId))
      toast.success('Project deleted successfully')
    } catch (error) {
      console.error('Error deleting project:', error)
      toast.error('Failed to delete project')
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.shortDesc?.toLowerCase().includes(searchTerm.toLowerCase())
    
    switch (activeTab) {
      case 'pinned':
        return matchesSearch && project.pinnedOnProfile
      case 'drafts':
        return matchesSearch && project.status === 'DRAFT'
      case 'archived':
        return matchesSearch && project.status === 'ARCHIVED'
      default:
        return matchesSearch
    }
  })

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/4" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-64 bg-muted rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Projects</h1>
            <p className="text-muted-foreground">
              Manage your projects and showcase your work
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/dashboard/projects/github">
                <Github className="h-4 w-4 mr-2" />
                Import from GitHub
              </Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/projects/new">
                <Plus className="h-4 w-4 mr-2" />
                New Project
              </Link>
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* GitHub Integration Card */}
        <GitHubIntegrationCard onReposImported={fetchProjects} />

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All ({projects.length})</TabsTrigger>
            <TabsTrigger value="pinned">Pinned ({projects.filter(p => p.pinnedOnProfile).length})</TabsTrigger>
            <TabsTrigger value="drafts">Drafts ({projects.filter(p => p.status === 'DRAFT').length})</TabsTrigger>
            <TabsTrigger value="archived">Archived ({projects.filter(p => p.status === 'ARCHIVED').length})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-muted-foreground mb-4">
                  <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No projects found</h3>
                  <p>
                    {activeTab === 'all' 
                      ? "You haven't created any projects yet. Start by creating your first project!"
                      : `No ${activeTab} projects found.`
                    }
                  </p>
                </div>
                {activeTab === 'all' && (
                  <Button asChild>
                    <Link href="/dashboard/projects/new">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Your First Project
                    </Link>
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onDelete={handleDeleteProject}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function ProjectCard({ project, onDelete }: { project: Project, onDelete: (id: string) => void }) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-200">
      <CardHeader className="p-0">
        {/* Cover Image */}
        <div className="relative h-48 bg-muted rounded-t-lg overflow-hidden">
          {project.coverUrl ? (
            <img
              src={project.coverUrl}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
              <Star className="h-12 w-12 text-primary/30" />
            </div>
          )}
          
          {/* Status Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant={project.status === 'ACTIVE' ? 'default' : 'secondary'}>
              {project.status}
            </Badge>
            {project.pinnedOnProfile && (
              <Badge variant="outline">📌 Pinned</Badge>
            )}
          </div>

          {/* Actions Menu */}
          <div className="absolute top-3 right-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-background/80 hover:bg-background">
                  <Edit className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href={`/dashboard/projects/${project.id}/edit`}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/projects/${project.slug}`} target="_blank">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Public
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onDelete(project.id)}
                  className="text-red-600"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Title and Description */}
        <div className="space-y-3 mb-4">
          <h3 className="font-semibold text-lg leading-tight line-clamp-2">
            {project.title}
          </h3>
          
          {project.shortDesc && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {project.shortDesc}
            </p>
          )}
        </div>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {project.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {project.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{project.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4" />
              <span>{project.likesCount || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span>{project.commentsCount || 0}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            {project.visibility === 'PUBLIC' ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4" />
            )}
            <span className="text-xs">{project.visibility}</span>
          </div>
        </div>

        {/* Updated Date */}
        <p className="text-xs text-muted-foreground">
          Updated {new Date(project.updatedAt).toLocaleDateString()}
        </p>
      </CardContent>
    </Card>
  )
}
