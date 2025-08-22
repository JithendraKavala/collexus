'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Activity, Clock, Eye, Star, GitFork } from 'lucide-react';

interface SystemStatus {
  overall: 'healthy' | 'degraded' | 'down';
  lastChecked: string;
}

export default function StatusHeader() {
  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    overall: 'healthy',
    lastChecked: new Date().toISOString()
  });

  useEffect(() => {
    const checkOverallStatus = async () => {
      try {
        const res = await fetch('http://localhost:8081/actuator/health');
        if (res.ok) {
          setSystemStatus(prev => ({ ...prev, overall: 'healthy' }));
        } else {
          setSystemStatus(prev => ({ ...prev, overall: 'degraded' }));
        }
      } catch {
        setSystemStatus(prev => ({ ...prev, overall: 'down' }));
      }
      setSystemStatus(prev => ({ ...prev, lastChecked: new Date().toISOString() }));
    };

    checkOverallStatus();
    const interval = setInterval(checkOverallStatus, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'healthy': return 'default';
      case 'degraded': return 'secondary';
      case 'down': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return '🟢';
      case 'degraded': return '🟡';
      case 'down': return '🔴';
      default: return '⚪';
    }
  };

  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-6">
        {/* Repository info bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Link 
              href="/" 
              className="flex items-center space-x-2 font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              <span className="text-lg">Collexus</span>
            </Link>
            <Separator orientation="vertical" className="h-6" />
            <h1 className="text-xl font-semibold text-foreground">Server Status</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Eye className="h-4 w-4" />
              <span>1.2k</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Star className="h-4 w-4" />
              <span>45</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <GitFork className="h-4 w-4" />
              <span>12</span>
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">System Status:</span>
              <Badge variant={getStatusVariant(systemStatus.overall)}>
                {getStatusIcon(systemStatus.overall)} {systemStatus.overall}
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>Last checked: {new Date(systemStatus.lastChecked).toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

