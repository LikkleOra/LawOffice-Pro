'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard');
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <Skeleton className="h-10 w-48" />
      <div className="flex gap-4">
          <Skeleton className="h-32 w-48" />
          <Skeleton className="h-32 w-48" />
          <Skeleton className="h-32 w-48" />
      </div>
      <p>Redirecting to dashboard...</p>
    </div>
  );
}
