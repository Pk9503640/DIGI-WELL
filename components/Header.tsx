import React from 'react';
import { SparklesIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="mb-4">
      <div className="flex items-center space-x-3 mb-1">
        <SparklesIcon className="w-8 h-8 text-teal-500" />
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">
          Digital Well-being Coach
        </h1>
      </div>
      <p className="text-slate-500 text-lg">
        Build healthy habits and find your balance in the digital age.
      </p>
    </header>
  );
};