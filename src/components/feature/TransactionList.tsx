import { CATEGORIES } from "@/constants/categories";

// Helper to find category details
const getCategory = (name: string) => CATEGORIES.find(c => c.name === name) || CATEGORIES[0];

const TRANSACTIONS = [
  { id: 1, category: 'Shopping', date: 'Today', amount: 'Rp 150.000' },
  { id: 2, category: 'Food', date: 'Today', amount: 'Rp 75.000' },
  { id: 3, category: 'Transport', date: 'Yesterday', amount: 'Rp 25.000' },
  { id: 4, category: 'Bills', date: 'Yesterday', amount: 'Rp 500.000' },
  { id: 5, category: 'Movies', date: '2 days ago', amount: 'Rp 120.000' },
  { id: 6, category: 'Coffee', date: '3 days ago', amount: 'Rp 45.000' },
  { id: 7, category: 'Mobile Data', date: '3 days ago', amount: 'Rp 100.000' },
  { id: 8, category: 'Rent', date: '4 days ago', amount: 'Rp 2.500.000' },
  { id: 9, category: 'Gym', date: '5 days ago', amount: 'Rp 300.000' },
  { id: 10, category: 'Car Service', date: '1 week ago', amount: 'Rp 1.200.000' },
];

export const TransactionList = () => {
  return (
    <div className="flex flex-col gap-4">
      {TRANSACTIONS.map((transaction) => {
        const categoryData = getCategory(transaction.category);
        const Icon = categoryData.icon;

        return (
          <div key={transaction.id} className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-[42px] h-[42px] bg-gradient-to-br from-slate-700 to-slate-800 rounded-md flex items-center justify-center border border-slate-600">
                <Icon className={`${categoryData.color} w-5 h-5`} />
              </div>
              <div>
                <div className="text-sm text-slate-200 font-bold">{transaction.category}</div>
                <div className="text-xs text-slate-400">{transaction.date}</div>
              </div>
            </div>
            <div className="text-sm text-slate-200 font-bold">-{transaction.amount}</div>
          </div>
        );
      })}
    </div>
  );
};
