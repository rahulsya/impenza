'use client';

import { Header } from "@/components/common/Header";

export default function HistoryPage() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      <Header greeting="History" />
      <div className="mx-6 flex-1 flex items-center justify-center">
        <div className="text-slate-400">Transaction History Coming Soon</div>
      </div>
    </div>
  );
}
