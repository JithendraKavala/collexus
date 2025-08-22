'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, MemoryStick, Cpu, Network } from 'lucide-react';

interface SystemMetrics {
  uptime: string;
  memory: string;
  memoryGB: string;
  cpu: string;
  activeConnections: number;
}

interface MetricsPanelProps {
  metrics: SystemMetrics;
}

export default function MetricsPanel({ metrics }: MetricsPanelProps) {
  const getMetricColor = (value: string) => {
    if (value.includes('%')) {
      const num = parseInt(value);
      if (num < 30) return 'text-green-600 dark:text-green-400';
      if (num < 70) return 'text-yellow-600 dark:text-yellow-400';
      return 'text-red-600 dark:text-red-400';
    }
    return 'text-foreground';
  };

  const getMetricIcon = (metric: string) => {
    switch (metric) {
      case 'uptime': return <Clock className="h-6 w-6" />;
      case 'memory': return <MemoryStick className="h-6 w-6" />;
      case 'cpu': return <Cpu className="h-6 w-6" />;
      case 'connections': return <Network className="h-6 w-6" />;
      default: return <div className="h-6 w-6">📊</div>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Metrics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Uptime */}
          <div className="text-center p-6 border rounded-lg bg-card hover:bg-accent/50 transition-colors">
            <div className="flex justify-center mb-3 text-muted-foreground">
              {getMetricIcon('uptime')}
            </div>
            <div className="text-2xl font-bold text-foreground">{metrics.uptime}</div>
            <div className="text-sm text-muted-foreground">System Uptime</div>
          </div>

          {/* Memory Usage */}
          <div className="text-center p-6 border rounded-lg bg-card hover:bg-accent/50 transition-colors">
            <div className="flex justify-center mb-3 text-muted-foreground">
              {getMetricIcon('memory')}
            </div>
            <div className={`text-2xl font-bold ${getMetricColor(metrics.memory)}`}>
              {metrics.memory}
            </div>
            <div className="text-sm text-muted-foreground">{metrics.memoryGB} Used</div>
            <div className="text-xs text-muted-foreground mt-1">Memory Usage</div>
          </div>

          {/* CPU Usage */}
          <div className="text-center p-6 border rounded-lg bg-card hover:bg-accent/50 transition-colors">
            <div className="flex justify-center mb-3 text-muted-foreground">
              {getMetricIcon('cpu')}
            </div>
            <div className={`text-2xl font-bold ${getMetricColor(metrics.cpu)}`}>
              {metrics.cpu}
            </div>
            <div className="text-sm text-muted-foreground">CPU Usage</div>
          </div>

          {/* Active Connections */}
          <div className="text-center p-6 border rounded-lg bg-card hover:bg-accent/50 transition-colors">
            <div className="flex justify-center mb-3 text-muted-foreground">
              {getMetricIcon('connections')}
            </div>
            <div className="text-2xl font-bold text-foreground">
              {metrics.activeConnections}
            </div>
            <div className="text-sm text-muted-foreground">Active Connections</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
