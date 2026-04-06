"use client";

import React, { useState } from 'react';
import {
    HeartHandshake,
    Search,
    MapPin,
    Clock,
    AlertCircle,
    Stethoscope,
    Home,
    Utensils,
    CheckCircle2,
    Phone
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const MOCK_AID_REQUESTS = [
    { id: 'AID-1045', name: 'John Doe', type: 'Medical', location: '124 Maple St, District 4', phone: '+1 234 567 8900', status: 'Pending', severity: 'Critical', time: '10 mins ago', details: 'Needs insulin urgently. Elderly patient.' },
    { id: 'AID-1046', name: 'Maria Garcia', type: 'Shelter', location: 'Riverfront Apts, Bldg B', phone: '+1 987 654 3210', status: 'Assigned', severity: 'High', time: '1 hour ago', details: 'Roof collapsed. Family of 4 needs immediate shelter.' },
    { id: 'AID-1047', name: 'Regional Orphanage', type: 'Food', location: 'Sector 7, North Wing', phone: '04 555 1234', status: 'In_Transit', severity: 'Medium', time: '3 hours ago', details: 'Running out of clean water and baby formula.' },
    { id: 'AID-1048', name: 'Sarah Smith', type: 'Rescue', location: 'Highway 9, Mile 44', phone: 'Unknown', status: 'Fulfilled', severity: 'High', time: '12 hours ago', details: 'Vehicle trapped in flood water.' },
];

export default function AidRequestsPage() {
    const [searchTerm, setSearchTerm] = useState('');

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'Medical': return <Stethoscope className="w-5 h-5 text-red-500" />;
            case 'Shelter': return <Home className="w-5 h-5 text-purple-500" />;
            case 'Food': return <Utensils className="w-5 h-5 text-yellow-500" />;
            default: return <HeartHandshake className="w-5 h-5 text-blue-500" />;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Pending': return <Badge variant="destructive" className="bg-red-500 hover:bg-red-600">Pending Assign</Badge>;
            case 'Assigned': return <Badge variant="default" className="bg-blue-500 hover:bg-blue-600">Team Assigned</Badge>;
            case 'In_Transit': return <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-200">En Route</Badge>;
            case 'Fulfilled': return <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50">Completed</Badge>;
            default: return null;
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Aid Request Management</h1>
                    <p className="text-slate-500 mt-1">Review, prioritize, and dispatch help for citizen requests.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="bg-white">
                        Export CSV
                    </Button>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20">
                        <HeartHandshake className="w-4 h-4 mr-2" />
                        New Request (Phone)
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-none shadow-sm bg-white">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Total Open</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">124</div>
                        <p className="text-xs text-red-500 mt-1 font-medium flex items-center">
                            <AlertCircle className="w-3 h-3 mr-1" /> 42 Critical
                        </p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-white">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Avg. Response Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">14m</div>
                        <p className="text-xs text-emerald-500 mt-1 font-medium">-2m than yesterday</p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-white md:col-span-2">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Request Types</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-6 mt-1">
                            <div className="flex items-center"><Stethoscope className="w-4 h-4 text-red-500 mr-2" /> <span className="text-sm font-semibold">45%</span></div>
                            <div className="flex items-center"><Utensils className="w-4 h-4 text-yellow-500 mr-2" /> <span className="text-sm font-semibold">30%</span></div>
                            <div className="flex items-center"><Home className="w-4 h-4 text-purple-500 mr-2" /> <span className="text-sm font-semibold">15%</span></div>
                            <div className="flex items-center"><HeartHandshake className="w-4 h-4 text-blue-500 mr-2" /> <span className="text-sm font-semibold">10%</span></div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card className="border-none shadow-md overflow-hidden bg-white">
                <CardHeader className="border-b border-slate-100 pb-4 bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle className="text-lg font-semibold text-slate-800">Prioritized Queue</CardTitle>
                        <CardDescription>Requests ordered by severity and time.</CardDescription>
                    </div>
                    <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                            placeholder="Search ID, name, or location..."
                            className="pl-9 h-10 w-full sm:w-[300px] text-sm bg-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y divide-slate-100">
                        {MOCK_AID_REQUESTS.filter(r =>
                            r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            r.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            r.id.toLowerCase().includes(searchTerm.toLowerCase())
                        ).map((request) => (
                            <div key={request.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col md:flex-row gap-6">

                                {/* Request Info */}
                                <div className="flex-1 flex gap-4">
                                    <div className={`p-3 rounded-2xl h-fit border ${request.status === 'Fulfilled' ? 'bg-slate-100 border-slate-200 opacity-50' : 'bg-white shadow-sm border-slate-100'}`}>
                                        {getTypeIcon(request.type)}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className={`text-base font-bold text-slate-900 ${request.status === 'Fulfilled' ? 'line-through text-slate-500' : ''}`}>
                                                {request.type} Support
                                            </h3>
                                            <span className="text-xs font-medium text-slate-400">({request.id})</span>
                                            {request.severity === 'Critical' && request.status !== 'Fulfilled' && (
                                                <span className="flex h-2 w-2 relative ml-1">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                                </span>
                                            )}
                                        </div>

                                        <p className={`text-sm ${request.status === 'Fulfilled' ? 'text-slate-400' : 'text-slate-600'} font-medium mt-1 mb-3 max-w-2xl`}>
                                            &quot;{request.details}&quot;
                                        </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6">
                                            <div className="flex items-center text-xs text-slate-500">
                                                <MapPin className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                                {request.location}
                                            </div>
                                            <div className="flex items-center text-xs text-slate-500">
                                                <Phone className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                                {request.phone}
                                            </div>
                                            <div className="flex items-center text-xs text-slate-500">
                                                <User className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                                {request.name}
                                            </div>
                                            <div className="flex items-center text-xs text-slate-500">
                                                <Clock className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                                {request.time}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex flex-col items-start md:items-end justify-between min-w-[140px] border-t md:border-t-0 border-slate-100 pt-4 md:pt-0">
                                    <div className="mb-4 md:mb-0">
                                        {getStatusBadge(request.status)}
                                    </div>

                                    {request.status === 'Pending' && (
                                        <Button size="sm" className="w-full bg-slate-900 text-white hover:bg-slate-800">
                                            Dispatch Unit
                                        </Button>
                                    )}
                                    {request.status === 'Assigned' && (
                                        <Button size="sm" variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50">
                                            Track Team
                                        </Button>
                                    )}
                                    {request.status === 'In_Transit' && (
                                        <Button size="sm" variant="outline" className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                                            <CheckCircle2 className="w-4 h-4 mr-2" /> Mark Done
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

// User icon fallback since not imported
function User(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </svg>
    )
}
