
import React from 'react';
import { WalletIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="py-6 text-center">
      <div className="flex items-center justify-center space-x-3">
        <WalletIcon className="w-10 h-10 text-indigo-400"/>
        <h1 className="text-4xl font-bold tracking-tighter text-white">Budget Buddy</h1>
      </div>
      <p className="text-md text-gray-400 mt-1">Your personal finance tracker.</p>
    </header>
  );
};

export default Header;
