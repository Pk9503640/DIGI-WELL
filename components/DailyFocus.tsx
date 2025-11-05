import React from 'react';
import { SparklesIcon } from './icons';

interface DailyFocusProps {
    message: string;
    isLoading: boolean;
}

export const DailyFocus: React.FC<DailyFocusProps> = ({ message, isLoading }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-teal-400">
            <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                    <SparklesIcon className="w-8 h-8 text-teal-500" />
                </div>
                <div className="flex-1">
                    {isLoading ? (
                        <div className="animate-pulse">
                            <div className="h-4 bg-slate-300 rounded w-1/3 mb-2"></div>
                            <div className="h-3 bg-slate-300 rounded w-full"></div>
                            <div className="h-3 bg-slate-300 rounded w-5/6 mt-1"></div>
                        </div>
                    ) : (
                        <p className="text-slate-600">{message}</p>
                    )}
                </div>
            </div>
        </div>
    );
};