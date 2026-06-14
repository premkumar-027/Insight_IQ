'use client';
import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, Download, Trash2, Shield, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function AnalysisHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [analyses, setAnalyses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalyses() {
      try {
        const { data, error } = await supabase
          .from('analysis_history')
          .select(`
            id,
            analysis_name,
            created_at,
            quality_score,
            uploaded_files(file_name)
          `)
          .order('created_at', { ascending: false });
          
        if (error) throw error;
        
        if (data && data.length > 0) {
          // Map DB schema to UI schema
          const mapped = data.map((item: any) => ({
            id: item.id,
            name: item.analysis_name,
            dataset: item.uploaded_files?.file_name || 'Unknown',
            date: new Date(item.created_at).toISOString().split('T')[0],
            quality: item.quality_score || 0,
            insights: item.ai_insights_count || 0 // Assuming we might aggregate this later
          }));
          setAnalyses(mapped);
        } else {
          setAnalyses(getMockData());
        }
      } catch (err) {
        console.error("Failed to fetch analyses, using mock data.", err);
        setAnalyses(getMockData());
      } finally {
        setLoading(false);
      }
    }
    fetchAnalyses();
  }, []);

  const getMockData = () => [
    { id: 1, name: 'Q3 Sales Overview', dataset: 'sales_data_q3.csv', date: '2026-06-02', quality: 94, insights: 5 },
    { id: 2, name: 'Customer Churn Predictors', dataset: 'customer_churn_2025.xlsx', date: '2026-05-29', quality: 72, insights: 3 },
    { id: 3, name: 'Inventory Stock Check', dataset: 'inventory_levels_may.csv', date: '2026-05-15', quality: 88, insights: 12 },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Analysis History</h2>
          <p className="text-slate-500 dark:text-gray-400 text-sm mt-1">Review and reopen past dataset analyses.</p>
        </div>
        
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search analyses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white text-sm shadow-sm"
          />
        </div>
      </div>

      <div className="glass-panel rounded-3xl overflow-hidden" style={{ border: '1px solid var(--card-border)' }}>
        <div className="overflow-x-auto w-full min-w-0">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Analysis Name</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Source Dataset</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Date Completed</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-center">Quality Score</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-center">Insights</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {analyses.map((analysis) => (
                <tr key={analysis.id} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                  <td className="p-4 font-bold text-slate-900 dark:text-white">
                    {analysis.name}
                  </td>
                  <td className="p-4 text-slate-500">{analysis.dataset}</td>
                  <td className="p-4 text-slate-500">{analysis.date}</td>
                  <td className="p-4 text-center">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 text-[10px] font-bold">
                      <Shield size={12} /> {analysis.quality}/100
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 text-[10px] font-bold">
                      <Sparkles size={12} /> {analysis.insights}
                    </div>
                  </td>
                  <td className="p-4 flex justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Reopen Analysis">
                      <ExternalLink size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors" title="Export Results">
                      <Download size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
