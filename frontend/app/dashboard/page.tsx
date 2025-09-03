'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { GraduationCap, Users, BookOpen, FileText } from 'lucide-react'
import api from '@/lib/api'

interface UserData {
  id: number
  name: string
  email: string
  role: string
}

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      console.log('Dashboard: Fetching user data...')
      try {
        const response = await api.get('/api/me')
        console.log('Dashboard: User data received:', response.data)
        setUser(response.data)
        
        // Note: Redirect is handled by the layout component
        // No need to redirect here to avoid conflicts
      } catch (error) {
        console.error('Dashboard: Failed to fetch user:', error)
        setLoading(false)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [router])

  const getRoleDashboardPath = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return '/dashboard/admin'
      case 'ADMISSIONS_OFFICER':
        return '/admissions'
      case 'TEACHER':
        return '/dashboard/teacher'
      case 'STUDENT':
        return '/dashboard/student'
      default:
        return '/dashboard'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>
              You need to be logged in to access the dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => router.push('/auth/login')}>
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // This should not be reached due to redirect, but fallback just in case
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <GraduationCap className="h-12 w-12 mx-auto text-muted-foreground" />
        <h1 className="text-2xl font-bold">Welcome to Collexus</h1>
        <p className="text-muted-foreground">
          Redirecting you to your {user.role.toLowerCase()} dashboard...
        </p>
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    </div>
  )
}
