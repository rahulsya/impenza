"use client"
import { Header } from "@/components/common/Header";
import { BudgetCard } from "@/components/feature/BudgetCard";
import { TransactionList } from "@/components/feature/TransactionList";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  // Redirect to signin if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/signin");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-400">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header username={user?.displayName || "User"} />
      <div className="mx-6">
        <BudgetCard />
      </div>

      <div className="mx-6 mt-4 pb-20">
        <div className="flex justify-between mb-4">
          <div className="text-sm font-bold text-slate-200">
            Transaction history
          </div>
        </div>
        <div className="overflow-y-auto h-[calc(100vh-490px)] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <TransactionList />
        </div>
      </div>
    </div>
  );
}
