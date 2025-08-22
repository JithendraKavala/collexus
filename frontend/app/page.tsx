import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Monitor, Activity, Server, Eye, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Hero section with shadcn/ui theme classes */}
      <div className="text-center space-y-6 py-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">
            Welcome to Collexus
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground text-lg md:text-xl">
            Your comprehensive college management portal with real-time monitoring and system health tracking.
          </p>
        </div>
        
        <div className="flex flex-col gap-3 min-[400px]:flex-row min-[400px]:justify-center">
          <Button asChild size="lg">
            <Link href="/status">
              <Activity className="mr-2 h-4 w-4" />
              View Server Status
            </Link>
          </Button>
          <Button variant="outline" asChild size="lg">
            <Link href="/status">
              <Monitor className="mr-2 h-4 w-4" />
              System Overview
            </Link>
          </Button>
        </div>
      </div>

      {/* Repository-style grid with shadcn/ui theme classes */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">System Overview</CardTitle>
              <Monitor className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-2xl font-bold">Real-time</div>
            <p className="text-xs text-muted-foreground">
              Monitor the health and performance of all Collexus services in real-time.
            </p>
            <div className="flex items-center justify-between pt-2">
              <Button variant="link" asChild className="p-0 h-auto">
                <Link href="/status">
                  Check Status →
                </Link>
              </Button>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span className="flex items-center"><Eye className="h-3 w-3 mr-1" /> 1.2k</span>
                <span className="flex items-center"><Star className="h-3 w-3 mr-1" /> 45</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-2xl font-bold">Instant</div>
            <p className="text-xs text-muted-foreground">
              Access key system information and service health checks instantly.
            </p>
            <div className="flex items-center justify-between pt-2">
              <Button variant="link" asChild className="p-0 h-auto">
                <Link href="/status">
                  Monitor Services →
                </Link>
              </Button>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span className="flex items-center"><Eye className="h-3 w-3 mr-1" /> 856</span>
                <span className="flex items-center"><Star className="h-3 w-3 mr-1" /> 32</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Infrastructure</CardTitle>
              <Server className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-2xl font-bold">Robust</div>
            <p className="text-xs text-muted-foreground">
              Built with modern technologies for reliability and performance.
            </p>
            <div className="flex items-center justify-between pt-2">
              <Button variant="link" asChild className="p-0 h-auto">
                <Link href="/status">
                  View Details →
                </Link>
              </Button>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span className="flex items-center"><Eye className="h-3 w-3 mr-1" /> 623</span>
                <span className="flex items-center"><Star className="h-3 w-3 mr-1" /> 28</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
