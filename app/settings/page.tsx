'use client'

import React, { useState } from 'react'
import { Shell } from '@/components/layout/Shell'
import { 
  Settings as SettingsIcon, 
  User, 
  Lock, 
  Bell, 
  Shield, 
  Globe, 
  Save, 
  Camera, 
  CreditCard,
  Building
} from 'lucide-react'
import { cn } from '@/lib/utils'

const settingsTabs = [
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'clinic', label: 'Clinic Information', icon: Building },
  { id: 'security', label: 'Security & Auth', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <Shell>
      <div className="flex flex-col gap-8">
        {/* Header Section */}
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-on-surface">System Settings</h2>
            <p className="text-slate-500 font-medium mt-1 text-sm italic">Manage your medical suite configuration and security protocols.</p>
          </div>
          <button className="bg-primary text-white px-8 py-3 rounded-2xl text-sm font-bold shadow-lg shadow-primary/20 flex items-center gap-2 hover:opacity-90 transition-all active:scale-[0.98]">
             <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>

        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Navigation Sidebar */}
          <div className="col-span-12 lg:col-span-3 bg-white rounded-3xl border border-slate-100 shadow-premium overflow-hidden">
             <div className="p-4 space-y-1">
                {settingsTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all group",
                      activeTab === tab.id ? "bg-indigo-50 text-primary shadow-sm" : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                    )}
                  >
                    <tab.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", activeTab === tab.id ? "text-primary" : "text-slate-300")} />
                    <span className="text-sm font-bold uppercase tracking-widest">{tab.label}</span>
                  </button>
                ))}
             </div>
          </div>

          {/* Content Area */}
          <div className="col-span-12 lg:col-span-9 bg-white rounded-3xl border border-slate-100 shadow-premium min-h-[600px] overflow-hidden">
             {activeTab === 'profile' && (
                <div className="p-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
                   <div className="flex flex-col md:flex-row items-center gap-10 mb-12 pb-12 border-b border-slate-100">
                      <div className="relative group">
                         <img 
                           src="https://picsum.photos/seed/doctor-smith/200/200" 
                           alt="Profile" 
                           className="w-32 h-32 rounded-[40px] object-cover ring-8 ring-indigo-50 shadow-xl"
                         />
                         <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                            <Camera className="w-5 h-5" />
                         </button>
                      </div>
                      <div className="text-center md:text-left">
                         <h3 className="text-2xl font-bold font-display text-on-surface">Dr. Jonathan Smith</h3>
                         <p className="text-sm font-bold text-primary uppercase tracking-[0.2em] mt-1">Medical Director</p>
                         <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
                            <button className="px-5 py-2 bg-slate-50 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition-all border border-slate-200">Change Portrait</button>
                            <button className="px-5 py-2 text-rose-600 hover:bg-rose-50 rounded-xl text-xs font-bold transition-all">Remove</button>
                         </div>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                         <input type="text" defaultValue="Jonathan Smith" className="w-full bg-[#f8faff] border-none rounded-2xl px-5 py-4 font-bold text-on-surface focus:ring-2 focus:ring-primary/20 outline-none" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                         <input type="email" defaultValue="j.smith@healthflow.cms" className="w-full bg-[#f8faff] border-none rounded-2xl px-5 py-4 font-bold text-on-surface focus:ring-2 focus:ring-primary/20 outline-none" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Registration ID</label>
                         <input type="text" defaultValue="MC-49201-B" className="w-full bg-[#f8faff] border-none rounded-2xl px-5 py-4 font-bold text-on-surface focus:ring-2 focus:ring-primary/20 outline-none" disabled />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Mobile Phone</label>
                         <input type="text" defaultValue="+1 (555) 012-3490" className="w-full bg-[#f8faff] border-none rounded-2xl px-5 py-4 font-bold text-on-surface focus:ring-2 focus:ring-primary/20 outline-none" />
                      </div>
                   </div>

                   <div className="mt-12 pt-12 border-t border-slate-100">
                      <h4 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em] mb-6">Language & Region</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                         {[
                           { label: 'System Language', value: 'English (US)', icon: Globe },
                           { label: 'Timezone', value: '(GMT-05:00) Eastern Time', icon: Clock },
                           { label: 'Currency', value: 'USD ($)', icon: DollarSign },
                         ].map((item, idx) => (
                           <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4 cursor-pointer hover:bg-indigo-50/50 transition-all">
                              <item.icon className="w-5 h-5 text-slate-400" />
                              <div>
                                 <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{item.label}</p>
                                 <p className="text-xs font-bold text-on-surface">{item.value}</p>
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             )}

             {activeTab === 'security' && (
                <div className="p-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
                   <h3 className="text-xl font-bold font-display text-on-surface mb-8">Security Configuration</h3>
                   <div className="space-y-6">
                      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                         <div className="flex items-center gap-5">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                               <Lock className="w-6 h-6" />
                            </div>
                            <div>
                               <p className="text-sm font-bold text-on-surface">Multi-Factor Authentication (MFA)</p>
                               <p className="text-xs text-slate-500 mt-1 italic leading-relaxed">Secure your login with an additional verification layer.</p>
                            </div>
                         </div>
                         <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer shadow-inner">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all"></div>
                         </div>
                      </div>

                      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                         <div className="flex items-center gap-5">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                               <Globe className="w-6 h-6" />
                            </div>
                            <div>
                               <p className="text-sm font-bold text-on-surface">Auto-Logout on Idle</p>
                               <p className="text-xs text-slate-500 mt-1 italic leading-relaxed">System will automatically end session after 15 minutes of inactivity.</p>
                            </div>
                         </div>
                         <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all"></div>
                         </div>
                      </div>

                      <div className="mt-12">
                         <button className="px-6 py-3 bg-red-50 text-rose-600 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-rose-100 transition-all border border-rose-100">
                            Change System Password
                         </button>
                      </div>
                   </div>

                   <div className="mt-12 pt-12 border-t border-slate-100">
                      <div className="flex items-center gap-3 text-emerald-600">
                         <Shield className="w-5 h-5 fill-emerald-100" />
                         <span className="text-xs font-bold uppercase tracking-widest">End-to-End Encryption Enabled</span>
                      </div>
                   </div>
                </div>
             )}

             {activeTab !== 'profile' && activeTab !== 'security' && (
                <div className="p-10 flex flex-col items-center justify-center h-full text-slate-400 gap-4 opacity-50">
                   <SettingsIcon className="w-16 h-16 animate-spin-slow" />
                   <div className="text-center">
                     <h3 className="text-xl font-bold font-display uppercase tracking-widest">{activeTab.replace(/^./, str => str.toUpperCase())} Settings</h3>
                     <p className="text-sm italic mt-1">This module is currently processing updates for full deployment.</p>
                   </div>
                </div>
             )}
          </div>
        </div>
      </div>
    </Shell>
  )
}

function DollarSign(props: any) {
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
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}

function Clock(props: any) {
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
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}
