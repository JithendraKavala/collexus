import { Suspense } from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProjectDetails from './components/ProjectDetails'
import { Skeleton } from '@/components/ui/skeleton'

interface ProjectPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/projects/${params.slug}`, {
      next: { revalidate: 60 }
    })
    
    if (!response.ok) {
      return {
        title: 'Project Not Found | Sri Vasavi Engineering College',
        description: 'The requested project could not be found.'
      }
    }
    
    const project = await response.json()
    
    return {
      title: `${project.title} | Sri Vasavi Engineering College`,
      description: project.shortDesc || `Explore ${project.title} - an innovative project by our students and faculty.`,
      keywords: project.tags || [],
      openGraph: {
        title: project.title,
        description: project.shortDesc,
        images: project.coverUrl ? [project.coverUrl] : [],
        type: 'article',
        publishedTime: project.createdAt,
        modifiedTime: project.updatedAt,
        authors: [project.ownerName || 'Unknown'],
      },
      twitter: {
        card: 'summary_large_image',
        title: project.title,
        description: project.shortDesc,
        images: project.coverUrl ? [project.coverUrl] : [],
      },
    }
  } catch (error) {
    return {
      title: 'Project | Sri Vasavi Engineering College',
      description: 'Explore innovative projects by our students and faculty.'
    }
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Suspense fallback={<ProjectPageSkeleton />}>
        <ProjectDetails slug={params.slug} />
      </Suspense>
    </div>
  )
}

function ProjectPageSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Hero Section Skeleton */}
        <div className="space-y-4">
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-24" />
          </div>
        </div>

        {/* Cover Image Skeleton */}
        <Skeleton className="h-64 w-full rounded-lg" />

        {/* Content Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            
            <div className="space-y-4">
              <Skeleton className="h-8 w-1/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>

          <div className="space-y-6">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
