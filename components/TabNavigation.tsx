import React from 'react';
import { LayoutDashboardIcon, MessageCircleIcon } from './icons';

interface TabNavigationProps {
    activeTab: 'dashboard' | 'coach';
    setActiveTab: (tab: 'dashboard' | 'coach') => void;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, setActiveTab }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboardIcon },
        { id: 'coach', label: 'AI Coach', icon: MessageCircleIcon },
    ];

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-1px_3px_rgba(0,0,0,0.05)] z-50">
            <div className="flex justify-around items-center h-16">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id as 'dashboard' | 'coach')}
                        className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${
                            activeTab === item.id ? 'text-teal-500' : 'text-slate-500 hover:text-teal-500'
                        }`}
                        aria-current={activeTab === item.id ? 'page' : undefined}
                    >
                        <item.icon className="w-6 h-6 mb-1" />
                        <span className="text-xs font-medium">{item.label}</span>
                    </button>
                ))}
            </div>
        </nav>
    );
};