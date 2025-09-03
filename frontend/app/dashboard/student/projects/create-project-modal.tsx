'use client'

import { useState, useEffect } from 'react'
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Github, 
  Plus, 
  Search, 
  Star, 
  GitFork, 
  Eye, 
  Code, 
  Calendar,
  User,
  ExternalLink,
  CheckCircle,
  Loader2
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string
  html_url: string
  clone_url: string
  language: string
  stargazers_count: number
  forks_count: number
  watchers_count: number
  created_at: string
  updated_at: string
  topics: string[]
  private: boolean
  owner: {
    login: string
    avatar_url: string
  }
}

interface CreateProjectModalProps {
  isOpen: boolean
  onClose: () => void
  onProjectCreated: (project: any) => void
  editingProject?: any | null
  onProjectUpdated?: (project: any) => void
}

export default function CreateProjectModal({ isOpen, onClose, onProjectCreated, editingProject, onProjectUpdated }: CreateProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'github' | 'manual'>('github')
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([])
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  
  // Manual project form
  const [manualProject, setManualProject] = useState({
    title: '',
    description: '',
    category: '',
    technology: '',
    startDate: '',
    endDate: '',
    facultyGuide: '',
    members: ''
  })

  useEffect(() => {
    if (isOpen && activeTab === 'github') {
      fetchGithubRepos()
    }
  }, [isOpen, activeTab])

  useEffect(() => {
    if (editingProject) {
      setActiveTab('manual')
      setManualProject({
        title: editingProject.title || '',
        description: editingProject.description || '',
        category: editingProject.category || '',
        technology: editingProject.technology?.join(', ') || '',
        startDate: editingProject.startDate || '',
        endDate: editingProject.endDate || '',
        facultyGuide: editingProject.facultyGuide || '',
        members: editingProject.members?.join(', ') || ''
      })
    } else {
      setManualProject({
        title: '',
        description: '',
        category: '',
        technology: '',
        startDate: '',
        endDate: '',
        facultyGuide: '',
        members: ''
      })
    }
  }, [editingProject])

  const fetchGithubRepos = async () => {
    try {
      setLoading(true)
      const storedAccount = localStorage.getItem('githubAccount')
      if (!storedAccount) {
        toast.error('Please connect your GitHub account first')
        setActiveTab('manual')
        return
      }

      const account = JSON.parse(storedAccount)
      const response = await fetch(`/api/projects/github/repos?visibility=all&access_token=${account.accessToken}`)
      
      if (response.ok) {
        const repos = await response.json()
        setGithubRepos(repos)
      } else {
        toast.error('Failed to fetch GitHub repositories')
      }
    } catch (error) {
      console.error('Error fetching GitHub repos:', error)
      toast.error('Failed to fetch GitHub repositories')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateFromGithub = async () => {
    if (!selectedRepo) {
      toast.error('Please select a repository')
      return
    }

    try {
      setLoading(true)
      
      // Create project from GitHub repository
      const project = {
        title: selectedRepo.name,
        description: selectedRepo.description || 'No description available',
        category: 'GitHub Project',
        technology: [selectedRepo.language].filter(Boolean),
        startDate: new Date(selectedRepo.created_at).toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0], // Current date as end date
        status: 'in-progress',
        progress: 75, // Default progress for GitHub projects
        facultyGuide: 'Self-guided',
        members: [selectedRepo.owner.login],
        githubUrl: selectedRepo.html_url,
        githubRepo: selectedRepo.full_name,
        stars: selectedRepo.stargazers_count,
        forks: selectedRepo.forks_count,
        watchers: selectedRepo.watchers_count,
        lastUpdated: selectedRepo.updated_at,
        topics: selectedRepo.topics || []
      }

      // In a real implementation, this would save to the database
      console.log('Creating project from GitHub:', project)
      
      toast.success('Project created successfully from GitHub repository!')
      onProjectCreated(project)
      onClose()
      
    } catch (error) {
      console.error('Error creating project:', error)
      toast.error('Failed to create project')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateManual = async () => {
    if (!manualProject.title || !manualProject.description) {
      toast.error('Please fill in required fields')
      return
    }

    try {
      setLoading(true)
      
      const project = {
        id: editingProject?.id || Date.now(),
        title: manualProject.title,
        description: manualProject.description,
        category: manualProject.category || 'Academic Project',
        technology: manualProject.technology.split(',').map(t => t.trim()).filter(Boolean),
        startDate: manualProject.startDate || new Date().toISOString().split('T')[0],
        endDate: manualProject.endDate || new Date().toISOString().split('T')[0],
        status: editingProject?.status || 'planning',
        progress: editingProject?.progress || 0,
        facultyGuide: manualProject.facultyGuide || 'TBD',
        members: manualProject.members.split(',').map(m => m.trim()).filter(Boolean),
        // Preserve GitHub data if editing
        ...(editingProject?.githubUrl && { githubUrl: editingProject.githubUrl }),
        ...(editingProject?.githubRepo && { githubRepo: editingProject.githubRepo }),
        ...(editingProject?.stars && { stars: editingProject.stars }),
        ...(editingProject?.forks && { forks: editingProject.forks }),
        ...(editingProject?.watchers && { watchers: editingProject.watchers }),
        ...(editingProject?.lastUpdated && { lastUpdated: editingProject.lastUpdated }),
        ...(editingProject?.topics && { topics: editingProject.topics })
      }

      console.log(editingProject ? 'Updating project:' : 'Creating manual project:', project)
      
      if (editingProject && onProjectUpdated) {
        onProjectUpdated(project)
        toast.success('Project updated successfully!')
      } else {
        onProjectCreated(project)
        toast.success('Manual project created successfully!')
      }
      onClose()
      
    } catch (error) {
      console.error('Error creating/updating project:', error)
      toast.error('Failed to create/update project')
    } finally {
      setLoading(false)
    }
  }

  const filteredRepos = githubRepos.filter(repo => 
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editingProject ? 'Edit Project' : 'Create New Project'}</DialogTitle>
          <DialogDescription>
            {editingProject ? 'Update your project details' : 'Create a new project by importing from GitHub or adding manually'}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'github' | 'manual')}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="github" className="flex items-center gap-2">
              <Github className="h-4 w-4" />
              From GitHub
            </TabsTrigger>
            <TabsTrigger value="manual" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Manual Entry
            </TabsTrigger>
          </TabsList>

          <TabsContent value="github" className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search repositories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
              <Button variant="outline" onClick={fetchGithubRepos} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Refresh'}
              </Button>
            </div>

            <div className="grid gap-4 max-h-96 overflow-y-auto">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span className="ml-2">Loading repositories...</span>
                </div>
              ) : filteredRepos.length === 0 ? (
                <div className="text-center py-8">
                  <Github className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No repositories found</p>
                </div>
              ) : (
                filteredRepos.map((repo) => (
                  <div
                    key={repo.id}
                    className={`group cursor-pointer transition-all duration-200 rounded-lg border-2 p-4 ${
                      selectedRepo?.id === repo.id 
                        ? 'border-primary bg-primary/5 shadow-md' 
                        : 'border-transparent hover:border-border hover:bg-muted/30 hover:shadow-sm'
                    }`}
                    onClick={() => setSelectedRepo(repo)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-base group-hover:text-primary transition-colors">
                            {repo.name}
                          </h4>
                          {repo.private && (
                            <Badge variant="outline" className="text-xs px-2 py-0.5">
                              Private
                            </Badge>
                          )}
                          {repo.language && (
                            <Badge variant="secondary" className="text-xs px-2 py-0.5">
                              {repo.language}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {repo.description || 'No description available'}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(repo.html_url, '_blank')
                        }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          <span>{repo.stargazers_count}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <GitFork className="h-3 w-3" />
                          <span>{repo.forks_count}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{repo.watchers_count}</span>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(repo.updated_at).toLocaleDateString()}
                      </div>
                    </div>
                    
                    {repo.topics && repo.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {repo.topics.slice(0, 4).map((topic) => (
                          <Badge key={topic} variant="secondary" className="text-xs px-2 py-0.5">
                            {topic}
                          </Badge>
                        ))}
                        {repo.topics.length > 4 && (
                          <Badge variant="secondary" className="text-xs px-2 py-0.5">
                            +{repo.topics.length - 4}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="manual" className="space-y-4">
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Project Title *</Label>
                  <Input
                    id="title"
                    placeholder="Enter project title"
                    value={manualProject.title}
                    onChange={(e) => setManualProject({...manualProject, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    placeholder="e.g., Web Application, Mobile App"
                    value={manualProject.category}
                    onChange={(e) => setManualProject({...manualProject, category: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project..."
                  value={manualProject.description}
                  onChange={(e) => setManualProject({...manualProject, description: e.target.value})}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="technology">Technologies (comma-separated)</Label>
                <Input
                  id="technology"
                  placeholder="React, Node.js, MongoDB"
                  value={manualProject.technology}
                  onChange={(e) => setManualProject({...manualProject, technology: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={manualProject.startDate}
                    onChange={(e) => setManualProject({...manualProject, startDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={manualProject.endDate}
                    onChange={(e) => setManualProject({...manualProject, endDate: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="facultyGuide">Faculty Guide</Label>
                  <Input
                    id="facultyGuide"
                    placeholder="Faculty member name"
                    value={manualProject.facultyGuide}
                    onChange={(e) => setManualProject({...manualProject, facultyGuide: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="members">Team Members (comma-separated)</Label>
                  <Input
                    id="members"
                    placeholder="John Doe, Jane Smith"
                    value={manualProject.members}
                    onChange={(e) => setManualProject({...manualProject, members: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button 
            onClick={activeTab === 'github' ? handleCreateFromGithub : handleCreateManual}
            disabled={loading || (activeTab === 'github' && !selectedRepo)}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                {editingProject ? 'Updating...' : 'Creating...'}
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" />
                {editingProject ? 'Update Project' : 'Create Project'}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
