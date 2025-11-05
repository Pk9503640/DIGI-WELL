import React from 'react';
import { Resource } from '../types';
import { BookOpenIcon } from './icons';

interface ResourceLibraryProps {
  resources: Resource[];
  isLoading: boolean;
}

export const ResourceLibrary: React.FC<ResourceLibraryProps> = ({ resources, isLoading }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <div className="flex items-center space-x-2 mb-4">
        <BookOpenIcon className="w-6 h-6 text-teal-500"/>
        <h2 className="text-xl font-bold text-slate-700">Wellness Library</h2>
      </div>
      <div className="space-y-4">
        {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="animate-pulse bg-slate-100 p-4 rounded-lg">
                    <div className="h-4 bg-slate-300 rounded w-1/3 mb-2"></div>
                    <div className="h-3 bg-slate-300 rounded w-full"></div>
                    <div className="h-3 bg-slate-300 rounded w-5/6 mt-1"></div>
                </div>
            ))
        ) : (
            resources.map((resource, index) => (
                <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <h3 className="font-semibold text-slate-800">{resource.title}</h3>
                    <p className="text-slate-600 text-sm">{resource.content}</p>
                </div>
            ))
        )}
      </div>
    </div>
  );
};
