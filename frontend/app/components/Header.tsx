'use client';

import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import HealthChip from './HealthChip';

export default function Header() {
  const [healthStatus, setHealthStatus] = useState<string>('checking');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        // Hardcode the API URL for now to avoid environment variable issues
        const base = 'http://localhost:8081';
        
        const res = await fetch(`${base}/actuator/health`);
        if (res.ok) {
          const data = await res.json();
          setHealthStatus(data.status || 'UP');
        } else {
          setHealthStatus('DOWN');
        }
      } catch {
        setHealthStatus('DOWN');
      }
    };

    checkHealth();
    // Check health every 30 seconds
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <div className="font-semibold">Collexus</div>
        <div className="ml-auto flex items-center gap-3">
          {/* status chip */}
          <HealthChip status={healthStatus} />
          {/* theme toggle */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
