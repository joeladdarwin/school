
'use client';

import { useState, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { PageLoader } from './page-loader';

export function PageTransitionWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // When the route changes, we can't immediately set loading to false.
    // We'll assume the loading is complete. This effect runs *after* the new page is rendered.
    setIsLoading(false);
  }, [pathname, searchParams]);

  useEffect(() => {
    const handleLinkClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const anchor = target.closest('a');

      // Check if it's a link and not an external one or a special link
      if (anchor && anchor.href && anchor.target !== '_blank') {
        const currentUrl = new URL(window.location.href);
        const targetUrl = new URL(anchor.href);

        // Only show loader for internal navigation
        if (currentUrl.origin === targetUrl.origin) {
            // Prevent showing loader for hash links on the same page
            if(currentUrl.pathname === targetUrl.pathname && currentUrl.search === targetUrl.search) {
                return;
            }
            setIsLoading(true);
        }
      }
    };
    
    // Listen for all clicks on the document
    document.addEventListener('click', handleLinkClick);

    // Clean up the event listener
    return () => {
      document.removeEventListener('click', handleLinkClick);
    };
  }, []);

  return (
    <>
      <PageLoader isLoading={isLoading} />
      {children}
    </>
  );
}
