import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AddExpenseForm } from '@/components/feature/AddExpenseForm';

export const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-green-500/20 hover:scale-105 transition-all duration-300 "
          aria-label="Add transaction"
        >
          <Plus className="w-8 h-8 text-white" strokeWidth={3} />
        </button>
      </div>
      
      {isOpen && (
        <AddExpenseForm onClose={() => setIsOpen(false)} />
      )}
    </>
  );
};
