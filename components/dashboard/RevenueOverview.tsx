'use client'

import React from 'react'

const revenueSources = [
  { name: 'Consultation Fees', amount: '$45,200', percentage: 75, color: 'bg-primary' },
  { name: 'Lab Reports', amount: '$12,850', percentage: 40, color: 'bg-secondary-container' },
  { name: 'Surgery / Procedures', amount: '$82,400', percentage: 90, color: 'bg-indigo-600' },
]

export function RevenueOverview() {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-premium h-[450px] flex flex-col">
      <h3 className="text-xl font-bold font-display text-on-surface mb-8">Revenue Overview</h3>
      
      <div className="space-y-8 flex-1">
        {revenueSources.map((source) => (
          <div key={source.name}>
            <div className="flex justify-between items-end mb-3">
              <p className="text-sm font-semibold text-slate-700">{source.name}</p>
              <p className="text-xl font-bold text-primary tracking-tight">{source.amount}</p>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div 
                className={source.color + " h-full rounded-full transition-all duration-1000 ease-out"} 
                style={{ width: `${source.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-slate-100 text-center">
        <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
          Total Revenue: <span className="text-on-surface font-bold ml-1">$140,450.00</span>
        </p>
      </div>
    </div>
  )
}
