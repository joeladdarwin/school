
'use client';

import { cn } from '@/lib/utils';

export function PageLoader({ isLoading }: { isLoading: boolean }) {
  return (
    <div
      className={cn(
        'fixed top-0 left-0 right-0 h-1 bg-primary z-[9999] transition-all duration-300 ease-in-out',
        isLoading ? 'w-full' : 'w-0'
      )}
    />
  );
}
