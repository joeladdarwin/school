
'use client';

import Link from 'next/link';
import { Icon } from './icon';
import { getSchoolName } from '@/lib/actions';
import { useEffect, useState } from 'react';

export function Logo() {
  const [schoolName, setSchoolName] = useState('St. Lassalle Thoothukudi');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    getSchoolName().then(setSchoolName);
  }, []);

  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Icon className="h-6 w-6 text-primary" />
      <span className="font-semibold text-lg font-headline">
          {isClient ? schoolName : 'St. Lassalle Thoothukudi'}
      </span>
    </Link>
  );
}
