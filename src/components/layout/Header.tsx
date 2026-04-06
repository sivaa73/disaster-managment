"use client";
import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { useDisasterStore } from '@/store/useDisasterStore';

export const Header = () => {
    const { reports } = useDisasterStore();
    const unverifiedCount = reports.filter(r => r.status === 'Pending' || r.status === 'AI_Verified').length;

    return (
        <header className="h-16 border-b border-slate-200 bg-white flex flex-shrink-0 items-center justify-between px-6 sticky top-0 z-10 shadow-sm">
            <div className="flex items-center flex-1">
                <button className="md:hidden mr-4 text-slate-500 hover:text-slate-900">
                    <Menu className="w-6 h-6" />
                </button>
                <div className="relative w-full max-w-md hidden sm:block">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow bg-slate-50"
                        placeholder="Search resources, incidents, or users..."
                    />
                </div>
            </div>

            <div className="flex items-center space-x-4">
                <button className="relative p-2 text-slate-500 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors">
                    <Bell className="w-5 h-5" />
                    {unverifiedCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
                    )}
                </button>
                <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>
                <div className="flex flex-col text-right hidden sm:block">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</span>
                    <span className="text-sm font-bold text-emerald-600 flex items-center">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
                        Operational
                    </span>
                </div>
            </div>
        </header>
    );
};
