'use client';

import { Home, History, PieChart, User, Gem } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const BottomNavigation = () => {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? 'text-green-500' : 'text-slate-400 hover:text-slate-200';
  };

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-slate-900 border-t border-slate-800 px-6 py-4 pb-8 z-40 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
      <div className="flex items-center justify-between">
        <Link href="/" className={`flex flex-col items-center gap-1 ${isActive('/')}`}>
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        
        <Link href="/history" className={`flex flex-col items-center gap-1 ${isActive('/history')}`}>
          <History className="w-6 h-6" />
          <span className="text-[10px] font-medium">History</span>
        </Link>

        {/* Spacer for FAB */}
        <div className="w-12"></div>

        <Link href="/achievement" className={`flex flex-col items-center gap-1 ${isActive('/achievement')}`}>
          <Gem className="w-6 h-6" />
          <span className="text-[10px] font-medium">Achivement</span>
        </Link>

        <Link href="/profile" className={`flex flex-col items-center gap-1 ${isActive('/profile')}`}>
          <User className="w-6 h-6" />
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
      </div>
    </div>
  );
};
