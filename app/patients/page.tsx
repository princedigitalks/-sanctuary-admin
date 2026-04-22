'use client'

import React, { useState } from 'react'
import { Shell } from '@/components/layout/Shell'
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit3, 
  TrendingUp, 
  Calendar as CalendarIcon, 
  CreditCard, 
  Activity,
  History,
  FlaskConical,
  Pill,
  Phone,
  MessageSquare,
  AlertCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'

const patients = [
  {
    id: '#HF-2041',
    name: 'Eleanor Pena',
    age: '28y',
    gender: 'Female',
    mobile: '(201) 555-0124',
    lastVisit: 'Oct 24, 2023',
    department: 'Cardiology',
    revenue: '$1,240',
    img: 'https://picsum.photos/seed/eleanor/100/100',
    bloodType: 'O Positive (O+)',
    medicalHistory: [
      { title: 'Type 2 Diabetes Diagnosis', desc: 'Patient started on Metformin 500mg daily.', priority: 'High', color: 'text-error bg-error-container/20' },
      { title: 'Annual Cardio Screening', desc: 'Normal sinus rhythm, BP 120/80.', priority: 'Normal', color: 'text-primary bg-primary-container/10' }
    ],
    recentActivity: [
      { type: 'Lab results uploaded', time: '2 hours ago', icon: FlaskConical },
      { type: 'Prescription renewed', time: '5 hours ago', icon: Pill },
      { type: 'Telehealth follow-up', time: 'Yesterday', icon: Phone }
    ]
  },
  {
    id: '#HF-1982',
    name: 'Guy Hawkins',
    age: '42y',
    gender: 'Male',
    mobile: '(406) 555-0120',
    lastVisit: 'Oct 22, 2023',
    department: 'Orthopedics',
    revenue: '$3,150',
    img: 'https://picsum.photos/seed/guy/100/100',
  },
  {
    id: '#HF-1877',
    name: 'Albert Flores',
    age: '35y',
    gender: 'Male',
    mobile: '(229) 555-0109',
    lastVisit: 'Oct 19, 2023',
    department: 'Dermatology',
    revenue: '$890',
    img: 'https://picsum.photos/seed/albert/100/100',
  },
  {
    id: '#HF-1723',
    name: 'Bessie Cooper',
    age: '52y',
    gender: 'Female',
    mobile: '(302) 555-0107',
    lastVisit: 'Oct 15, 2023',
    department: 'Neurology',
    revenue: '$4,210',
    img: 'https://picsum.photos/seed/bessie/100/100',
  }
]

export default function PatientsPage() {
  const [selectedId, setSelectedId] = useState(patients[0].id)
  const [activeTab, setActiveTab] = useState<'history' | 'activity' | 'billing'>('history')
  const selectedPatient = patients.find(p => p.id === selectedId) || patients[0]

  // Mock billing data
  const billingSummary = [
    { label: 'Total Billed', value: '$2,450.00', status: 'Invoiced' },
    { label: 'Out-of-Pocket', value: '$450.00', status: 'Paid' },
    { label: 'Insurance Claim', value: '$1,800.00', status: 'Pending' },
  ]

  return (
    <Shell>
      <div className="flex flex-col gap-8">
        {/* Top Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Patients', value: '12,482', change: '+12%', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Appointments Today', value: '48', change: 'Today', icon: CalendarIcon, color: 'text-purple-600', bg: 'bg-purple-50' },
            { label: 'Avg. Revenue', value: '$142.00', change: '+8.4%', icon: CreditCard, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Retention Rate', value: '94.2%', change: '98%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-premium border border-slate-100 flex flex-col gap-3 group hover:border-primary/20 transition-all">
              <div className="flex items-center justify-between">
                <div className={cn("p-2 rounded-xl", stat.bg, stat.color)}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className={cn("text-xs font-bold px-2 py-0.5 rounded-full uppercase", stat.bg, stat.color)}>{stat.change}</span>
              </div>
              <div>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold tracking-tight text-on-surface">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Patient Directory Table */}
          <div className="col-span-12 lg:col-span-8 bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold font-display tracking-tight">Patient Directory</h2>
                <p className="text-sm text-slate-500 italic mt-0.5">Manage and track patient histories</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2.5 text-outline hover:text-primary hover:bg-slate-50 rounded-xl transition-all"><Filter className="w-5 h-5" /></button>
                <button className="p-2.5 text-outline hover:text-primary hover:bg-slate-50 rounded-xl transition-all"><Download className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead className="bg-slate-50/50 text-slate-400 font-bold text-xs uppercase tracking-widest">
                  <tr>
                    <th className="px-8 py-4">ID</th>
                    <th className="px-8 py-4">Patient Name</th>
                    <th className="px-8 py-4">Mobile</th>
                    <th className="px-8 py-4">Last Visit</th>
                    <th className="px-8 py-4">Revenue</th>
                    <th className="px-8 py-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {patients.map((patient) => (
                    <tr 
                      key={patient.id} 
                      onClick={() => setSelectedId(patient.id)}
                      className={cn(
                        "transition-all cursor-pointer group",
                        selectedId === patient.id ? "bg-indigo-50/30" : "hover:bg-slate-50"
                      )}
                    >
                      <td className="px-8 py-5 font-mono text-[11px] text-primary font-extrabold italic">{patient.id}</td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <img src={patient.img} alt={patient.name} className="w-10 h-10 rounded-xl object-cover ring-2 ring-white shadow-sm" />
                          <div>
                            <p className="text-sm font-bold group-hover:text-primary transition-colors">{patient.name}</p>
                            <p className="text-[10px] text-slate-400 font-semibold">{patient.gender}, {patient.age}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-sm font-medium text-slate-600">{patient.mobile}</td>
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-on-surface">{patient.lastVisit}</p>
                        <p className="text-[10px] text-primary font-bold uppercase italic mt-0.5">{patient.department}</p>
                      </td>
                      <td className="px-8 py-5 text-sm font-extrabold text-on-surface">{patient.revenue}</td>
                      <td className="px-8 py-5">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-2 text-outline hover:text-primary transition-all"><Eye className="w-4 h-4" /></button>
                          <button className="p-2 text-outline hover:text-primary transition-all"><Edit3 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50/30 px-8">
              <p>Showing {patients.length} of 12,482 patients</p>
              <div className="flex gap-2">
                <button className="px-4 py-1.5 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-all shadow-sm">Prev</button>
                <button className="w-9 h-9 bg-primary text-white rounded-xl shadow-lg shadow-primary/30">1</button>
                <button className="w-9 h-9 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-all font-bold">2</button>
                <button className="w-9 h-9 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-all font-bold">3</button>
                <button className="px-4 py-1.5 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-all shadow-sm">Next</button>
              </div>
            </div>
          </div>

          {/* Quick-View Sidebar */}
          <div className="col-span-12 lg:col-span-4 space-y-8 sticky top-24">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden transition-all duration-300">
              {/* Profile Header */}
              <div className="p-8 pb-0">
                <div className="flex items-center gap-5 mb-8">
                  <img 
                    src={selectedPatient.img} 
                    alt={selectedPatient.name} 
                    className="w-16 h-16 rounded-2xl object-cover ring-4 ring-indigo-50 shadow-md transition-all" 
                  />
                  <div>
                    <h3 className="text-xl font-bold font-display text-on-surface">{selectedPatient.name}</h3>
                    <p className="text-xs text-primary font-extrabold uppercase italic tracking-widest">ID: {selectedPatient.id}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1.5">Blood Type</p>
                    <p className="text-xs font-bold text-on-surface">{selectedPatient.bloodType || 'N/A'}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1.5">Last Visit</p>
                    <p className="text-xs font-bold text-on-surface">{selectedPatient.lastVisit}</p>
                  </div>
                </div>
              </div>

              {/* Tabs Navigation */}
              <div className="flex border-b border-slate-100 px-8">
                {(['history', 'activity', 'billing'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "flex-1 py-3 text-[10px] font-bold uppercase tracking-widest transition-all border-b-2",
                      activeTab === tab 
                        ? "text-primary border-primary" 
                        : "text-slate-400 border-transparent hover:text-slate-600"
                    )}
                  >
                    {tab.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-8 min-h-[350px]">
                {activeTab === 'history' && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h4 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em] mb-4">Clinical Timeline</h4>
                    {selectedPatient.medicalHistory ? (
                      <div className="space-y-6">
                        {selectedPatient.medicalHistory.map((item, idx) => (
                          <div key={idx} className="flex gap-4 group">
                            <div className="relative flex flex-col items-center pt-1">
                              <div className={cn(
                                "w-2.5 h-2.5 rounded-full ring-4 ring-white shadow-sm z-10",
                                item.priority === 'High' ? 'bg-error' : 'bg-primary'
                              )}></div>
                              {idx < selectedPatient.medicalHistory!.length - 1 && (
                                <div className="w-[2px] h-full bg-slate-100 absolute top-4"></div>
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{item.title}</p>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                              <span className={cn("inline-block mt-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider", item.color)}>
                                {item.priority} Priority
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl text-slate-400 italic text-sm">
                        <AlertCircle className="w-5 h-5" />
                        No detailed history found
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'activity' && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h4 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em] mb-4">Patient Events</h4>
                    {selectedPatient.recentActivity ? (
                      <div className="space-y-6">
                        {selectedPatient.recentActivity.map((activity, idx) => (
                          <div key={idx} className="flex items-center gap-4 group hover:bg-slate-50 p-2 -mx-2 rounded-xl transition-all">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-primary flex items-center justify-center shadow-sm">
                              <activity.icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1 overflow-hidden">
                              <p className="text-sm font-bold text-on-surface truncate tracking-tight">{activity.type}</p>
                              <p className="text-[10px] font-medium text-slate-400 mt-0.5 tracking-wider italic uppercase">{activity.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                       <p className="text-xs text-slate-400 italic">No recent activity recorded</p>
                    )}
                  </div>
                )}

                {activeTab === 'billing' && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h4 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em] mb-4">Financial Overview</h4>
                    <div className="space-y-4">
                      {billingSummary.map((bill, idx) => (
                        <div key={idx} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 flex justify-between items-center group hover:border-primary/20 transition-all">
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{bill.label}</p>
                            <p className="text-base font-bold text-on-surface">{bill.value}</p>
                          </div>
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider",
                            bill.status === 'Paid' ? "bg-emerald-50 text-emerald-600" : 
                            bill.status === 'Pending' ? "bg-amber-50 text-amber-600" : "bg-indigo-50 text-primary"
                          )}>
                            {bill.status}
                          </span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-4 flex items-center justify-center gap-2 text-primary font-bold text-xs uppercase tracking-widest hover:underline">
                      View Detailed Ledger
                    </button>
                  </div>
                )}
              </div>

              {/* Action Footer */}
              <div className="p-8 pt-0">
                <button className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-primary/20 active:scale-[0.98]">
                  View Full Medical Record
                </button>
              </div>
            </div>

            {/* Quick Chat FAB in Sidebar Context */}
            <div className="royal-gradient p-6 rounded-2xl shadow-xl shadow-indigo-100 text-white flex items-center justify-between group cursor-pointer hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                   <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                   <p className="text-sm font-bold">Start Consultation</p>
                   <p className="text-[10px] opacity-70 font-medium">Quick message to {selectedPatient.name.split(' ')[0]}</p>
                </div>
              </div>
              <Activity className="w-5 h-5 opacity-40 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </Shell>
  )
}
