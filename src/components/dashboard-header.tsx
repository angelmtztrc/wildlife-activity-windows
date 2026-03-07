'use client';

import { UserIcon } from 'lucide-react';

import { useParams } from 'next/navigation';
import { useMemo } from 'react';

const DashboardHeader = () => {
  const params = useParams<{ username: string }>();

  const username = useMemo(() => {
    return params.username || 'Unknown';
  }, [params]);

  return (
    <header className="bg-card border-border border-b py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <figure className="inline-flex items-center justify-center w-10 h-10 bg-card border border-border">
            <div className="w-5 h-5 border border-border relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-primary animate-pulse" />
              </div>
            </div>
          </figure>
          <div>
            <h1 className="text-xl font-bold text-foreground uppercase">
              Wildlife Insights
            </h1>
            <p className="text-xs text-muted-foreground uppercase">
              Observations dashboard
            </p>
          </div>
        </div>
        <div className="px-3 py-2 bg-secondary border border-border flex items-center gap-2">
          <UserIcon className="w-4 h-4 text-muted-foreground" />
          <p className="text-sm text-foreground">{username}</p>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
