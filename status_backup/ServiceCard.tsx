'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

interface ServiceStatus {
  name: string;
  status: 'up' | 'down' | 'degraded';
  responseTime: number;
  lastChecked: string;
  details?: any;
}

interface ServiceCardProps {
  service: ServiceStatus;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'up': return 'default';
      case 'degraded': return 'secondary';
      case 'down': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'up': return <CheckCircle className="h-4 w-4" />;
      case 'degraded': return <AlertCircle className="h-4 w-4" />;
      case 'down': return <XCircle className="h-4 w-4" />;
      default: return <div className="h-4 w-4">⚪</div>;
    }
  };

  const getResponseTimeColor = (time: number) => {
    if (time < 100) return 'text-green-600 dark:text-green-400';
    if (time < 500) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const formatResponseTime = (time: number) => {
    if (time < 1000) return `${time}ms`;
    return `${(time / 1000).toFixed(2)}s`;
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{service.name}</CardTitle>
          <Badge variant={getStatusVariant(service.status)} className="flex items-center gap-1">
            {getStatusIcon(service.status)} {service.status}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Response Time:</span>
            <div className={`font-medium ${getResponseTimeColor(service.responseTime)}`}>
              {formatResponseTime(service.responseTime)}
            </div>
          </div>
          
          <div>
            <span className="text-muted-foreground">Last Checked:</span>
            <div className="font-medium text-foreground">
              {new Date(service.lastChecked).toLocaleTimeString()}
            </div>
          </div>
        </div>

        {/* Details Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowDetails(!showDetails)}
          className="w-full justify-between"
        >
          {showDetails ? 'Hide Details' : 'Show Details'}
          {showDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>

        {/* Expandable Details */}
        {showDetails && (
          <div className="pt-4 border-t">
            <h4 className="text-sm font-medium mb-2 text-foreground">Service Details:</h4>
            <div className="bg-muted rounded p-3 border">
              <pre className="text-xs text-muted-foreground overflow-x-auto">
                {JSON.stringify(service.details, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

