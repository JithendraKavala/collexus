import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const q = searchParams.get('q')
    const tag = searchParams.get('tag')
    const sort = searchParams.get('sort') || 'recent'
    const page = parseInt(searchParams.get('page') || '0')
    const size = parseInt(searchParams.get('size') || '12')

    // Mock data for now - replace with actual API call to backend
    const mockProjects = [
      {
        id: '1',
        tenantKey: 'default',
        ownerUserId: 'user1',
        slug: 'ai-powered-chatbot',
        sourceType: 'GITHUB',
        title: 'AI-Powered Chatbot for Customer Support',
        shortDesc: 'An intelligent chatbot using natural language processing to handle customer inquiries.',
        descMarkdown: 'This project implements a sophisticated chatbot system...',
        coverUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
        galleryJson: [],
        repoFullName: 'user1/ai-chatbot',
        repoUrl: 'https://github.com/user1/ai-chatbot',
        defaultBranch: 'main',
        liveUrl: 'https://ai-chatbot-demo.vercel.app',
        tags: ['AI', 'NLP', 'Python', 'Machine Learning'],
        visibility: 'PUBLIC',
        pinnedOnProfile: true,
        featured: true,
        status: 'ACTIVE',
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-20T15:30:00Z',
        ownerName: 'John Doe',
        ownerEmail: 'john@example.com',
        likesCount: 42,
        commentsCount: 8,
        userLiked: false,
        collaborators: [],
        githubStats: {
          stars: 156,
          forks: 23,
          watchers: 45,
          primaryLanguage: 'Python',
          topics: ['ai', 'chatbot', 'nlp'],
          lastPushedAt: '2024-01-20T15:30:00Z'
        }
      },
      {
        id: '2',
        tenantKey: 'default',
        ownerUserId: 'user2',
        slug: 'mobile-fitness-tracker',
        sourceType: 'MANUAL',
        title: 'Mobile Fitness Tracker App',
        shortDesc: 'A comprehensive fitness tracking application with workout plans and progress monitoring.',
        descMarkdown: 'This mobile application helps users track their fitness journey...',
        coverUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop',
        galleryJson: [],
        repoFullName: null,
        repoUrl: null,
        defaultBranch: null,
        liveUrl: 'https://fitness-tracker-app.com',
        tags: ['React Native', 'Mobile', 'Fitness', 'Health'],
        visibility: 'PUBLIC',
        pinnedOnProfile: false,
        featured: false,
        status: 'ACTIVE',
        createdAt: '2024-01-10T09:00:00Z',
        updatedAt: '2024-01-18T12:00:00Z',
        ownerName: 'Jane Smith',
        ownerEmail: 'jane@example.com',
        likesCount: 28,
        commentsCount: 5,
        userLiked: false,
        collaborators: [],
        githubStats: null
      },
      {
        id: '3',
        tenantKey: 'default',
        ownerUserId: 'user3',
        slug: 'blockchain-voting-system',
        sourceType: 'GITHUB',
        title: 'Blockchain-Based Voting System',
        shortDesc: 'A secure and transparent voting system built on blockchain technology.',
        descMarkdown: 'This project implements a decentralized voting system...',
        coverUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop',
        galleryJson: [],
        repoFullName: 'user3/blockchain-voting',
        repoUrl: 'https://github.com/user3/blockchain-voting',
        defaultBranch: 'main',
        liveUrl: 'https://blockchain-voting-demo.vercel.app',
        tags: ['Blockchain', 'Solidity', 'Web3', 'Voting'],
        visibility: 'PUBLIC',
        pinnedOnProfile: true,
        featured: true,
        status: 'ACTIVE',
        createdAt: '2024-01-05T14:00:00Z',
        updatedAt: '2024-01-19T10:00:00Z',
        ownerName: 'Mike Johnson',
        ownerEmail: 'mike@example.com',
        likesCount: 67,
        commentsCount: 12,
        userLiked: false,
        collaborators: [],
        githubStats: {
          stars: 89,
          forks: 15,
          watchers: 32,
          primaryLanguage: 'Solidity',
          topics: ['blockchain', 'voting', 'web3'],
          lastPushedAt: '2024-01-19T10:00:00Z'
        }
      }
    ]

    // Apply filters
    let filteredProjects = mockProjects

    if (q) {
      const searchTerm = q.toLowerCase()
      filteredProjects = filteredProjects.filter(project =>
        project.title.toLowerCase().includes(searchTerm) ||
        project.shortDesc?.toLowerCase().includes(searchTerm) ||
        project.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
      )
    }

    if (tag) {
      const tags = tag.split(',').map(t => t.trim())
      filteredProjects = filteredProjects.filter(project =>
        project.tags?.some(projectTag => 
          tags.some(filterTag => 
            projectTag.toLowerCase().includes(filterTag.toLowerCase())
          )
        )
      )
    }

    // Apply sorting
    switch (sort) {
      case 'stars':
        filteredProjects.sort((a, b) => (b.githubStats?.stars || 0) - (a.githubStats?.stars || 0))
        break
      case 'upvotes':
        filteredProjects.sort((a, b) => (b.likesCount || 0) - (a.likesCount || 0))
        break
      case 'recent':
      default:
        filteredProjects.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        break
    }

    // Apply pagination
    const startIndex = page * size
    const endIndex = startIndex + size
    const paginatedProjects = filteredProjects.slice(startIndex, endIndex)

    const response = {
      content: paginatedProjects,
      pageable: {
        pageNumber: page,
        pageSize: size,
        sort: {
          sorted: true,
          unsorted: false
        }
      },
      totalElements: filteredProjects.length,
      totalPages: Math.ceil(filteredProjects.length / size),
      last: endIndex >= filteredProjects.length,
      first: page === 0,
      numberOfElements: paginatedProjects.length
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching public projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}
