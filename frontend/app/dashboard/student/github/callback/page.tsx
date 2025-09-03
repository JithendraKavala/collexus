'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Github, CheckCircle, XCircle, Loader2 } from 'lucide-react'
import { toast } from 'react-hot-toast'

export default function GitHubCallbackPage() {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    handleCallback()
  }, [])

  const handleCallback = async () => {
    try {
      const code = searchParams.get('code')
      const state = searchParams.get('state')
      const error = searchParams.get('error')

      if (error) {
        setStatus('error')
        setMessage('GitHub authorization was cancelled or failed')
        return
      }

      if (!code) {
        setStatus('error')
        setMessage('No authorization code received from GitHub')
        return
      }

      // Call the backend to exchange code for access token
      const response = await fetch('/api/projects/oauth/github/callback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code, state })
      })

      if (response.ok) {
        const result = await response.json()
        setStatus('success')
        setMessage('GitHub account connected successfully!')
        toast.success('GitHub account connected successfully!')
        
        // Store the GitHub account data in localStorage
        if (result.account) {
          // In a real implementation, you would store this in your database
          // For demo purposes, we'll store it in localStorage
          const accountData = {
            ...result.account,
            accessToken: result.accessToken, // In production, this should be encrypted
            scopes: result.scopes || ['read:user', 'user:email', 'repo']
          }
          localStorage.setItem('githubAccount', JSON.stringify(accountData))
          console.log('✅ GitHub account stored in localStorage')
          console.log('🔍 Stored access token:', result.accessToken ? 'Present' : 'Missing')
        }
        
        // Redirect to GitHub management page after a short delay
        setTimeout(() => {
          router.push('/dashboard/student/github')
        }, 2000)
      } else {
        const error = await response.json()
        setStatus('error')
        setMessage(error.error || 'Failed to connect GitHub account')
        toast.error(error.error || 'Failed to connect GitHub account')
      }
    } catch (error) {
      console.error('Error handling GitHub callback:', error)
      setStatus('error')
      setMessage('An unexpected error occurred')
      toast.error('An unexpected error occurred')
    }
  }

  const getStatusIcon = () => {
    switch (status) {
      case 'loading':
        return <Loader2 className="h-12 w-12 animate-spin text-primary" />
      case 'success':
        return <CheckCircle className="h-12 w-12 text-green-600" />
      case 'error':
        return <XCircle className="h-12 w-12 text-red-600" />
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case 'loading':
        return 'text-primary'
      case 'success':
        return 'text-green-600'
      case 'error':
        return 'text-red-600'
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {getStatusIcon()}
          </div>
          <CardTitle className={`flex items-center justify-center gap-2 ${getStatusColor()}`}>
            <Github className="h-5 w-5" />
            GitHub Integration
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-muted-foreground">
            {status === 'loading' && 'Connecting your GitHub account...'}
            {status === 'success' && message}
            {status === 'error' && message}
          </p>
          
          {status === 'loading' && (
            <p className="text-sm text-muted-foreground">
              Please wait while we set up your GitHub integration.
            </p>
          )}
          
          {status === 'success' && (
            <p className="text-sm text-muted-foreground">
              Redirecting you to the GitHub management page...
            </p>
          )}
          
          {status === 'error' && (
            <div className="space-y-3">
              <Button onClick={() => router.push('/dashboard/student/github')} className="w-full">
                Try Again
              </Button>
              <Button variant="outline" onClick={() => router.push('/dashboard/student')} className="w-full">
                Back to Dashboard
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
