import Cookies from 'js-cookie'

export interface User {
  id: number
  name: string
  email: string
  role: 'ADMIN' | 'ADMISSIONS_OFFICER' | 'TEACHER' | 'STUDENT'
}

export function getToken(): string | undefined {
  const token = Cookies.get('collexus_token')
  console.log('Auth: Getting token:', token ? token.substring(0, 20) + '...' : 'No token')
  
  // Additional debugging
  if (!token) {
    console.log('Auth: No token found, checking all cookies:', document.cookie)
    console.log('Auth: All cookies from js-cookie:', Cookies.get())
  }
  
  return token
}

export function setToken(token: string): void {
  console.log('Auth: Setting token:', token ? token.substring(0, 20) + '...' : 'No token')
  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  console.log('Auth: Is localhost:', isLocalhost)
  
  try {
    Cookies.set('collexus_token', token, { 
      secure: !isLocalhost, 
      sameSite: 'lax',
      path: '/'
    })
    console.log('Auth: Token stored in cookies')
    
    // Verify token was set
    const storedToken = Cookies.get('collexus_token')
    console.log('Auth: Verification - token in cookies:', storedToken ? 'Yes' : 'No')
    if (storedToken) {
      console.log('Auth: Verification - token matches:', storedToken === token ? 'Yes' : 'No')
    }
  } catch (error) {
    console.error('Auth: Error setting token:', error)
  }
}

export function removeToken(): void {
  Cookies.remove('collexus_token')
}

export function isAuthenticated(): boolean {
  return !!getToken()
}

export function getUserRole(): string | null {
  // This would typically come from a decoded JWT or user context
  // For now, we'll return null and handle it in the component
  return null
}

export function logout(): void {
  removeToken()
  Cookies.remove('collexus_refresh')
  window.location.href = '/auth/login'
}
