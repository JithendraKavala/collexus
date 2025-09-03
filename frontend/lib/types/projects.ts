export interface Project {
  id: string
  tenantKey: string
  ownerUserId: string
  slug: string
  sourceType: 'GITHUB' | 'MANUAL'
  title: string
  shortDesc?: string
  descMarkdown?: string
  coverUrl?: string
  galleryJson?: string[]
  repoFullName?: string
  repoUrl?: string
  defaultBranch?: string
  liveUrl?: string
  tags?: string[]
  visibility: 'PUBLIC' | 'PRIVATE'
  pinnedOnProfile: boolean
  featured: boolean
  status: 'DRAFT' | 'ACTIVE' | 'ARCHIVED'
  createdAt: string
  updatedAt: string
  
  // Additional fields for API responses
  ownerName?: string
  ownerEmail?: string
  likesCount?: number
  commentsCount?: number
  userLiked?: boolean
  collaborators?: ProjectCollaborator[]
  githubStats?: GithubStats
}

export interface ProjectCollaborator {
  id: string
  projectId: string
  userId: string
  role: 'OWNER' | 'STUDENT_COLLABORATOR' | 'TEACHER_MENTOR'
  addedBy: string
  createdAt: string
  
  // Additional fields
  userName?: string
  userEmail?: string
  userRole?: string
}

export interface ProjectComment {
  id: string
  projectId: string
  userId: string
  parentId?: string
  body: string
  createdAt: string
  updatedAt: string
  
  // Additional fields
  userName?: string
  userEmail?: string
  userRole?: string
  replies?: ProjectComment[]
  canDelete?: boolean
}

export interface GithubStats {
  stars: number
  forks: number
  watchers: number
  primaryLanguage?: string
  topics?: string[]
  lastPushedAt?: string
}

export interface GithubRepo {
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
  topics?: string[]
  pushedAt?: string
  updatedAt?: string
  isPrivate: boolean
  isFork: boolean
  ownerLogin: string
  ownerAvatarUrl?: string
}

export interface ExternalAccount {
  id: string
  userId: string
  provider: 'GITHUB'
  providerUserId: string
  username: string
  avatarUrl?: string
  scopes?: string[]
  linkedAt: string
  lastSyncAt?: string
  revoked: boolean
  createdAt: string
  updatedAt: string
}

// Request/Response DTOs
export interface CreateProjectRequest {
  title: string
  shortDesc?: string
  descMarkdown?: string
  coverUrl?: string
  galleryJson?: string[]
  repoFullName?: string
  liveUrl?: string
  tags?: string[]
  visibility?: 'PUBLIC' | 'PRIVATE'
  pinnedOnProfile?: boolean
  sourceType?: 'GITHUB' | 'MANUAL'
}

export interface UpdateProjectRequest {
  title?: string
  shortDesc?: string
  descMarkdown?: string
  coverUrl?: string
  galleryJson?: string[]
  liveUrl?: string
  tags?: string[]
  visibility?: 'PUBLIC' | 'PRIVATE'
  pinnedOnProfile?: boolean
  status?: 'DRAFT' | 'ACTIVE' | 'ARCHIVED'
}

export interface AddCollaboratorRequest {
  userId: string
  role: 'STUDENT_COLLABORATOR' | 'TEACHER_MENTOR'
}

export interface CreateCommentRequest {
  parentId?: string
  body: string
}

// API Response types
export interface ProjectsResponse {
  content: Project[]
  pageable: {
    pageNumber: number
    pageSize: number
    sort: {
      sorted: boolean
      unsorted: boolean
    }
  }
  totalElements: number
  totalPages: number
  last: boolean
  first: boolean
  numberOfElements: number
}

export interface ProjectFilters {
  q?: string
  tag?: string[]
  dept?: string
  sort?: 'recent' | 'stars' | 'upvotes'
  page?: number
  size?: number
}
