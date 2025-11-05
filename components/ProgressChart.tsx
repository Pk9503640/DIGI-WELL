import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ScreenTimeData, Habit } from '../types';
import { ChartBarIcon } from './icons';

interface ProgressChartProps {
  screenTimeData: ScreenTimeData[];
  habits: Habit[];
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ screenTimeData, habits }) => {
    const habitCompletionRate = habits.length > 0 ? (habits.filter(h => h.completed).length / habits.length) * 100 : 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <div className="flex items-center space-x-2 mb-4">
        <ChartBarIcon className="w-6 h-6 text-teal-500"/>
        <h2 className="text-xl font-bold text-slate-700">Weekly Progress</h2>
      </div>

      <div className="mb-6">
        <h3 className="text-md font-semibold text-slate-600">Today's Habit Completion</h3>
        <div className="w-full bg-slate-200 rounded-full h-2.5 mt-2">
            <div className="bg-teal-500 h-2.5 rounded-full" style={{ width: `${habitCompletionRate}%` }}></div>
        </div>
        <p className="text-right text-sm text-slate-500 mt-1">{Math.round(habitCompletionRate)}% Complete</p>
      </div>
      
      <div>
        <h3 className="text-md font-semibold text-slate-600 mb-2">Screen Time (Hours)</h3>
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
            <BarChart data={screenTimeData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#64748b' }} />
                <YAxis tick={{ fill: '#64748b' }} />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '0.5rem'
                    }}
                />
                <Legend />
                <Bar dataKey="hours" fill="#2dd4bf" name="Screen Time" radius={[4, 4, 0, 0]} />
            </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
