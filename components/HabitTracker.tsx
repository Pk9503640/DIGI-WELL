import React, { useState } from 'react';
import { Habit } from '../types';
import { CheckCircleIcon, CircleIcon, PlusIcon } from './icons';

interface HabitTrackerProps {
  habits: Habit[];
  onToggleHabit: (id: number) => void;
  onAddHabit: (text: string) => void;
}

export const HabitTracker: React.FC<HabitTrackerProps> = ({ habits, onToggleHabit, onAddHabit }) => {
  const [newHabitText, setNewHabitText] = useState('');

  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newHabitText.trim()) {
      onAddHabit(newHabitText.trim());
      setNewHabitText('');
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold text-slate-700 mb-4">Daily Habits</h2>
      <div className="space-y-3 mb-4">
        {habits.map((habit) => (
          <div
            key={habit.id}
            onClick={() => onToggleHabit(habit.id)}
            className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
              habit.completed ? 'bg-teal-50 text-slate-500 line-through' : 'bg-slate-100 hover:bg-slate-200'
            }`}
          >
            {habit.completed ? (
              <CheckCircleIcon className="w-6 h-6 text-teal-500" />
            ) : (
              <CircleIcon className="w-6 h-6 text-slate-400" />
            )}
            <span className="flex-1">{habit.text}</span>
          </div>
        ))}
      </div>
      <form onSubmit={handleAddHabit} className="flex space-x-2">
        <input
          type="text"
          value={newHabitText}
          onChange={(e) => setNewHabitText(e.target.value)}
          placeholder="Add a new habit..."
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition"
        />
        <button
          type="submit"
          className="bg-teal-500 text-white p-2 rounded-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors disabled:bg-teal-300"
          disabled={!newHabitText.trim()}
        >
          <PlusIcon className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
};
