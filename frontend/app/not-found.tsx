import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Home, Search, ArrowLeft, GraduationCap } from 'lucide-react'
import { collegeData } from '@/data/college'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Page Not Found</CardTitle>
            <CardDescription>
              Sorry, the page you're looking for doesn't exist or has been moved.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center text-sm text-muted-foreground">
              <p>You can try:</p>
              <ul className="mt-2 space-y-1">
                <li>• Checking the URL for typos</li>
                <li>• Going back to the previous page</li>
                <li>• Visiting our homepage</li>
              </ul>
            </div>
            
            <div className="flex flex-col space-y-2">
              <Button asChild>
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  Go to Homepage
                </Link>
              </Button>
              
              <Button variant="outline" asChild>
                <Link href="/events">
                  <Search className="h-4 w-4 mr-2" />
                  Browse Events
                </Link>
              </Button>
              
              <Button variant="outline" asChild>
                <Link href="/auth/login">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Student Portal
                </Link>
              </Button>
            </div>
            
            <div className="text-center text-xs text-muted-foreground pt-4 border-t">
              <p>{collegeData.name}</p>
              <p>If you believe this is an error, please contact our support team.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}















