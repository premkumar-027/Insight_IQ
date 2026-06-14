import React from 'react';
import { motion } from 'framer-motion';
import { 
  GitCommit, Plug, Activity, Clock, Server, CheckCircle2, 
  AlertTriangle, PlayCircle, HardDrive, Cpu, AlertOctagon,
  LineChart, FileCode, CheckCircle, XCircle
} from 'lucide-react';

// ==========================================
// 10. DATA MODELING
// ==========================================
export const DataModelingTab = () => {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <GitCommit className="text-pink-500" size={32} />
            Data Modeling
          </h2>
          <p className="text-slate-500 dark:text-gray-400 mt-1">Design Star and Snowflake schemas with visual relationship mapping.</p>
        </div>
        <button className="bg-pink-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2">
          <FileCode size={16} /> Generate dbt Models
        </button>
      </div>

      <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl h-[600px] relative overflow-hidden flex items-center justify-center">
        {/* Mock ER Diagram Visual */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="relative z-10 grid grid-cols-3 gap-16 items-center">
          {/* Dimension 1 */}
          <div className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-xl w-48 relative">
            <div className="bg-slate-100 dark:bg-slate-700 px-3 py-2 font-bold text-sm border-b border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white rounded-t-lg">
              dim_users
            </div>
            <div className="p-3 text-xs font-mono space-y-2 text-slate-600 dark:text-gray-300">
              <div className="flex justify-between"><span>user_id</span><span className="text-blue-500">PK</span></div>
              <div className="flex justify-between"><span>email</span><span>VARCHAR</span></div>
              <div className="flex justify-between"><span>created_at</span><span>TS</span></div>
            </div>
            {/* Connection Line */}
            <div className="absolute top-1/2 -right-16 w-16 h-0.5 bg-blue-500"></div>
          </div>

          {/* Fact Table */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500 rounded-lg shadow-2xl w-56 transform scale-110 relative z-20">
            <div className="bg-blue-500 px-3 py-2 font-bold text-sm text-white rounded-t-sm">
              fact_transactions
            </div>
            <div className="p-3 text-xs font-mono space-y-2 text-slate-700 dark:text-gray-200">
              <div className="flex justify-between"><span>tx_id</span><span className="text-blue-500">PK</span></div>
              <div className="flex justify-between"><span>user_id</span><span className="text-orange-500">FK</span></div>
              <div className="flex justify-between"><span>product_id</span><span className="text-orange-500">FK</span></div>
              <div className="flex justify-between"><span>amount</span><span>DECIMAL</span></div>
            </div>
          </div>

          {/* Dimension 2 */}
          <div className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-xl w-48 relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 -left-16 w-16 h-0.5 bg-blue-500"></div>
            <div className="bg-slate-100 dark:bg-slate-700 px-3 py-2 font-bold text-sm border-b border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white rounded-t-lg">
              dim_products
            </div>
            <div className="p-3 text-xs font-mono space-y-2 text-slate-600 dark:text-gray-300">
              <div className="flex justify-between"><span>product_id</span><span className="text-blue-500">PK</span></div>
              <div className="flex justify-between"><span>category</span><span>VARCHAR</span></div>
              <div className="flex justify-between"><span>price</span><span>DECIMAL</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 11. DATA INTEGRATION HUB
// ==========================================
export const IntegrationHubTab = () => {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Plug className="text-emerald-500" size={32} />
            Data Integration Hub
          </h2>
          <p className="text-slate-500 dark:text-gray-400 mt-1">Manage active connectors and data sync frequencies.</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold">
          + Add Connector
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'Production PostgreSQL', type: 'Database', status: 'Healthy', lastSync: '5 mins ago' },
          { name: 'Salesforce API', type: 'SaaS API', status: 'Healthy', lastSync: '1 hour ago' },
          { name: 'MongoDB Replica', type: 'NoSQL', status: 'Syncing', lastSync: 'Right now' },
          { name: 'Stripe Events', type: 'Webhook', status: 'Error', lastSync: '2 hours ago' },
          { name: 'Google Analytics 4', type: 'SaaS API', status: 'Healthy', lastSync: '1 day ago' },
        ].map((conn) => (
          <div key={conn.name} className="bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-900 dark:text-white">{conn.name}</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  conn.status === 'Healthy' ? 'bg-emerald-500/10 text-emerald-500' :
                  conn.status === 'Syncing' ? 'bg-blue-500/10 text-blue-500' : 'bg-red-500/10 text-red-500'
                }`}>
                  {conn.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-mono mb-6">{conn.type}</p>
            </div>
            
            <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-4">
              <span className="text-xs text-slate-400">Last Sync: {conn.lastSync}</span>
              <button className="text-xs font-bold text-blue-500 hover:text-blue-600">Test Connection</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 12. MONITORING CENTER
// ==========================================
export const MonitoringCenterTab = () => {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex justify-center items-center gap-3">
          <Activity className="text-red-500" size={32} />
          Monitoring Center
        </h2>
        <p className="text-slate-500 dark:text-gray-400 mt-2">Global infrastructure health and pipeline metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white/50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
          <Cpu className="mx-auto text-blue-500 mb-2" size={24} />
          <h4 className="text-slate-500 text-sm font-bold uppercase">Cluster CPU</h4>
          <p className="text-3xl font-bold text-slate-800 dark:text-white mt-2">64%</p>
        </div>
        <div className="bg-white/50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
          <HardDrive className="mx-auto text-purple-500 mb-2" size={24} />
          <h4 className="text-slate-500 text-sm font-bold uppercase">Storage Used</h4>
          <p className="text-3xl font-bold text-slate-800 dark:text-white mt-2">12.4 TB</p>
        </div>
        <div className="bg-red-500/10 p-6 rounded-2xl border border-red-500/20 text-center">
          <AlertOctagon className="mx-auto text-red-500 mb-2" size={24} />
          <h4 className="text-red-500 text-sm font-bold uppercase">Failed Pipelines</h4>
          <p className="text-3xl font-bold text-red-600 mt-2">2</p>
        </div>
      </div>

      <div className="bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl h-64 flex flex-col items-center justify-center">
        <LineChart size={48} className="text-slate-300 dark:text-slate-700 mb-4" />
        <p className="text-slate-500 font-bold">Interactive Resource Metrics Graph Placeholder</p>
      </div>
    </div>
  );
};

// ==========================================
// 13. JOB HISTORY
// ==========================================
export const JobHistoryTab = () => {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Clock className="text-slate-500" size={32} />
            Global Job History
          </h2>
          <p className="text-slate-500 dark:text-gray-400 mt-1">Unified logs for all Spark, Airflow, and ETL pipeline runs.</p>
        </div>
      </div>

      <div className="bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-gray-400 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-4">Timestamp</th>
              <th className="p-4">Job Type</th>
              <th className="p-4">Name</th>
              <th className="p-4">Status</th>
              <th className="p-4">Runtime</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
            {[
              { time: '2026-06-05 12:00:01', type: 'Airflow', name: 'hourly_sync', status: 'Success', run: '2m 14s' },
              { time: '2026-06-05 11:45:22', type: 'Spark', name: 'agg_sales_data', status: 'Success', run: '14m 02s' },
              { time: '2026-06-05 11:30:00', type: 'dbt', name: 'run_models', status: 'Failed', run: '1m 12s' },
              { time: '2026-06-05 11:00:05', type: 'Airflow', name: 'hourly_sync', status: 'Success', run: '2m 33s' },
            ].map((job, i) => (
              <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="p-4 font-mono text-slate-500">{job.time}</td>
                <td className="p-4 font-bold text-slate-700 dark:text-gray-300">{job.type}</td>
                <td className="p-4 font-mono">{job.name}</td>
                <td className="p-4">
                  <span className={`flex items-center gap-1 text-xs font-bold ${job.status === 'Success' ? 'text-emerald-500' : 'text-red-500'}`}>
                    {job.status === 'Success' ? <CheckCircle size={14}/> : <XCircle size={14}/>} {job.status}
                  </span>
                </td>
                <td className="p-4 font-mono text-slate-500">{job.run}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
