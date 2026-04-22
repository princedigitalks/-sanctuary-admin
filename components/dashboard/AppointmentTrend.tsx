'use client'

import React from 'react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts'

const data = [
  { name: 'Jan', general: 40, specialist: 20 },
  { name: 'Feb', general: 55, specialist: 30 },
  { name: 'Mar', general: 85, specialist: 50 },
  { name: 'Apr', general: 45, specialist: 25 },
  { name: 'May', general: 70, specialist: 40 },
  { name: 'Jun', general: 95, specialist: 60 },
  { name: 'Jul', general: 55, specialist: 35 },
  { name: 'Aug', general: 65, specialist: 45 },
  { name: 'Sep', general: 80, specialist: 55 },
  { name: 'Oct', general: 30, specialist: 15 },
  { name: 'Nov', general: 50, specialist: 30 },
  { name: 'Dec', general: 90, specialist: 65 },
]

export function AppointmentTrend() {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-premium h-[450px] flex flex-col">
      <div className="flex justify-between items-center mb-10">
        <h3 className="text-xl font-bold font-display text-on-surface">Appointments Trend</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary"></span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">General</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-indigo-300"></span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Specialist</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
            />
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ 
                borderRadius: '12px', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                fontSize: '12px',
                fontWeight: '600'
              }}
            />
            <Bar dataKey="general" fill="#3525cd" radius={[4, 4, 0, 0]} barSize={20} />
            <Bar dataKey="specialist" fill="#7d84fe" radius={[4, 4, 0, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
