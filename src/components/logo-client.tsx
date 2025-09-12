
'use client';

import Link from 'next/link';
import { Icon } from './icon';
import Image from 'next/image';

export function LogoClient({ schoolName, logoUrl }: { schoolName: string, logoUrl: string | null }) {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      {logoUrl ? (
          <Image src={logoUrl} alt={`${schoolName} Logo`} width={40} height={40} className="object-contain h-10" />
      ) : (
          <Icon className="h-6 w-6 text-primary" />
      )}
      <span className="font-semibold text-lg font-headline">
          {schoolName}
      </span>
    </Link>
  );
}
