'use client'

import React from 'react'
import { CalendarCheck, UserCheck, CheckCircle2, Clock, TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const stats = [
  {
    name: 'Total Appointments',
    value: '1,280',
    change: '+12.5%',
    trend: 'up',
    icon: CalendarCheck,
    bgColor: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
  },
  {
    name: 'Checked-in',
    value: '45',
    change: '+4%',
    trend: 'up',
    icon: UserCheck,
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    name: 'Completed Visits',
    value: '850',
    change: '+18.2%',
    trend: 'up',
    icon: CheckCircle2,
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    name: 'Pending Visits',
    value: '12',
    change: '-2%',
    trend: 'down',
    icon: Clock,
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.name} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-premium flex flex-col justify-between group hover:border-primary/20 transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className={cn("p-2 rounded-xl transition-colors", stat.bgColor, stat.iconColor)}>
              <stat.icon className="w-6 h-6" />
            </div>
            <span className={cn(
              "flex items-center gap-1 font-bold text-xs px-2 py-1 rounded-full",
              stat.trend === 'up' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
            )}>
              {stat.change}
              {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            </span>
          </div>
          <div>
            <h3 className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{stat.name}</h3>
            <p className="text-2xl font-bold text-on-surface tracking-tight">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
