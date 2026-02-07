'use client';

import { Header } from "@/components/common/Header";

export default function FinancePage() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      <Header greeting="Finance" />
      <div className="mx-6 flex-1 flex items-center justify-center">
        <div className="text-slate-400">Finance Overview Coming Soon</div>
      </div>
    </div>
  );
}
