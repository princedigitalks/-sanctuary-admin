'use client'

import React from 'react'
import { Shell } from '@/components/layout/Shell'
import { 
  FileText, 
  Search, 
  Plus, 
  Clock, 
  CheckCircle2, 
  MoreVertical, 
  FileCheck, 
  Users, 
  ShieldCheck 
} from 'lucide-react'
import { cn } from '@/lib/utils'

const formCategories = [
  { name: 'All Forms', count: 24 },
  { name: 'Patient Intake', count: 8 },
  { name: 'Consent Forms', count: 6 },
  { name: 'Medical History', count: 5 },
  { name: 'Referral Letters', count: 5 },
]

const recentForms = [
  { 
    id: 'F-902', 
    name: 'Standard Patient Intake v2.1', 
    category: 'Patient Intake', 
    addedDate: 'Oct 20, 2023', 
    usageCount: 1422, 
    status: 'Standard',
    icon: FileText,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50'
  },
  { 
    id: 'F-884', 
    name: 'Surgical Consent Agreement', 
    category: 'Consent Forms', 
    addedDate: 'Oct 18, 2023', 
    usageCount: 450, 
    status: 'Required',
    icon: ShieldCheck,
    color: 'text-error',
    bg: 'bg-error-container/20'
  },
  { 
    id: 'F-721', 
    name: 'Annual Physical Assessment', 
    category: 'Medical History', 
    addedDate: 'Oct 15, 2023', 
    usageCount: 890, 
    status: 'Standard',
    icon: FileCheck,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50'
  },
  { 
    id: 'F-612', 
    name: 'External Specialist Referral', 
    category: 'Referral Letters', 
    addedDate: 'Oct 12, 2023', 
    usageCount: 124, 
    status: 'Optional',
    icon: Users,
    color: 'text-amber-600',
    bg: 'bg-amber-50'
  },
]

export default function FormsPage() {
  return (
    <Shell>
      <div className="flex flex-col gap-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-on-surface">Medical Forms Repository</h2>
            <p className="text-slate-500 font-medium mt-1 text-sm italic">Standardized documentation templates for clinical compliance.</p>
          </div>
          <div className="flex gap-3">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search templates..." 
                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none w-64 shadow-sm"
              />
            </div>
            <button className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 flex items-center gap-2 hover:opacity-90 transition-all">
              <Plus className="w-4 h-4" /> Create Template
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Categories Sidebar */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-premium p-6">
              <h3 className="text-[10px] font-bold text-outline uppercase tracking-widest mb-6 border-b border-slate-100 pb-4">Browse Categories</h3>
              <nav className="space-y-1">
                {formCategories.map((cat, idx) => (
                  <button 
                    key={cat.name}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
                      idx === 0 ? "bg-indigo-50 text-primary" : "text-slate-500 hover:bg-slate-50"
                    )}
                  >
                    <span className="text-sm font-bold uppercase tracking-wide">{cat.name}</span>
                    <span className={cn(
                      "text-[10px] font-extrabold px-2 py-0.5 rounded-lg",
                      idx === 0 ? "bg-white text-primary" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                    )}>{cat.count}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="royal-gradient p-6 rounded-2xl shadow-xl shadow-indigo-100 text-white relative overflow-hidden">
               <div className="relative z-10">
                 <h4 className="text-xs font-bold uppercase tracking-widest mb-3">E-Sign Status</h4>
                 <p className="text-[10px] opacity-70 leading-relaxed mb-4 italic">Electronic signature processing is active for all consent templates.</p>
                 <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                   <span className="text-[10px] font-bold uppercase">System Online</span>
                 </div>
               </div>
               <FileCheck className="absolute -right-2 -bottom-2 w-20 h-20 opacity-10" />
            </div>
          </div>

          {/* Forms List Container */}
          <div className="col-span-12 lg:col-span-9 bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-slate-100">
               <h3 className="text-xl font-bold font-display text-on-surface">Available Templates</h3>
            </div>
            
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-slate-400 text-xs font-bold uppercase tracking-[0.15em]">
                  <tr>
                    <th className="px-8 py-5">Template Name</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5">Usage Count</th>
                    <th className="px-8 py-5">Last Update</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentForms.map((form) => (
                    <tr key={form.id} className="hover:bg-slate-50/50 transition-all cursor-pointer group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shadow-sm", form.bg, form.color)}>
                            <form.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{form.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{form.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                          form.status === 'Required' ? "bg-rose-50 text-rose-600" :
                          form.status === 'Standard' ? "bg-indigo-50 text-indigo-600" : "bg-slate-100 text-slate-500"
                        )}>
                          {form.status}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                          {form.usageCount.toLocaleString()} uses
                        </div>
                      </td>
                      <td className="px-8 py-6 text-xs font-bold text-slate-400 italic">
                        {form.addedDate}
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                          <button className="px-4 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-primary uppercase shadow-sm hover:bg-primary hover:text-white hover:border-primary transition-all">Use Form</button>
                          <button className="p-2 text-slate-300 hover:text-primary transition-colors"><MoreVertical className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest px-8">
              <p>Total Forms Synchronized: <span className="text-on-surface">24</span></p>
              <div className="flex items-center gap-4">
                <button className="hover:text-primary transition-colors">Previous</button>
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center">1</span>
                  <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all cursor-pointer">2</span>
                </div>
                <button className="hover:text-primary transition-colors">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  )
}
