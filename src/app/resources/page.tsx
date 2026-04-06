"use client";

import React, { useState } from 'react';
import {
    PackageSearch,
    Warehouse,
    AlertCircle,
    TrendingUp,
    Plus,
    Filter,
    ArrowRightLeft
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

const MOCK_INVENTORY = [
    { id: '1', item: 'Medical Kits (Standard)', category: 'Medicine', qty: 450, unit: 'boxes', status: 'Healthy', warehouse: 'Central Hub' },
    { id: '2', item: 'Bottled Water (1L)', category: 'Water', qty: 120, unit: 'pallets', status: 'Low Stock', warehouse: 'East Sector' },
    { id: '3', item: 'Blankets (Thermal)', category: 'Shelter', qty: 890, unit: 'units', status: 'Healthy', warehouse: 'Central Hub' },
    { id: '4', item: 'MREs (Meals Ready-to-Eat)', category: 'Food', qty: 50, unit: 'boxes', status: 'Critical', warehouse: 'South Depot' },
    { id: '5', item: 'Generators (Portable)', category: 'Power', qty: 15, unit: 'units', status: 'Low Stock', warehouse: 'Central Hub' },
];

const MOCK_ALLOCATIONS = [
    { id: 'REQ-089', from: 'Central Hub', to: 'Shelter A', items: '200 Blankets, 50 Med Kits', status: 'En Route', eta: '45 mins' },
    { id: 'REQ-090', from: 'South Depot', to: 'Hospital B', items: '20 MREs, 10 Water Pallets', status: 'Pending', eta: '-' },
    { id: 'REQ-091', from: 'Pending Global', to: 'Sector 4 Camp', items: '5 Generators', status: 'Allocating', eta: '-' },
];

export default function ResourcesPage() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Resource Management</h1>
                    <p className="text-slate-500 mt-1">Track inventory, manage warehouses, and oversee allocations.</p>
                </div>
                <Button className="bg-slate-900 hover:bg-slate-800 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Inventory
                </Button>
            </div>

            <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
                <Card className="border-none shadow-sm shadow-blue-900/5 bg-gradient-to-br from-white to-blue-50/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Total Warehouses</CardTitle>
                        <Warehouse className="w-4 h-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">12</div>
                        <p className="text-xs text-slate-500 mt-1">4 running at max capacity</p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm shadow-red-900/5 bg-gradient-to-br from-white to-red-50/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Critical Stock Alerts</CardTitle>
                        <AlertCircle className="w-4 h-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">8</div>
                        <p className="text-xs text-slate-500 mt-1">Require immediate replenishment</p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm shadow-emerald-900/5 bg-gradient-to-br from-white to-emerald-50/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Active Allocations</CardTitle>
                        <ArrowRightLeft className="w-4 h-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">45</div>
                        <p className="text-xs text-slate-500 mt-1">12 shipments en route today</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 space-y-6">
                    <Card className="border-slate-200/60 shadow-sm min-h-[500px] flex flex-col">
                        <CardHeader className="pb-4 border-b border-slate-100">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <CardTitle className="text-lg font-semibold text-slate-800 flex items-center">
                                    <PackageSearch className="w-5 h-5 mr-2 text-slate-400" />
                                    Global Inventory
                                </CardTitle>
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                    <Input
                                        placeholder="Search items..."
                                        className="max-w-[200px] h-9 text-sm"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                    <Button variant="outline" size="sm" className="h-9">
                                        <Filter className="w-4 h-4 mr-2" />
                                        Filter
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0 flex-1">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
                                        <TableHead>Item Name</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead className="text-right">Quantity</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {MOCK_INVENTORY.filter(i => i.item.toLowerCase().includes(searchTerm.toLowerCase())).map((item) => (
                                        <TableRow key={item.id} className="cursor-pointer hover:bg-slate-50 transition-colors">
                                            <TableCell className="font-medium text-slate-900">{item.item}</TableCell>
                                            <TableCell className="text-slate-500">{item.category}</TableCell>
                                            <TableCell className="text-slate-500">{item.warehouse}</TableCell>
                                            <TableCell className="text-right font-medium">
                                                {item.qty} <span className="text-xs font-normal text-slate-400">{item.unit}</span>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant="outline"
                                                    className={`
                            ${item.status === 'Healthy' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : ''}
                            ${item.status === 'Low Stock' ? 'bg-orange-50 text-orange-700 border-orange-200' : ''}
                            ${item.status === 'Critical' ? 'bg-red-50 text-red-700 border-red-200 animate-pulse' : ''}
                          `}
                                                >
                                                    {item.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="border-slate-200/60 shadow-sm">
                        <CardHeader className="pb-4 border-b border-slate-100">
                            <CardTitle className="text-lg font-semibold text-slate-800">Pending Allocations</CardTitle>
                            <CardDescription>Recent requests needing attention</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-slate-100">
                                {MOCK_ALLOCATIONS.map((alloc) => (
                                    <div key={alloc.id} className="p-4 hover:bg-slate-50 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                                                {alloc.id}
                                            </span>
                                            <Badge variant={alloc.status === 'En Route' ? 'default' : 'secondary'} className={alloc.status === 'En Route' ? 'bg-blue-600' : ''}>
                                                {alloc.status}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center text-sm font-medium text-slate-900 mb-1">
                                            {alloc.from} <ArrowRightLeft className="w-3 h-3 mx-2 text-slate-300" /> {alloc.to}
                                        </div>
                                        <p className="text-sm text-slate-600 mb-2">{alloc.items}</p>
                                        {alloc.eta !== '-' && (
                                            <p className="text-xs text-blue-600 font-medium bg-blue-50 inline-flex px-2 py-1 rounded-md">
                                                ETA: {alloc.eta}
                                            </p>
                                        )}
                                        {alloc.status === 'Pending' && (
                                            <div className="mt-3 flex gap-2">
                                                <Button size="sm" className="w-full h-8 text-xs bg-slate-900 text-white">Approve</Button>
                                                <Button size="sm" variant="outline" className="w-full h-8 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 font-medium">Reject</Button>
                                            </div>
                                        )}
                                        {alloc.status === 'Allocating' && (
                                            <Button size="sm" variant="outline" className="w-full h-8 mt-3 text-xs border-dashed border-slate-300">
                                                Select Sources
                                            </Button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
