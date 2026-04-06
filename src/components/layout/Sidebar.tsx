"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Map,
    Package,
    Users,
    AlertTriangle,
    HeartHandshake,
    Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDisasterStore } from '@/store/useDisasterStore';

const MENU_ITEMS = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Live Map', path: '/map', icon: Map },
    { name: 'Resources', path: '/resources', icon: Package },
    { name: 'Volunteers', path: '/volunteers', icon: Users },
    { name: 'Incidents', path: '/incidents', icon: AlertTriangle },
    { name: 'Aid Requests', path: '/aid-requests', icon: HeartHandshake },
];

export const Sidebar = () => {
    const pathname = usePathname();
    const { currentUser } = useDisasterStore();

    return (
        <div className="w-64 bg-slate-950 border-r border-slate-800 text-slate-300 flex flex-col h-full sticky top-0 left-0">
            <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
                <div className="bg-blue-600 p-2 rounded-lg">
                    <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-white tracking-tight">DRMS</h1>
                    <p className="text-xs text-slate-400 font-medium">Govt. Operations</p>
                </div>
            </div>

            <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
                <div className="mb-4 px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Main Navigation
                </div>
                {MENU_ITEMS.map((item) => {
                    const isActive = pathname === item.path;
                    const Icon = item.icon;
                    return (
                        <Link key={item.path} href={item.path} className="block relative group">
                            {isActive && (
                                <motion.div
                                    layoutId="active-nav-bg"
                                    className="absolute inset-0 bg-blue-600/10 border border-blue-500/20 rounded-xl"
                                    initial={false}
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <div
                                className={cn(
                                    "relative flex items-center px-3 py-2.5 rounded-xl transition-colors duration-200",
                                    isActive ? "text-blue-400" : "hover:text-white hover:bg-slate-800/50"
                                )}
                            >
                                <Icon className={cn("w-5 h-5 mr-3", isActive ? "text-blue-500" : "text-slate-400 group-hover:text-slate-300")} />
                                <span className="font-medium">{item.name}</span>
                            </div>
                        </Link>
                    );
                })}
            </div>

            <div className="p-4 border-t border-slate-800">
                <button className="flex items-center w-full px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-colors">
                    <Settings className="w-5 h-5 mr-3" />
                    <span className="font-medium">Settings</span>
                </button>
                <div className="mt-4 flex items-center px-3 py-2 bg-slate-900 rounded-xl border border-slate-800">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">
                        {currentUser?.name.charAt(0)}
                    </div>
                    <div className="ml-3 overflow-hidden">
                        <p className="text-sm font-medium text-white truncate">{currentUser?.name}</p>
                        <p className="text-xs text-slate-400 truncate">{currentUser?.role}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
