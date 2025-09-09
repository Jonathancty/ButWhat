
import React, { useState } from 'react';
import { useExpenses } from './hooks/useExpenses';
import Header from './components/Header';
import SummaryChart from './components/SummaryChart';
import ExpenseList from './components/ExpenseList';
import ExpenseForm from './components/ExpenseForm';
import { PlusIcon } from './components/Icons';

const App: React.FC = () => {
  const { expenses, addExpense, deleteExpense } = useExpenses();
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <div className="container mx-auto max-w-lg p-4 pb-24">
        <Header />
        
        <main>
          <SummaryChart expenses={expenses} />
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
        </main>
        
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full p-4 shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
            aria-label="Add new expense"
          >
            <PlusIcon className="w-8 h-8" />
          </button>
        </div>

        <ExpenseForm 
          isOpen={isFormOpen} 
          onClose={() => setIsFormOpen(false)} 
          onAddExpense={(expense) => {
            addExpense(expense);
            setIsFormOpen(false);
          }} 
        />
      </div>
    </div>
  );
};

export default App;
