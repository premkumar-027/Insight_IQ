'use client';
import React, { useState, useEffect } from 'react';
import { Search, Download, Trash2, RefreshCw, ExternalLink, MoreVertical, FileText } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function UploadHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [uploads, setUploads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function fetchUploads() {
      try {
        const { data, error } = await supabase
          .from('uploaded_files')
          .select('*')
          .order('uploaded_at', { ascending: false });
          
        if (error) throw error;
        
        if (data && data.length > 0) {
          // Map DB schema to UI schema
          const mapped = data.map((item: any) => ({
            id: item.id,
            name: item.file_name,
            date: new Date(item.uploaded_at).toISOString().split('T')[0],
            size: `${(item.file_size / 1024 / 1024).toFixed(1)} MB`,
            rows: item.rows_count || 0,
            cols: item.columns_count || 0,
            status: item.status === 'active' ? 'Active' : 'Archived'
          }));
          setUploads(mapped);
        } else {
          // Fallback mock data if DB is empty but connected
          setUploads(getMockData());
        }
      } catch (err) {
        console.error("Failed to fetch uploads, using mock data.", err);
        setUploads(getMockData());
      } finally {
        setLoading(false);
      }
    }
    fetchUploads();
  }, []);

  const getMockData = () => [
    { id: 1, name: 'sales_data_q3.csv', date: '2026-06-02', size: '2.4 MB', rows: 4500, cols: 12, status: 'Active' },
    { id: 2, name: 'customer_churn_2025.xlsx', date: '2026-05-28', size: '1.1 MB', rows: 1200, cols: 8, status: 'Archived' },
    { id: 3, name: 'inventory_levels_may.csv', date: '2026-05-15', size: '840 KB', rows: 850, cols: 15, status: 'Active' },
  ];

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Uploads</h2>
          <p className="text-slate-500 dark:text-gray-400 text-sm mt-1">Manage all your previously uploaded datasets.</p>
        </div>
        
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search datasets..."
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
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">File Name</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Upload Date</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Size</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Shape</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Status</th>
                <th className="p-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {uploads.map((file) => (
                <tr key={file.id} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                  <td className="p-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg">
                      <FileText size={16} />
                    </div>
                    {file.name}
                  </td>
                  <td className="p-4 text-slate-500">{file.date}</td>
                  <td className="p-4 text-slate-500">{file.size}</td>
                  <td className="p-4 text-slate-500 text-xs font-mono">{file.rows} rows × {file.cols} cols</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider ${file.status === 'Active' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}>
                      {file.status}
                    </span>
                  </td>
                  <td className="p-4 flex justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-blue-500 transition-colors" title="Analyze Again">
                      <RefreshCw size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors" title="Download">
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
