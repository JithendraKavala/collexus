import { ReactNode, useEffect } from 'react'
import { useAuth } from '@/lib/hooks/useAuth'
import { useRouter } from 'next/navigation'

interface RoleGuardProps {
  children: ReactNode
  requiredRoles: string | string[]
  fallback?: ReactNode
}

export const RoleGuard = ({ children, requiredRoles, fallback }: RoleGuardProps) => {
  const { hasRole, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !hasRole(requiredRoles)) {
      router.push('/auth/login')
    }
  }, [hasRole, requiredRoles, isLoading, router])

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (!hasRole(requiredRoles)) {
    return fallback || null
  }

  return <>{children}</>
}

export default RoleGuard
