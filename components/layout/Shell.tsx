'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  FileText, 
  CreditCard, 
  BarChart3, 
  BadgeCheck, 
  Settings,
  Search,
  HelpCircle,
  Bell,
  Import as ImportIcon
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Appointments', href: '/appointments', icon: CalendarDays },
  { name: 'Patients', href: '/patients', icon: Users },
  { name: 'Forms', href: '/forms', icon: FileText },
  { name: 'Payments', href: '/payments', icon: CreditCard },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'Staff', href: '/staff', icon: BadgeCheck },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 border-r border-slate-200 bg-white shadow-[4px_0_24px_rgba(79,46,233,0.02)] z-50 flex flex-col py-6">
        <div className="px-6 mb-8">
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent font-display tracking-tight">
            HealthFlow CMS
          </h1>
          <p className="text-[10px] text-outline font-medium uppercase tracking-widest mt-1">
            Premium Medical Suite
          </p>
        </div>

        <nav className="flex-1 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-6 py-3 transition-colors",
                  isActive 
                    ? "text-primary bg-indigo-50/50 border-l-4 border-primary font-semibold"
                    : "text-slate-500 hover:bg-slate-50 hover:text-primary"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="px-4 mt-auto">
          <div className="bg-[#f5f2ff] rounded-xl p-4 flex items-center gap-3">
            <Image
              src="https://picsum.photos/seed/doctor-smith/100/100"
              alt="Dr. Jonathan Smith"
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover border-2 border-white"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold text-on-surface truncate">Dr. Jonathan Smith</p>
              <p className="text-[10px] text-outline truncate">Chief Surgeon</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 flex-1 flex flex-col min-h-screen">
        {/* Top Navigation */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 px-8 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
              <input
                type="text"
                placeholder="Search patients, doctors, or ID..."
                className="w-full pl-10 pr-4 py-2 bg-[#f5f2ff] border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <button className="p-2 text-outline hover:bg-slate-50 transition-colors rounded-full relative">
                <HelpCircle className="w-5 h-5" />
              </button>
              <button className="p-2 text-outline hover:bg-slate-50 transition-colors rounded-full relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-[#ba1a1a] rounded-full border-2 border-white"></span>
              </button>
            </div>
            <div className="h-6 w-[1px] bg-outline-variant"></div>
            <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg font-semibold text-sm hover:bg-slate-50 transition-colors active:scale-95 text-on-surface">
              <ImportIcon className="w-4 h-4" />
              Import
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 max-w-[1440px] mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  )
}
