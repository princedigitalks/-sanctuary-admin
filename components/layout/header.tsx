'use client';

import React, { useState, useEffect } from 'react';
import { Bell, User, Clock as ClockIcon, Search, Command } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';

export function Header({ title, breadcrumbs }: { title?: string, breadcrumbs?: { label: string, href?: string, active?: boolean }[] }) {
  const pathname = usePathname();
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-black/[0.04] flex justify-between items-center w-full px-12 py-5 sticky top-0 z-40">
      <div className="flex flex-col">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 mb-1"
        >
          <h2 className="font-headline font-black tracking-tight text-xl text-on-surface">
            {title || "Overview"}
          </h2>
          <div className="h-4 w-[1px] bg-black/[0.08]"></div>
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-primary/5 border border-primary/10">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(29,78,216,0.3)]" />
            <span className="text-[9px] font-black text-primary uppercase tracking-[0.1em]">Active Connection</span>
          </div>
        </motion.div>

        {breadcrumbs && (
          <nav className="flex gap-2 items-center text-[9px] text-on-surface-variant/60 font-black uppercase tracking-[0.2em]">
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={crumb.label}>
                {i > 0 && <span className="opacity-20">/</span>}
                <span className={cn(
                  "transition-colors",
                  crumb.active ? "text-primary" : "hover:text-on-surface cursor-pointer"
                )}>
                  {crumb.label}
                </span>
              </React.Fragment>
            ))}
          </nav>
        )}
      </div>
      
      <div className="flex items-center gap-8">
        {/* Global Search Interface */}
        <div className="hidden xl:flex items-center gap-3 px-4 py-2 bg-black/[0.01] border border-black/[0.04] rounded-2xl group focus-within:bg-white focus-within:ring-4 focus-within:ring-primary/5 transition-all">
          <Search className="w-4 h-4 text-on-surface-variant/40 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search Commands..." 
            className="bg-transparent border-none outline-none text-xs font-bold text-on-surface placeholder:text-on-surface-variant/30 w-40"
          />
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white border border-black/[0.06] shadow-sm">
            <Command className="w-2.5 h-2.5 text-on-surface-variant/40" />
            <span className="text-[9px] font-black text-on-surface-variant/40">K</span>
          </div>
        </div>

        {/* System Time Counter */}
        <div className="hidden md:flex flex-col items-end">
          <div className="flex items-center gap-2 text-xs font-mono font-black text-on-surface tracking-tighter">
            <ClockIcon className="w-3 h-3 text-primary animate-pulse" />
            {currentTime || '00:00:00'}
          </div>
          <p className="text-[8px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] mt-0.5">System Reference Time</p>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-3 text-on-surface-variant/40 hover:text-primary hover:bg-primary/5 rounded-2xl transition-all active:scale-90 group cursor-pointer border border-transparent hover:border-primary/10">
            <Bell className="w-5 h-5 transition-transform group-hover:rotate-12" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-error rounded-full border-2 border-white shadow-sm"></span>
          </button>
          
          <div className="h-6 w-[1px] bg-black/[0.06]"></div>
          
          <button className="flex items-center gap-3 p-1.5 rounded-2xl hover:bg-black/[0.01] transition-all active:scale-95 group cursor-pointer border border-transparent hover:border-black/[0.04] shadow-sm hover:shadow-md">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
               <User className="w-5 h-5" />
            </div>
            <div className="hidden sm:block text-left pr-2">
              <p className="text-xs font-black text-on-surface leading-none tracking-tight">Vance, Elias</p>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-1 h-1 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <p className="text-[8px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-none">Medical Director</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
