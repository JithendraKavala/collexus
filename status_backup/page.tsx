import { Suspense } from 'react';
import StatusDashboard from './StatusDashboard';
import StatusHeader from './StatusHeader';

export const metadata = {
  title: 'Server Status - Collexus',
  description: 'Real-time status of all Collexus services',
};

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <StatusHeader />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Suspense fallback={<StatusLoading />}>
          <StatusDashboard />
        </Suspense>
      </main>
    </div>
  );
}

function StatusLoading() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading server status...</p>
      </div>
    </div>
  );
}

