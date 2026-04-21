'use client';

import React, { useState, useMemo } from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { Header } from '@/components/layout/header';
import { 
  Search, 
  Filter, 
  Calendar, 
  MoreVertical, 
  Eye, 
  Edit2, 
  CheckCircle2, 
  Clock, 
  XCircle,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export type Status = 'All' | 'Pending' | 'Completed' | 'Cancelled' | 'Checked-In';

const allAppointments = [
  { id: "#SH-9921", name: "Arthur Pendragon", date: "2024-10-24", time: "09:30 AM", status: "Checked-In", statusColor: "bg-tertiary/10 text-tertiary border border-tertiary/20 shadow-[0_0_12px_rgba(20,184,166,0.15)]", avatar: "https://picsum.photos/seed/p1/100/100" },
  { id: "#SH-4412", name: "Guinevere Smith", date: "2024-10-24", time: "10:15 AM", status: "Completed", statusColor: "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_12px_rgba(139,92,246,0.15)]", avatar: "https://picsum.photos/seed/p2/100/100" },
  { id: "#SH-1029", name: "Lancelot Du Lac", date: "2024-10-24", time: "11:00 AM", status: "Pending", statusColor: "bg-secondary/10 text-secondary border border-secondary/20", avatar: "https://picsum.photos/seed/p3/100/100" },
  { id: "#SH-5562", name: "Morgan le Fay", date: "2024-10-23", time: "02:30 PM", status: "Completed", statusColor: "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_12px_rgba(139,92,246,0.15)]", avatar: "https://picsum.photos/seed/p4/100/100" },
  { id: "#SH-8821", name: "Merlin Ambrosius", date: "2024-10-23", time: "04:00 PM", status: "Cancelled", statusColor: "bg-error/10 text-error border border-error/20", avatar: "https://picsum.photos/seed/p5/100/100" },
  { id: "#SH-7733", name: "Gawain Orkney", date: "2024-10-25", time: "09:00 AM", status: "Pending", statusColor: "bg-secondary/10 text-secondary border border-secondary/20", avatar: "https://picsum.photos/seed/p6/100/100" },
  { id: "#SH-1122", name: "Percival Knight", date: "2024-10-25", time: "11:30 AM", status: "Pending", statusColor: "bg-secondary/10 text-secondary border border-secondary/20", avatar: "https://picsum.photos/seed/p7/100/100" },
  { id: "#SH-3344", name: "Bors the Younger", date: "2024-10-25", time: "01:00 PM", status: "Checked-In", statusColor: "bg-tertiary/10 text-tertiary border border-tertiary/20 shadow-[0_0_12px_rgba(20,184,166,0.15)]", avatar: "https://picsum.photos/seed/p8/100/100" },
  { id: "#SH-2299", name: "Galahad Pureheart", date: "2024-10-26", time: "10:00 AM", status: "Pending", statusColor: "bg-secondary/10 text-secondary border border-secondary/20", avatar: "https://picsum.photos/seed/p9/100/100" },
  { id: "#SH-6677", name: "Tristan Lyonesse", date: "2024-10-26", time: "03:45 PM", status: "Cancelled", statusColor: "bg-error/10 text-error border border-error/20", avatar: "https://picsum.photos/seed/p10/100/100" },
];

const tabs: Status[] = ['All', 'Pending', 'Completed', 'Cancelled', 'Checked-In'];

export function AppointmentsListComponent({ defaultStatus = 'All', isLocked = false }: { defaultStatus?: Status, isLocked?: boolean }) {
  const [activeTab, setActiveTab] = useState<Status>(defaultStatus);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAppointments = useMemo(() => {
    return allAppointments.filter(apt => {
      const targetStatus = isLocked ? defaultStatus : activeTab;
      const matchesStatus = targetStatus === 'All' || apt.status === targetStatus;
      const matchesSearch = apt.name.toLowerCase().includes(searchQuery.toLowerCase()) || apt.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [activeTab, searchQuery, isLocked, defaultStatus]);

  return (
    <MainLayout>
      <Header title={isLocked ? `${defaultStatus} Appointments` : "Appointments Master List"} />
      
      <div className="max-w-7xl mx-auto p-8 space-y-8">
        {/* Top Actions & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="relative group w-full md:w-[480px]">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search patients via Name or Reference ID..." 
              className="w-full bg-white rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-on-surface ambient-shadow border border-slate-100/50 outline-none focus:ring-4 focus:ring-primary/5 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            {!isLocked && (
              <button className="flex-1 md:flex-none px-6 py-3.5 bg-white rounded-2xl soft-shadow border border-slate-100/50 flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary hover:bg-slate-50 transition-all cursor-pointer">
                <Filter className="w-4 h-4" />
                Segmentation
              </button>
            )}
            <button className="flex-1 md:flex-none px-6 py-3.5 bg-white rounded-2xl soft-shadow border border-slate-100/50 flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary hover:bg-slate-50 transition-all cursor-pointer">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Status Tabs - Hidden if locked */}
        {!isLocked && (
          <div className="flex flex-wrap gap-3 pb-2 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              const count = tab === 'All' ? allAppointments.length : allAppointments.filter(a => a.status === tab).length;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "relative px-6 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap",
                    isActive 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "bg-white text-slate-400 hover:text-slate-600 border border-slate-100 soft-shadow"
                  )}
                >
                  {tab}
                  <span className={cn(
                    "ml-3 px-2 py-0.5 rounded-lg text-[10px]",
                    isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                  )}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Table Content */}
        <div className="bg-surface-container rounded-[2.5rem] overflow-hidden ambient-shadow border border-black/[0.04]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-0">
              <thead>
                <tr className="bg-black/[0.02] backdrop-blur-sm">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Subject Intelligence</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-center">Schedule Execution</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-center">Operational Status</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                <AnimatePresence mode="popLayout">
                  {filteredAppointments.length > 0 ? (
                    filteredAppointments.map((apt, i) => (
                      <motion.tr 
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.3, delay: i * 0.03 }}
                        key={apt.id} 
                        className="hover:bg-black/[0.01] transition-all group"
                      >
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-surface-bright border border-black/[0.04] group-hover:scale-105 transition-transform duration-500 group-hover:border-primary/40">
                               <Image 
                                  src={apt.avatar} 
                                  alt={apt.name} 
                                  fill
                                  className="object-cover"
                                  referrerPolicy="no-referrer"
                                />
                            </div>
                            <div>
                              <p className="font-extrabold text-on-surface text-lg tracking-tight leading-none mb-1 group-hover:text-primary transition-colors">{apt.name}</p>
                              <p className="text-xs font-mono text-on-surface-variant opacity-40">REF: {apt.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-center">
                          <div className="inline-flex flex-col items-center p-2.5 rounded-2xl bg-black/[0.02] border border-black/[0.02] group-hover:bg-black/[0.03] transition-colors">
                            <span className="font-black text-on-surface text-xs flex items-center gap-2 mb-1">
                              <Calendar className="w-3.5 h-3.5 text-primary" />
                              {apt.date}
                            </span>
                            <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest">
                              {apt.time}
                            </span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-center">
                           <span className={cn(
                             "px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300",
                             apt.statusColor
                           )}>
                              {apt.status === 'Completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                              {apt.status === 'Pending' && <Clock className="w-3.5 h-3.5" />}
                              {apt.status === 'Cancelled' && <XCircle className="w-3.5 h-3.5" />}
                              {apt.status}
                           </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex justify-end gap-1 px-1 py-1 rounded-2xl transition-all">
                            {[
                              { icon: Eye, title: "Diagnostic View" },
                              { icon: Edit2, title: "Modify Parameters" },
                              { icon: MoreVertical, title: "Extended Protocol" }
                            ].map((action, idx) => (
                              <button 
                                key={idx}
                                className="p-3 hover:bg-black/[0.03] rounded-2xl transition-all cursor-pointer group/btn active:scale-90" 
                                title={action.title}
                              >
                                <action.icon className="w-5 h-5 text-on-surface-variant/40 group-hover/btn:text-primary transition-colors" />
                              </button>
                            ))}
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-8 py-32 text-center">
                        <div className="flex flex-col items-center gap-6 opacity-20">
                          <div className="w-20 h-20 rounded-3xl bg-surface-bright flex items-center justify-center border border-black/[0.04]">
                            <Search className="w-10 h-10 text-on-surface" />
                          </div>
                          <div className="space-y-2">
                            <p className="text-2xl font-headline font-black text-on-surface">Zero Data Matches</p>
                            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Adjust record filters or verify credentials</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="px-8 py-6 bg-black/[0.01] border-t border-black/[0.04] flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em]">
            <span>Archive Index: {filteredAppointments.length} / {allAppointments.length} Records Verified</span>
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-surface-container border border-black/[0.04] rounded-2xl hover:bg-surface-bright hover:text-primary transition-all disabled:opacity-30 cursor-pointer">Previous Phase</button>
              <button className="px-6 py-3 bg-surface-container border border-black/[0.04] rounded-2xl hover:bg-surface-bright hover:text-primary transition-all cursor-pointer">Next Phase</button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
