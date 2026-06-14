import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Network, Database, Cloud, Workflow, CheckCircle2, 
  Search, Cpu, PlayCircle, Rocket, FileText, Activity, Shield
} from 'lucide-react';

export const PipelineBuilderTab = () => {
  const [pipelineType, setPipelineType] = useState<string | null>(null);
  const [isBuilding, setIsBuilding] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  
  const autoSteps = [
    { name: 'Upload Data', icon: FileText },
    { name: 'Auto Detect Schema', icon: Search },
    { name: 'Profile Dataset', icon: Activity },
    { name: 'Data Quality Check', icon: Shield },
    { name: 'Generate ETL/ELT Pipeline', icon: Workflow },
    { name: 'Generate Data Model', icon: Network },
    { name: 'Create Warehouse Tables', icon: Database },
    { name: 'Generate Monitoring Dashboard', icon: Activity },
    { name: 'Deploy Pipeline', icon: Cloud },
  ];

  useEffect(() => {
    if (isBuilding) {
      if (currentStep < autoSteps.length) {
        const timer = setTimeout(() => {
          setCurrentStep(s => s + 1);
        }, 1200); // 1.2s per step
        return () => clearTimeout(timer);
      } else {
        setTimeout(() => setIsBuilding(false), 2000); // Close after done
      }
    } else {
      setCurrentStep(0);
    }
  }, [isBuilding, currentStep]);

  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto w-full relative">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">Pipeline Builder Architecture</h2>
        <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-sm mb-6">
          Choose your preferred data integration strategy. InsightIQ supports both traditional Extract-Transform-Load (ETL) and modern Extract-Load-Transform (ELT) paradigms.
        </p>

        {/* ONE CLICK DATA ENGINEERING BUTTON */}
        <button 
          onClick={() => setIsBuilding(true)}
          disabled={isBuilding}
          className="mx-auto group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-blue-600 to-indigo-600 font-pj rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-indigo-500/30"
        >
          <Rocket className="mr-2" size={20} />
          One-Click Data Engineering
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ETL Card */}
        <motion.div 
          whileHover={{ scale: 1.02, y: -5 }}
          className={`cursor-pointer rounded-3xl p-6 border-2 transition-all duration-300 relative overflow-hidden bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm flex flex-col h-full ${
            pipelineType === 'ETL' 
              ? 'border-blue-500 shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)]' 
              : 'border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-800 shadow-sm'
          }`}
          onClick={() => setPipelineType('ETL')}
        >
          {pipelineType === 'ETL' && (
            <div className="absolute top-0 right-0 p-3">
              <div className="bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1">
                <CheckCircle2 size={12} /> Selected
              </div>
            </div>
          )}
          <div className="h-12 w-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
            <Database size={24} />
            <Workflow size={16} className="absolute ml-6 mt-6 bg-slate-50 dark:bg-gray-900 rounded-full p-0.5" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Option 1: ETL</h3>
          <p className="text-[10px] font-semibold text-blue-500 mb-3 uppercase tracking-wider">Extract → Transform → Load</p>
          <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
            Extract data from source systems, transform and clean the data first, then load it into the destination.
          </p>
          <div className="mb-5">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2 block">Best For:</span>
            <ul className="flex flex-col gap-1.5 text-sm text-slate-700 dark:text-gray-300">
              <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Data Warehousing</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Data Cleaning</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Business Intelligence</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Traditional ETL Workflows</li>
            </ul>
          </div>
          <div className="mt-auto pt-5">
            <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
              pipelineType === 'ETL' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}>
              Select ETL
            </button>
          </div>
        </motion.div>

        {/* ELT Card */}
        <motion.div 
          whileHover={{ scale: 1.02, y: -5 }}
          className={`cursor-pointer rounded-3xl p-6 border-2 transition-all duration-300 relative overflow-hidden bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm flex flex-col h-full ${
            pipelineType === 'ELT' 
              ? 'border-indigo-500 shadow-[0_0_30px_-5px_rgba(99,102,241,0.3)]' 
              : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-800 shadow-sm'
          }`}
          onClick={() => setPipelineType('ELT')}
        >
          {pipelineType === 'ELT' && (
            <div className="absolute top-0 right-0 p-3">
              <div className="bg-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1">
                <CheckCircle2 size={12} /> Selected
              </div>
            </div>
          )}
          <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
            <Cloud size={24} />
            <Workflow size={16} className="absolute ml-6 mt-6 bg-slate-50 dark:bg-gray-900 rounded-full p-0.5" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Option 2: ELT</h3>
          <p className="text-[10px] font-semibold text-indigo-500 mb-3 uppercase tracking-wider">Extract → Load → Transform</p>
          <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
            Extract data and load it directly into the destination, then perform transformations inside the data warehouse.
          </p>
          <div className="mb-5">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2 block">Best For:</span>
            <ul className="flex flex-col gap-1.5 text-sm text-slate-700 dark:text-gray-300">
              <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Big Data</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Cloud Data Warehouses</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Snowflake & BigQuery</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> Modern Analytics</li>
            </ul>
          </div>
          <div className="mt-auto pt-5">
            <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
              pipelineType === 'ELT' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}>
              Select ELT
            </button>
          </div>
        </motion.div>
      </div>

      {/* Comparison Table */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-100/50 dark:bg-slate-800/50 text-xs uppercase font-semibold text-slate-500 dark:text-gray-400">
            <tr>
              <th className="px-6 py-4">Feature</th>
              <th className="px-6 py-4 text-blue-600 dark:text-blue-400">ETL</th>
              <th className="px-6 py-4 text-indigo-600 dark:text-indigo-400">ELT</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-gray-300">
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">Transformation Location</td>
              <td className="px-6 py-4">Intermediate staging server</td>
              <td className="px-6 py-4">Target data warehouse</td>
            </tr>
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">Processing Time</td>
              <td className="px-6 py-4">Longer load times (pre-processed)</td>
              <td className="px-6 py-4">Faster load times (post-processed)</td>
            </tr>
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">Data Compliance</td>
              <td className="px-6 py-4">High (scrubbed before loading)</td>
              <td className="px-6 py-4">Requires strict warehouse access</td>
            </tr>
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">Maintenance</td>
              <td className="px-6 py-4">Complex pipelines</td>
              <td className="px-6 py-4">Simplified pipelines</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Data Engineering Modules */}
      <div className="mt-4">
        <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Data Engineering Toolkit</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl hover:shadow-lg transition-shadow">
            <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center mb-4">
              <Network size={20} />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-2">Sources & Connectors</h4>
            <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">
              Native integrations with Cloud Storage (GCS/S3), PostgreSQL, REST APIs, and event streams (Kafka/PubSub).
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-600 dark:text-gray-300">GCS</span>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-600 dark:text-gray-300">PostgreSQL</span>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-600 dark:text-gray-300">REST API</span>
            </div>
          </div>

          <div className="p-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl hover:shadow-lg transition-shadow">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4">
              <Cpu size={20} />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-2">Transformations</h4>
            <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">
              Write modular SQL models via dbt, or execute distributed Python transformations using PySpark and Pandas.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-600 dark:text-gray-300">dbt (SQL)</span>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-600 dark:text-gray-300">PySpark</span>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-600 dark:text-gray-300">Pandas</span>
            </div>
          </div>

          <div className="p-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl hover:shadow-lg transition-shadow">
            <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-4">
              <PlayCircle size={20} />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-2">Orchestration</h4>
            <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">
              Schedule and monitor Directed Acyclic Graphs (DAGs) using Apache Airflow or Google Cloud Composer.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-600 dark:text-gray-300">Airflow</span>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-600 dark:text-gray-300">Cloud Composer</span>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-600 dark:text-gray-300">Cron</span>
            </div>
          </div>
        </div>
      </div>

      {/* Builder Placeholder */}
      {pipelineType && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 mt-4 border-2 border-dashed border-emerald-500/30 bg-emerald-500/5 rounded-2xl text-center"
        >
          <Network className="mx-auto text-emerald-500 mb-4" size={40} />
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{pipelineType} Builder Initialized</h3>
          <p className="text-slate-600 dark:text-gray-400 max-w-md mx-auto text-sm mb-6">
            Your preferred architecture has been saved. The visual drag-and-drop workflow canvas is ready to be loaded.
          </p>
          <button className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-500/20 transition-colors">
            Open Canvas
          </button>
        </motion.div>
      )}

      {/* ONE CLICK DATA ENGINEERING OVERLAY */}
      <AnimatePresence>
        {isBuilding && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-slate-900/90 backdrop-blur-md"
          >
            <div className="max-w-2xl w-full bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-center mb-8 flex items-center justify-center gap-2">
                <Rocket className="text-indigo-500" /> Building Enterprise Pipeline...
              </h2>
              
              <div className="space-y-4">
                {autoSteps.map((step, idx) => {
                  const isPast = currentStep > idx;
                  const isCurrent = currentStep === idx;
                  
                  return (
                    <motion.div 
                      key={step.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: isPast || isCurrent ? 1 : 0.3, x: 0 }}
                      className={`flex items-center gap-4 p-4 rounded-xl border ${
                        isCurrent 
                          ? 'bg-indigo-50 dark:bg-indigo-500/10 border-indigo-500' 
                          : isPast 
                            ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-800' 
                            : 'bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${
                        isCurrent ? 'bg-indigo-500 text-white animate-pulse' : 
                        isPast ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                      }`}>
                        {isPast ? <CheckCircle2 size={20} /> : <step.icon size={20} />}
                      </div>
                      <span className={`font-bold ${
                        isCurrent ? 'text-indigo-600 dark:text-indigo-400' : 
                        isPast ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'
                      }`}>
                        {step.name}
                      </span>
                      {isCurrent && (
                        <div className="ml-auto text-sm text-indigo-500 font-mono animate-pulse">Running AI Generator...</div>
                      )}
                      {isPast && (
                        <div className="ml-auto text-sm text-emerald-500 font-bold">Done</div>
                      )}
                    </motion.div>
                  )
                })}
              </div>

              {currentStep >= autoSteps.length && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 text-center text-emerald-500 font-bold text-xl flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={28} /> Pipeline Successfully Deployed!
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
