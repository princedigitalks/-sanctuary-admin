'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Calendar, 
  CheckCircle2, 
  Settings, 
  HelpCircle,
  Building2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { name: 'Add Appointment', icon: PlusCircle, href: '/appointment/new' },
  { name: 'Appointments', icon: Calendar, href: '/appointments' },
  { name: 'Completed Appointments', icon: CheckCircle2, href: '/appointments/completed' },
];

const bottomItems = [
  { name: 'Settings', icon: Settings, href: '/settings' },
  { name: 'Help', icon: HelpCircle, href: '/help' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col h-screen w-80 fixed left-0 top-0 glass-nav z-50">
      <div className="p-8 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl signature-gradient flex items-center justify-center shadow-xl shadow-primary/20 hover:scale-105 transition-transform duration-500">
            <Building2 className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-headline font-black tracking-tight text-on-surface leading-none">Sanctuary</h1>
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-1 shadow-sm">Health Systems</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <p className="px-4 text-[10px] font-black text-on-surface/40 uppercase tracking-[0.2em] mb-4">Core Management</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 font-bold text-sm",
                isActive 
                  ? "bg-primary/5 text-primary" 
                  : "text-on-surface-variant hover:text-on-surface hover:bg-black/[0.02]"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active"
                  className="absolute left-0 w-1.5 h-6 bg-primary rounded-r-full shadow-[0_0_12px_rgba(29,78,216,0.3)]"
                />
              )}
              <Icon className={cn(
                "w-5 h-5 transition-transform duration-300 group-hover:scale-110",
                isActive ? "text-primary" : "text-on-surface/30 group-hover:text-primary/70"
              )} />
              <span className="tracking-tight">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-black/[0.04] space-y-2">
        {bottomItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all font-bold text-sm",
                isActive 
                  ? "bg-primary/5 text-primary" 
                  : "text-on-surface-variant hover:text-on-surface hover:bg-black/[0.02]"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}

        <div className="mt-8 p-4 rounded-3xl bg-black/[0.02] border border-black/[0.04] flex items-center gap-4 group cursor-pointer hover:bg-black/[0.04] transition-all overflow-hidden duration-500">
          <div className="relative w-12 h-12 rounded-2xl overflow-hidden shadow-sm group-hover:scale-110 transition-transform duration-500 ring-1 ring-black/5 group-hover:ring-primary/20">
            <Image 
              src="https://picsum.photos/seed/admin/100/100" 
              alt="Reception Desk Avatar" 
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="overflow-hidden flex-1">
            <p className="text-xs font-black text-on-surface truncate group-hover:text-primary transition-colors">Receptionist Admin</p>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider truncate">Central Clinic Hub</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
