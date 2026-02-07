'use client';

import { usePathname } from 'next/navigation';
import { FloatingActionButton } from './FloatingActionButton';
import { BottomNavigation } from './BottomNavigation';

export const NavigationWrapper = () => {
  const pathname = usePathname();
  
  // Hide navigation on auth pages
  if (pathname?.startsWith('/auth')) {
    return null;
  }

  return (
    <>
      <FloatingActionButton />
      <BottomNavigation />
    </>
  );
};
