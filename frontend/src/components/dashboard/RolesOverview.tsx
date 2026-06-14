import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, Network, Layers, Terminal, Shield, Workflow, 
  BarChart3, Table, TrendingUp, Presentation,
  BrainCircuit, Cpu, Zap, Microscope,
  Bot, Code, Server, Search, ArrowRight, CheckCircle2, ChevronDown, ChevronUp
} from 'lucide-react';

const ROLES_DATA = [
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    icon: Database,
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-500/10',
    textColor: 'text-blue-500',
    description: 'Builds and maintains the infrastructure for data generation, transformation, and storage.',
    responsibilities: [
      'Data Collection', 'Data Ingestion', 'ETL/ELT Pipelines', 'Data Cleaning',
      'Data Transformation', 'Data Validation', 'Data Warehousing', 'Data Lakes',
      'Batch Processing', 'Real-Time Streaming', 'Data Modeling', 'Data Integration',
      'Pipeline Monitoring', 'Data Quality Management', 'Database Management', 'Cloud Data Engineering'
    ],
    tools: ['Apache Spark', 'Hadoop', 'Airflow', 'Kafka', 'Snowflake', 'dbt'],
    languages: ['Python', 'SQL', 'Java', 'Scala'],
    useCase: 'Designing a real-time streaming pipeline to ingest millions of user events per minute into a data lake.',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    icon: BarChart3,
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-500/10',
    textColor: 'text-emerald-500',
    description: 'Translates data into actionable business insights through querying, reporting, and visualization.',
    responsibilities: [
      'Data Exploration', 'Data Cleaning', 'SQL Analysis', 'Dashboard Creation',
      'KPI Tracking', 'Business Reporting', 'Data Visualization', 'Trend Analysis',
      'Customer Analysis', 'Sales Analysis', 'Financial Analysis', 'Business Insights', 'Decision Support'
    ],
    tools: ['Excel', 'Power BI', 'Tableau', 'Looker', 'Metabase'],
    languages: ['SQL', 'Python', 'R'],
    useCase: 'Creating an interactive executive dashboard that highlights regional sales performance and customer churn.',
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    icon: BrainCircuit,
    color: 'from-purple-500 to-pink-600',
    bgColor: 'bg-purple-500/10',
    textColor: 'text-purple-500',
    description: 'Applies statistical modeling and machine learning algorithms to uncover patterns and predict future outcomes.',
    responsibilities: [
      'Exploratory Data Analysis (EDA)', 'Statistical Analysis', 'Feature Engineering',
      'Machine Learning', 'Deep Learning', 'Model Training', 'Model Evaluation',
      'Predictive Analytics', 'Forecasting', 'Classification', 'Regression', 'Clustering',
      'Recommendation Systems', 'Experimentation', 'A/B Testing'
    ],
    tools: ['Scikit-Learn', 'TensorFlow', 'PyTorch', 'Jupyter', 'MLflow'],
    languages: ['Python', 'R', 'SQL'],
    useCase: 'Building a predictive churn model to identify high-risk customers before they cancel their subscriptions.',
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    icon: Zap,
    color: 'from-orange-500 to-amber-600',
    bgColor: 'bg-orange-500/10',
    textColor: 'text-orange-500',
    description: 'Productionizes machine learning models and builds scalable Generative AI and LLM applications.',
    responsibilities: [
      'Model Deployment', 'MLOps', 'LLM Applications', 'Generative AI',
      'AI Agents', 'RAG Systems', 'Prompt Engineering', 'API Development',
      'Model Monitoring', 'CI/CD for ML', 'AI Automation', 'Chatbots',
      'Computer Vision Deployment', 'NLP Deployment', 'Vector Databases', 'Production AI Systems'
    ],
    tools: ['LangChain', 'Docker', 'Kubernetes', 'Pinecone', 'FastAPI'],
    languages: ['Python', 'TypeScript', 'C++'],
    useCase: 'Deploying a Retrieval-Augmented Generation (RAG) chatbot that securely answers questions based on internal company documents.',
  }
];

export default function RolesOverview() {
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRoles = ROLES_DATA.filter(role => 
    role.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    role.responsibilities.some(r => r.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto w-full pb-20">
      {/* Header */}
      <div className="text-center pt-8">
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
          Data & AI Roles Overview
        </h2>
        <p className="text-slate-600 dark:text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
          Understand how Data Engineers, Analysts, Scientists, and AI Engineers collaborate within a real-world enterprise data lifecycle.
        </p>
      </div>

      {/* Workflow Visualization */}
      <div className="bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl backdrop-blur-sm shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500" />
        <h3 className="font-bold text-xl mb-8 text-center text-slate-800 dark:text-white">Workflow Visualization</h3>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 relative z-10 w-full overflow-x-auto pb-4">
          {[
            { label: 'Data Sources', icon: Server, color: 'text-slate-500' },
            { label: 'Data Engineer', id: 'data-engineer', icon: Database, color: 'text-blue-500' },
            { label: 'Data Analyst', id: 'data-analyst', icon: BarChart3, color: 'text-emerald-500' },
            { label: 'Data Scientist', id: 'data-scientist', icon: BrainCircuit, color: 'text-purple-500' },
            { label: 'AI Engineer', id: 'ai-engineer', icon: Zap, color: 'text-orange-500' },
            { label: 'Business Impact', icon: TrendingUp, color: 'text-rose-500' },
          ].map((step, idx, arr) => (
            <React.Fragment key={step.label}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15 }}
                className="flex flex-col items-center gap-3 group"
              >
                <div 
                  className={`w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 shadow-md flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-current ${step.color} ${step.id ? 'cursor-pointer' : ''}`}
                  onClick={() => {
                    if (step.id) {
                      setActiveRole(step.id);
                      document.getElementById('roles-grid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }}
                >
                  <step.icon size={28} />
                </div>
                <span className="text-xs font-bold text-slate-700 dark:text-gray-300 text-center uppercase tracking-wider">{step.label}</span>
              </motion.div>

              {idx < arr.length - 1 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.15 + 0.1 }}
                  className="hidden md:flex text-slate-300 dark:text-slate-600 shrink-0"
                >
                  <ArrowRight size={24} />
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 max-w-md mx-auto w-full">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search roles, skills, or responsibilities..." 
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Role Cards Grid */}
      <div id="roles-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-8 scroll-mt-24">
        <AnimatePresence>
          {filteredRoles.map((role) => {
            const Icon = role.icon;
            const isActive = activeRole === role.id;
            
            return (
              <motion.div
                layout
                key={role.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className={`bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer ${isActive ? 'ring-2 ring-offset-2 dark:ring-offset-slate-950 ring-current ' + role.textColor : ''}`}
                onClick={() => setActiveRole(isActive ? null : role.id)}
              >
                <div className={`h-2 w-full bg-gradient-to-r ${role.color}`} />
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl ${role.bgColor} ${role.textColor} flex items-center justify-center`}>
                        <Icon size={28} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{role.title}</h3>
                        <p className="text-slate-500 dark:text-gray-400 text-sm mt-1">InsightIQ Platform Role</p>
                      </div>
                    </div>
                    <div className={`p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}>
                      <ChevronDown size={20} />
                    </div>
                  </div>
                  
                  <p className="text-slate-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {role.description}
                  </p>

                  <div className="mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">Core Skills & Tools</span>
                    <div className="flex flex-wrap gap-2">
                      {role.languages.map(lang => (
                        <span key={lang} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-700 dark:text-gray-300">
                          {lang}
                        </span>
                      ))}
                      {role.tools.map(tool => (
                        <span key={tool} className={`px-3 py-1 ${role.bgColor} ${role.textColor} bg-opacity-50 border border-transparent rounded-lg text-xs font-semibold`}>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden border-t border-slate-100 dark:border-slate-800 pt-6 mt-2"
                      >
                        <div className="mb-6">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">Key Responsibilities</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                            {role.responsibilities.map(resp => (
                              <div key={resp} className="flex items-start gap-2 text-sm text-slate-600 dark:text-gray-400">
                                <CheckCircle2 size={16} className={`mt-0.5 shrink-0 ${role.textColor}`} />
                                <span>{resp}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Real-World Project Example</span>
                          <p className="text-sm text-slate-700 dark:text-gray-300 italic">
                            "{role.useCase}"
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Role Comparison Table */}
      <div className="mt-8 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl backdrop-blur-sm overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Role Comparison Matrix</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase font-bold text-slate-500 dark:text-gray-400">
              <tr>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Main Responsibility</th>
                <th className="px-6 py-4">Languages</th>
                <th className="px-6 py-4">Output</th>
                <th className="px-6 py-4">Business Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50 text-slate-600 dark:text-gray-300">
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-blue-500 whitespace-nowrap">Data Engineer</td>
                <td className="px-6 py-4">Pipelines & Infrastructure</td>
                <td className="px-6 py-4 font-mono text-xs">Python, SQL, Java</td>
                <td className="px-6 py-4">Clean Data Warehouses</td>
                <td className="px-6 py-4">Data Accessibility & Reliability</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-emerald-500 whitespace-nowrap">Data Analyst</td>
                <td className="px-6 py-4">Reporting & Dashboards</td>
                <td className="px-6 py-4 font-mono text-xs">SQL, Python, R</td>
                <td className="px-6 py-4">Dashboards & Reports</td>
                <td className="px-6 py-4">Historical Performance Insights</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-purple-500 whitespace-nowrap">Data Scientist</td>
                <td className="px-6 py-4">Modeling & Predictions</td>
                <td className="px-6 py-4 font-mono text-xs">Python, R, SQL</td>
                <td className="px-6 py-4">Trained ML Models</td>
                <td className="px-6 py-4">Future Predictive Capability</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-orange-500 whitespace-nowrap">AI Engineer</td>
                <td className="px-6 py-4">MLOps & Generative AI</td>
                <td className="px-6 py-4 font-mono text-xs">Python, TypeScript</td>
                <td className="px-6 py-4">Production APIs & Agents</td>
                <td className="px-6 py-4">Automated Scalable Intelligence</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
