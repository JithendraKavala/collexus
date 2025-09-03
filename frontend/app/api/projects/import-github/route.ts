import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { repoFullNames } = await request.json()

    if (!repoFullNames || !Array.isArray(repoFullNames) || repoFullNames.length === 0) {
      return NextResponse.json(
        { error: 'Repository names are required' },
        { status: 400 }
      )
    }

    // Mock import operation - in real implementation, this would call the backend
    // to create projects from GitHub repositories
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const importedProjects = repoFullNames.map((repoName, index) => ({
      id: `imported-${index + 1}`,
      title: repoName.split('/')[1],
      slug: repoName.split('/')[1].toLowerCase().replace(/[^a-z0-9]/g, '-'),
      sourceType: 'GITHUB',
      repoFullName: repoName,
      status: 'DRAFT',
      createdAt: new Date().toISOString()
    }))

    return NextResponse.json({
      message: 'Repositories imported successfully',
      imported: importedProjects.length,
      projects: importedProjects
    })
  } catch (error) {
    console.error('Error importing GitHub repositories:', error)
    return NextResponse.json(
      { error: 'Failed to import repositories' },
      { status: 500 }
    )
  }
}
