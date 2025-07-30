import Link from 'next/link';
import { Icon } from './icon';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Icon className="h-6 w-6 text-primary" />
      <span className="font-semibold text-lg font-headline">CampusConnect</span>
    </Link>
  );
}
