'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  RefreshCw, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Github,
  Star,
  GitFork,
  Eye,
  Code,
  Calendar,
  ExternalLink
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string
  html_url: string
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

interface SyncRepositoriesProps {
  onReposSynced: (repos: GitHubRepo[]) => void
}

export default function SyncRepositories({ onReposSynced }: SyncRepositoriesProps) {
  const [syncing, setSyncing] = useState(false)
  const [lastSync, setLastSync] = useState<Date | null>(null)
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle')
  const [repos, setRepos] = useState<GitHubRepo[]>([])

  const syncRepositories = async () => {
    try {
      setSyncing(true)
      setSyncStatus('syncing')
      
      const storedAccount = localStorage.getItem('githubAccount')
      if (!storedAccount) {
        toast.error('Please connect your GitHub account first')
        setSyncStatus('error')
        return
      }

      const account = JSON.parse(storedAccount)
      const response = await fetch(`/api/projects/github/repos?visibility=all&access_token=${account.accessToken}`)
      
      if (response.ok) {
        const fetchedRepos = await response.json()
        setRepos(fetchedRepos)
        setLastSync(new Date())
        setSyncStatus('success')
        onReposSynced(fetchedRepos)
        toast.success(`Successfully synced ${fetchedRepos.length} repositories`)
      } else {
        setSyncStatus('error')
        toast.error('Failed to sync repositories')
      }
    } catch (error) {
      console.error('Error syncing repositories:', error)
      setSyncStatus('error')
      toast.error('Failed to sync repositories')
    } finally {
      setSyncing(false)
    }
  }

  const getSyncStatusIcon = () => {
    switch (syncStatus) {
      case 'syncing':
        return <RefreshCw className="h-4 w-4 animate-spin text-blue-600" />
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getSyncStatusText = () => {
    switch (syncStatus) {
      case 'syncing':
        return 'Syncing repositories...'
      case 'success':
        return `Last synced: ${lastSync?.toLocaleString()}`
      case 'error':
        return 'Sync failed'
      default:
        return lastSync ? `Last synced: ${lastSync.toLocaleString()}` : 'Never synced'
    }
  }

  return (
    <div className="space-y-6">
      {/* Sync Control */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Github className="h-5 w-5" />
            Repository Synchronization
          </CardTitle>
          <CardDescription>
            Sync your GitHub repositories to keep project data up to date
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getSyncStatusIcon()}
              <span className="text-sm text-muted-foreground">
                {getSyncStatusText()}
              </span>
            </div>
            <Button 
              onClick={syncRepositories} 
              disabled={syncing}
              className="flex items-center gap-2"
            >
              {syncing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Syncing...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" />
                  Sync Repositories
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Repository List */}
      {repos.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Synced Repositories</CardTitle>
            <CardDescription>
              {repos.length} repositories synchronized from GitHub
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 max-h-96 overflow-y-auto">
              {repos.map((repo) => (
                <div key={repo.id} className="p-4 rounded-lg border">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{repo.name}</h4>
                        {repo.private && (
                          <Badge variant="outline" className="text-xs">Private</Badge>
                        )}
                        <Badge variant="secondary" className="text-xs">
                          {repo.language || 'No language'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {repo.description || 'No description available'}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(repo.html_url, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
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
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {repo.topics && repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {repo.topics.slice(0, 5).map((topic) => (
                        <Badge key={topic} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                      {repo.topics.length > 5 && (
                        <Badge variant="secondary" className="text-xs">
                          +{repo.topics.length - 5} more
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
