import { Shell } from '@/components/layout/Shell'
import { MoreVertical, List, Calendar as CalendarIcon, Upload, Search, Filter } from 'lucide-react'
import { cn } from '@/lib/utils'

const appointments = [
  {
    id: '#APT-2904',
    initials: 'EW',
    patient: 'Elena Wagner',
    doctor: 'Dr. Sarah Chen',
    doctorImg: 'https://picsum.photos/seed/doc1/100/100',
    scheduleDate: 'Oct 24, 2023',
    scheduleTime: '09:30 AM',
    type: 'Check-up',
    status: 'Completed',
    amount: '$120.00',
    initialsBg: 'bg-indigo-100',
    initialsColor: 'text-indigo-700',
    statusClass: 'bg-green-100 text-green-700',
    dotClass: 'bg-green-500'
  },
  {
    id: '#APT-2905',
    initials: 'MK',
    patient: 'Marcus Kane',
    doctor: 'Dr. Jonathan Smith',
    doctorImg: 'https://picsum.photos/seed/doc2/100/100',
    scheduleDate: 'Oct 24, 2023',
    scheduleTime: '11:15 AM',
    type: 'Consultation',
    status: 'Checked-in',
    amount: '$180.00',
    initialsBg: 'bg-blue-100',
    initialsColor: 'text-blue-700',
    statusClass: 'bg-indigo-100 text-indigo-700',
    dotClass: 'bg-indigo-500'
  },
  {
    id: '#APT-2906',
    initials: 'AL',
    patient: 'Alice Lowery',
    doctor: 'Dr. Maria Garcia',
    doctorImg: 'https://picsum.photos/seed/doc3/100/100',
    scheduleDate: 'Oct 24, 2023',
    scheduleTime: '02:00 PM',
    type: 'Dermatology',
    status: 'Pending',
    amount: '$210.00',
    initialsBg: 'bg-amber-100',
    initialsColor: 'text-amber-700',
    statusClass: 'bg-amber-100 text-amber-700',
    dotClass: 'bg-amber-500'
  },
  {
    id: '#APT-2907',
    initials: 'RJ',
    patient: 'Robert Jenkins',
    doctor: 'Dr. Sarah Chen',
    doctorImg: 'https://picsum.photos/seed/doc1/100/100',
    scheduleDate: 'Oct 24, 2023',
    scheduleTime: '03:30 PM',
    type: 'Check-up',
    status: 'Cancelled',
    amount: '$0.00',
    initialsBg: 'bg-slate-200',
    initialsColor: 'text-slate-600',
    statusClass: 'bg-red-100 text-red-700',
    dotClass: 'bg-red-500'
  }
]

export default function AppointmentsPage() {
  return (
    <Shell>
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-on-surface">Appointments</h2>
            <p className="text-slate-500 font-medium mt-1 text-sm italic">Manage and track all clinical schedules in real-time.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white p-1 rounded-xl border border-slate-200 flex shadow-sm">
              <button className="px-5 py-2 bg-indigo-50 text-primary rounded-lg font-bold text-sm shadow-sm">List</button>
              <button className="px-5 py-2 text-outline font-bold text-sm hover:text-primary transition-colors">Calendar</button>
            </div>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="bg-white rounded-2xl shadow-premium border border-slate-100 p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-outline uppercase tracking-widest pl-1">Date Range</label>
            <select className="w-full bg-[#f5f2ff] border-none rounded-xl text-sm font-semibold focus:ring-2 focus:ring-primary/20 py-3 appearance-none cursor-pointer">
              <option>Today, Oct 24</option>
              <option>Tomorrow</option>
              <option>Next 7 Days</option>
              <option>Custom Range</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-outline uppercase tracking-widest pl-1">Doctor</label>
            <select className="w-full bg-[#f5f2ff] border-none rounded-xl text-sm font-semibold focus:ring-2 focus:ring-primary/20 py-3 appearance-none cursor-pointer">
              <option>All Doctors</option>
              <option>Dr. Smith</option>
              <option>Dr. Chen</option>
              <option>Dr. Garcia</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-outline uppercase tracking-widest pl-1">Status</label>
            <select className="w-full bg-[#f5f2ff] border-none rounded-xl text-sm font-semibold focus:ring-2 focus:ring-primary/20 py-3 appearance-none cursor-pointer">
              <option>All Status</option>
              <option>Completed</option>
              <option>Checked-in</option>
              <option>Pending</option>
              <option>Cancelled</option>
            </select>
          </div>
          <div className="flex items-center justify-end h-full">
            <button className="text-primary font-bold text-sm hover:underline underline-offset-4 decoration-2">Clear Filters</button>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-2xl shadow-premium border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead className="bg-slate-50/50">
                <tr>
                  <th className="p-5 px-8 font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">ID</th>
                  <th className="p-5 px-8 font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">Patient Name</th>
                  <th className="p-5 px-8 font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">Doctor</th>
                  <th className="p-5 px-8 font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">Schedule</th>
                  <th className="p-5 px-8 font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">Type</th>
                  <th className="p-5 px-8 font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">Status</th>
                  <th className="p-5 px-8 font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100 text-right">Amount</th>
                  <th className="p-5 px-8 font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {appointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/80 transition-all cursor-pointer group">
                    <td className="p-5 px-8 font-bold text-[11px] text-primary italic">{apt.id}</td>
                    <td className="p-5 px-8">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px] shadow-sm", apt.initialsBg, apt.initialsColor)}>
                          {apt.initials}
                        </div>
                        <div className="font-semibold text-sm group-hover:text-primary transition-colors">{apt.patient}</div>
                      </div>
                    </td>
                    <td className="p-5 px-8">
                      <div className="flex items-center gap-2">
                        <img src={apt.doctorImg} alt="Doctor" className="w-7 h-7 rounded-full object-cover border border-white shadow-sm" />
                        <span className="text-sm font-semibold text-slate-700">{apt.doctor}</span>
                      </div>
                    </td>
                    <td className="p-5 px-8">
                      <div className="font-bold text-xs text-on-surface tracking-tight">{apt.scheduleDate}</div>
                      <div className="text-[10px] font-medium text-slate-400 italic mt-0.5">{apt.scheduleTime}</div>
                    </td>
                    <td className="p-5 px-8">
                      <span className="px-2.5 py-1 bg-[#f5f2ff] rounded-lg text-[10px] font-bold text-primary uppercase tracking-wider shadow-sm">
                        {apt.type}
                      </span>
                    </td>
                    <td className="p-5 px-8">
                      <span className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-sm uppercase tracking-wider text-[10px]", apt.statusClass)}>
                        <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", apt.dotClass)}></span> 
                        {apt.status}
                      </span>
                    </td>
                    <td className="p-5 px-8 text-right font-bold text-sm text-on-surface">{apt.amount}</td>
                    <td className="p-5 px-8 text-right">
                      <button className="p-2 text-outline hover:text-primary hover:bg-slate-100 rounded-lg transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-6 border-t border-slate-100 flex justify-between items-center bg-slate-50/30">
            <p className="text-[11px] font-bold text-outline uppercase tracking-widest">
              Showing <span className="font-extrabold text-on-surface">1</span> to <span className="font-extrabold text-on-surface">10</span> of <span className="font-extrabold text-on-surface">142</span> results
            </p>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-xl border border-slate-200 text-outline hover:bg-white flex items-center justify-center transition-all shadow-sm">
                <Search className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-xl bg-primary text-white text-xs font-extrabold shadow-lg shadow-primary/20">1</button>
              <button className="w-9 h-9 rounded-xl text-outline text-xs font-bold hover:bg-white transition-all">2</button>
              <button className="w-9 h-9 rounded-xl text-outline text-xs font-bold hover:bg-white transition-all">3</button>
              <span className="mx-1 text-outline font-bold">...</span>
              <button className="w-9 h-9 rounded-xl text-outline text-xs font-bold hover:bg-white transition-all">15</button>
            </div>
          </div>
        </div>

        {/* Bottom Metrics Bento */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Daily Capacity', value: '84%', change: '+12%', color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Avg. Wait Time', value: '14 min', change: '-5%', color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'No-show Rate', value: '3.2%', change: '-2%', color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Daily Revenue', value: '$4,290', change: '+18%', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          ].map((metric) => (
            <div key={metric.label} className="bg-white p-6 rounded-2xl shadow-premium border border-slate-100 flex flex-col gap-1">
              <div className="flex justify-between items-center mb-1">
                <p className="text-[10px] font-bold text-outline uppercase tracking-widest">{metric.label}</p>
                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase", metric.bg, metric.color)}>{metric.change}</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-on-surface">{metric.value}</h3>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  )
}
