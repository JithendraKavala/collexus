import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const githubClientId = process.env.GITHUB_CLIENT_ID
    
    if (!githubClientId) {
      return NextResponse.json(
        { error: 'GitHub OAuth not configured. Please set GITHUB_CLIENT_ID environment variable.' },
        { status: 500 }
      )
    }

    // Generate a random state parameter for security
    const state = Math.random().toString(36).substring(7) + Date.now().toString(36)
    
    // Store state in a secure way (in production, use Redis or database)
    // For now, we'll include it in the response and validate it in the callback
    
    const redirectUri = encodeURIComponent(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/student/github/callback`)
    const scope = 'read:user user:email repo'
    
    const authUrl = `https://github.com/login/oauth/authorize?client_id=${githubClientId}&redirect_uri=${redirectUri}&scope=${encodeURIComponent(scope)}&state=${state}`
    
    console.log('🔗 Generated GitHub OAuth URL:', authUrl)
    
    return NextResponse.json({ 
      authUrl,
      state // Include state for validation in callback
    })
  } catch (error) {
    console.error('Error generating GitHub OAuth URL:', error)
    return NextResponse.json(
      { error: 'Failed to generate OAuth URL' },
      { status: 500 }
    )
  }
}
