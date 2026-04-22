'use client'

import React from 'react'
import { Shell } from '@/components/layout/Shell'
import { 
  Users, 
  Search, 
  Plus, 
  Mail, 
  Phone, 
  Briefcase, 
  Clock, 
  MoreVertical, 
  Star, 
  Calendar,
  ChevronRight,
  ShieldCheck,
  BadgeCheck
} from 'lucide-react'
import { cn } from '@/lib/utils'

const staffMembers = [
  {
    id: 'STF-001',
    name: 'Dr. Jonathan Smith',
    role: 'Medical Director',
    specialty: 'Cardiology',
    status: 'On Duty',
    email: 'j.smith@healthflow.cms',
    phone: '(555) 012-3456',
    rating: 4.9,
    experience: '12y Exp',
    img: 'https://picsum.photos/seed/doc1/200/200',
    schedule: '08:00 AM - 04:00 PM'
  },
  {
    id: 'STF-002',
    name: 'Dr. Sarah Chen',
    role: 'Senior Surgeon',
    specialty: 'General Surgery',
    status: 'In Surgery',
    email: 's.chen@healthflow.cms',
    phone: '(555) 012-7890',
    rating: 5.0,
    experience: '8y Exp',
    img: 'https://picsum.photos/seed/doc2/200/200',
    schedule: '10:00 AM - 06:00 PM'
  },
  {
    id: 'STF-003',
    name: 'Dr. Michael Wilson',
    role: 'Specialist',
    specialty: 'Neurology',
    status: 'Off Duty',
    email: 'm.wilson@healthflow.cms',
    phone: '(555) 012-1122',
    rating: 4.7,
    experience: '15y Exp',
    img: 'https://picsum.photos/seed/doc3/200/200',
    schedule: 'Leaves at 02:00 PM'
  },
  {
    id: 'STF-004',
    name: 'RN. Elena Rodriguez',
    role: 'Head Nurse',
    specialty: 'Patient Care',
    status: 'On Duty',
    email: 'e.rod@healthflow.cms',
    phone: '(555) 012-3344',
    rating: 4.8,
    experience: '6y Exp',
    img: 'https://picsum.photos/seed/doc4/200/200',
    schedule: '07:00 AM - 03:00 PM'
  }
]

export default function StaffPage() {
  return (
    <Shell>
      <div className="flex flex-col gap-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-on-surface">Medical Staff Directory</h2>
            <p className="text-slate-500 font-medium mt-1 text-sm italic">Manage personnel permissions, schedules, and clinical assignments.</p>
          </div>
          <div className="flex gap-3">
             <button className="bg-white border border-slate-200 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm flex items-center gap-2 hover:bg-slate-50 transition-all text-slate-600">
               <Calendar className="w-4 h-4" /> Duty Roster
             </button>
             <button className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 flex items-center gap-2 hover:opacity-90 transition-all">
               <Plus className="w-4 h-4" /> Add Personnel
             </button>
          </div>
        </div>

        {/* Filters Top Bar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-premium flex flex-wrap items-center gap-6">
           <div className="flex-1 min-w-[300px] relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search staff by name, role or ID..." 
                className="w-full pl-11 pr-4 py-3 bg-[#f8faff] border-none rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-primary/20"
              />
           </div>
           <div className="flex items-center gap-4">
              <select className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-widest outline-none cursor-pointer hover:border-primary/20 transition-all">
                 <option>All Specialities</option>
                 <option>Cardiology</option>
                 <option>Neurology</option>
                 <option>Surgery</option>
              </select>
              <select className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-widest outline-none cursor-pointer hover:border-primary/20 transition-all">
                 <option>Active Status</option>
                 <option>On Duty</option>
                 <option>Off Duty</option>
              </select>
           </div>
        </div>

        {/* Staff Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
           {staffMembers.map((staff) => (
              <div key={staff.id} className="bg-white rounded-3xl border border-slate-100 shadow-premium overflow-hidden group hover:border-primary/20 transition-all">
                 <div className="p-1 relative">
                    <img 
                      src={staff.img} 
                      alt={staff.name} 
                      className="w-full h-48 object-cover rounded-[22px] shadow-sm transform group-hover:scale-[1.02] transition-transform duration-500" 
                    />
                    <div className="absolute top-4 right-4 animate-in fade-in zoom-in duration-500">
                       <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-xl backdrop-blur-md ring-1 ring-white/30",
                          staff.status === 'On Duty' ? "bg-emerald-500/90 text-white" :
                          staff.status === 'In Surgery' ? "bg-rose-500/90 text-white" : "bg-slate-500/90 text-white"
                       )}>
                          {staff.status}
                       </span>
                    </div>
                 </div>
                 
                 <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h3 className="text-lg font-bold font-display text-on-surface leading-tight group-hover:text-primary transition-colors">{staff.name}</h3>
                          <p className="text-[10px] text-primary font-bold uppercase tracking-[0.2em] mt-1">{staff.specialty}</p>
                       </div>
                       <div className="bg-indigo-50 text-primary p-2 rounded-xl flex items-center gap-1">
                          <Star className="w-3 h-3 fill-primary" />
                          <span className="text-[10px] font-bold">{staff.rating}</span>
                       </div>
                    </div>

                    <div className="space-y-3 mb-6">
                       <div className="flex items-center gap-3 text-slate-500">
                          <Briefcase className="w-4 h-4 opacity-40" />
                          <span className="text-xs font-bold uppercase tracking-widest">{staff.role} • {staff.experience}</span>
                       </div>
                       <div className="flex items-center gap-3 text-slate-500">
                          <Clock className="w-4 h-4 opacity-40" />
                          <span className="text-xs font-semibold italic">{staff.schedule}</span>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-6">
                       <button className="flex items-center justify-center p-2.5 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all text-slate-400 hover:text-primary">
                          <Mail className="w-4 h-4" />
                       </button>
                       <button className="flex items-center justify-center p-2.5 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all text-slate-400 hover:text-primary">
                          <Phone className="w-4 h-4" />
                       </button>
                    </div>

                    <button className="w-full py-3.5 border border-slate-100 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-primary hover:text-white hover:border-primary transition-all active:scale-[0.98] shadow-sm flex items-center justify-center gap-2">
                       Full Profile <ChevronRight className="w-3 h-3" />
                    </button>
                 </div>
              </div>
           ))}
        </div>

        {/* Global Summary */}
        <div className="royal-gradient p-8 rounded-3xl shadow-xl shadow-indigo-100 text-white flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
                 <BadgeCheck className="w-8 h-8" />
              </div>
              <div>
                 <h4 className="text-xl font-bold font-display tracking-tight">Clinical Compliance Active</h4>
                 <p className="text-xs opacity-70 mt-1 max-w-md leading-relaxed">All 42 staff members have updated medical credentials and security training modules for the 2023 cycle.</p>
              </div>
           </div>
           <button className="px-8 py-4 bg-white text-primary rounded-2xl font-bold text-sm uppercase tracking-widest hover:opacity-90 shadow-xl transition-all shadow-white/10 active:scale-95">
              Review Credentials
           </button>
        </div>
      </div>
    </Shell>
  )
}
