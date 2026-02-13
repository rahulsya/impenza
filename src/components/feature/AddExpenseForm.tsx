import { useState } from "react";
import { X } from "lucide-react";
import { CATEGORIES } from "@/constants/categories";
import { addTransaction } from "@/services/transactionService";
import { useAuth } from "@/context/AuthContext";

interface AddExpenseFormProps {
    onClose: () => void;
}

export const AddExpenseForm = ({ onClose }: AddExpenseFormProps) => {
    const { user } = useAuth();
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !amount || !name) return;

        setIsLoading(true);
        try {
            await addTransaction(user.uid, {
                name,
                amount: parseFloat(amount),
                category: selectedCategory.name,
                date: new Date().toISOString()
            });
            onClose();
        } catch (error) {
            console.error("Error adding expense:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === '' || /^\d+$/.test(value)) {
            setAmount(value);
        }
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 z-40 transition-opacity"
                onClick={onClose}
            />

            {/* Form Container */}
            <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-[#1e293b] rounded-t-3xl z-50 p-6 shadow-2xl transform transition-transform duration-300 ease-out animate-in slide-in-from-bottom">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-white">Add Expense</h2>
                    <button
                        onClick={onClose}
                        className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
                    >
                        <X size={20} className="text-slate-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {/* Name Input */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm text-slate-400 font-medium">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="What did you buy?"
                            className="bg-slate-800 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-green-500 outline-none"
                            required
                        />
                    </div>

                    {/* Category Selection */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm text-slate-400 font-medium">Category</label>
                        <div className="flex flex-wrap gap-x-3 gap-y-8">
                            {CATEGORIES.map((category) => {
                                const isSelected = selectedCategory.name === category.name;
                                const Icon = category.icon;

                                return (
                                    <button
                                        key={category.name}
                                        type="button"
                                        onClick={() => setSelectedCategory(category)}
                                        className={`
                      relative w-[60px] h-[60px] rounded-2xl flex items-center justify-center transition-all duration-200
                      ${isSelected
                                                ? 'bg-gradient-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/20 scale-105 border-2 border-white/20'
                                                : 'bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 opacity-70 hover:opacity-100'
                                            }
                    `}
                                    >
                                        <Icon
                                            className={`w-6 h-6 ${isSelected ? 'text-white' : category.color}`}
                                        />
                                        <div className="absolute -bottom-6 text-xs text-green-400 font-medium whitespace-nowrap z-10">
                                            {category.name}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Amount Input */}
                    <div className="flex flex-col gap-2 mt-4">
                        <label className="text-sm text-slate-400 font-medium">Amount</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
                            <input
                                type="text"
                                value={amount}
                                onChange={handleAmountChange}
                                placeholder="0"
                                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 pl-12 text-white placeholder-slate-500 focus:ring-2 focus:ring-green-500 outline-none font-bold text-lg"
                                required
                            />
                        </div>
                    </div>

                    {/* Save Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-[#008530] to-[#50C868] text-white font-bold py-4 rounded-xl mt-2 hover:shadow-lg hover:shadow-green-500/20 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                    >
                        {isLoading ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            "Save Expense"
                        )}
                    </button>
                </form>
            </div>
        </>
    );
};
