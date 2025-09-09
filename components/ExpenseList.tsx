
import React from 'react';
import { Expense } from '../types';
import { TrashIcon } from './Icons';
import { CATEGORY_DETAILS } from '../constants';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const ExpenseItem: React.FC<{ expense: Expense; onDelete: (id: string) => void; }> = ({ expense, onDelete }) => {
  const { icon: Icon, color } = CATEGORY_DETAILS[expense.category];
  return (
    <li className="flex items-center justify-between bg-gray-800 p-4 rounded-lg">
      <div className="flex items-center space-x-4">
        <div className={`p-2 rounded-full`} style={{ backgroundColor: `${color}20`}}>
          <Icon className="w-6 h-6" style={{ color: color }}/>
        </div>
        <div>
          <p className="font-semibold text-white">{expense.description || expense.category}</p>
          <p className="text-sm text-gray-400">{expense.date}</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <p className="font-bold text-lg text-white">${expense.amount.toFixed(2)}</p>
        <button 
          onClick={() => onDelete(expense.id)}
          className="text-gray-500 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-500/10"
          aria-label="Delete expense"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </li>
  );
};

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDelete }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-white">Recent Transactions</h2>
      {expenses.length === 0 ? (
        <div className="text-center py-10 bg-gray-800 rounded-lg">
          <p className="text-gray-500">No expenses recorded yet.</p>
          <p className="text-gray-500 text-sm">Tap the '+' button to add your first one!</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {expenses.map(expense => (
            <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;
