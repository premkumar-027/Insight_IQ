import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Box, HardDrive, Cpu, Workflow, Network, GitCommit, Plug, Activity, Clock
} from 'lucide-react';

// Import all individual tab components
import {
  DataWarehouseTab,
  DataLakeTab,
  SparkStudioTab,
  AirflowCenterTab,
  KafkaStreamingTab
} from './DataPlatform';
import {
  DataModelingTab,
  IntegrationHubTab,
  MonitoringCenterTab,
  JobHistoryTab
} from './DataOperations';

export const DataEngineeringHub = () => {
  const [activeSubTab, setActiveSubTab] = useState('warehouse');

  const navItems = [
    { id: 'warehouse', label: 'Data Warehouse', icon: Box },
    { id: 'lake', label: 'Data Lake', icon: HardDrive },
    { id: 'spark', label: 'Spark Studio', icon: Cpu },
    { id: 'airflow', label: 'Airflow Center', icon: Workflow },
    { id: 'kafka', label: 'Kafka Streaming', icon: Network },
    { id: 'modeling', label: 'Data Modeling', icon: GitCommit },
    { id: 'integration', label: 'Integration Hub', icon: Plug },
    { id: 'monitoring', label: 'Monitoring Center', icon: Activity },
    { id: 'jobs', label: 'Job History', icon: Clock },
  ];

  const renderActiveSubTab = () => {
    switch (activeSubTab) {
      case 'warehouse': return <DataWarehouseTab />;
      case 'lake': return <DataLakeTab />;
      case 'spark': return <SparkStudioTab />;
      case 'airflow': return <AirflowCenterTab />;
      case 'kafka': return <KafkaStreamingTab />;
      case 'modeling': return <DataModelingTab />;
      case 'integration': return <IntegrationHubTab />;
      case 'monitoring': return <MonitoringCenterTab />;
      case 'jobs': return <JobHistoryTab />;
      default: return <DataWarehouseTab />;
    }
  };

  return (
    <div className="flex flex-col w-full h-full">
      {/* Hub Navigation Bar */}
      <div className="w-full bg-white/50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 backdrop-blur-md sticky top-0 z-20 pb-0 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 flex gap-6 items-end h-16 min-w-max">
          {navItems.map((item) => {
            const isActive = activeSubTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSubTab(item.id)}
                className={`relative flex items-center gap-2 pb-3 px-1 text-sm font-bold transition-colors ${
                  isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                <item.icon size={16} className={isActive ? 'text-blue-500' : ''} />
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full"
          >
            {renderActiveSubTab()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
