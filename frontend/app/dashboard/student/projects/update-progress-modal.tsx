'use client'

import { useState, useEffect } from 'react'
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { 
  TrendingUp, 
  Star, 
  Loader2
} from 'lucide-react'
import { toast } from 'react-hot-toast'

interface StudentProject {
  id: number
  title: string
  description: string
  category: string
  technology: string[]
  startDate: string
  endDate: string
  status: 'planning' | 'in-progress' | 'completed' | 'on-hold'
  progress: number
  grade?: number
  facultyGuide: string
  members: string[]
  githubUrl?: string
  githubRepo?: string
  stars?: number
  forks?: number
  watchers?: number
  lastUpdated?: string
  topics?: string[]
}

interface UpdateProgressModalProps {
  isOpen: boolean
  onClose: () => void
  project: StudentProject | null
  onProgressUpdated: (projectId: number, progress: number, grade?: number) => void
}

export default function UpdateProgressModal({ isOpen, onClose, project, onProgressUpdated }: UpdateProgressModalProps) {
  const [progress, setProgress] = useState(0)
  const [grade, setGrade] = useState<number | undefined>(undefined)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (project) {
      setProgress(project.progress)
      setGrade(project.grade)
    }
  }, [project])

  const handleUpdateProgress = async () => {
    if (!project) return

    try {
      setLoading(true)
      
      // Update the project with new progress and grade
      onProgressUpdated(project.id, progress, grade)
      
      toast.success('Progress updated successfully!')
      onClose()
      
    } catch (error) {
      console.error('Error updating progress:', error)
      toast.error('Failed to update progress')
    } finally {
      setLoading(false)
    }
  }

  const getProgressColor = (progress: number) => {
    if (progress < 25) return 'bg-red-500'
    if (progress < 50) return 'bg-orange-500'
    if (progress < 75) return 'bg-yellow-500'
    if (progress < 100) return 'bg-blue-500'
    return 'bg-green-500'
  }

  const getGradeColor = (grade?: number) => {
    if (!grade) return 'text-muted-foreground'
    if (grade >= 90) return 'text-green-600'
    if (grade >= 80) return 'text-blue-600'
    if (grade >= 70) return 'text-yellow-600'
    if (grade >= 60) return 'text-orange-600'
    return 'text-red-600'
  }

  if (!project) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Update Progress
          </DialogTitle>
          <DialogDescription>
            Update the progress and grade for "{project.title}"
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Project Info */}
          <div className="p-4 rounded-lg bg-muted/50">
            <h4 className="font-medium mb-2">{project.title}</h4>
            <p className="text-sm text-muted-foreground">{project.description}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <span>Category: {project.category}</span>
              <span>Status: {project.status}</span>
            </div>
          </div>

          {/* Progress Section */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="progress">Progress Percentage</Label>
              <div className="space-y-2">
                <Input
                  id="progress"
                  type="number"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  className="text-center text-lg font-semibold"
                />
                <Progress 
                  value={progress} 
                  className="h-3"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>0%</span>
                  <span className={`font-medium ${getProgressColor(progress)}`}>
                    {progress}%
                  </span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            {/* Grade Section */}
            <div className="space-y-2">
              <Label htmlFor="grade">Grade (Optional)</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="grade"
                  type="number"
                  min="0"
                  max="100"
                  value={grade || ''}
                  onChange={(e) => setGrade(e.target.value ? Number(e.target.value) : undefined)}
                  placeholder="Enter grade (0-100)"
                  className="flex-1"
                />
                {grade && (
                  <div className={`flex items-center gap-1 text-sm font-medium ${getGradeColor(grade)}`}>
                    <Star className="h-4 w-4" />
                    {grade}%
                  </div>
                )}
              </div>
            </div>

            {/* Status Update */}
            <div className="space-y-2">
              <Label>Project Status</Label>
              <div className="text-sm text-muted-foreground">
                {progress === 100 ? (
                  <span className="text-green-600 font-medium">✓ Project Completed</span>
                ) : progress >= 75 ? (
                  <span className="text-blue-600 font-medium">🔄 Nearly Complete</span>
                ) : progress >= 50 ? (
                  <span className="text-yellow-600 font-medium">⚡ Good Progress</span>
                ) : progress >= 25 ? (
                  <span className="text-orange-600 font-medium">🚧 In Progress</span>
                ) : (
                  <span className="text-red-600 font-medium">📋 Getting Started</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleUpdateProgress} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Updating...
              </>
            ) : (
              <>
                <TrendingUp className="h-4 w-4 mr-2" />
                Update Progress
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
