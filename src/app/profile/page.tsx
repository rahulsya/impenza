'use client';

import { ArrowLeftIcon, LogOut, User } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";

export default function Profile() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  // Redirect to signin if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/signin');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-400">
        Loading...
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between p-6 bg-gradient-to-r from-slate-800 to-slate-900 shadow-lg mb-6 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-white hover:text-slate-300 transition-colors">
            <ArrowLeftIcon className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold text-white">Profile</h1>
        </div>
        <button 
          onClick={() => signOut()}
          className="text-red-400 hover:text-red-300 transition-colors"
          title="Sign out"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </header>
      <div className="mx-6">
        <div className="card-gradient-green">
          <div className="flex items-center gap-4">
            {user.photoURL ? (
              <div className="relative w-16 h-16 rounded-full border-2 border-white/20">
                <Image 
                  src={user.photoURL} 
                  alt="Profile" 
                  className="w-16 h-16 rounded-full border-2 border-white/20"
                  fill
                />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-full border-2 border-white/20 bg-white/10 flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
            )}
            <div>
              <div className="text-sm text-green-100">User Profile</div>
              <div className="text-xl font-bold text-white">
                {user.displayName || 'User'}
              </div>
              <div className="text-xs text-green-50/80 mt-1">
                {user.email}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {/* <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 mb-1">Account ID</div>
            <div className="text-sm text-slate-200 font-mono truncate">{user.uid}</div>
          </div> */}
          
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-400 mb-1">Last Sign In</div>
            <div className="text-sm text-slate-200">
              {user.metadata.lastSignInTime ? new Date(user.metadata.lastSignInTime).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              }) : 'N/A'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
