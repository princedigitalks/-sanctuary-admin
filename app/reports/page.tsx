'use client'

import React from 'react'
import { Shell } from '@/components/layout/Shell'
import { 
  BarChart3, 
  Download, 
  Calendar, 
  FileDown, 
  DollarSign, 
  XSquare, 
  UserPlus, 
  Timer, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle2 
} from 'lucide-react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  ResponsiveContainer, 
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { cn } from '@/lib/utils'

const revenueData = [
  { name: 'May', revenue: 65, color: '#e0e7ff' },
  { name: 'Jun', revenue: 85, color: '#e0e7ff' },
  { name: 'Jul', revenue: 75, color: '#e0e7ff' },
  { name: 'Aug', revenue: 110, color: '#4f46e5' },
  { name: 'Sep', revenue: 140, color: '#3525cd' },
  { name: 'Oct', revenue: 125, color: '#4f46e5' },
  { name: 'Nov', revenue: 30, color: '#f1f5f9' },
]

const statusData = [
  { name: 'Completed', value: 72, color: '#3525cd' },
  { name: 'Pending', value: 18, color: '#f59e0b' },
  { name: 'Cancelled', value: 10, color: '#ef4444' },
]

const doctors = [
  { name: 'Dr. Sarah Lee', patients: 142, revenue: '$24,300', img: 'https://picsum.photos/seed/sarah/100/100' },
  { name: 'Dr. Michael Chen', patients: 128, revenue: '$21,150', img: 'https://picsum.photos/seed/michael/100/100' },
  { name: 'Dr. James Wilson', patients: 114, revenue: '$18,900', img: 'https://picsum.photos/seed/james/100/100' },
]

const paymentDistribution = [
  { name: 'Insurance', value: 65, color: '#3525cd' },
  { name: 'Credit Card', value: 25, color: '#7d84fe' },
  { name: 'Cash/Other', value: 10, color: '#e2dfff' },
]

export default function ReportsPage() {
  return (
    <Shell>
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-on-surface">Reports & Analytics</h2>
            <p className="text-slate-500 font-medium mt-1 text-sm italic">Detailed performance tracking for the current fiscal period.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-white border border-slate-200 rounded-xl px-5 py-3 shadow-sm group hover:border-primary/20 transition-all cursor-pointer">
              <Calendar className="w-5 h-5 text-primary mr-3" />
              <span className="font-bold text-sm text-slate-700">Oct 01 - Oct 31, 2023</span>
            </div>
            <div className="flex gap-2">
              <button className="bg-white border border-slate-200 p-3 rounded-xl text-primary hover:bg-slate-50 transition-all shadow-sm">
                <Download className="w-5 h-5" />
              </button>
              <button className="bg-white border border-slate-200 px-5 py-3 rounded-xl font-bold text-sm text-primary hover:bg-indigo-50 transition-all shadow-sm flex items-center gap-2 uppercase tracking-widest">
                <FileDown className="w-4 h-4" /> Export PDF
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Revenue', value: '$124,592.00', change: '+12.5% vs last month', icon: DollarSign, trend: 'up', color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Cancellation Rate', value: '4.2%', change: '-0.8% improvement', icon: XSquare, trend: 'down', color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'New Patients', value: '184', change: '+5% from target', icon: UserPlus, trend: 'up', color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Avg. Wait Time', value: '14m 20s', change: 'Within optimal range', icon: Timer, trend: 'check', color: 'text-sky-600', bg: 'bg-sky-50' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white p-7 rounded-2xl shadow-premium border border-slate-100 flex flex-col justify-between group">
              <div>
                <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center mb-6 ring-4 ring-white shadow-sm", stat.bg, stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.15em] mb-1.5">{stat.label}</p>
                <h3 className="text-2xl font-bold tracking-tight text-on-surface">{stat.value}</h3>
              </div>
              <div className={cn(
                "mt-6 flex items-center font-bold text-[11px] uppercase tracking-wide",
                stat.trend === 'up' ? 'text-emerald-600' : stat.trend === 'down' ? 'text-rose-600' : 'text-emerald-600'
              )}>
                {stat.trend === 'up' && <TrendingUp className="w-4 h-4 mr-2" />}
                {stat.trend === 'down' && <TrendingDown className="w-4 h-4 mr-2" />}
                {stat.trend === 'check' && <CheckCircle2 className="w-4 h-4 mr-2" />}
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Major Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Growth Bar Chart */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-premium border border-slate-100">
            <div className="flex justify-between items-center mb-10">
              <h4 className="text-xl font-bold font-display text-on-surface">Revenue Growth</h4>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary"></span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Year</span>
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ 
                      borderRadius: '16px', 
                      border: 'none', 
                      boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                      fontSize: '12px',
                      fontWeight: '700'
                    }}
                  />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                    dy={15}
                  />
                  <Bar dataKey="revenue" radius={[6, 6, 0, 0]} barSize={45}>
                    {revenueData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Appointment Status Donut */}
          <div className="bg-white p-8 rounded-2xl shadow-premium border border-slate-100 flex flex-col">
            <h4 className="text-xl font-bold font-display text-on-surface mb-10">Appointment Status</h4>
            <div className="relative flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold tracking-tight text-on-surface">842</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Total</span>
              </div>
            </div>
            <div className="mt-10 space-y-4">
              {statusData.map((s) => (
                <div key={s.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }}></span>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{s.name}</span>
                  </div>
                  <span className="text-sm font-bold text-on-surface">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Doctors Efficiency List */}
          <div className="bg-white rounded-2xl shadow-premium border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h4 className="text-xl font-bold font-display text-on-surface">Top Doctors by Efficiency</h4>
              <button className="text-primary font-bold text-sm hover:underline decoration-2 underline-offset-4">View All</button>
            </div>
            <div className="p-0">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-8 py-4 font-bold text-[10px] text-slate-400 uppercase tracking-widest">Doctor</th>
                    <th className="px-8 py-4 font-bold text-[10px] text-slate-400 uppercase tracking-widest text-center">Patients</th>
                    <th className="px-8 py-4 font-bold text-[10px] text-slate-400 uppercase tracking-widest text-right">Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {doctors.map((doc) => (
                    <tr key={doc.name} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                      <td className="px-8 py-5 flex items-center gap-4">
                        <img src={doc.img} alt={doc.name} className="w-10 h-10 rounded-xl object-cover shadow-sm ring-2 ring-white group-hover:ring-primary/20 transition-all" />
                        <span className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{doc.name}</span>
                      </td>
                      <td className="px-8 py-5 text-center text-sm font-semibold text-slate-500 italic">{doc.patients}</td>
                      <td className="px-8 py-5 text-right font-bold text-primary italic tracking-tight">{doc.revenue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payment Distribution Pie/Info */}
          <div className="bg-white p-8 rounded-2xl shadow-premium border border-slate-100">
            <h4 className="text-xl font-bold font-display text-on-surface mb-10">Payment Distribution</h4>
            <div className="flex items-center gap-12 h-full py-4">
              <div className="w-48 h-48 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={paymentDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={0}
                      outerRadius={90}
                      paddingAngle={0}
                      dataKey="value"
                      stroke="white"
                      strokeWidth={4}
                    >
                      {paymentDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-6">
                {paymentDistribution.map((p) => (
                  <div key={p.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: p.color }}></span>
                        <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">{p.name}</span>
                      </div>
                      <span className="text-base font-bold text-on-surface">{p.value}%</span>
                    </div>
                    <div className="w-full bg-slate-50 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full" 
                        style={{ width: `${p.value}%`, backgroundColor: p.color }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  )
}
