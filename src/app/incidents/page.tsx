"use client";

import React, { useState, useEffect } from 'react';
import {
    AlertTriangle,
    Camera,
    MapPin,
    Send,
    Navigation,
    Image as ImageIcon,
    CheckCircle2,
    Filter
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useDisasterStore } from '@/store/useDisasterStore';

export default function IncidentReportingPage() {
    const { reports, addReport } = useDisasterStore();
    const [description, setDescription] = useState('');
    const [severity, setSeverity] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('High');
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!description) return;

        addReport({
            id: `rep-${Date.now()}`,
            reporterId: 'c-new',
            location: { lat: 28.6139 + (Math.random() * 0.1), lng: 77.2090 + (Math.random() * 0.1) },
            description,
            status: 'Pending',
            severity,
            createdAt: new Date().toISOString(),
        });

        setDescription('');
        setSeverity('High');
    };

    const getSeverityColor = (sev: string) => {
        switch (sev) {
            case 'Critical': return 'bg-red-500/10 text-red-600 border-red-500/20';
            case 'High': return 'bg-orange-500/10 text-orange-600 border-orange-500/20';
            case 'Medium': return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
            default: return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pending': return 'bg-slate-100 text-slate-600 border-slate-200';
            case 'AI_Verified': return 'bg-purple-100 text-purple-700 border-purple-200';
            case 'Human_Verified': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            default: return 'bg-slate-100 text-slate-600';
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Incident Reporting</h1>
                <p className="text-slate-500 mt-1">Submit new reports and review incoming verified disaster data.</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                {/* Left Column - Submission Form */}
                <div className="xl:col-span-1 space-y-6">
                    <Card className="border-none shadow-md shadow-blue-900/5 bg-white">
                        <CardHeader className="pb-4 border-b border-slate-100">
                            <CardTitle className="text-lg font-semibold text-slate-800 flex items-center">
                                <AlertTriangle className="w-5 h-5 mr-2 text-blue-600" />
                                Report New Incident
                            </CardTitle>
                            <CardDescription>File an official report from the field.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-5">

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">What&apos;s happening?</label>
                                    <textarea
                                        className="w-full h-24 p-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-slate-50 placeholder-slate-400 font-medium"
                                        placeholder="Describe the disaster, casualties, infrastructure damage..."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    ></textarea>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Severity Level</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {['Medium', 'High', 'Critical'].map(level => (
                                            <button
                                                key={level}
                                                type="button"
                                                onClick={() => setSeverity(level as 'Low' | 'Medium' | 'High' | 'Critical')}
                                                className={`
                          py-2 rounded-lg text-sm font-medium border transition-colors
                          ${severity === level
                                                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                                                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}
                        `}
                                            >
                                                {level}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Location</label>
                                    <div className="flex gap-2">
                                        <Button type="button" variant="outline" className="flex-1 bg-slate-50 text-slate-600 border-slate-200">
                                            <Navigation className="w-4 h-4 mr-2 text-blue-500" />
                                            Auto-detect
                                        </Button>
                                        <Button type="button" variant="outline" className="flex-1 bg-slate-50 text-slate-600 border-slate-200">
                                            <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                                            Pin on Map
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Media Proof (AI Verification)</label>
                                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
                                        <Camera className="w-8 h-8 text-slate-300 mx-auto mb-2 group-hover:text-blue-500 transition-colors" />
                                        <p className="text-sm text-slate-600 font-medium">Click to upload photos/videos</p>
                                        <p className="text-xs text-slate-400 mt-1">Images will be verified by AI</p>
                                    </div>
                                </div>

                                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 py-5 text-base rounded-xl">
                                    <Send className="w-4 h-4 mr-2" />
                                    Submit Official Report
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Incident Feed */}
                <div className="xl:col-span-2 space-y-6">
                    <Card className="border-slate-200/60 shadow-sm flex flex-col h-full bg-slate-50/50">
                        <CardHeader className="pb-4 border-b border-slate-100 bg-white rounded-t-xl flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-lg font-semibold text-slate-800">Live Incident Feed</CardTitle>
                                <CardDescription>All reports sorted by time and priority</CardDescription>
                            </div>
                            <Button variant="outline" size="sm" className="bg-white">
                                <Filter className="w-4 h-4 mr-2" />
                                Filter Feed
                            </Button>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                            {reports.map((report) => (
                                <div key={report.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex gap-2">
                                            <Badge variant="outline" className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getSeverityColor(report.severity)}`}>
                                                {report.severity}
                                            </Badge>
                                            <Badge variant="outline" className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusColor(report.status)} flex items-center`}>
                                                {report.status.includes('Verified') && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                                {report.status.replace('_', ' ')}
                                            </Badge>
                                        </div>
                                        <span className="text-xs font-semibold text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
                                            {mounted ? new Date(report.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                                        </span>
                                    </div>

                                    <p className="text-slate-800 font-medium text-base leading-relaxed mb-4">
                                        {report.description}
                                    </p>

                                    <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-2">
                                        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                                            <span className="flex items-center">
                                                <MapPin className="w-3 h-3 mr-1.5 text-slate-400" />
                                                {report.location.lat.toFixed(4)}, {report.location.lng.toFixed(4)}
                                            </span>
                                            {report.mediaUrls && report.mediaUrls.length > 0 && (
                                                <span className="flex items-center text-blue-600">
                                                    <ImageIcon className="w-3 h-3 mr-1.5" />
                                                    {report.mediaUrls.length} Media Attached
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex gap-2">
                                            {report.status === 'Pending' && (
                                                <>
                                                    <Button size="sm" variant="outline" className="h-8 text-xs border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100">Verify</Button>
                                                    <Button size="sm" variant="outline" className="h-8 text-xs border-red-200 text-red-700 bg-red-50 hover:bg-red-100">Reject</Button>
                                                </>
                                            )}
                                            <Button size="sm" className="h-8 text-xs bg-slate-100 text-slate-700 hover:bg-slate-200 shadow-none">View Details</Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    );
}
