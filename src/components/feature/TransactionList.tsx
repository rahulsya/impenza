import { CATEGORIES } from "@/constants/categories";
import { subscribeToTransactions, Transaction } from "@/services/transactionService";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";

// Helper to find category details
const getCategory = (name: string) => CATEGORIES.find(c => c.name === name) || CATEGORIES[0];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const isToday = date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  if (isToday) {
    return `Today, ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}`;
  }

  return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const TransactionList = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    // Subscribe to all transactions for now, ordered by date desc
    const unsubscribe = subscribeToTransactions(user.uid, (data) => {
      setTransactions(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) {
    return <div className="text-center text-slate-400 py-10">Loading transactions...</div>;
  }

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-slate-400 opacity-60">
        <div className="text-4xl mb-2">💸</div>
        <p>No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 pb-24">
      {transactions.map((transaction) => {
        const categoryData = getCategory(transaction.category);
        const Icon = categoryData.icon;

        return (
          <div key={transaction.id} className="flex justify-between items-center group active:scale-[0.98] transition-all">
            <div className="flex items-center gap-3">
              <div className="w-[42px] h-[42px] bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center border border-slate-600">
                <Icon className={`${categoryData.color} w-5 h-5`} />
              </div>
              <div>
                <div className="text-sm text-slate-200 font-bold">{transaction.name}</div>
                <div className="text-xs text-slate-400">{formatDate(transaction.date)}</div>
              </div>
            </div>
            <div className="text-sm text-slate-200 font-bold">-{formatCurrency(transaction.amount)}</div>
          </div>
        );
      })}
    </div>
  );
};
