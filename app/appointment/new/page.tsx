'use client';

import React from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { Header } from '@/components/layout/header';
import { 
  UserPlus, 
  Calendar, 
  Clock, 
  FileText, 
  Settings2, 
  CreditCard, 
  X,
  PlusCircle,
  CalendarDays,
  Trash2
} from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const breadcrumbs = [
  { label: 'Appointments', href: '/appointments' },
  { label: 'New Entry', active: true },
];

export default function NewAppointment() {
  return (
    <MainLayout>
      <Header title="Create New Appointment" breadcrumbs={breadcrumbs} />
      
      <div className="max-w-6xl mx-auto p-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Form Sections */}
          <div className="lg:col-span-2 space-y-6">
            {/* Patient Details */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-8 ambient-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <UserPlus className="w-5 h-5" />
                </div>
                <h3 className="font-headline font-bold text-lg text-on-surface tracking-tight">Patient Details</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                {[
                  { label: 'First Name', placeholder: 'e.g. Eleanor' },
                  { label: 'Last Name', placeholder: 'e.g. Vance' },
                  { label: 'PRN No.', placeholder: 'PRN-882910', optional: true },
                  { label: 'Date of Birth', type: 'date' },
                  { label: 'Mobile Number', placeholder: '(555) 000-0000', prefix: '+1' },
                  { label: 'Email Address', placeholder: 'e.vance@example.com', type: 'email' },
                ].map((field) => (
                  <div key={field.label} className="group space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] px-1 transition-colors group-focus-within:text-primary">
                      {field.label} {field.optional && <span className="text-[9px] lowercase font-medium italic opacity-60">(Optional)</span>}
                    </label>
                    <div className="relative">
                      {field.prefix && (
                        <span className="absolute left-0 top-0 bottom-0 flex items-center px-4 text-slate-400 text-xs font-bold border-r border-slate-100 group-focus-within:border-primary/20 transition-colors">
                          {field.prefix}
                        </span>
                      )}
                      <input 
                        type={field.type || 'text'}
                        className={cn(
                          "w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-4 text-sm font-bold text-on-surface transition-all outline-none group-hover:bg-slate-100/50 focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5",
                          field.prefix && "pl-14"
                        )}
                        placeholder={field.placeholder}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Appointment Logistics */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 ambient-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="font-headline font-bold text-lg text-on-surface tracking-tight">Appointment Logistics</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mb-5">
                <div className="group space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] px-1 transition-colors group-focus-within:text-primary">Receptionist In-Charge</label>
                  <select className="w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-4 text-sm font-bold text-on-surface transition-all outline-none group-hover:bg-slate-100/50 focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5 appearance-none cursor-pointer">
                    <option>Sarah Miller (Chief)</option>
                    <option>David Thompson</option>
                    <option>Maria Garcia</option>
                  </select>
                </div>
                <div className="group space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] px-1 transition-colors group-focus-within:text-primary">Appointment Timing</label>
                  <div className="grid grid-cols-2 gap-3">
                    <input className="w-full bg-slate-50 border border-transparent rounded-2xl px-4 py-4 text-xs font-bold text-on-surface outline-none focus:bg-white focus:border-primary/20 transition-all" type="date" />
                    <input className="w-full bg-slate-50 border border-transparent rounded-2xl px-4 py-4 text-xs font-bold text-on-surface outline-none focus:bg-white focus:border-primary/20 transition-all" type="time" />
                  </div>
                </div>
              </div>

              <div className="group space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] px-1 transition-colors group-focus-within:text-primary">Description / Visit Reason</label>
                <textarea 
                  className="w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-4 text-sm font-bold text-on-surface transition-all outline-none group-hover:bg-slate-100/50 focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5 resize-none"
                  placeholder="Describe the primary reason for consultation..."
                  rows={4}
                />
              </div>
            </motion.section>
          </div>

          {/* Right Column: Configuration & Billing */}
          <div className="space-y-6">
            {/* Configuration */}
            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-8 ambient-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <Settings2 className="w-5 h-5" />
                </div>
                <h3 className="font-headline font-bold text-lg text-on-surface tracking-tight">Configuration</h3>
              </div>

              <div className="space-y-5">
                <div className="group space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] px-1 transition-colors group-focus-within:text-primary">Custom Forms</label>
                  <div className="flex flex-wrap gap-2 mb-2 px-1">
                    <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-xl bg-secondary-container text-on-secondary-container text-[10px] font-black uppercase tracking-wider shadow-sm">
                      Medical History
                      <X className="w-3.5 h-3.5 cursor-pointer hover:text-error transition-colors" />
                    </span>
                  </div>
                  <select 
                    defaultValue=""
                    className="w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-4 text-sm font-bold text-on-surface transition-all outline-none group-hover:bg-slate-100/50 focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5 appearance-none cursor-pointer"
                  >
                    <option disabled value="">Add form protocol...</option>
                    <option>Alcohol Use Questionnaire</option>
                    <option>Mental Health Screening</option>
                    <option>Lifestyle Assessment</option>
                  </select>
                </div>

                <div className="group space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] px-1 transition-colors group-focus-within:text-primary">Consent Forms</label>
                  <select className="w-full bg-slate-50 border border-transparent rounded-2xl px-5 py-4 text-sm font-bold text-on-surface transition-all outline-none group-hover:bg-slate-100/50 focus:bg-white focus:border-primary/20 focus:ring-4 focus:ring-primary/5 appearance-none cursor-pointer">
                    <option>General Consent for Treatment</option>
                    <option>Telehealth Consent</option>
                    <option>Release of Information</option>
                  </select>
                </div>
              </div>
            </motion.section>

            {/* Billing Details */}
            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 ambient-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h3 className="font-headline font-bold text-lg text-on-surface tracking-tight">Billing Details</h3>
              </div>

              <div className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-1">Fees / Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                    <input 
                      type="number"
                      step="0.01"
                      className="w-full bg-slate-50 border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg pl-8 pr-4 py-3 text-sm font-bold outline-none"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                  <div className="flex justify-between items-center text-xs font-medium text-slate-500">
                    <span>Status Preview:</span>
                    <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold">Scheduled (0)</span>
                  </div>
                  <button className="w-full signature-gradient text-white py-3.5 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 mt-2">
                    <PlusCircle className="w-5 h-5" />
                    Create Appointment
                  </button>
                  <button className="w-full py-2.5 text-slate-400 hover:text-error hover:bg-error-container/20 rounded-lg text-xs font-semibold transition-all">
                    Discard Entry
                  </button>
                </div>
              </div>
            </motion.section>
          </div>
        </div>

        {/* Footer section: Availability */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-50/50 border border-slate-100 rounded-3xl overflow-hidden shadow-sm relative group p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <h4 className="font-headline font-bold text-primary mb-2">Clinic Availability</h4>
              <p className="text-xs text-slate-500 leading-relaxed">View real-time doctor schedules and room availability before finalizing the booking.</p>
              <div className="mt-4 flex -space-x-2">
                {[1, 2].map((i) => (
                  <div key={i} className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                    <Image 
                      src={`https://picsum.photos/seed/doc${i}/100/100`} 
                      alt="Doctor" 
                      fill 
                      className="object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">+4</div>
              </div>
            </div>
            <div className="md:col-span-3">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { room: '101', status: 'Occupied', doctor: 'Dr. Aris V.', type: 'error' },
                  { room: '102', status: 'Available', doctor: 'General Med', type: 'primary' },
                  { room: '103', status: 'Available', doctor: 'Pediatrics', type: 'primary' },
                  { room: 'Consult Lab', status: 'Reserved', doctor: 'Urgent Care', type: 'error' },
                ].map((room) => (
                    <div key={room.room} className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col items-center text-center soft-shadow hover:ambient-shadow transition-all group/room">
                      <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1 group-hover/room:text-primary transition-colors">Unit {room.room}</span>
                      <span className={cn(
                        "text-xs font-black uppercase tracking-tight",
                        room.type === 'error' ? "text-error" : "text-primary"
                      )}>{room.status}</span>
                      <span className="text-[10px] font-bold text-slate-400 mt-1 opacity-60 italic">{room.doctor}</span>
                    </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </MainLayout>
  );
}
