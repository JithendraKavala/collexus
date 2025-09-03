import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { code, state } = await request.json()

    if (!code) {
      return NextResponse.json(
        { error: 'Authorization code is required' },
        { status: 400 }
      )
    }

    const githubClientId = process.env.GITHUB_CLIENT_ID
    const githubClientSecret = process.env.GITHUB_CLIENT_SECRET

    if (!githubClientId || !githubClientSecret) {
      return NextResponse.json(
        { error: 'GitHub OAuth not configured' },
        { status: 500 }
      )
    }

    // Step 1: Exchange code for access token
    console.log('🔄 Exchanging code for access token...')
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: githubClientId,
        client_secret: githubClientSecret,
        code: code,
        redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard/student/github/callback`
      })
    })

    if (!tokenResponse.ok) {
      throw new Error('Failed to exchange code for token')
    }

    const tokenData = await tokenResponse.json()
    
    if (tokenData.error) {
      throw new Error(`GitHub OAuth error: ${tokenData.error_description || tokenData.error}`)
    }

    const accessToken = tokenData.access_token
    console.log('✅ Access token obtained')

    // Step 2: Fetch user information from GitHub
    console.log('🔄 Fetching user information from GitHub...')
    const userResponse = await fetch('https://api.github.com/user', {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'Collexus-Student-Portal'
      }
    })

    if (!userResponse.ok) {
      throw new Error('Failed to fetch user information from GitHub')
    }

    const githubUser = await userResponse.json()
    console.log('✅ GitHub user data fetched:', githubUser.login)

    // Step 3: Fetch user email (if not public)
    let email = githubUser.email
    if (!email) {
      try {
        const emailResponse = await fetch('https://api.github.com/user/emails', {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'Collexus-Student-Portal'
          }
        })
        
        if (emailResponse.ok) {
          const emails = await emailResponse.json()
          const primaryEmail = emails.find((e: any) => e.primary)
          if (primaryEmail) {
            email = primaryEmail.email
          }
        }
      } catch (error) {
        console.warn('Could not fetch user email:', error)
      }
    }

    // Step 4: Create account object (in production, store in database)
    const account = {
      id: `github_${githubUser.id}`,
      userId: 'current_user_id', // In production, get from session/auth
      provider: 'GITHUB',
      providerUserId: githubUser.id.toString(),
      username: githubUser.login,
      avatarUrl: githubUser.avatar_url,
      email: email,
      scopes: tokenData.scope ? tokenData.scope.split(',') : ['read:user', 'user:email', 'repo'],
      accessToken: accessToken, // In production, encrypt this
      linkedAt: new Date().toISOString(),
      lastSyncAt: new Date().toISOString(),
      revoked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    console.log('✅ GitHub account linked successfully:', account.username)

    // In production, you would:
    // 1. Store the account in your database
    // 2. Encrypt the access token
    // 3. Associate with the current user
    // 4. Return success response

    return NextResponse.json({
      success: true,
      account: {
        id: account.id,
        username: account.username,
        avatarUrl: account.avatarUrl,
        email: account.email,
        linkedAt: account.linkedAt,
        lastSyncAt: account.lastSyncAt,
        revoked: account.revoked
      },
      accessToken: accessToken, // Include the access token
      scopes: tokenData.scope ? tokenData.scope.split(',') : ['read:user', 'user:email', 'repo'],
      message: 'GitHub account linked successfully'
    })

  } catch (error) {
    console.error('Error handling GitHub OAuth callback:', error)
    return NextResponse.json(
      { error: 'Failed to process GitHub authorization', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
