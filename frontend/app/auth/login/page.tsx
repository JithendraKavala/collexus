'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, ArrowRight, GraduationCap, ExternalLink, Menu, X, ChevronDown, User, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import toast, { Toaster } from 'react-hot-toast'
import api from '@/lib/api'
import { setToken, getToken } from '@/lib/auth'
import Link from 'next/link'
import { collegeData } from '@/data/college'
import { useAuth } from '@/lib/hooks/useAuth'
import { validateRollNumber } from '@/lib/rollNumberUtils'

const emailLoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

const rollNumberLoginSchema = z.object({
  rollNumber: z.string().min(1, 'Roll number is required'),
  password: z.string().min(1, 'Password is required'),
})

type EmailLoginForm = z.infer<typeof emailLoginSchema>
type RollNumberLoginForm = z.infer<typeof rollNumberLoginSchema>

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { setAuthFromLogin } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loginMode, setLoginMode] = useState<'email' | 'rollNumber'>('email')

  // Reset forms when switching modes
  const handleModeChange = (mode: 'email' | 'rollNumber') => {
    setLoginMode(mode)
    setError(null)
    // Reset form states
    if (mode === 'email') {
      emailForm.reset()
    } else {
      rollNumberForm.reset()
    }
  }

  const navigationItems = [
    { name: 'Home', href: '/', current: true },
    { name: 'Departments', href: '/departments', hasDropdown: true },
    { name: 'Events', href: '/events' },
    { name: 'Projects', href: '/projects' },
    { name: 'Publications', href: '/publications' },
    { name: 'Placements', href: '/placements' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ]

  const departmentItems = [
    { name: 'Computer Science & Engineering', url: '/departments/computer-science-engineering' },
    { name: 'Electronics & Communication Engineering', url: '/departments/electronics-communication-engineering' },
    { name: 'Electrical & Electronics Engineering', url: '/departments/electrical-electronics-engineering' },
    { name: 'Mechanical Engineering', url: '/departments/mechanical-engineering' },
    { name: 'Civil Engineering', url: '/departments/civil-engineering' },
    { name: 'Information Technology', url: '/departments/information-technology' },
    { name: 'MBA', url: '/departments/mba' },
    { name: 'MCA', url: '/departments/mca' },
    { name: 'Basic Sciences & Humanities (BSH)', url: '/departments/basic-sciences-humanities' }
  ]

  // Function to execute redirect with proper verification
  const executeRedirect = (redirectPath: string) => {
    console.log('🔄 Executing redirect to:', redirectPath)
    // Use window.location.href for immediate redirect
    window.location.href = redirectPath
  }

  const emailForm = useForm<EmailLoginForm>({
    resolver: zodResolver(emailLoginSchema),
  })

  const rollNumberForm = useForm<RollNumberLoginForm>({
    resolver: zodResolver(rollNumberLoginSchema),
  })

  const onEmailSubmit = async (data: EmailLoginForm) => {
    console.log('Email login attempt with data:', data)
    setIsSubmitting(true)
    setError(null)

    try {
      console.log('Calling email login API...')
      toast.loading('Signing in...', { id: 'login' })
      
      const response = await api.post('/api/auth/login', data)
      console.log('Login API response:', response.data)
      
      const { accessToken, role, email } = response.data
      console.log('Extracted access token:', accessToken ? 'Token received' : 'No token')
      console.log('User role:', role, 'User email:', email)

      // Determine redirect path based on email (more reliable than role) - DECLARE EARLY
      let redirectPath = '/dashboard' // default fallback
      
      if (email === 'registrar@demo.edu') {
        redirectPath = '/admissions'
      } else if (email === 'admin@demo.edu') {
        redirectPath = '/dashboard'
      } else if (role === 'STUDENT') {
        redirectPath = '/dashboard/student'
      } else if (role === 'FACULTY') {
        redirectPath = '/dashboard/teacher'
      }

      // Store the token
      console.log('Setting token in cookies...')
      setToken(accessToken)
      
      // Wait a moment for the token to be properly set
      await new Promise(resolve => setTimeout(resolve, 100))
      
      console.log('Token stored, checking if stored:', getToken() ? 'Yes' : 'No')

      // Verify token is actually in cookies
      const tokenInCookies = getToken()
      console.log('🔍 Token in cookies check:', tokenInCookies ? 'Token exists' : 'No token')
      
      if (!tokenInCookies) {
        console.log('⚠️ Token not found in cookies, waiting longer...')
        // Wait longer if token is not in cookies
        setTimeout(() => {
          const tokenCheck = getToken()
          console.log('🔍 Delayed token check:', tokenCheck ? 'Token exists' : 'No token')
          if (tokenCheck) {
            console.log('✅ Token now in cookies, proceeding with redirect')
            executeRedirect(redirectPath)
          } else {
            console.log('❌ Token still not in cookies, forcing redirect anyway')
            executeRedirect(redirectPath)
          }
        }, 500)
        return
      }

      // Set auth state from login response (after token is verified)
      setAuthFromLogin(response.data)
      console.log('✅ Auth state set from login response')

      // Show success toast
      toast.success('Login successful!', { id: 'login' })
      
      // Show redirect toast based on destination
      if (redirectPath === '/admissions') {
        toast.success('Redirecting to Admissions Dashboard...', { duration: 2000 })
      } else if (redirectPath === '/dashboard') {
        toast.success('Redirecting to Admin Dashboard...', { duration: 2000 })
      } else if (redirectPath === '/dashboard/student') {
        toast.success('Redirecting to Student Dashboard...', { duration: 2000 })
      } else if (redirectPath === '/dashboard/teacher') {
        toast.success('Redirecting to Faculty Dashboard...', { duration: 2000 })
      }
      
      console.log('Final redirect path:', redirectPath)
      console.log('Current pathname:', window.location.pathname)
      
      // Execute redirect with proper token verification
      executeRedirect(redirectPath)
      
    } catch (error: any) {
      console.error('Login error:', error)
      toast.error('Login failed. Please check your credentials.', { id: 'login' })
      setError('Invalid email or password. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const onRollNumberSubmit = async (data: RollNumberLoginForm) => {
    console.log('Roll number login attempt with data:', data)
    setIsSubmitting(true)
    setError(null)

    try {
      // Validate roll number format
      if (!validateRollNumber(data.rollNumber)) {
        setError('Invalid roll number format. Expected format: YYA81ABBCC (e.g., 24A81A0101)')
        setIsSubmitting(false)
        return
      }

      console.log('Calling student login API...')
      toast.loading('Signing in...', { id: 'login' })
      
      const response = await fetch('/api/auth/student-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Login failed')
      }

      // Store student token and data
      localStorage.setItem('studentToken', result.token)
      localStorage.setItem('studentData', JSON.stringify(result.student))

      // Show success toast
      toast.success('Login successful!', { id: 'login' })
      toast.success('Redirecting to Student Dashboard...', { duration: 2000 })

      // Redirect to student dashboard
      executeRedirect('/dashboard/student')
      
    } catch (error: any) {
      console.error('Student login error:', error)
      toast.error('Login failed. Please check your credentials.', { id: 'login' })
      setError(error.message || 'Invalid roll number or password. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          {/* Logo and College Name */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight">{collegeData.name}</span>
              <span className="text-xs text-muted-foreground leading-tight">(Autonomous)</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.hasDropdown ? (
                  <div className="relative">
                    <Button variant="ghost" className="flex items-center space-x-1">
                      {item.name}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                    <div className="absolute top-full left-0 mt-1 w-64 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="p-4">
                        <h3 className="font-semibold text-sm mb-3 text-muted-foreground">Departments</h3>
                        <div className="grid grid-cols-1 gap-2">
                          {departmentItems.map((dept) => (
                            <Link
                              key={dept.name}
                              href={dept.url}
                              className="block px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
                            >
                              {dept.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Button variant="ghost" asChild>
                    <Link href={item.href}>{item.name}</Link>
                  </Button>
                )}
              </div>
            ))}
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="/auth/login">College Portal</Link>
            </Button>
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <div className="px-4 py-2 space-y-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-lg mb-4">
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-semibold">Sign in to Collexus</h1>
            <p className="text-muted-foreground mt-2">
              Enter your credentials to access your account
            </p>
          </div>

          {/* Login Mode Toggle */}
          <div className="flex items-center justify-center mb-6">
            <div className="bg-muted p-1 rounded-lg flex">
              <Button
                variant={loginMode === 'email' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => handleModeChange('email')}
                className="flex items-center space-x-2"
              >
                <User className="h-4 w-4" />
                <span>Admin/Faculty</span>
              </Button>
              <Button
                variant={loginMode === 'rollNumber' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => handleModeChange('rollNumber')}
                className="flex items-center space-x-2"
              >
                <Users className="h-4 w-4" />
                <span>Student</span>
              </Button>
            </div>
          </div>

          {/* Login Form */}
          <Card className="my-8">
            <CardContent className="p-6">
              {loginMode === 'email' ? (
                <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4">
                  {/* Email Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Email address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      {...emailForm.register('email')}
                    />
                    {emailForm.formState.errors.email && (
                      <p className="text-sm text-destructive">{emailForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium">
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        className="pr-10"
                        {...emailForm.register('password')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {emailForm.formState.errors.password && (
                      <p className="text-sm text-destructive">{emailForm.formState.errors.password.message}</p>
                    )}
                  </div>

                  {/* Error Alert */}
                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        <span>Signing in...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span>Sign in</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    )}
                  </Button>
                </form>
              ) : (
                <form onSubmit={rollNumberForm.handleSubmit(onRollNumberSubmit)} className="space-y-4">
                  {/* Roll Number Field */}
                  <div className="space-y-2">
                    <Label htmlFor="rollNumber" className="text-sm font-medium">
                      Roll Number
                    </Label>
                    <Input
                      id="rollNumber"
                      type="text"
                      placeholder="e.g., 24A81A0101"
                      className="uppercase"
                      {...rollNumberForm.register('rollNumber')}
                      onChange={(e) => {
                        rollNumberForm.setValue('rollNumber', e.target.value.toUpperCase())
                      }}
                    />
                    {rollNumberForm.formState.errors.rollNumber && (
                      <p className="text-sm text-destructive">{rollNumberForm.formState.errors.rollNumber.message}</p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Format: YYA81ABBCC (Year + A81A + Branch Code + Position)
                    </p>
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="studentPassword" className="text-sm font-medium">
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="studentPassword"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        className="pr-10"
                        {...rollNumberForm.register('password')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {rollNumberForm.formState.errors.password && (
                      <p className="text-sm text-destructive">{rollNumberForm.formState.errors.password.message}</p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Default password: student123 (change after first login)
                    </p>
                  </div>

                  {/* Error Alert */}
                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        <span>Signing in...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span>Sign in</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground">
              {loginMode === 'email' 
                ? 'Need help? Contact your system administrator'
                : 'Need help? Contact your department office or use default password: student123'
              }
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* College Info */}
            <div>
              <h3 className="font-semibold mb-4">{collegeData.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {collegeData.description}
              </p>
              <div className="flex space-x-4">
                {collegeData.social.facebook && (
                  <a href={collegeData.social.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {collegeData.social.twitter && (
                  <a href={collegeData.social.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {collegeData.social.linkedin && (
                  <a href={collegeData.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {collegeData.social.youtube && (
                  <a href={collegeData.social.youtube} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
            
            {/* Sitemap */}
            <div>
              <h4 className="font-semibold mb-4">Sitemap</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="hover:underline">Home</Link></li>
                <li><Link href="/departments" className="hover:underline">Departments</Link></li>
                <li><Link href="/events" className="hover:underline">Events</Link></li>
                <li><Link href="/projects" className="hover:underline">Projects</Link></li>
                <li><Link href="/publications" className="hover:underline">Publications</Link></li>
                <li><Link href="/placements" className="hover:underline">Placements</Link></li>
                <li><Link href="/about" className="hover:underline">About</Link></li>
                <li><Link href="/contact" className="hover:underline">Contact</Link></li>
              </ul>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/auth/login" className="hover:underline">College Portal</Link></li>
                <li><a href={collegeData.contact.website} target="_blank" rel="noopener noreferrer" className="hover:underline">Official Website</a></li>
                <li><Link href="/sitemap.xml" className="hover:underline">Sitemap</Link></li>
                <li><Link href="/robots.txt" className="hover:underline">Robots.txt</Link></li>
              </ul>
            </div>
            
            {/* Contact & Legal */}
            <div>
              <h4 className="font-semibold mb-4">Contact & Legal</h4>
              <div className="space-y-2 text-sm">
                <p>{collegeData.contact.phone[0]}</p>
                <p>{collegeData.contact.email}</p>
                <div className="pt-2">
                  <Link href="/privacy" className="hover:underline block">Privacy Policy</Link>
                  <Link href="/terms" className="hover:underline block">Terms of Service</Link>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {collegeData.name}. All rights reserved.</p>
            <p className="text-xs mt-2">
              NAAC {collegeData.naacGrade} Grade • NBA Accredited • {collegeData.approval} • {collegeData.affiliation}
            </p>
          </div>
        </div>
      </footer>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'hsl(var(--background))',
            color: 'hsl(var(--foreground))',
            border: '1px solid hsl(var(--border))',
          },
        }}
      />
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}
