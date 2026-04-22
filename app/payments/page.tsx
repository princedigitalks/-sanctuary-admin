'use client'

import React from 'react'
import { Shell } from '@/components/layout/Shell'
import { 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  DollarSign, 
  Wallet, 
  Receipt, 
  Download, 
  Search, 
  Filter, 
  MoreVertical,
  AlertCircle,
  TrendingUp
} from 'lucide-react'
import { cn } from '@/lib/utils'

const transactions = [
  { 
    id: '#TR-2900', 
    patient: 'Eleanor Pena', 
    amount: '$1,240.00', 
    date: 'Oct 24, 2023', 
    status: 'Paid', 
    method: 'Insurance (Aetna)',
    patientImg: 'https://picsum.photos/seed/eleanor/100/100'
  },
  { 
    id: '#TR-2895', 
    patient: 'Guy Hawkins', 
    amount: '$450.00', 
    date: 'Oct 22, 2023', 
    status: 'Pending', 
    method: 'Credit Card',
    patientImg: 'https://picsum.photos/seed/guy/100/100'
  },
  { 
    id: '#TR-2882', 
    patient: 'Albert Flores', 
    amount: '$890.00', 
    date: 'Oct 20, 2023', 
    status: 'Invoiced', 
    method: 'Debit Card',
    patientImg: 'https://picsum.photos/seed/albert/100/100'
  },
  { 
    id: '#TR-2877', 
    patient: 'Bessie Cooper', 
    amount: '$2,100.00', 
    date: 'Oct 19, 2023', 
    status: 'Partial', 
    method: 'Insurance (Cigna)',
    patientImg: 'https://picsum.photos/seed/bessie/100/100'
  },
]

export default function PaymentsPage() {
  return (
    <Shell>
      <div className="flex flex-col gap-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-on-surface">Payments & Revenue</h2>
            <p className="text-slate-500 font-medium mt-1 text-sm italic">Track clinical earnings, pending invoices, and insurance claims.</p>
          </div>
          <div className="flex gap-3">
             <button className="bg-white border border-slate-200 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-slate-50 transition-all text-slate-600">
               <Download className="w-4 h-4" /> Export Report
             </button>
             <button className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 flex items-center gap-2 hover:opacity-90 transition-all">
               <Receipt className="w-4 h-4" /> New Invoice
             </button>
          </div>
        </div>

        {/* Financial KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Earnings', value: '$124,592', change: '+12%', icon: DollarSign, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Outstanding', value: '$12,402', change: '+5%', icon: Wallet, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Insurance Claims', value: '$45,200', change: '8 pending', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Monthly Target', value: '92%', change: '$135k goal', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
          ].map((kpi, idx) => (
             <div key={idx} className="bg-white p-7 rounded-2xl shadow-premium border border-slate-100 flex items-center gap-5 group">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-110", kpi.bg, kpi.color)}>
                  {typeof kpi.icon === 'function' ? <kpi.icon className="w-6 h-6" /> : <DollarSign className="w-6 h-6" />}
                </div>
                <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{kpi.label}</p>
                   <h3 className="text-2xl font-bold tracking-tight text-on-surface">{kpi.value}</h3>
                   <p className={cn("text-[10px] font-bold uppercase mt-1", kpi.color)}>{kpi.change}</p>
                </div>
             </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Recent Invoices Table */}
          <div className="col-span-12 lg:col-span-8 bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold font-display text-on-surface">Recent Transactions</h3>
              <div className="flex items-center gap-3">
                <button className="p-2 text-slate-400 hover:text-primary transition-colors"><Filter className="w-5 h-5" /></button>
                <div className="h-4 w-[1px] bg-slate-200"></div>
                <Search className="w-5 h-5 text-slate-400" />
              </div>
            </div>
            
            <div className="overflow-x-auto custom-scrollbar">
               <table className="w-full text-left">
                  <thead className="bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <tr>
                      <th className="px-8 py-5">Invoice ID</th>
                      <th className="px-8 py-5">Patient</th>
                      <th className="px-8 py-5">Amount</th>
                      <th className="px-8 py-5">Date</th>
                      <th className="px-8 py-5">Method</th>
                      <th className="px-8 py-5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {transactions.map((tr) => (
                      <tr key={tr.id} className="hover:bg-slate-50/50 transition-all cursor-pointer group">
                        <td className="px-8 py-5 font-mono text-[11px] font-extrabold text-primary italic">{tr.id}</td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-3">
                            <img src={tr.patientImg} alt={tr.patient} className="w-9 h-9 rounded-xl object-cover ring-2 ring-white shadow-sm" />
                            <span className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{tr.patient}</span>
                          </div>
                        </td>
                        <td className="px-8 py-5 font-bold text-sm text-on-surface">{tr.amount}</td>
                        <td className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wide italic">{tr.date}</td>
                        <td className="px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">{tr.method}</td>
                        <td className="px-8 py-5">
                          <div className="flex justify-center">
                            <span className={cn(
                              "px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-sm ring-1 ring-inset",
                              tr.status === 'Paid' ? "bg-emerald-50 text-emerald-600 ring-emerald-100" :
                              tr.status === 'Pending' ? "bg-amber-50 text-amber-600 ring-amber-100" :
                              tr.status === 'Invoiced' ? "bg-indigo-50 text-primary ring-indigo-100" : "bg-sky-50 text-sky-600 ring-sky-100"
                            )}>
                              {tr.status}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
               <p className="text-[10px] font-bold text-slate-400 underline decoration-2 underline-offset-4 cursor-pointer hover:text-primary">Download Statement (Oct 2023)</p>
               <button className="text-primary font-bold text-sm hover:underline decoration-2 underline-offset-4">View All Transactions</button>
            </div>
          </div>

          {/* Payment Methods & Account Sidebar */}
          <div className="col-span-12 lg:col-span-4 space-y-8 sticky top-24">
             <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-premium">
                <h4 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em] mb-6">Linked Accounts</h4>
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl royal-gradient text-white flex items-center gap-5 shadow-lg shadow-indigo-100 group cursor-pointer hover:scale-[1.02] transition-all">
                     <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/20 shadow-inner">
                        <CreditCard className="w-6 h-6" />
                     </div>
                     <div className="flex-1">
                        <p className="text-xs font-bold tracking-widest uppercase mb-1">Corporate Visa</p>
                        <p className="text-sm font-mono tracking-[0.2em]">**** 4821</p>
                     </div>
                     <MoreVertical className="w-5 h-5 opacity-40" />
                  </div>
                  
                  <div className="p-5 rounded-2xl bg-white border border-slate-100 flex items-center gap-5 group cursor-pointer hover:border-primary/20 transition-all">
                     <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-indigo-50 group-hover:text-primary transition-all">
                        <Wallet className="w-6 h-6 text-slate-400 group-hover:text-primary" />
                     </div>
                     <div className="flex-1">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Clinic Wallet</p>
                        <p className="text-sm font-bold text-on-surface">$4,852.10</p>
                     </div>
                  </div>
                </div>

                <div className="mt-10 pt-10 border-t border-slate-100">
                  <h4 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em] mb-6">Payment Alerts</h4>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                       <div className="w-1.5 h-1.5 rounded-full bg-error mt-1.5 animate-pulse"></div>
                       <div>
                          <p className="text-sm font-bold text-on-surface">3 Insurance claims rejected</p>
                          <p className="text-xs text-slate-500 mt-1">Requires manual update of patient policy details.</p>
                       </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5"></div>
                       <div>
                          <p className="text-sm font-bold text-on-surface">Payout scheduled</p>
                          <p className="text-xs text-slate-500 mt-1">Your next payout of <span className="font-bold text-on-surface">$12,400</span> is on Friday.</p>
                       </div>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-10 py-4 bg-indigo-50/50 border border-indigo-100 text-primary rounded-2xl font-bold text-sm hover:bg-indigo-50 transition-all shadow-sm">
                  Billing Configuration
                </button>
             </div>

             <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 border-dashed flex flex-col items-center justify-center text-center gap-4 group cursor-pointer hover:bg-white transition-all">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-indigo-50 transition-all">
                  <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-primary" />
                </div>
                <div>
                   <p className="text-sm font-bold text-on-surface">Invite Billing Admin</p>
                   <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-widest">Upgrade delegation controls</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </Shell>
  )
}

function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
