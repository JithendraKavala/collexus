'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Heart, MessageCircle, Star, ExternalLink, Github, Calendar, User, Users, Share2, ArrowLeft } from 'lucide-react'
import { Project, ProjectComment, CreateCommentRequest } from '@/lib/types/projects'
import { useAuth } from '@/lib/hooks/useAuth'
import { toast } from 'react-hot-toast'
import ProjectComments from './ProjectComments'
import ProjectCollaborators from './ProjectCollaborators'

interface ProjectDetailsProps {
  slug: string
}

export default function ProjectDetails({ slug }: ProjectDetailsProps) {
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [liking, setLiking] = useState(false)
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    fetchProject()
  }, [slug])

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/public/projects/${slug}`)
      if (!response.ok) {
        if (response.status === 404) {
          router.push('/projects')
          return
        }
        throw new Error('Failed to fetch project')
      }
      const data = await response.json()
      setProject(data)
    } catch (error) {
      console.error('Error fetching project:', error)
      toast.error('Failed to load project')
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error('Please log in to like projects')
      return
    }

    setLiking(true)
    try {
      const response = await fetch(`/api/projects/${project?.id}/like`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) throw new Error('Failed to toggle like')

      const liked = await response.json()
      
      setProject(prev => prev ? {
        ...prev,
        userLiked: liked,
        likesCount: liked ? (prev.likesCount || 0) + 1 : (prev.likesCount || 0) - 1
      } : null)

      toast.success(liked ? 'Project liked!' : 'Like removed')
    } catch (error) {
      console.error('Error toggling like:', error)
      toast.error('Failed to update like')
    } finally {
      setLiking(false)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: project?.title,
          text: project?.shortDesc,
          url: window.location.href,
        })
      } catch (error) {
        // User cancelled sharing
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
  }

  if (loading) {
    return <div>Loading...</div>
  }

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The project you're looking for doesn't exist or has been removed.
          </p>
          <Button asChild>
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Back Button */}
        <Button variant="ghost" asChild>
          <Link href="/projects">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Link>
        </Button>

        {/* Hero Section */}
        <div className="space-y-6">
          {/* Title and Meta */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">{project.title}</h1>
                {project.shortDesc && (
                  <p className="text-xl text-muted-foreground">{project.shortDesc}</p>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant={project.userLiked ? "default" : "outline"}
                  size="sm"
                  onClick={handleLike}
                  disabled={liking}
                >
                  <Heart className={`h-4 w-4 mr-2 ${project.userLiked ? 'fill-current' : ''}`} />
                  {project.likesCount || 0}
                </Button>
                
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Tags */}
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Meta Info */}
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>By {project.ownerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                <span>{project.commentsCount || 0} comments</span>
              </div>
              {project.githubStats?.stars && (
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  <span>{project.githubStats.stars} stars</span>
                </div>
              )}
            </div>
          </div>

          {/* Cover Image */}
          {project.coverUrl && (
            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden bg-muted">
              <img
                src={project.coverUrl}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Content */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="description" className="w-full">
              <TabsList>
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="comments">Comments ({project.commentsCount || 0})</TabsTrigger>
              </TabsList>
              
              <TabsContent value="description" className="space-y-6">
                {/* Description */}
                {project.descMarkdown && (
                  <Card>
                    <CardContent className="pt-6">
                      <div 
                        className="prose prose-sm max-w-none dark:prose-invert"
                        dangerouslySetInnerHTML={{ __html: project.descMarkdown }}
                      />
                    </CardContent>
                  </Card>
                )}

                {/* Gallery */}
                {project.galleryJson && project.galleryJson.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Gallery</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {project.galleryJson.map((imageUrl, index) => (
                          <div key={index} className="aspect-square rounded-lg overflow-hidden bg-muted">
                            <img
                              src={imageUrl}
                              alt={`Gallery image ${index + 1}`}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                            />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
              
              <TabsContent value="comments">
                <ProjectComments projectId={project.id} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {project.liveUrl && (
                  <Button asChild className="w-full">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Live Demo
                    </a>
                  </Button>
                )}
                
                {project.repoUrl && (
                  <Button variant="outline" asChild className="w-full">
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      View Source Code
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Project Info */}
            <Card>
              <CardHeader>
                <CardTitle>Project Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Type</span>
                    <Badge variant="outline">{project.sourceType}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <Badge variant={project.status === 'ACTIVE' ? 'default' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Visibility</span>
                    <Badge variant={project.visibility === 'PUBLIC' ? 'default' : 'secondary'}>
                      {project.visibility}
                    </Badge>
                  </div>
                  {project.featured && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Featured</span>
                      <Badge variant="default">⭐ Featured</Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* GitHub Stats */}
            {project.githubStats && (
              <Card>
                <CardHeader>
                  <CardTitle>GitHub Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Stars</span>
                    <span className="font-medium">{project.githubStats.stars}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Forks</span>
                    <span className="font-medium">{project.githubStats.forks}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Watchers</span>
                    <span className="font-medium">{project.githubStats.watchers}</span>
                  </div>
                  {project.githubStats.primaryLanguage && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Language</span>
                      <span className="font-medium">{project.githubStats.primaryLanguage}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Collaborators */}
            {project.collaborators && project.collaborators.length > 0 && (
              <ProjectCollaborators collaborators={project.collaborators} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
