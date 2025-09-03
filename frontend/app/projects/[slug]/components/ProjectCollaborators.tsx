'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Users, Crown, GraduationCap, User } from 'lucide-react'
import { ProjectCollaborator } from '@/lib/types/projects'

interface ProjectCollaboratorsProps {
  collaborators: ProjectCollaborator[]
}

export default function ProjectCollaborators({ collaborators }: ProjectCollaboratorsProps) {
  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'OWNER':
        return <Crown className="h-3 w-3" />
      case 'TEACHER_MENTOR':
        return <GraduationCap className="h-3 w-3" />
      case 'STUDENT_COLLABORATOR':
        return <User className="h-3 w-3" />
      default:
        return <User className="h-3 w-3" />
    }
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'OWNER':
        return 'bg-yellow-600 text-white'
      case 'TEACHER_MENTOR':
        return 'bg-green-600 text-white'
      case 'STUDENT_COLLABORATOR':
        return 'bg-blue-600 text-white'
      default:
        return 'bg-gray-600 text-white'
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'OWNER':
        return 'Owner'
      case 'TEACHER_MENTOR':
        return 'Mentor'
      case 'STUDENT_COLLABORATOR':
        return 'Collaborator'
      default:
        return role
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Team ({collaborators.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {collaborators.map((collaborator) => (
            <div key={collaborator.id} className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={`/api/avatar/${collaborator.userId}`} />
                <AvatarFallback>
                  {collaborator.userName?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium truncate">
                    {collaborator.userName}
                  </p>
                  <Badge 
                    variant="secondary" 
                    className={`text-xs ${getRoleBadgeColor(collaborator.role)}`}
                  >
                    {getRoleIcon(collaborator.role)}
                    <span className="ml-1">{getRoleLabel(collaborator.role)}</span>
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {collaborator.userRole}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
