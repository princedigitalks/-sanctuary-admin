'use client'

import React from 'react'
import { MoreVertical } from 'lucide-react'
import { cn } from '@/lib/utils'

const appointments = [
  {
    initials: 'AJ',
    patient: 'Alice Johnson',
    doctor: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    time: 'Oct 24, 10:30 AM',
    status: 'Checked-in',
    amount: '$150.00',
    initialsBg: 'bg-indigo-100',
    initialsColor: 'text-indigo-700',
    statusBg: 'bg-emerald-50',
    statusColor: 'text-emerald-700',
    dotColor: 'bg-emerald-600',
  },
  {
    initials: 'RT',
    patient: 'Robert Taylor',
    doctor: 'Dr. Sarah Smith',
    specialty: 'Neurology',
    time: 'Oct 24, 11:45 AM',
    status: 'Pending',
    amount: '$220.00',
    initialsBg: 'bg-blue-100',
    initialsColor: 'text-blue-700',
    statusBg: 'bg-amber-50',
    statusColor: 'text-amber-700',
    dotColor: 'bg-amber-600',
  },
  {
    initials: 'MW',
    patient: 'Maria Williams',
    doctor: 'Dr. Kevin Hart',
    specialty: 'General Physician',
    time: 'Oct 24, 02:15 PM',
    status: 'Completed',
    amount: '$85.00',
    initialsBg: 'bg-slate-100',
    initialsColor: 'text-slate-700',
    statusBg: 'bg-indigo-50',
    statusColor: 'text-indigo-700',
    dotColor: 'bg-indigo-600',
  },
  {
    initials: 'DB',
    patient: 'David Brown',
    doctor: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    time: 'Oct 24, 03:30 PM',
    status: 'Cancelled',
    amount: '$0.00',
    initialsBg: 'bg-rose-100',
    initialsColor: 'text-rose-700',
    statusBg: 'bg-rose-50',
    statusColor: 'text-rose-700',
    dotColor: 'bg-rose-600',
  },
]

export function RecentAppointments() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-premium overflow-hidden">
      <div className="p-8 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-xl font-bold font-display text-on-surface">Recent Appointments</h3>
        <button className="text-primary font-bold text-sm hover:underline underline-offset-4 decoration-2">View All</button>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left min-w-[800px]">
          <thead className="bg-slate-50/50">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Patient Name</th>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Doctor</th>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date/Time</th>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Amount</th>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {appointments.map((apt, idx) => (
              <tr key={idx} className="hover:bg-indigo-50/20 transition-colors cursor-pointer group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-sm ring-2 ring-white", apt.initialsBg, apt.initialsColor)}>
                      {apt.initials}
                    </div>
                    <p className="font-semibold text-on-surface text-sm">{apt.patient}</p>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <p className="text-sm font-semibold text-on-surface">{apt.doctor}</p>
                  <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">{apt.specialty}</p>
                </td>
                <td className="px-8 py-5 text-sm font-medium text-slate-500 italic">
                  {apt.time}
                </td>
                <td className="px-8 py-5">
                  <span className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide shadow-sm",
                    apt.statusBg, apt.statusColor
                  )}>
                    <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", apt.dotColor)}></span>
                    {apt.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-sm font-bold text-on-surface">
                  {apt.amount}
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 group-hover:text-primary transition-all">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-between items-center px-8">
        <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">
          Showing <span className="text-on-surface font-extrabold">4</span> of <span className="text-on-surface font-extrabold">25</span> results
        </p>
        <div className="flex gap-3">
          <button className="px-4 py-1.5 border border-slate-200 rounded-xl bg-white text-[11px] font-bold uppercase tracking-widest hover:bg-slate-50 transition-all text-slate-500 shadow-sm disabled:opacity-50" disabled>Prev</button>
          <button className="px-4 py-1.5 border border-slate-200 rounded-xl bg-white text-[11px] font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all text-slate-500 shadow-sm">Next</button>
        </div>
      </div>
    </div>
  )
}
