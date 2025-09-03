'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Heart, MessageCircle, Star, ExternalLink, Github } from 'lucide-react'
import { Project } from '@/lib/types/projects'

interface ProjectsListProps {
  initialProjects?: Project[]
}

export default function ProjectsList({ initialProjects = [] }: ProjectsListProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const searchParams = useSearchParams()

  const fetchProjects = async (pageNum: number = 1, reset: boolean = false) => {
    setLoading(true)
    try {
      const params = new URLSearchParams(searchParams.toString())
      params.set('page', pageNum.toString())
      params.set('size', '12')

      const response = await fetch(`/api/public/projects?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch projects')

      const data = await response.json()
      const newProjects = data.content || []

      if (reset) {
        setProjects(newProjects)
      } else {
        setProjects(prev => [...prev, ...newProjects])
      }

      setHasMore(!data.last)
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects(1, true)
    setPage(1)
  }, [searchParams])

  const loadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchProjects(nextPage, false)
  }

  if (projects.length === 0 && !loading) {
    return (
      <div className="text-center py-12">
        <div className="text-muted-foreground mb-4">
          <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">No projects found</h3>
          <p>Try adjusting your search criteria or check back later for new projects.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Load More Button */}
      {hasMore && (
        <div className="text-center pt-8">
          <Button 
            onClick={loadMore} 
            disabled={loading}
            variant="outline"
            size="lg"
          >
            {loading ? 'Loading...' : 'Load More Projects'}
          </Button>
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-200 border-border">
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
          
          {/* Source Badge */}
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="text-xs">
              {project.sourceType === 'GITHUB' ? (
                <Github className="h-3 w-3 mr-1" />
              ) : (
                <Star className="h-3 w-3 mr-1" />
              )}
              {project.sourceType}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Title and Description */}
        <div className="space-y-3 mb-4">
          <h3 className="font-semibold text-lg leading-tight line-clamp-2">
            <Link 
              href={`/projects/${project.slug}`}
              className="hover:text-primary transition-colors"
            >
              {project.title}
            </Link>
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

        {/* Stats and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Heart className="h-4 w-4" />
              <span>{project.likesCount || 0}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              <span>{project.commentsCount || 0}</span>
            </div>
            {project.githubStats?.stars && (
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4" />
                <span>{project.githubStats.stars}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <Button size="sm" variant="ghost" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            )}
            {project.repoUrl && (
              <Button size="sm" variant="ghost" asChild>
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Owner Info */}
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
          <Avatar className="h-8 w-8">
            <AvatarImage src={`/api/avatar/${project.ownerUserId}`} />
            <AvatarFallback>
              {project.ownerName?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {project.ownerName}
            </p>
            <p className="text-xs text-muted-foreground">
              {new Date(project.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
