import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import api from '@/lib/api'
import { useRouter } from 'next/navigation'

export interface User {
  id: number
  name: string
  email: string
  role: string
  tenant: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  role: string | null
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    role: null
  })
  const router = useRouter()

  // Function to set auth state from login response
  const setAuthFromLogin = (loginData: any) => {
    console.log('🔐 Setting auth from login data:', loginData)
    console.log('🔍 Current auth state before update:', authState)
    
    const user = {
      id: loginData.id,
      name: loginData.name,
      email: loginData.email,
      role: loginData.role,
      tenant: loginData.tenant || 'demo'
    }
    
    const newAuthState = {
      user,
      isAuthenticated: true,
      isLoading: false,
      role: loginData.role
    }
    
    setAuthState(newAuthState)
    
    console.log('✅ Auth state updated from login:', newAuthState)
    console.log('🔍 New auth state set successfully')
  }

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Skip auth check if we already have valid auth state from login
        if (authState.isAuthenticated && authState.user) {
          console.log('🔍 useAuth: Already authenticated, skipping check')
          return
        }

        // Check for student authentication via localStorage first
        const studentToken = localStorage.getItem('studentToken')
        const studentData = localStorage.getItem('studentData')
        
        if (studentToken && studentData) {
          console.log('🔍 useAuth: Found student authentication in localStorage')
          const parsedStudentData = JSON.parse(studentData)
          const user = {
            id: parsedStudentData.id,
            name: parsedStudentData.name,
            email: parsedStudentData.email,
            role: 'STUDENT',
            tenant: 'demo'
          }
          
          setAuthState({
            user,
            isAuthenticated: true,
            isLoading: false,
            role: 'STUDENT'
          })
          
          console.log('✅ useAuth: Student auth state set from localStorage:', {
            user,
            isAuthenticated: true,
            isLoading: false,
            role: 'STUDENT'
          })
          return
        }

        // Check for regular JWT token authentication
        const token = Cookies.get('collexus_token')
        console.log('🔍 useAuth: Checking token:', token ? 'Token exists' : 'No token')
        
        if (token) {
          console.log('🔍 useAuth: Checking auth with token:', token.substring(0, 20) + '...')
          const response = await api.get('/api/me')
          const user = response.data
          console.log('🔍 useAuth: /api/me response:', user)
          
          setAuthState({
            user,
            isAuthenticated: true,
            isLoading: false,
            role: user.role
          })
          
          console.log('✅ useAuth: Auth state updated from /api/me:', {
            user,
            isAuthenticated: true,
            isLoading: false,
            role: user.role
          })
        } else {
          console.log('❌ useAuth: No token found, setting unauthenticated state')
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            role: null
          })
          // Only redirect if we're not already on the login page
          if (window.location.pathname !== '/auth/login') {
            router.push('/auth/login')
          }
        }
      } catch (error) {
        console.error('❌ useAuth: Auth check failed:', error)
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          role: null
        })
        // Only redirect if we're not already on the login page
        if (window.location.pathname !== '/auth/login') {
          router.push('/auth/login')
        }
      }
    }

    // Only run auth check once when component mounts
    const timer = setTimeout(checkAuth, 100)
    
    return () => clearTimeout(timer)
  }, []) // Empty dependency array - only run once

  const hasRole = (requiredRoles: string | string[]) => {
    console.log('🔍 hasRole called with:', { requiredRoles, currentRole: authState.role })
    if (!authState.role) {
      console.log('❌ No role found in auth state')
      return false
    }
    if (Array.isArray(requiredRoles)) {
      const hasRole = requiredRoles.includes(authState.role)
      console.log('🔍 Array role check:', { requiredRoles, currentRole: authState.role, result: hasRole })
      return hasRole
    }
    const hasRole = authState.role === requiredRoles
    console.log('🔍 Single role check:', { requiredRole: requiredRoles, currentRole: authState.role, result: hasRole })
    return hasRole
  }

  const isAdmin = () => {
    const result = hasRole('ADMIN')
    console.log('🔍 isAdmin check:', { result, currentRole: authState.role })
    return result
  }
  
  const isAdmissionsOfficer = () => {
    const result = hasRole('ADMISSIONS_OFFICER')
    console.log('🔍 isAdmissionsOfficer check:', { result, currentRole: authState.role })
    return result
  }
  const isStudent = () => hasRole('STUDENT')
  const isFaculty = () => hasRole('FACULTY')

  const logout = () => {
    // Clear both regular token and student data
    Cookies.remove('collexus_token')
    localStorage.removeItem('studentToken')
    localStorage.removeItem('studentData')
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      role: null
    })
    router.push('/auth/login')
  }

  const refreshAuth = async () => {
    console.log('🔄 useAuth: Refreshing authentication state')
    try {
      const token = Cookies.get('collexus_token')
      if (token) {
        const response = await api.get('/api/me')
        const user = response.data
        console.log('✅ useAuth: Auth refreshed from /api/me:', user)
        
        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          role: user.role
        })
        
        return true
      }
      return false
    } catch (error) {
      console.error('❌ useAuth: Auth refresh failed:', error)
      return false
    }
  }

  return {
    ...authState,
    hasRole,
    isAdmin,
    isAdmissionsOfficer,
    isStudent,
    isFaculty,
    logout,
    setAuthFromLogin,
    refreshAuth
  }
}
