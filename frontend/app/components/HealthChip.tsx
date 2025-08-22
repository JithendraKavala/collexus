'use client';

interface HealthChipProps {
  status?: string;
}

export default function HealthChip({ status = 'live' }: HealthChipProps) {
  const isHealthy = status === 'UP';
  
  return (
    <span 
      className={`text-xs border rounded px-2 py-1 ${
        isHealthy 
          ? 'text-green-600 border-green-200 bg-green-50' 
          : 'text-red-600 border-red-200 bg-red-50'
      }`}
    >
      {isHealthy ? 'live' : 'down'}
    </span>
  );
}
