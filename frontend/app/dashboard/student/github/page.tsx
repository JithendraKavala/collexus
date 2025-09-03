'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Github, 
  ExternalLink, 
  RefreshCw, 
  Link as LinkIcon, 
  Unlink, 
  Search, 
  Star, 
  GitFork, 
  Eye, 
  Calendar,
  Settings,
  Code,
  Lock,
  CheckCircle
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface GitHubAccount {
  id: string
  username: string
  avatarUrl?: string
  linkedAt: string
  lastSyncAt?: string
  revoked: boolean
  scopes: string[]
}

interface GitHubRepo {
  fullName: string
  name: string
  description?: string
  htmlUrl: string
  cloneUrl: string
  defaultBranch: string
  language?: string
  stars: number
  forks: number
  watchers: number
  topics: string[]
  pushedAt?: string
  updatedAt: string
  isPrivate: boolean
  isFork: boolean
  ownerLogin: string
  ownerAvatarUrl?: string
}

interface GitHubStats {
  totalRepos: number
  publicRepos: number
  privateRepos: number
  totalStars: number
  totalForks: number
  totalWatchers: number
  languages: { [key: string]: number }
  recentActivity: {
    type: 'push' | 'fork' | 'star' | 'create'
    repo: string
    timestamp: string
  }[]
}

export default function StudentGitHubPage() {
  const [githubAccount, setGithubAccount] = useState<GitHubAccount | null>(null)
  const [repositories, setRepositories] = useState<GitHubRepo[]>([])
  const [stats, setStats] = useState<GitHubStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRepos, setSelectedRepos] = useState<string[]>([])
  const [visibilityFilter, setVisibilityFilter] = useState<'all' | 'public' | 'private'>('all')
  const [importing, setImporting] = useState(false)
  const router = useRouter()

  useEffect(() => {
    console.log('🔍 GitHub Management Page: Component mounted')
    console.log('🔍 GitHub Management Page: Checking localStorage...')
    
    const studentToken = localStorage.getItem('studentToken')
    const studentData = localStorage.getItem('studentData')
    
    console.log('🔍 GitHub Management Page: Student token:', studentToken)
    console.log('🔍 GitHub Management Page: Student data:', studentData)
    
    if (studentToken && studentData) {
      console.log('✅ GitHub Management Page: Student authentication found, fetching data')
      fetchGithubData()
    } else {
      console.log('❌ GitHub Management Page: No student authentication found')
      console.log('🔍 GitHub Management Page: All localStorage keys:', Object.keys(localStorage))
    }
  }, [])

  const fetchGithubData = async () => {
    try {
      // Check if we have a GitHub account stored in localStorage (from OAuth callback)
      const storedAccount = localStorage.getItem('githubAccount')
      if (storedAccount) {
        const account = JSON.parse(storedAccount)
        setGithubAccount(account)
        
        // Fetch repositories using the stored access token
        console.log('🔍 GitHub Management: Access token:', account.accessToken ? 'Present' : 'Missing')
        const reposResponse = await fetch(`/api/projects/github/repos?visibility=all&access_token=${account.accessToken}`)
        if (reposResponse.ok) {
          const repos = await reposResponse.json()
          setRepositories(repos)
          
          // Calculate stats
          const calculatedStats = calculateStats(repos)
          setStats(calculatedStats)
        } else if (reposResponse.status === 401) {
          // Token expired, clear stored account
          localStorage.removeItem('githubAccount')
          setGithubAccount(null)
          toast.error('GitHub access token expired. Please reconnect your account.')
        }
      } else {
        // No GitHub account linked
        setGithubAccount(null)
      }
    } catch (error) {
      console.error('Error fetching GitHub data:', error)
      toast.error('Failed to fetch GitHub data')
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = (repos: GitHubRepo[]): GitHubStats => {
    const totalRepos = repos.length
    const publicRepos = repos.filter(r => !r.isPrivate).length
    const privateRepos = repos.filter(r => r.isPrivate).length
    const totalStars = repos.reduce((sum, r) => sum + r.stars, 0)
    const totalForks = repos.reduce((sum, r) => sum + r.forks, 0)
    const totalWatchers = repos.reduce((sum, r) => sum + r.watchers, 0)
    
    const languages: { [key: string]: number } = {}
    repos.forEach(repo => {
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1
      }
    })

    // Generate recent activity from repository data
    const recentActivity = repos
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5)
      .map(repo => ({
        type: 'push' as const,
        repo: repo.name,
        timestamp: new Date(repo.updatedAt).toLocaleDateString()
      }))

    return {
      totalRepos,
      publicRepos,
      privateRepos,
      totalStars,
      totalForks,
      totalWatchers,
      languages,
      recentActivity
    }
  }

  const handleConnectGithub = async () => {
    try {
      const response = await fetch('/api/projects/oauth/github/start')
      if (response.ok) {
        const { authUrl } = await response.json()
        console.log('🔗 Redirecting to GitHub OAuth:', authUrl)
        window.location.href = authUrl
      } else {
        const error = await response.json()
        toast.error(error.error || 'Failed to start GitHub connection')
      }
    } catch (error) {
      console.error('Error starting GitHub OAuth:', error)
      toast.error('Failed to start GitHub connection')
    }
  }

  const handleUnlinkGithub = async () => {
    if (!confirm('Are you sure you want to unlink your GitHub account? This will remove all GitHub integration features.')) return

    setSyncing(true)
    try {
      const response = await fetch('/api/projects/github/unlink', {
        method: 'POST'
      })

      if (response.ok) {
        setGithubAccount(null)
        setRepositories([])
        setStats(null)
        toast.success('GitHub account unlinked successfully')
      }
    } catch (error) {
      console.error('Error unlinking GitHub:', error)
      toast.error('Failed to unlink GitHub account')
    } finally {
      setSyncing(false)
    }
  }

  const handleSyncRepos = async () => {
    setSyncing(true)
    try {
      const response = await fetch('/api/projects/github/sync', {
        method: 'POST'
      })

      if (response.ok) {
        await fetchGithubData()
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

  const filteredRepos = repositories.filter(repo => {
    const matchesSearch = repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repo.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repo.language?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesVisibility = visibilityFilter === 'all' || 
      (visibilityFilter === 'public' && !repo.isPrivate) ||
      (visibilityFilter === 'private' && repo.isPrivate)
    
    return matchesSearch && matchesVisibility
  })

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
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
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">GitHub Management</h1>
            <p className="text-muted-foreground">
              Manage your GitHub account integration and showcase your repositories
            </p>
          </div>
          <Button variant="outline" asChild>
            <a href="/dashboard/student">
              Back to Dashboard
            </a>
          </Button>
        </div>

        {!githubAccount ? (
          /* Connect GitHub Account */
          <Card>
            <CardContent className="py-16">
              <div className="text-center space-y-6">
                <Github className="h-24 w-24 mx-auto text-muted-foreground" />
                <div>
                  <h2 className="text-2xl font-semibold mb-2">Connect Your GitHub Account</h2>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Link your GitHub account to showcase your repositories, import projects, 
                    and build a comprehensive portfolio of your work.
                  </p>
                </div>
                <Button onClick={handleConnectGithub} size="lg">
                  <LinkIcon className="h-5 w-5 mr-2" />
                  Connect GitHub Account
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* GitHub Account Connected */
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="repositories">Repositories</TabsTrigger>
              <TabsTrigger value="import">Import Projects</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              {/* Account Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Github className="h-5 w-5" />
                    Account Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={githubAccount.avatarUrl} />
                      <AvatarFallback>
                        {githubAccount.username?.charAt(0) || 'G'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">@{githubAccount.username}</h3>
                      <p className="text-muted-foreground">
                        Connected since {new Date(githubAccount.linkedAt).toLocaleDateString()}
                      </p>
                      {githubAccount.lastSyncAt && (
                        <p className="text-sm text-muted-foreground">
                          Last synced: {new Date(githubAccount.lastSyncAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Connected</Badge>
                      <Button size="sm" variant="outline" asChild>
                        <a href={`https://github.com/${githubAccount.username}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Profile
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Stats Grid */}
              {stats && (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Repositories</CardTitle>
                      <Code className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.totalRepos}</div>
                      <p className="text-xs text-muted-foreground">
                        {stats.publicRepos} public, {stats.privateRepos} private
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Stars</CardTitle>
                      <Star className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.totalStars}</div>
                      <p className="text-xs text-muted-foreground">
                        Across all repositories
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Forks</CardTitle>
                      <GitFork className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.totalForks}</div>
                      <p className="text-xs text-muted-foreground">
                        Repository forks
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Watchers</CardTitle>
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.totalWatchers}</div>
                      <p className="text-xs text-muted-foreground">
                        Total watchers
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Languages and Recent Activity */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Languages */}
                {stats && Object.keys(stats.languages).length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Programming Languages</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {Object.entries(stats.languages)
                          .sort(([,a], [,b]) => b - a)
                          .slice(0, 5)
                          .map(([language, count]) => (
                            <div key={language} className="flex items-center justify-between">
                              <span className="text-sm font-medium">{language}</span>
                              <Badge variant="secondary">{count} repos</Badge>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Recent Activity */}
                {stats && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {stats.recentActivity.map((activity, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-primary rounded-full" />
                            <div className="flex-1">
                              <p className="text-sm">
                                {activity.type === 'push' && 'Pushed to'}
                                {activity.type === 'star' && 'Starred'}
                                {activity.type === 'fork' && 'Forked'}
                                {activity.type === 'create' && 'Created'}
                                {' '}
                                <span className="font-medium">{activity.repo}</span>
                              </p>
                              <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="repositories" className="space-y-6 mt-6">
              {/* Repository Search */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Repositories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search repositories..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Select value={visibilityFilter} onValueChange={(value: 'all' | 'public' | 'private') => setVisibilityFilter(value)}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={handleSyncRepos} disabled={syncing}>
                      <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                      {syncing ? 'Syncing...' : 'Sync'}
                    </Button>
                  </div>

                  {/* Repository List */}
                  <div className="space-y-3">
                    {filteredRepos.map((repo) => (
                      <RepositoryCard key={repo.fullName} repo={repo} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="import" className="space-y-6 mt-6">
              {/* Import Projects */}
              <Card>
                <CardHeader>
                  <CardTitle>Import Projects from GitHub</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search repositories to import..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Button
                      onClick={handleImportRepos}
                      disabled={selectedRepos.length === 0 || importing}
                    >
                      {importing ? 'Importing...' : `Import ${selectedRepos.length} Projects`}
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

                  <div className="space-y-3">
                    {filteredRepos.map((repo) => (
                      <ImportableRepositoryCard
                        key={repo.fullName}
                        repo={repo}
                        isSelected={selectedRepos.includes(repo.fullName)}
                        onToggle={() => toggleRepoSelection(repo.fullName)}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6 mt-6">
              {/* GitHub Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    GitHub Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Account Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Username:</span>
                          <span>@{githubAccount.username}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Connected:</span>
                          <span>{new Date(githubAccount.linkedAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Sync:</span>
                          <span>{githubAccount.lastSyncAt ? new Date(githubAccount.lastSyncAt).toLocaleDateString() : 'Never'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status:</span>
                          <Badge variant={githubAccount.revoked ? 'destructive' : 'secondary'}>
                            {githubAccount.revoked ? 'Revoked' : 'Active'}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Permissions</h4>
                      <div className="space-y-2">
                        {githubAccount.scopes.map((scope) => (
                          <div key={scope} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm">{scope}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h4 className="font-medium mb-4">Danger Zone</h4>
                      <div className="space-y-3">
                        <Button variant="outline" onClick={handleSyncRepos} disabled={syncing}>
                          <RefreshCw className={`h-4 w-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                          {syncing ? 'Syncing...' : 'Sync Repositories'}
                        </Button>
                        <Button variant="destructive" onClick={handleUnlinkGithub} disabled={syncing}>
                          <Unlink className="h-4 w-4 mr-2" />
                          Unlink GitHub Account
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}

function RepositoryCard({ repo }: { repo: GitHubRepo }) {
  return (
    <div className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium truncate">{repo.name}</h4>
          {repo.isPrivate && (
            <Lock className="h-3 w-3 text-muted-foreground" />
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

function ImportableRepositoryCard({ 
  repo, 
  isSelected, 
  onToggle 
}: { 
  repo: GitHubRepo
  isSelected: boolean
  onToggle: () => void 
}) {
  return (
    <div className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
      <input
        type="checkbox"
        checked={isSelected}
        onChange={onToggle}
        className="w-4 h-4"
      />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium truncate">{repo.name}</h4>
          {repo.isPrivate && (
            <Lock className="h-3 w-3 text-muted-foreground" />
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
