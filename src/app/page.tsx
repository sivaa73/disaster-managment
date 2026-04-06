"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Users,
  HeartHandshake,
  Activity,
  ArrowRight,
  MapPin,
  Clock
} from 'lucide-react';
import { useDisasterStore } from '@/store/useDisasterStore';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export default function DashboardPage() {
  const { reports, infrastructure } = useDisasterStore();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const activeIncidents = reports.filter(r => r.status !== 'Rejected').length;
  const criticalCount = reports.filter(r => r.severity === 'Critical').length;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-500/10 text-red-600 border-red-500/20';
      case 'High': return 'bg-orange-500/10 text-orange-600 border-orange-500/20';
      case 'Medium': return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      default: return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-slate-100 text-slate-600';
      case 'AI_Verified': return 'bg-purple-100 text-purple-700';
      case 'Human_Verified': return 'bg-emerald-100 text-emerald-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Operations Center</h1>
          <p className="text-slate-500 mt-1">Real-time overview of active disasters and response metrics.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-white">
            Download Report
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Broadcast Alert
          </Button>
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-sm shadow-blue-900/5 bg-gradient-to-br from-white to-blue-50/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Active Incidents</CardTitle>
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{activeIncidents}</div>
              <p className="text-xs text-slate-500 mt-1 flex items-center">
                <span className="text-red-500 font-medium mr-1">{criticalCount} critical</span> needing immediate attention
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-sm shadow-emerald-900/5 bg-gradient-to-br from-white to-emerald-50/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Available Volunteers</CardTitle>
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                <Users className="w-4 h-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">1,245</div>
              <p className="text-xs text-slate-500 mt-1 flex items-center">
                <span className="text-emerald-500 font-medium mr-1">+12%</span> from yesterday
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-sm shadow-orange-900/5 bg-gradient-to-br from-white to-orange-50/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Pending Aid Requests</CardTitle>
              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                <HeartHandshake className="w-4 h-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">84</div>
              <p className="text-xs text-slate-500 mt-1 flex items-center">
                <span className="text-orange-500 font-medium mr-1">32 high priority</span> requests
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-sm shadow-purple-900/5 bg-gradient-to-br from-white to-purple-50/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">Shelter Capacity</CardTitle>
              <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                <Activity className="w-4 h-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">72%</div>
              <p className="text-xs text-slate-500 mt-1">
                Across {infrastructure.filter(i => i.type === 'Shelter').length} active shelters
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-slate-200/60 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-semibold text-slate-800">Recent Incident Reports</CardTitle>
              <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {reports.map((report) => (
                  <div key={report.id} className="p-4 hover:bg-slate-50 transition-colors flex items-start sm:items-center flex-col sm:flex-row gap-4">
                    <div className="flex-1 w-full">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className={cn("px-2 py-0.5 rounded-full text-xs font-medium border", getSeverityColor(report.severity))}>
                          {report.severity}
                        </Badge>
                        <Badge variant="secondary" className={cn("px-2 py-0.5 rounded-full text-xs font-medium border-transparent", getStatusColor(report.status))}>
                          {report.status.replace('_', ' ')}
                        </Badge>
                        <span className="text-xs text-slate-400 ml-auto flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {mounted ? new Date(report.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-700 mb-1">{report.description}</p>
                      <p className="text-xs text-slate-500 flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        Lat: {report.location.lat}, Lng: {report.location.lng}
                      </p>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                      <Button size="sm" variant="outline" className="w-full sm:w-auto h-8 text-xs">Details</Button>
                      <Button size="sm" className="w-full sm:w-auto h-8 text-xs bg-slate-900 text-white">Dispatch</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-200/60 shadow-sm h-[400px] overflow-hidden flex flex-col relative bg-slate-100">
            <CardHeader className="absolute top-0 inset-x-0 z-10 bg-gradient-to-b from-white/90 to-transparent pb-8">
              <CardTitle className="text-lg font-semibold text-slate-800">Quick Map View</CardTitle>
              <p className="text-xs text-slate-500">Live operational overview</p>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex items-center justify-center">
              {/* This is a placeholder for the actual Mapbox component */}
              <div className="text-center p-6 mt-12">
                <MapPin className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-sm text-slate-500 mb-4">Map view requires initialization</p>
                <Button variant="outline" size="sm" className="bg-white/80 backdrop-blur">
                  Refresh Map Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
