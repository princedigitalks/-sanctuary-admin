'use client';

import React from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { Header } from '@/components/layout/header';
import { 
  Plus, 
  FileUp, 
  CalendarCheck, 
  UserCheck, 
  Wallet, 
  Eye,
  Play,
  MessageSquare,
  Edit2,
  AlertCircle,
  CreditCard,
  Banknote,
  Building2,
  QrCode,
  TrendingUp
} from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const stats = [
  { label: "Today's Appointments", value: "42", subtitle: "Today", icon: CalendarCheck, color: "bg-secondary/20 text-secondary border border-secondary/20" },
  { label: "Checked-In Today", value: "18", subtitle: "Live", icon: UserCheck, color: "bg-tertiary/20 text-tertiary border border-tertiary/20" },
  { label: "Payments Collected", value: "$3,840", subtitle: "Revenue", icon: Wallet, color: "bg-primary/20 text-primary border border-primary/20" },
];

const appointments = [
  { id: "#SH-9921", name: "Arthur Pendragon", time: "09:30 AM", status: "Checked-In", statusColor: "bg-tertiary/10 text-tertiary border border-tertiary/20 shadow-[0_0_12px_rgba(20,184,166,0.2)]", avatar: "https://picsum.photos/seed/p1/100/100" },
  { id: "#SH-4412", name: "Guinevere Smith", time: "10:15 AM", status: "Paid", statusColor: "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_12px_rgba(139,92,246,0.2)]", avatar: "https://picsum.photos/seed/p2/100/100" },
  { id: "#SH-1029", name: "Lancelot Du Lac", time: "11:00 AM", status: "Scheduled", statusColor: "bg-secondary/10 text-secondary border border-secondary/20", avatar: "https://picsum.photos/seed/p3/100/100" },
];

const paymentModes = [
  { name: "Credit Card", amount: "$2,100", icon: CreditCard, color: "bg-blue-500/10 text-blue-400" },
  { name: "Cash", amount: "$940", icon: Banknote, color: "bg-emerald-500/10 text-emerald-400" },
  { name: "Bank Transfer", amount: "$650", icon: Building2, color: "bg-indigo-500/10 text-indigo-400" },
  { name: "Mobile Pay", amount: "$150", icon: QrCode, color: "bg-amber-500/10 text-amber-400" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring' as const, stiffness: 100, damping: 15 }
  }
};

export default function Dashboard() {
  return (
    <MainLayout>
      <Header title="Daily Command Center" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto p-8 space-y-12"
      >
        {/* Hero Section */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
              System Ready
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight text-on-surface leading-tight">
              Daily Command <br className="hidden md:block" /> Center
            </h1>
            <p className="text-on-surface-variant font-medium text-lg">Central intelligence for Tuesday, Oct 24th</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-surface-container border border-black/[0.04] text-on-surface font-bold rounded-2xl flex items-center gap-2 soft-shadow hover:bg-surface-bright transition-all active:scale-95 cursor-pointer group">
              <FileUp className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
              Import via Excel
            </button>
            <Link 
              href="/appointment/new" 
              className="px-6 py-3 signature-gradient text-white font-bold rounded-2xl flex items-center gap-2 shadow-[0_12px_24px_rgba(29,78,216,0.2)] hover:shadow-[0_16px_32px_rgba(29,78,216,0.3)] transition-all active:scale-95 cursor-pointer relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Plus className="w-5 h-5" />
              New Intake
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const isLive = stat.subtitle === 'Live';
            return (
              <div 
                key={stat.label}
                className="group bg-surface-container p-8 rounded-[2.5rem] ambient-shadow flex flex-col justify-between aspect-[16/11] relative overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-black/[0.04]"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-black/[0.02] -mr-12 -mt-12 rounded-full group-hover:scale-125 transition-transform duration-700 ease-out" />
                
                <div className="relative flex justify-between items-start">
                  <div className={cn("p-5 rounded-3xl soft-shadow transition-transform duration-300 group-hover:scale-110", stat.color)}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-colors",
                    isLive ? "bg-primary/5 text-primary border border-primary/10" : "bg-black/[0.02] text-on-surface-variant border border-black/[0.04]"
                  )}>
                    {isLive && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                      </span>
                    )}
                    {isLive ? 'Operational Pulse' : stat.subtitle}
                  </div>
                </div>

                <div className="relative mt-8 text-on-surface">
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-headline font-black tracking-tighter leading-none">{stat.value}</span>
                    <span className="text-xs font-black text-primary uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 duration-300">+12% Target</span>
                  </div>
                  <p className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.2em] mt-3 opacity-40">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* List Section */}
        <motion.section variants={itemVariants} className="space-y-6">
          <div className="flex gap-10 px-2 border-b border-black/[0.04]">
            <button className="relative pb-5 text-primary font-bold text-sm tracking-wide">
              Today Appointment List
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full shadow-[0_4px_8px_rgba(29,78,216,0.2)]"
              />
            </button>
            <button className="pb-5 text-on-surface-variant font-bold text-sm tracking-wide hover:text-primary transition-colors">
              Completed List
            </button>
          </div>

          <div className="bg-surface-container rounded-3xl overflow-hidden ambient-shadow border border-black/[0.04]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-0">
                <thead>
                  <tr className="bg-black/[0.02] backdrop-blur-sm">
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60">Patient Intelligence</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60 text-center">Timing</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60 text-center">Status Badge</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60 text-right">Commander</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.04]">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-black/[0.01] transition-all group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-surface-bright border border-black/[0.04] group-hover:scale-105 transition-transform group-hover:border-primary/30">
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
                            <p className="text-xs font-mono text-on-surface-variant opacity-60">{apt.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className="font-bold text-on-surface bg-black/[0.02] border border-black/[0.02] px-3 py-1.5 rounded-lg text-sm">{apt.time}</span>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className={cn(
                          "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest",
                          apt.statusColor
                        )}>
                          {apt.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-1 px-1 py-1 rounded-2xl transition-all">
                          {[
                            { icon: Eye, color: "hover:bg-black/[0.02] text-on-surface-variant" },
                            { icon: Play, color: "bg-primary/5 text-primary hover:bg-primary/10", isActive: true },
                            { icon: MessageSquare, color: "hover:bg-black/[0.02] text-on-surface-variant" },
                            { icon: Edit2, color: "hover:bg-black/[0.02] text-on-surface-variant" }
                          ].map((action, i) => (
                            <button 
                              key={i} 
                              className={cn(
                                "p-2.5 rounded-xl transition-all cursor-pointer transform active:scale-90",
                                action.color
                              )}
                            >
                              <action.icon className="w-5 h-5" />
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.section>

        {/* Reports Section */}
        <motion.section variants={itemVariants} className="space-y-6 pb-12">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-headline font-black tracking-tight flex items-center gap-4 text-on-surface">
              <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10 shadow-sm shadow-primary/5">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              Commercial Pulse
            </h2>
            <button className="text-xs font-black text-primary hover:text-primary-fixed-variant transition-all uppercase tracking-widest relative group">
              Download Comprehensive Report
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Financial Summary Card */}
            <div className="bg-surface-container p-10 rounded-[2.5rem] ambient-shadow space-y-10 group border border-black/[0.04]">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-on-surface">Revenue Realization</h3>
                <div className="px-3 py-1 rounded-lg bg-tertiary/5 text-tertiary text-[10px] font-black border border-tertiary/10">+14% vs LW</div>
              </div>
              <div className="space-y-8">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] opacity-40">Projection</p>
                    <p className="text-4xl font-headline font-black text-black/5">$5,200.00</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] opacity-80">Realized</p>
                    <p className="text-5xl font-headline font-black text-primary tracking-tighter drop-shadow-[0_4px_8px_rgba(29,78,216,0.1)]">$3,840.00</p>
                  </div>
                </div>
                <div className="relative h-4 bg-black/[0.02] rounded-full overflow-hidden border border-black/[0.04]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '74%' }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                    className="absolute inset-y-0 left-0 bg-primary group-hover:opacity-90 transition-opacity rounded-full relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10 animate-shimmer" />
                  </motion.div>
                </div>
                <div className="bg-black/[0.01] p-6 rounded-2xl flex items-center justify-between border border-black/[0.04] group-hover:border-primary/20 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-surface-bright flex items-center justify-center border border-black/[0.04] shadow-sm">
                      <AlertCircle className="w-6 h-6 text-on-surface-variant/30" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-40">Pending Reconciliation</p>
                      <p className="text-2xl font-headline font-black text-on-surface">-$1,360.00</p>
                    </div>
                  </div>
                  <button className="px-6 py-2.5 bg-primary text-white text-[10px] font-black rounded-xl uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-transform active:scale-95">Audit</button>
                </div>
              </div>
            </div>

            {/* Payment Distribution */}
            <div className="bg-surface-container p-10 rounded-[2.5rem] ambient-shadow border border-black/[0.04]">
              <h3 className="text-xl font-black text-on-surface mb-8">Asset Liquidity</h3>
              <div className="grid grid-cols-2 gap-5">
                {paymentModes.map((mode) => {
                  const Icon = mode.icon;
                  return (
                    <div key={mode.name} className="bg-black/[0.01] p-5 rounded-2xl flex items-center gap-4 border border-transparent hover:border-black/[0.04] transition-all group hover:bg-black/[0.02]">
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shadow-sm transition-transform group-hover:rotate-6", mode.color)}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="overflow-hidden lg:max-w-none max-w-[80px]">
                        <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1 opacity-40 truncate">{mode.name}</p>
                        <p className="text-lg font-black text-on-surface tracking-tight truncate">{mode.amount}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-12 flex justify-center h-28 items-center gap-10">
                <div className="relative w-24 h-24">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle 
                      cx="50" cy="50" r="40" 
                      className="fill-none stroke-black/[0.04] stroke-[10]"
                    />
                    <motion.circle 
                      cx="50" cy="50" r="40" 
                      className="fill-none stroke-primary stroke-[10] stroke-round"
                      strokeDasharray="251.2"
                      initial={{ strokeDashoffset: 251.2 }}
                      animate={{ strokeDashoffset: 251.2 - (251.2 * 0.74) }}
                      transition={{ duration: 2, ease: "easeInOut", delay: 1 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-black text-primary drop-shadow-[0_2px_4px_rgba(29,78,216,0.1)]">74%</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary shadow-sm shadow-primary/20"></div>
                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Liquid Assets</p>
                  </div>
                  <div className="flex items-center gap-3 opacity-10">
                    <div className="w-3 h-3 rounded-full bg-black"></div>
                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Accounts Payable</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </MainLayout>
  );
}
