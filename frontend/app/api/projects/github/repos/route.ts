import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const visibility = searchParams.get('visibility') || 'all'
    const accessToken = searchParams.get('access_token')

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Access token is required' },
        { status: 401 }
      )
    }

    // Fetch repositories from GitHub API
    console.log('🔄 Fetching repositories from GitHub API...')
    
    const reposResponse = await fetch(`https://api.github.com/user/repos?type=${visibility}&sort=updated&per_page=100`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'Collexus-Student-Portal'
      }
    })

    if (!reposResponse.ok) {
      if (reposResponse.status === 401) {
        return NextResponse.json(
          { error: 'Invalid or expired access token' },
          { status: 401 }
        )
      }
      throw new Error(`GitHub API error: ${reposResponse.status}`)
    }

    const repos = await reposResponse.json()
    console.log(`✅ Fetched ${repos.length} repositories from GitHub`)

    // Transform GitHub API response to our format
    const transformedRepos = repos.map((repo: any) => ({
      fullName: repo.full_name,
      name: repo.name,
      description: repo.description,
      htmlUrl: repo.html_url,
      cloneUrl: repo.clone_url,
      defaultBranch: repo.default_branch,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      watchers: repo.watchers_count,
      topics: repo.topics || [],
      pushedAt: repo.pushed_at,
      updatedAt: repo.updated_at,
      isPrivate: repo.private,
      isFork: repo.fork,
      ownerLogin: repo.owner.login,
      ownerAvatarUrl: repo.owner.avatar_url
    }))

    return NextResponse.json(transformedRepos)
    
  } catch (error) {
    console.error('Error fetching GitHub repositories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch repositories', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
