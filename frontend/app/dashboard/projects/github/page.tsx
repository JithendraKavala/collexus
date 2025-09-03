'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Github, ExternalLink, RefreshCw, Link as LinkIcon, Unlink, Search, Star, GitFork, Eye, Calendar } from 'lucide-react'
import { useAuth } from '@/lib/hooks/useAuth'
import { toast } from 'react-hot-toast'
import { ExternalAccount, GithubRepo } from '@/lib/types/projects'

export default function GitHubIntegrationPage() {
  const [githubAccount, setGithubAccount] = useState<ExternalAccount | null>(null)
  const [repositories, setRepositories] = useState<GithubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRepos, setSelectedRepos] = useState<string[]>([])
  const [importing, setImporting] = useState(false)
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }
    fetchGithubStatus()
  }, [isAuthenticated, router])

  const fetchGithubStatus = async () => {
    try {
      const response = await fetch('/api/projects/github/status')
      if (response.ok) {
        const account = await response.json()
        setGithubAccount(account)
        if (account) {
          fetchRepositories()
        }
      }
    } catch (error) {
      console.error('Error fetching GitHub status:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchRepositories = async () => {
    try {
      const response = await fetch('/api/projects/github/repos?visibility=all')
      if (response.ok) {
        const repos = await response.json()
        setRepositories(repos)
      }
    } catch (error) {
      console.error('Error fetching repositories:', error)
      toast.error('Failed to fetch repositories')
    }
  }

  const handleConnectGithub = async () => {
    try {
      const response = await fetch('/api/projects/oauth/github/start')
      if (response.ok) {
        const authUrl = await response.text()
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
        setRepositories([])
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
        await fetchRepositories()
        toast.success('Repositories synced successfully')
      }
    } catch (error) {
      console.error('Error syncing repositories:', error)
      toast.error('Failed to sync repositories')
    } finally {
      setSyncing(false)
    }
  }

  const handleImportRepos = async () => {
    if (selectedRepos.length === 0) {
      toast.error('Please select at least one repository to import')
      return
    }

    setImporting(true)
    try {
      const response = await fetch('/api/projects/import-github', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ repoFullNames: selectedRepos })
      })

      if (response.ok) {
        const result = await response.json()
        toast.success(`Successfully imported ${result.imported} projects`)
        setSelectedRepos([])
        router.push('/dashboard/projects')
      }
    } catch (error) {
      console.error('Error importing repositories:', error)
      toast.error('Failed to import repositories')
    } finally {
      setImporting(false)
    }
  }

  const toggleRepoSelection = (repoFullName: string) => {
    setSelectedRepos(prev =>
      prev.includes(repoFullName)
        ? prev.filter(name => name !== repoFullName)
        : [...prev, repoFullName]
    )
  }

  const filteredRepos = repositories.filter(repo =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repo.description?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/3" />
            <div className="h-64 bg-muted rounded-lg" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">GitHub Integration</h1>
            <p className="text-muted-foreground">
              Connect your GitHub account to import and showcase your repositories
            </p>
          </div>
          <Button variant="outline" asChild>
            <a href="/dashboard/projects">
              Back to Projects
            </a>
          </Button>
        </div>

        <Tabs defaultValue="connect" className="w-full">
          <TabsList>
            <TabsTrigger value="connect">Connect Account</TabsTrigger>
            <TabsTrigger value="import" disabled={!githubAccount}>
              Import Repositories
            </TabsTrigger>
          </TabsList>

          <TabsContent value="connect" className="space-y-6">
            {/* GitHub Connection Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Github className="h-5 w-5" />
                  GitHub Account Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                {githubAccount ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={githubAccount.avatarUrl} />
                        <AvatarFallback>
                          {githubAccount.username?.charAt(0) || 'G'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">@{githubAccount.username}</h3>
                        <p className="text-sm text-muted-foreground">
                          Connected since {new Date(githubAccount.linkedAt).toLocaleDateString()}
                        </p>
                        {githubAccount.lastSyncAt && (
                          <p className="text-xs text-muted-foreground">
                            Last synced: {new Date(githubAccount.lastSyncAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button onClick={handleSyncRepos} disabled={syncing}>
                        <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                        {syncing ? 'Syncing...' : 'Sync Repositories'}
                      </Button>
                      <Button variant="outline" asChild>
                        <a href={`https://github.com/${githubAccount.username}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Profile
                        </a>
                      </Button>
                      <Button variant="destructive" onClick={handleUnlinkGithub}>
                        <Unlink className="h-4 w-4 mr-2" />
                        Unlink Account
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Github className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">Connect Your GitHub Account</h3>
                    <p className="text-muted-foreground mb-6">
                      Link your GitHub account to import repositories and showcase your work.
                    </p>
                    <Button onClick={handleConnectGithub} size="lg">
                      <LinkIcon className="h-5 w-5 mr-2" />
                      Connect GitHub Account
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="import" className="space-y-6">
            {githubAccount && (
              <>
                {/* Repository Search and Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle>Import Repositories</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search repositories..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Button
                        onClick={handleImportRepos}
                        disabled={selectedRepos.length === 0 || importing}
                      >
                        {importing ? 'Importing...' : `Import ${selectedRepos.length} Repositories`}
                      </Button>
                    </div>

                    {selectedRepos.length > 0 && (
                      <div className="flex items-center gap-2">
                        <Label className="text-sm font-medium">Selected:</Label>
                        <div className="flex flex-wrap gap-2">
                          {selectedRepos.map(repoName => (
                            <Badge key={repoName} variant="secondary">
                              {repoName}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Repository List */}
                <Card>
                  <CardHeader>
                    <CardTitle>Your Repositories ({filteredRepos.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {filteredRepos.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <Github className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No repositories found</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {filteredRepos.map((repo) => (
                          <RepositoryCard
                            key={repo.fullName}
                            repo={repo}
                            isSelected={selectedRepos.includes(repo.fullName)}
                            onToggle={() => toggleRepoSelection(repo.fullName)}
                          />
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function RepositoryCard({ 
  repo, 
  isSelected, 
  onToggle 
}: { 
  repo: GithubRepo
  isSelected: boolean
  onToggle: () => void 
}) {
  return (
    <div className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
      <Checkbox
        checked={isSelected}
        onCheckedChange={onToggle}
      />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium truncate">{repo.name}</h4>
          {repo.isPrivate && (
            <Badge variant="outline" className="text-xs">Private</Badge>
          )}
          {repo.isFork && (
            <Badge variant="secondary" className="text-xs">Fork</Badge>
          )}
        </div>
        
        {repo.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {repo.description}
          </p>
        )}
        
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {repo.language && (
            <span>{repo.language}</span>
          )}
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3" />
            <span>{repo.stars}</span>
          </div>
          <div className="flex items-center gap-1">
            <GitFork className="h-3 w-3" />
            <span>{repo.forks}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="h-3 w-3" />
            <span>{repo.watchers}</span>
          </div>
          {repo.pushedAt && (
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Updated {new Date(repo.pushedAt).toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </div>
      
      <Button variant="ghost" size="sm" asChild>
        <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer">
          <ExternalLink className="h-4 w-4" />
        </a>
      </Button>
    </div>
  )
}
