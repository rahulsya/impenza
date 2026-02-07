'use client';

import { User } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

interface HeaderProps {
  username?: string;
  greeting?: string;
}

export const Header = ({ username = 'User', greeting = 'Hello' }: HeaderProps) => {
  const { user } = useAuth();

  // If we have a user from context, use their display name (or first part of email), otherwise fallback to props
  const displayUsername = user?.displayName || user?.email?.split('@')[0] || username;

  return (
    <header className="flex items-center justify-between p-6 bg-gradient-to-r from-slate-800 to-slate-900 shadow-lg mb-6 rounded-b-3xl">
      <div>
        <h1 className="text-xl font-bold text-white">{greeting}, {displayUsername}</h1>
        <p className="text-sm text-slate-300">Welcome back</p>
      </div>
      <Link href={"/profile"} className="p-2 transition-colors rounded-full bg-slate-700 hover:bg-slate-600 text-white">
        {user?.photoURL ? (
          <img src={user.photoURL} alt={displayUsername} className="w-8 h-8 rounded-full" />
        ) : (
          <User className="w-6 h-6" />
        )}
      </Link>
    </header>
  );
};
