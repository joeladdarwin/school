
'use client';

import { useState } from 'react';
import { Wrench, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function UnderConstructionPage() {
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  const handleIconDoubleClick = () => {
    setShowAdminLogin(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-center p-4">
      <div onDoubleClick={handleIconDoubleClick} className="cursor-pointer" title="Double-click to show admin login">
        <Wrench className="h-16 w-16 text-primary mb-6" />
      </div>
      <h1 className="text-4xl font-bold font-headline mb-2">Site Under Construction</h1>
      <p className="text-lg text-muted-foreground max-w-md mb-8">
        We are currently performing maintenance and making improvements to our website. Please check back soon!
      </p>
      
      {showAdminLogin && (
        <Button asChild>
          <Link href="/admin">
            Admin Login <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      )}
    </div>
  );
}
