import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Database, Server, HardDrive, Cpu, Activity, Workflow, 
  Settings, CheckCircle2, AlertTriangle, PlayCircle, BarChart3,
  Search, Table, Box, Network, Layers, GitMerge, FileText, Code, Clock
} from 'lucide-react';

// ==========================================
// 4. DATA WAREHOUSE
// ==========================================
export const DataWarehouseTab = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Box className="text-blue-500" size={32} />
            Data Warehouse
          </h2>
          <p className="text-slate-500 dark:text-gray-400 mt-1">Manage schemas, tables, and access Snowflake/BigQuery clusters.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2"
        >
          <Database size={16} /> Connect Warehouse
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 border border-slate-200 dark:border-slate-800 rounded-xl bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="flex items-center gap-2 mb-4 px-2 text-slate-700 dark:text-gray-300 font-bold">
            <Server size={18} /> Schema Explorer
          </div>
          <div className="space-y-1">
            {['PROD_DB', 'STAGING_DB', 'ANALYTICS_DB'].map((db, idx) => (
              <div key={db} className="group">
                <div className="flex items-center gap-2 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded cursor-pointer text-sm font-mono text-slate-600 dark:text-gray-400">
                  <Database size={14} className={idx === 0 ? "text-blue-500" : ""} /> {db}
                </div>
                {idx === 0 && (
                  <div className="ml-6 border-l border-slate-200 dark:border-slate-700 pl-2 space-y-1 py-1">
                    <div className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs text-slate-500 dark:text-gray-400 flex items-center gap-2 cursor-pointer">
                      <Table size={12} /> FACT_SALES
                    </div>
                    <div className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs text-slate-500 dark:text-gray-400 flex items-center gap-2 cursor-pointer bg-slate-100 dark:bg-slate-800">
                      <Table size={12} className="text-emerald-500" /> DIM_CUSTOMERS
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="md:col-span-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-6">
          <div className="flex justify-between items-center mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Table size={20} className="text-emerald-500" /> DIM_CUSTOMERS
            </h3>
            <span className="text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-gray-400 px-3 py-1 rounded-full">
              2.4M Rows • 14 Columns • 1.2 GB
            </span>
          </div>
          
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-gray-400">
              <tr>
                <th className="p-3 font-semibold">Column Name</th>
                <th className="p-3 font-semibold">Data Type</th>
                <th className="p-3 font-semibold">Null %</th>
                <th className="p-3 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-gray-300">
              <tr>
                <td className="p-3 font-mono font-bold">customer_id</td>
                <td className="p-3 font-mono text-blue-500">VARCHAR(36)</td>
                <td className="p-3">0.0%</td>
                <td className="p-3">Primary Key (UUID)</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-bold">created_at</td>
                <td className="p-3 font-mono text-purple-500">TIMESTAMP_TZ</td>
                <td className="p-3">0.0%</td>
                <td className="p-3">Account creation UTC timestamp</td>
              </tr>
              <tr>
                <td className="p-3 font-mono font-bold">lifetime_value</td>
                <td className="p-3 font-mono text-emerald-500">DECIMAL(10,2)</td>
                <td className="p-3">12.4%</td>
                <td className="p-3">Total historical spend</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Connect Warehouse Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl max-w-md w-full"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Connect Data Warehouse</h3>
            <div className="space-y-4">
               <div>
                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Warehouse Type</label>
                 <select className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                   <option>Snowflake</option>
                   <option>Google BigQuery</option>
                   <option>Amazon Redshift</option>
                 </select>
               </div>
               <div>
                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Account / Project ID</label>
                 <input type="text" placeholder="e.g. xy12345.us-east-1" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
               </div>
               <div>
                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Username / Service Account</label>
                 <input type="text" placeholder="admin_user" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
               </div>
               <div>
                 <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">Password / JSON Key</label>
                 <input type="password" placeholder="••••••••" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
               </div>
            </div>
            <div className="flex gap-3 mt-6 justify-end">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-lg font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  alert('Warehouse connected successfully!');
                }}
                className="px-4 py-2 rounded-lg font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                Connect
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 5. DATA LAKE
// ==========================================
export const DataLakeTab = () => {
  const [activeZone, setActiveZone] = useState('Raw Zone');

  const getZonePath = () => {
    switch (activeZone) {
      case 'Processed Zone': return 's3://insightiq-datalake/processed/2026/06/05/';
      case 'Curated Zone': return 's3://insightiq-datalake/curated/2026/06/05/';
      default: return 's3://insightiq-datalake/raw/2026/06/05/';
    }
  };

  const getFiles = () => {
    switch (activeZone) {
      case 'Processed Zone': return ['cleaned_events.parquet', 'users_dim.parquet', 'sales_fact.parquet'];
      case 'Curated Zone': return ['daily_sales_agg.parquet', 'monthly_retention.parquet'];
      default: return ['events_001.json.gz', 'events_002.json.gz', 'user_sync.csv'];
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex justify-center items-center gap-3">
          <HardDrive className="text-cyan-500" size={32} />
          Data Lake Storage
        </h2>
        <p className="text-slate-500 dark:text-gray-400 mt-2">Browse Raw, Processed, and Curated zones in your S3/GCS buckets.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { name: 'Raw Zone', icon: HardDrive, color: 'text-orange-500', borderColor: 'border-orange-500', hoverBorder: 'hover:border-orange-400', bg: 'bg-orange-500/10', desc: 'Unprocessed JSON/CSV dumps', size: '4.2 TB' },
          { name: 'Processed Zone', icon: Database, color: 'text-blue-500', borderColor: 'border-blue-500', hoverBorder: 'hover:border-blue-400', bg: 'bg-blue-500/10', desc: 'Cleaned Parquet files', size: '1.8 TB' },
          { name: 'Curated Zone', icon: Layers, color: 'text-purple-500', borderColor: 'border-purple-500', hoverBorder: 'hover:border-purple-400', bg: 'bg-purple-500/10', desc: 'Aggregated analytics tables', size: '450 GB' },
        ].map(zone => (
          <motion.div 
            whileHover={{ y: -5 }} 
            key={zone.name} 
            onClick={() => setActiveZone(zone.name)}
            className={`bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-2 rounded-2xl p-6 shadow-sm cursor-pointer transition-colors ${
              activeZone === zone.name 
                ? zone.borderColor 
                : 'border-slate-200 dark:border-slate-800 ' + zone.hoverBorder
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${zone.bg} ${zone.color}`}>
              <zone.icon size={24} />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">{zone.name}</h3>
            <p className="text-sm text-slate-500 dark:text-gray-400 mt-1 mb-4">{zone.desc}</p>
            <div className="flex justify-between items-center text-xs font-mono border-t border-slate-100 dark:border-slate-800 pt-4">
              <span className="text-slate-400">Total Size</span>
              <span className={`font-bold ${zone.color}`}>{zone.size}</span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 mt-4">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Search size={18} /> File Browser ({getZonePath()})
        </h3>
        <div className="space-y-2 font-mono text-sm">
          {getFiles().map((file, i) => (
             <div key={i} className="flex justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700 items-center">
               <div className="flex items-center gap-3 text-slate-600 dark:text-gray-300">
                 <FileText size={16} className="text-slate-400" /> {file}
               </div>
               <span className="text-slate-400">{(Math.random() * 100).toFixed(1)} MB</span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 6. APACHE SPARK STUDIO
// ==========================================
export const SparkStudioTab = () => {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Cpu className="text-orange-500" size={32} />
            Apache Spark Studio
          </h2>
          <p className="text-slate-500 dark:text-gray-400 mt-1">Monitor distributed Spark jobs and cluster performance.</p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Cluster Status</div>
            <div className="text-sm font-bold text-emerald-500 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> RUNNING (12 Nodes)</div>
          </div>
        </div>
      </div>

      <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <h3 className="font-bold flex items-center gap-2"><Activity size={18} /> Active Spark Applications</h3>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500 dark:text-gray-400 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-4">App ID</th>
              <th className="p-4">Job Name</th>
              <th className="p-4">Status</th>
              <th className="p-4">Duration</th>
              <th className="p-4">Stages</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
            <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
              <td className="p-4 font-mono text-blue-500">app-20260605-001</td>
              <td className="p-4 font-semibold text-slate-700 dark:text-gray-300">Daily_ETL_Aggregation</td>
              <td className="p-4"><span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs font-bold rounded">RUNNING</span></td>
              <td className="p-4 font-mono text-slate-500">45m 12s</td>
              <td className="p-4">
                <div className="w-32 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-3/4" />
                </div>
                <div className="text-xs text-slate-400 mt-1">12/16 completed</div>
              </td>
            </tr>
            <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
              <td className="p-4 font-mono text-blue-500">app-20260605-002</td>
              <td className="p-4 font-semibold text-slate-700 dark:text-gray-300">Streaming_Event_Processor</td>
              <td className="p-4"><span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs font-bold rounded">RUNNING</span></td>
              <td className="p-4 font-mono text-slate-500">12h 05m</td>
              <td className="p-4"><span className="text-xs text-slate-400">Streaming (No Stages)</span></td>
            </tr>
            <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
              <td className="p-4 font-mono text-slate-500">app-20260604-099</td>
              <td className="p-4 font-semibold text-slate-700 dark:text-gray-300">Historical_Backfill</td>
              <td className="p-4"><span className="px-2 py-1 bg-red-500/10 text-red-500 text-xs font-bold rounded">FAILED</span></td>
              <td className="p-4 font-mono text-slate-500">1h 22m</td>
              <td className="p-4"><span className="text-xs text-red-500">OOM Error</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ==========================================
// 7. AIRFLOW CENTER
// ==========================================
export const AirflowCenterTab = () => {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Workflow className="text-cyan-600" size={32} />
            Airflow Center
          </h2>
          <p className="text-slate-500 dark:text-gray-400 mt-1">Orchestrate and monitor Directed Acyclic Graphs (DAGs).</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { name: 'sales_pipeline_daily', schedule: '0 0 * * *', status: 'success', lastRun: '2 hours ago' },
          { name: 'marketing_attribution_hourly', schedule: '0 * * * *', status: 'running', lastRun: '15 mins ago' },
          { name: 'customer_churn_prediction_weekly', schedule: '0 0 * * 0', status: 'failed', lastRun: '1 day ago' },
          { name: 'dbt_models_refresh', schedule: 'Triggered', status: 'success', lastRun: '5 hours ago' },
        ].map((dag) => (
          <div key={dag.name} className="bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-slate-800 dark:text-white text-lg font-mono">{dag.name}</h3>
              <div className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                dag.status === 'success' ? 'bg-emerald-500/10 text-emerald-500' :
                dag.status === 'running' ? 'bg-blue-500/10 text-blue-500' : 'bg-red-500/10 text-red-500'
              }`}>
                {dag.status}
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-gray-400 mb-6">
              <span className="flex items-center gap-1"><Clock size={14}/> {dag.schedule}</span>
              <span className="flex items-center gap-1"><PlayCircle size={14}/> Last run: {dag.lastRun}</span>
            </div>

            <div className="flex gap-1">
               {/* Mock run history squares */}
               {Array.from({length: 15}).map((_, i) => (
                 <div key={i} className={`w-4 h-6 rounded-sm ${
                   i === 14 && dag.status === 'failed' ? 'bg-red-500' :
                   i === 14 && dag.status === 'running' ? 'bg-blue-500 animate-pulse' :
                   Math.random() > 0.1 ? 'bg-emerald-500' : 'bg-red-500'
                 }`} />
               ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 8. KAFKA STREAMING
// ==========================================
export const KafkaStreamingTab = () => {
  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex justify-center items-center gap-3">
          <Network className="text-indigo-500" size={32} />
          Kafka Streaming
        </h2>
        <p className="text-slate-500 dark:text-gray-400 mt-2">Monitor real-time event topics and consumer groups.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {['Total Topics: 124', 'Messages/sec: 45.2k', 'Active Consumers: 8', 'Cluster Health: OK'].map((stat, i) => (
          <div key={i} className="bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-4 rounded-xl text-center font-bold text-sm text-slate-700 dark:text-gray-300">
            {stat}
          </div>
        ))}
      </div>

      <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-gray-400 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="p-4 font-semibold">Topic Name</th>
              <th className="p-4 font-semibold">Partitions</th>
              <th className="p-4 font-semibold">Message Rate</th>
              <th className="p-4 font-semibold">Consumer Lag</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
            <tr>
              <td className="p-4 font-mono font-bold text-slate-700 dark:text-gray-200">prod.website.pageviews</td>
              <td className="p-4">32</td>
              <td className="p-4 font-mono text-blue-500">12,450 /s</td>
              <td className="p-4"><span className="text-emerald-500">~0 (Healthy)</span></td>
            </tr>
            <tr>
              <td className="p-4 font-mono font-bold text-slate-700 dark:text-gray-200">prod.api.transactions</td>
              <td className="p-4">64</td>
              <td className="p-4 font-mono text-blue-500">3,120 /s</td>
              <td className="p-4"><span className="text-red-500 font-bold flex items-center gap-1"><AlertTriangle size={14}/> 45,210 (High)</span></td>
            </tr>
            <tr>
              <td className="p-4 font-mono font-bold text-slate-700 dark:text-gray-200">cdc.postgres.users</td>
              <td className="p-4">8</td>
              <td className="p-4 font-mono text-blue-500">45 /s</td>
              <td className="p-4"><span className="text-emerald-500">~0 (Healthy)</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
