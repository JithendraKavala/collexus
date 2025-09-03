'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Github, Link as LinkIcon, ExternalLink, RefreshCw } from 'lucide-react'
import { toast } from 'react-hot-toast'

interface GitHubAccount {
  id: string
  username: string
  avatarUrl?: string
  linkedAt: string
  lastSyncAt?: string
  revoked: boolean
}

interface GitHubStatusCardProps {
  githubAccount?: GitHubAccount
}

export default function GitHubStatusCard({ githubAccount }: GitHubStatusCardProps) {
  const [loading, setLoading] = useState(false)

  const handleConnectGithub = async () => {
    setLoading(true)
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
      setLoading(false)
    }
  }

  const handleSyncGithub = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/projects/github/sync', {
        method: 'POST'
      })

      if (response.ok) {
        toast.success('GitHub repositories synced successfully')
      }
    } catch (error) {
      console.error('Error syncing GitHub:', error)
      toast.error('Failed to sync GitHub repositories')
    } finally {
      setLoading(false)
    }
  }

  if (githubAccount) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Github className="h-5 w-5" />
            GitHub Connected
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={githubAccount.avatarUrl} />
              <AvatarFallback>
                {githubAccount.username?.charAt(0) || 'G'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-medium">@{githubAccount.username}</p>
              <p className="text-sm text-muted-foreground">
                Connected since {new Date(githubAccount.linkedAt).toLocaleDateString()}
              </p>
            </div>
            <Badge variant="secondary">Connected</Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              onClick={handleSyncGithub} 
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Syncing...' : 'Sync'}
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a href={`https://github.com/${githubAccount.username}`} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                View
              </a>
            </Button>
            <Button size="sm" variant="outline" asChild>
              <a href="/dashboard/student/github">
                Manage
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Github className="h-5 w-5" />
          GitHub Integration
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center space-y-4">
          <div className="text-muted-foreground">
            <Github className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">
              Connect your GitHub account to showcase your projects and repositories.
            </p>
          </div>
          <Button 
            onClick={handleConnectGithub} 
            disabled={loading}
            className="w-full"
          >
            <LinkIcon className="h-4 w-4 mr-2" />
            {loading ? 'Connecting...' : 'Connect GitHub'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
