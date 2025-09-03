'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Github, Link as LinkIcon, Unlink, RefreshCw, ExternalLink } from 'lucide-react'
import { ExternalAccount } from '@/lib/types/projects'
import { toast } from 'react-hot-toast'

interface GitHubIntegrationCardProps {
  onReposImported?: () => void
}

export default function GitHubIntegrationCard({ onReposImported }: GitHubIntegrationCardProps) {
  const [githubAccount, setGithubAccount] = useState<ExternalAccount | null>(null)
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)

  useEffect(() => {
    fetchGithubStatus()
  }, [])

  const fetchGithubStatus = async () => {
    try {
      const response = await fetch('/api/projects/github/status')
      if (response.ok) {
        const account = await response.json()
        setGithubAccount(account)
      }
    } catch (error) {
      console.error('Error fetching GitHub status:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleConnectGithub = async () => {
    try {
      const response = await fetch('/api/projects/oauth/github/start')
      if (response.ok) {
        const { authUrl } = await response.json()
        window.location.href = authUrl
      }
    } catch (error) {
      console.error('Error starting GitHub OAuth:', error)
      toast.error('Failed to start GitHub connection')
    }
  }

  const handleUnlinkGithub = async () => {
    if (!confirm('Are you sure you want to unlink your GitHub account?')) return

    try {
      const response = await fetch('/api/projects/github/unlink', {
        method: 'POST'
      })

      if (response.ok) {
        setGithubAccount(null)
        toast.success('GitHub account unlinked successfully')
      }
    } catch (error) {
      console.error('Error unlinking GitHub:', error)
      toast.error('Failed to unlink GitHub account')
    }
  }

  const handleSyncRepos = async () => {
    setSyncing(true)
    try {
      const response = await fetch('/api/projects/github/sync', {
        method: 'POST'
      })

      if (response.ok) {
        toast.success('Repositories synced successfully')
        onReposImported?.()
      }
    } catch (error) {
      console.error('Error syncing repositories:', error)
      toast.error('Failed to sync repositories')
    } finally {
      setSyncing(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Github className="h-5 w-5" />
            GitHub Integration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-4 bg-muted rounded w-1/2" />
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
        {githubAccount ? (
          <div className="space-y-4">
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
              <Button size="sm" onClick={handleSyncRepos} disabled={syncing}>
                <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                {syncing ? 'Syncing...' : 'Sync Repos'}
              </Button>
              <Button size="sm" variant="outline" asChild>
                <a href={`https://github.com/${githubAccount.username}`} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Profile
                </a>
              </Button>
              <Button size="sm" variant="destructive" onClick={handleUnlinkGithub}>
                <Unlink className="h-4 w-4 mr-2" />
                Unlink
              </Button>
            </div>

            <div className="pt-2 border-t">
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a href="/dashboard/projects/github">
                  Manage GitHub Integration
                </a>
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="text-muted-foreground">
              <Github className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">
                Connect your GitHub account to import repositories and showcase your work.
              </p>
            </div>
            <Button onClick={handleConnectGithub} className="w-full">
              <LinkIcon className="h-4 w-4 mr-2" />
              Connect GitHub Account
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
