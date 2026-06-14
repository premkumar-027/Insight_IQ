'use client';
import React from 'react';
import { Upload, Activity, FileText, TrendingUp, Sparkles } from 'lucide-react';

export default function MyDashboard() {
  const kpis = [
    { title: 'Total Uploads', value: '12', icon: Upload, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Analyses Run', value: '34', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { title: 'Reports Generated', value: '8', icon: FileText, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { title: 'Forecasts Generated', value: '3', icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { title: 'AI Insights', value: '45', icon: Sparkles, color: 'text-pink-500', bg: 'bg-pink-500/10' },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto w-full">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, John!</h2>
        <p className="text-slate-500 dark:text-gray-400 text-sm mt-1">Here's an overview of your analytics activity.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-3xl flex flex-col items-center md:items-start gap-4 transition-transform hover:-translate-y-1 hover:shadow-lg" style={{ border: '1px solid var(--card-border)' }}>
            <div className={`p-3 rounded-2xl ${kpi.bg} ${kpi.color}`}>
              <kpi.icon size={24} />
            </div>
            <div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white">{kpi.value}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">{kpi.title}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel p-8 rounded-3xl" style={{ border: '1px solid var(--card-border)' }}>
        <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 text-sm">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-slate-400 w-24">10 mins ago</span>
            <span className="text-slate-700 dark:text-slate-300">Generated AI Insights for <strong>sales_q3.csv</strong></span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-slate-400 w-24">2 hours ago</span>
            <span className="text-slate-700 dark:text-slate-300">Uploaded new dataset <strong>customer_churn.xlsx</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
