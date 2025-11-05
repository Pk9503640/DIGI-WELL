import React, { useState } from 'react';

interface ScreenTimeLogProps {
    onLogScreenTime: (hours: number) => void;
}

export const ScreenTimeLog: React.FC<ScreenTimeLogProps> = ({ onLogScreenTime }) => {
    const [hours, setHours] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const numHours = parseFloat(hours);
        if (!isNaN(numHours) && numHours >= 0) {
            onLogScreenTime(numHours);
            setHours('');
        }
    };
    
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-slate-700 mb-4">Log Today's Screen Time</h2>
            <form onSubmit={handleSubmit} className="flex items-center space-x-2">
                <input
                    type="number"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    placeholder="e.g., 5.5"
                    min="0"
                    step="0.1"
                    className="flex-1 w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition"
                />
                 <span className="text-slate-500">hours</span>
                <button 
                    type="submit"
                    className="px-4 py-2 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors disabled:bg-teal-300"
                    disabled={!hours}
                >
                    Log
                </button>
            </form>
        </div>
    );
};
