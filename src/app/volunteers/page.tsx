"use client";

import React, { useState } from 'react';
import {
    Users,
    MapPin,
    CheckCircle2,
    Clock,
    Search,
    UserPlus,
    Plus
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const MOCK_VOLUNTEERS = [
    { id: 'V-101', name: 'Sarah Jenkins', skills: ['Medical', 'Search & Rescue'], status: 'Active', location: 'Downtown Hub', distance: '1.2 km' },
    { id: 'V-102', name: 'Michael Chen', skills: ['Logistics', 'Driving'], status: 'Available', location: 'East Sector', distance: '4.5 km' },
    { id: 'V-103', name: 'Priya Sharma', skills: ['First Aid', 'Translation'], status: 'On Break', location: 'Central Camp', distance: '2.1 km' },
    { id: 'V-104', name: 'David Roa', skills: ['Heavy Machinery', 'Engineering'], status: 'Active', location: 'Bridge 4', distance: '8.0 km' },
    { id: 'V-105', name: 'Emily Clark', skills: ['Coordination', 'Communication'], status: 'Available', location: 'HQ Ops', distance: '0.0 km' },
];

const MOCK_TASKS = [
    { id: 'TSK-01', title: 'Medical Support at Shelter A', priority: 'High', requiredSkills: ['Medical', 'First Aid'], volunteersNeeded: 3, assigned: 1, status: 'In Progress' },
    { id: 'TSK-02', title: 'Debris Clearance - Main St.', priority: 'Medium', requiredSkills: ['Heavy Machinery'], volunteersNeeded: 2, assigned: 2, status: 'Active' },
    { id: 'TSK-03', title: 'Food Distribution - Sector 4', priority: 'Critical', requiredSkills: ['Logistics'], volunteersNeeded: 5, assigned: 0, status: 'Unassigned' },
    { id: 'TSK-04', title: 'Search Operation - Block 9', priority: 'Critical', requiredSkills: ['Search & Rescue'], volunteersNeeded: 4, assigned: 4, status: 'Active' },
];

export default function VolunteersPage() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Volunteer Coordination</h1>
                    <p className="text-slate-500 mt-1">Manage personnel, track live locations, and assign critical tasks.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="bg-white">
                        Broadcast Message
                    </Button>
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Add Volunteer
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Left Column - Volunteers and Map */}
                <div className="xl:col-span-2 space-y-6">
                    <Card className="border-slate-200/60 shadow-sm overflow-hidden h-[300px] flex flex-col relative bg-slate-800">
                        <CardHeader className="absolute top-0 inset-x-0 z-10 bg-gradient-to-b from-slate-900/90 to-transparent pb-8">
                            <CardTitle className="text-lg font-semibold text-white flex items-center">
                                <MapPin className="w-5 h-5 mr-2 text-emerald-400" />
                                Live Personnel Tracking
                            </CardTitle>
                            <CardDescription className="text-slate-300">145 volunteers active on field</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 flex-1 flex items-center justify-center">
                            {/* Mapbox placeholder */}
                            <div className="text-center p-6 mt-8">
                                <MapPin className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                                <p className="text-sm text-slate-400 mb-4">Map view requires Mapbox initialization</p>
                                <Button variant="outline" size="sm" className="bg-slate-800/80 text-white border-slate-600 backdrop-blur">
                                    Refresh Coordinates
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200/60 shadow-sm flex flex-col">
                        <CardHeader className="pb-4 border-b border-slate-100 flex flex-row items-center justify-between">
                            <CardTitle className="text-lg font-semibold text-slate-800">Available Personnel</CardTitle>
                            <div className="flex items-center gap-2">
                                <div className="relative">
                                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <Input
                                        placeholder="Search by name or skill..."
                                        className="pl-9 h-9 w-[250px] text-sm"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-slate-100">
                                {MOCK_VOLUNTEERS.filter(v => v.name.toLowerCase().includes(searchTerm.toLowerCase()) || v.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))).map((volunteer) => (
                                    <div key={volunteer.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                                                {volunteer.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-slate-900 flex items-center gap-2">
                                                    {volunteer.name}
                                                    <Badge variant="secondary" className="px-1.5 py-0 text-[10px] h-4 bg-slate-100">{volunteer.id}</Badge>
                                                </h4>
                                                <div className="text-xs text-slate-500 mt-1 flex flex-wrap gap-1">
                                                    {volunteer.skills.map(skill => (
                                                        <span key={skill} className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-md border border-blue-100">
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <div className="hidden sm:block text-right">
                                                <p className="text-xs font-medium text-slate-900 flex items-center justify-end mb-1">
                                                    <MapPin className="w-3 h-3 mr-1 text-slate-400" />
                                                    {volunteer.location}
                                                </p>
                                                <p className="text-xs text-slate-500">{volunteer.distance} away</p>
                                            </div>
                                            <div className="flex flex-col gap-2 w-24">
                                                <Badge
                                                    variant="outline"
                                                    className={`
                            justify-center py-0.5
                            ${volunteer.status === 'Available' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : ''}
                            ${volunteer.status === 'Active' ? 'bg-blue-50 text-blue-700 border-blue-200' : ''}
                            ${volunteer.status === 'On Break' ? 'bg-orange-50 text-orange-700 border-orange-200' : ''}
                          `}
                                                >
                                                    {volunteer.status}
                                                </Badge>
                                                <Button size="sm" variant="outline" className="h-7 text-[10px] px-2" disabled={volunteer.status !== 'Available'}>
                                                    Assign Task
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Tasks */}
                <div className="space-y-6">
                    <Card className="border-slate-200/60 shadow-sm bg-slate-50/50">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-lg font-semibold text-slate-800">Task Board</CardTitle>
                            <CardDescription>Drag and drop support coming soon.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                            {MOCK_TASKS.map((task) => (
                                <div key={task.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors cursor-pointer group">
                                    <div className="flex justify-between items-start mb-2">
                                        <Badge
                                            variant="outline"
                                            className={`
                        font-medium border
                        ${task.priority === 'Critical' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                        ${task.priority === 'High' ? 'bg-orange-50 text-orange-700 border-orange-200' : ''}
                        ${task.priority === 'Medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : ''}
                      `}
                                        >
                                            {task.priority} Priority
                                        </Badge>
                                        <span className="text-xs text-slate-400 font-medium">{task.id}</span>
                                    </div>

                                    <h3 className="font-semibold text-slate-900 mb-2">{task.title}</h3>

                                    <div className="flex flex-wrap gap-1 mb-4">
                                        {task.requiredSkills.map(skill => (
                                            <span key={skill} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-1">
                                        <div className="flex items-center text-sm">
                                            <Users className="w-4 h-4 text-slate-400 mr-2" />
                                            <span className={task.assigned === 0 ? 'text-red-500 font-medium' : 'text-slate-600'}>
                                                {task.assigned} / {task.volunteersNeeded} Filled
                                            </span>
                                        </div>
                                        {task.status === 'Unassigned' ? (
                                            <Button size="sm" className="h-7 text-xs bg-slate-900 text-white">Fill Needs</Button>
                                        ) : (
                                            <span className="text-xs font-medium text-emerald-600 flex items-center">
                                                <CheckCircle2 className="w-3 h-3 mr-1" /> {task.status}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}

                            <Button variant="outline" className="w-full border-dashed bg-transparent text-slate-500 hover:text-slate-900 border-slate-300">
                                <Plus className="w-4 h-4 mr-2" />
                                Create New Task
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
