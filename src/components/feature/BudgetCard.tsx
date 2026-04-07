import { useState, useEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight, Edit2, Loader2, Save } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getMonthlyBudget, saveMonthlyBudget } from "@/services/budgetService";
import { subscribeToTransactions, Transaction } from "@/services/transactionService";

export const BudgetCard = () => {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [budgetAmount, setBudgetAmount] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [spentAmount, setSpentAmount] = useState(0);
  const [todaySpentAmount, setTodaySpentAmount] = useState(0);

  // Format month and year for display
  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const year = currentDate.getFullYear();

  const getTodayTotal = (data: Transaction[]): number => {
    const now = new Date();

    return data
      .filter((item) => {
        const itemDate = new Date(item.date);

        return (
          itemDate.getUTCFullYear() === now.getUTCFullYear() &&
          itemDate.getUTCMonth() === now.getUTCMonth() &&
          itemDate.getUTCDate() === now.getUTCDate()
        );
      })
      .reduce((total, item) => total + item.amount, 0);
  };

  useEffect(() => {
    const fetchBudget = async () => {
      if (!user) return;

      setLoading(true);
      try {
        const data = await getMonthlyBudget(user.uid, currentDate.getMonth() + 1, currentDate.getFullYear());

        if (data) {
          setBudgetAmount(data.amount);
          setInputValue(data.amount.toString());
        } else {
          setBudgetAmount(null);
          setInputValue("");
        }
      } catch (error) {
        console.error("Failed to fetch budget", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBudget();

    // Subscribe to transactions for the current month to calculate spent amount
    if (user) {
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1;

      const unsubscribe = subscribeToTransactions(
        user.uid,
        (transactions) => {
          const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
          const todayTotal = getTodayTotal(transactions);

          setTodaySpentAmount(todayTotal);
          setSpentAmount(totalSpent);
        },
        month,
        year,
      );

      return () => unsubscribe();
    }
  }, [currentDate, user]);

  const handlePrevMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentDate(newDate);
    setIsEditing(false);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentDate(newDate);
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (!user) return;

    // Simple validation
    const amount = parseFloat(inputValue);
    if (isNaN(amount) || amount < 0) return;

    setLoading(true);
    try {
      const success = await saveMonthlyBudget(user.uid, currentDate.getMonth() + 1, currentDate.getFullYear(), amount);

      if (success) {
        setBudgetAmount(amount);
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Failed to save budget", error);
    } finally {
      setLoading(false);
    }
  };

  // Helper to format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="flex flex-col p-5 shadow-lg bg-[linear-gradient(135deg,#008530_0%,#50C868_100%)] rounded-3xl text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>

      {/* Header with Month Navigation */}
      <div className="flex justify-between items-center mb-4 z-10">
        <button
          onClick={handlePrevMonth}
          className="p-1 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft size={20} className="text-white/80" />
        </button>

        <div className="text-sm font-medium text-green-50 tracking-wide">
          Budget {monthName} {year}
        </div>

        <button
          onClick={handleNextMonth}
          className="p-1 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Next month"
        >
          <ChevronRight size={20} className="text-white/80" />
        </button>
      </div>

      {/* Main Budget Display */}
      <div className="z-10 mb-6">
        {loading ? (
          <div className="h-10 flex items-center">
            <Loader2 className="animate-spin text-white/50" />
          </div>
        ) : isEditing ? (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                const value = e.target.value;
                if (value === "" || /^\d+$/.test(value)) {
                  setInputValue(value);
                }
              }}
              className="bg-white/20 border border-white/30 rounded px-2 py-1 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 w-full font-bold text-lg"
              placeholder="Enter amount"
              autoFocus
            />
            <button
              onClick={handleSave}
              className="p-2 bg-white text-green-600 rounded-full hover:bg-green-50 transition-colors shadow-md"
            >
              <Save size={16} />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between group">
            <div className="text-3xl font-bold tracking-tight">
              {budgetAmount !== null ? formatCurrency(budgetAmount) : "Set Budget"}
            </div>
            <button
              onClick={() => {
                setInputValue(budgetAmount ? budgetAmount.toString() : "");
                setIsEditing(true);
              }}
              className="p-2 hover:bg-white/10 rounded-full transition-all"
            >
              <Edit2 size={16} className="text-white/80" />
            </button>
          </div>
        )}
      </div>

      {/* Stats Row */}
      <div className="flex items-center gap-2 pt-4 border-t border-white/10 z-10">
        <div className="flex flex-col flex-1">
          <span className="text-xs text-green-100 uppercase tracking-wider font-semibold mb-1">Spent</span>
          <span className="text-white font-medium text-lg">{formatCurrency(spentAmount)}</span>
          <span className="text-[10px]">Today Spend</span>
          <span className="text-xs">{formatCurrency(todaySpentAmount)}</span>
        </div>

        <div className="w-px h-10 bg-white/20 mx-2"></div>

        <div className="flex flex-col flex-1 pl-4">
          <span className="text-xs text-green-100 uppercase tracking-wider font-semibold mb-1">Remaining</span>
          <span className="text-white font-medium text-lg">
            {budgetAmount !== null ? formatCurrency(budgetAmount - spentAmount) : "-"}
          </span>
        </div>
      </div>
    </div>
  );
};
