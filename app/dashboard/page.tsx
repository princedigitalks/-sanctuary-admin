import { Shell } from '@/components/layout/Shell'
import { AppointmentTrend } from '@/components/dashboard/AppointmentTrend'
import { RevenueOverview } from '@/components/dashboard/RevenueOverview'
import { RecentAppointments } from '@/components/dashboard/RecentAppointments'
import { StatsCards } from '@/components/dashboard/StatsCards'
import { Calendar, Download } from 'lucide-react'

export default function DashboardPage() {
  return (
    <Shell>
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-on-surface">Analytics Dashboard</h2>
            <p className="text-slate-500 font-medium mt-1 text-sm italic">Good morning, Dr. Smith. Here&apos;s what&apos;s happening today.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-colors text-sm font-semibold text-slate-700">
              <Calendar className="w-4 h-4 text-primary" />
              Last 30 Days
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-colors text-sm font-semibold text-slate-700">
              <Download className="w-4 h-4 text-primary" />
              Export Data
            </button>
          </div>
        </div>

        {/* Top Stats */}
        <StatsCards />

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AppointmentTrend />
          </div>
          <div className="lg:col-span-1">
            <RevenueOverview />
          </div>
        </div>

        {/* Recent Appointments */}
        <RecentAppointments />
      </div>
    </Shell>
  )
}
