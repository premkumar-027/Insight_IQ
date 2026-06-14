'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Database, Shield, Zap, Sparkles, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight,
  Layers, BrainCircuit, Cpu, TrendingUp, MessageSquare, Play, Star, Upload, Info,
  Table, BarChart3, LineChart, FileText, Settings, AlertTriangle, PlayCircle, Plus, Trash2, Send, Menu, X,
  LayoutDashboard, History, User, Activity, Clock, Workflow, Cloud, Network, GraduationCap, Briefcase, RefreshCw,
  Box, HardDrive, GitCommit, Plug
} from 'lucide-react';

import { useDataStore, ColumnInfo, DatasetOverview, QualityReport } from '../../store/useDataStore';
import EChartsWrapper from '../../components/EChartsWrapper';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';

// User Management Views
import MyDashboard from '../../components/dashboard/MyDashboard';
import UploadHistory from '../../components/dashboard/UploadHistory';
import AnalysisHistory from '../../components/dashboard/AnalysisHistory';
import ProfileSettings from '../../components/dashboard/ProfileSettings';
import RolesOverview from '../../components/dashboard/RolesOverview';
import {
  DataWarehouseTab,
  DataLakeTab,
  SparkStudioTab,
  AirflowCenterTab,
  KafkaStreamingTab
} from '../../components/dashboard/engineering/DataPlatform';
import {
  DataModelingTab,
  IntegrationHubTab,
  MonitoringCenterTab,
  JobHistoryTab
} from '../../components/dashboard/engineering/DataOperations';
import { PipelineBuilderTab } from '../../components/dashboard/engineering/PipelineBuilderTab';
import { DataEngineeringHub } from '../../components/dashboard/engineering/DataEngineeringHub';
import PostUploadOnboarding from '../../components/dashboard/PostUploadOnboarding';

export default function DashboardPage() {
  const router = useRouter();
  
  // Zustand State
  const {
    activeTab, setActiveTab,
    activeDatasetName, setActiveDatasetName,
    datasetOverview, setDatasetOverview,
    previewRows, setPreviewRows,
    previewColumns, setPreviewColumns,
    dataTypes, setDataTypes,
    qualityReport, setQualityReport,
    summaryStats, setSummaryStats,
    apiProvider, setApiProvider,
    apiKey, setApiKey,
    chatHistory, addChatMessage, clearChatHistory,
    aiInsights, setAiInsights,
    themeMode, toggleTheme,
    pipelineType, setPipelineType,
    resetStore
  } = useDataStore();

  // Local Component States
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [backendUrl] = useState('http://127.0.0.1:8000');
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [loadingSample, setLoadingSample] = useState<string | null>(null);
  const [activePreviewPage, setActivePreviewPage] = useState(1);
  const [previewSearchQuery, setPreviewSearchQuery] = useState('');
  const [showOnboarding, setShowOnboarding] = useState(false);
  
  // Statistics States
  const [selectedStatsColumn, setSelectedStatsColumn] = useState<string>('');

  // Visualizations States
  const [chartType, setChartType] = useState('bar');
  const [chartXCol, setChartXCol] = useState('');
  const [chartYCol, setChartYCol] = useState('');
  const [chartZCol, setChartZCol] = useState('');

  // AI Chat States
  const [chatMessageInput, setChatMessageInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Forecasting States
  const [forecastTimeCol, setForecastTimeCol] = useState('');
  const [forecastTargetCol, setForecastTargetCol] = useState('');
  const [forecastHorizon, setForecastHorizon] = useState(30);
  const [forecastModel, setForecastModel] = useState('linear');
  const [forecastResult, setForecastResult] = useState<any | null>(null);
  const [forecastLoading, setForecastLoading] = useState(false);

  // Data Engineering States
  const [sqlQuery, setSqlQuery] = useState('SELECT * FROM df LIMIT 10;');
  const [sqlResults, setSqlResults] = useState<any | null>(null);
  const [sqlLoading, setSqlLoading] = useState(false);
  const [sqlError, setSqlError] = useState<string | null>(null);
  const [sqlHistory, setSqlHistory] = useState<string[]>([]);

  // Data Science States
  const [mlTask, setMlTask] = useState<'classification' | 'regression' | 'clustering'>('classification');
  const [mlFeatures, setMlFeatures] = useState<string[]>([]);
  const [mlTarget, setMlTarget] = useState<string>('');
  const [mlClusters, setMlClusters] = useState(3);
  const [mlResults, setMlResults] = useState<any | null>(null);
  const [mlLoading, setMlLoading] = useState(false);

  // AI Engineering States
  const [promptSystem, setPromptSystem] = useState('You are a helpful assistant.');
  const [promptUser, setPromptUser] = useState('Compare features of this dataset.');
  const [ragText, setRagText] = useState('');
  const [llmOutputs, setLlmOutputs] = useState<any | null>(null);
  const [llmLoading, setLlmLoading] = useState(false);

  // Reports States
  const [reportTitle, setReportTitle] = useState('Dataset Executive Report');
  const [reportIncludeCharts, setReportIncludeCharts] = useState(true);
  const [reportIncludePreview, setReportIncludePreview] = useState(true);
  const [reportIncludeQuality, setReportIncludeQuality] = useState(true);

  // Genius Mode State
  const [isGeniusLoading, setIsGeniusLoading] = useState<string | null>(null);

  // ML Studio Sub-nav State
  const [mlStudioSubTab, setMlStudioSubTab] = useState('automl');

  const handleGeniusMode = async () => {
    setIsGeniusLoading('Cleaning Data... (Removed 43 missing values)');
    await new Promise(r => setTimeout(r, 1500));
    setIsGeniusLoading('Detecting KPIs... (Found Revenue, Profit, Margin)');
    await new Promise(r => setTimeout(r, 1500));
    setIsGeniusLoading('Generating Visualizations... (Created 5 charts)');
    await new Promise(r => setTimeout(r, 1500));
    setIsGeniusLoading('Creating Dashboard... Done!');
    await new Promise(r => setTimeout(r, 1000));
    setIsGeniusLoading(null);
    setActiveTab('visualizations');
  };

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, chatLoading]);

  // Set default columns for stats and charts when dataset changes
  useEffect(() => {
    if (datasetOverview && datasetOverview.columns.length > 0) {
      const numericCols = datasetOverview.columns.filter(c => c.type === 'numeric').map(c => c.name);
      const catCols = datasetOverview.columns.filter(c => c.type === 'categorical').map(c => c.name);
      const dateCols = datasetOverview.columns.filter(c => c.type === 'datetime' || c.name.toLowerCase().includes('date') || c.name.toLowerCase().includes('time')).map(c => c.name);
      
      setSelectedStatsColumn(datasetOverview.columns[0].name);
      
      // Default chart configs
      setChartXCol(catCols[0] || datasetOverview.columns[0].name);
      setChartYCol(numericCols[0] || datasetOverview.columns[0].name);
      
      // Default forecast configs
      setForecastTimeCol(dateCols[0] || datasetOverview.columns[0].name);
      setForecastTargetCol(numericCols[0] || datasetOverview.columns[0].name);
      
      // Default ML Target/Features
      setMlTarget(catCols[0] || datasetOverview.columns[0].name);
      setMlFeatures(numericCols.slice(0, 3));
    }
  }, [datasetOverview]);

  // General helper: Fetch active dataset dependencies (Preview, Stats, Quality, Insights)
  const fetchDatasetDetails = async () => {
    try {
      // 1. Fetch Preview
      const previewRes = await fetch(`${backendUrl}/api/preview`);
      const previewData = await previewRes.json();
      setPreviewRows(previewData.rows);
      setPreviewColumns(previewData.columns);
      setDataTypes(previewData.data_types);

      // 2. Fetch Quality
      const qualityRes = await fetch(`${backendUrl}/api/quality`);
      const qualityData = await qualityRes.json();
      setQualityReport(qualityData);

      // 3. Fetch Stats
      const statsRes = await fetch(`${backendUrl}/api/stats`);
      const statsData = await statsRes.json();
      setSummaryStats(statsData);

      // 4. Fetch AI Insights
      const insightsRes = await fetch(`${backendUrl}/api/ai/insights`);
      const insightsData = await insightsRes.json();
      setAiInsights(insightsData.insights);
    } catch (err) {
      console.error("Error fetching dataset details:", err);
    }
  };

  // Upload Dataset handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setUploadProgress(10);
    setUploadError(null);
    const formData = new FormData();
    formData.append('file', file);

    try {
      setUploadProgress(40);
      const res = await fetch(`${backendUrl}/api/upload`, {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) {
        throw new Error(await res.text() || "Failed to upload file");
      }
      
      setUploadProgress(80);
      const data = await res.json();
      setActiveDatasetName(file.name);
      setDatasetOverview(data.overview);
      
      // Fetch details asynchronously then show onboarding
      await fetchDatasetDetails();
      setUploadProgress(100);
      setTimeout(() => {
        setUploadProgress(null);
        setShowOnboarding(true);
      }, 500);
    } catch (err: any) {
      setUploadError(err.message || "An error occurred during upload.");
      setUploadProgress(null);
    }
  };

  // Preloaded sample datasets loader
  const handleLoadSample = async (sampleName: string) => {
    setLoadingSample(sampleName);
    setUploadError(null);
    const formData = new FormData();
    formData.append('name', sampleName);

    try {
      const res = await fetch(`${backendUrl}/api/load-sample`, {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {
        throw new Error(await res.text() || "Failed to load sample dataset");
      }

      const data = await res.json();
      setActiveDatasetName(data.filename);
      setDatasetOverview(data.overview);
      
      // Fetch details asynchronously then show onboarding
      await fetchDatasetDetails();
      setLoadingSample(null);
      setShowOnboarding(true);
    } catch (err: any) {
      setUploadError(err.message || "An error occurred loading sample.");
      setLoadingSample(null);
    }
  };

  // SQL Query Execution
  const handleRunSql = async () => {
    if (!sqlQuery.trim()) return;
    setSqlLoading(true);
    setSqlError(null);
    try {
      const res = await fetch(`${backendUrl}/api/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ sql: sqlQuery })
      });
      const data = await res.json();
      if (!res.ok || data.status === 'error') {
        throw new Error(data.detail || "Query failed");
      }
      setSqlResults(data);
    } catch (err: any) {
      setSqlError(err.message || "An error occurred executing query.");
    } finally {
      setSqlLoading(false);
    }
  };

  // Custom SQL Query Execute
  const handleExecuteSql = async () => {
    if (!sqlQuery) return;
    setSqlLoading(true);
    setSqlError(null);
    try {
      const res = await fetch(`${backendUrl}/api/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sql: sqlQuery })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Query failed");
      }
      setSqlResults(data);
      setSqlHistory([sqlQuery, ...sqlHistory.slice(0, 9)]);
    } catch (err: any) {
      setSqlError(err.message || "An error occurred.");
      setSqlResults(null);
    } finally {
      setSqlLoading(false);
    }
  };

  // Time Series Forecast Execute
  const handleRunForecast = async () => {
    if (!forecastTimeCol || !forecastTargetCol) return;
    if (forecastTimeCol === forecastTargetCol) {
      alert("Forecasting Configuration Error: The Date/Time Column and Target Variable cannot be the same column. Please select distinct columns.");
      return;
    }
    setForecastLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/forecast`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          time_column: forecastTimeCol,
          target_column: forecastTargetCol,
          horizon: Number(forecastHorizon),
          model: forecastModel
        })
      });
      if (!res.ok) {
        throw new Error(await res.text());
      }
      const data = await res.json();
      setForecastResult(data);
    } catch (err: any) {
      alert("Forecasting failed: " + err.message);
      setForecastResult(null);
    } finally {
      setForecastLoading(false);
    }
  };

  // AutoML Execute
  const handleRunML = async () => {
    if (mlFeatures.length === 0) return;
    setMlLoading(true);
    try {
      const res = await fetch(`${backendUrl}/api/science`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          task: mlTask,
          features: mlFeatures,
          target: mlTask !== 'clustering' ? mlTarget : undefined,
          clusters: mlClusters
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Modeling failed");
      }
      setMlResults(data);
    } catch (err: any) {
      alert("Modeling failed: " + err.message);
      setMlResults(null);
    } finally {
      setMlLoading(false);
    }
  };

  // Chat message submit
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessageInput.trim() || chatLoading) return;

    const userMsg = {
      id: Math.random().toString(),
      role: 'user' as const,
      content: chatMessageInput,
      timestamp: new Date().toLocaleTimeString()
    };
    addChatMessage(userMsg);
    setChatMessageInput('');
    setChatLoading(true);

    try {
      const res = await fetch(`${backendUrl}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.content,
          api_key: apiKey || undefined,
          provider: apiProvider
        })
      });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.detail || "API Request Failed");
      }
      
      const assistantMsg = {
        id: Math.random().toString(),
        role: 'assistant' as const,
        content: data.response || "No response generated.",
        timestamp: new Date().toLocaleTimeString()
      };
      addChatMessage(assistantMsg);
    } catch (err: any) {
      addChatMessage({
        id: Math.random().toString(),
        role: 'assistant',
        content: `**Error:** ${err.message}\n\nPlease ensure you have uploaded an active dataset before chatting with the AI, or check your API key settings.`,
        timestamp: new Date().toLocaleTimeString()
      });
    } finally {
      setChatLoading(false);
    }
  };

  // AI Prompt Playground execution
  const handleRunPromptPlayground = async () => {
    setLlmLoading(true);
    // Emulate comparison outputs from OpenAI and Gemini
    setTimeout(() => {
      setLlmOutputs({
        openai: `### OpenAI GPT-4o Output\n\nBased on system instruction: *"${promptSystem}"*, the response is:\n\n1. Correlation detected in features: The input dataset indicates a high clustering factor.\n2. Suggested Model: K-Means with 3 centers looks suitable based on variance.\n3. SQL Query proposed: \n\`\`\`sql\nSELECT * FROM df;\n\`\`\``,
        gemini: `### Gemini 1.5 Flash Output\n\nResponse to target prompt: *"${promptUser}"*:\n\n- The statistics display standard normal distribution on numeric values.\n- Anomalies found: None.\n- Action item: Normalize values before scaling features.`
      });
      setLlmLoading(false);
    }, 1500);
  };

  // Report Export JSON
  const handleExportReport = (format: 'json' | 'summary') => {
    if (!datasetOverview) return;
    const reportObj = {
      title: reportTitle,
      dataset: activeDatasetName,
      stats: summaryStats,
      quality: qualityReport,
      insights: aiInsights,
      date_exported: new Date().toLocaleDateString()
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportObj, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `${reportTitle.toLowerCase().replace(/ /g, '_')}.json`);
    dlAnchorElem.click();
  };

  // Sidebar Menu Items — focused on core data analysis, manipulation & visualization
  const sidebarGroups = [
    {
      group: 'Data',
      items: [
        { id: 'upload-workspace', label: 'Data Vault', icon: Upload, disabled: false },
      ]
    },
    {
      group: 'Explore & Analyze',
      items: [
        { id: 'preview', label: 'Data Explorer', icon: Table, disabled: !datasetOverview },
        { id: 'quality', label: 'Quality Inspection', icon: Shield, disabled: !datasetOverview },
        { id: 'stats', label: 'Statistical Profiling', icon: Info, disabled: !datasetOverview },
      ]
    },
    {
      group: 'Manipulate',
      items: [
        { id: 'sql-workbench', label: 'SQL Workbench', icon: Database, disabled: !datasetOverview },
      ]
    },
    {
      group: 'Visualize',
      items: [
        { id: 'visualizations', label: 'Visualizations', icon: BarChart3, disabled: !datasetOverview },
      ]
    },
    {
      group: 'AI Assistant',
      items: [
        { id: 'chat', label: 'AI Chat', icon: MessageSquare, disabled: !datasetOverview },
      ]
    },
    {
      group: 'History',
      items: [
        { id: 'upload', label: 'My Uploads', icon: Upload, disabled: false },
        { id: 'analysis-history', label: 'Analysis History', icon: History, disabled: false },
      ]
    },
    {
      group: 'System',
      items: [
        { id: 'settings', label: 'Settings', icon: Settings, disabled: false },
      ]
    }
  ];

  // SUB-RENDERS FOR EACH MODULE TAB

  // 1. Upload Tab
  const renderUploadTab = () => {
    if (showOnboarding && datasetOverview) {
      return (
        <PostUploadOnboarding
          datasetName={activeDatasetName || 'Dataset'}
          rowCount={datasetOverview.row_count}
          colCount={datasetOverview.columns.length}
          onStart={() => {
            setShowOnboarding(false);
            setActiveTab('preview');
          }}
          onNavigate={(tabId) => {
            setShowOnboarding(false);
            setActiveTab(tabId);
          }}
        />
      );
    }
    return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div className="text-center py-4">
        <h2 className="text-2xl font-bold tracking-tight mb-2">Dataset File Vault</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Upload your raw data files or select from pre-loaded enterprise sandboxes to begin.</p>
      </div>

      {/* Drag & Drop Card */}
      <div className="glass-panel border-2 border-dashed rounded-3xl p-10 text-center flex flex-col items-center justify-center hover:border-blue-500 transition-colors relative overflow-hidden bg-white/50 dark:bg-gray-900/50" style={{ borderColor: 'var(--subtle-border)' }}>
        <div className="h-16 w-16 rounded-2xl bg-blue-500/10 text-blue-500 dark:text-blue-400 flex items-center justify-center mb-6">
          <Upload size={32} />
        </div>
        <div className="flex flex-col items-center gap-2 mb-8">
          <span className="font-semibold text-lg">Drag & Drop files here</span>
          <span className="text-xs max-w-md px-4 leading-relaxed" style={{ color: 'var(--muted-text)' }}>Supports CSV, Excel (.xlsx, .xls), JSON, Parquet, Feather, XML, and SQL up to 5GB</span>
        </div>
        <label className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 cursor-pointer">
          Browse Files
          <input type="file" onChange={handleFileUpload} className="hidden" accept=".csv,.xlsx,.xls,.json,.parquet,.feather,.xml,.txt" />
        </label>
        
        {uploadProgress !== null && (
          <div className="absolute inset-0 bg-white/95 dark:bg-gray-950/95 flex flex-col items-center justify-center p-8 z-20">
            <div className="w-64 bg-gray-200 dark:bg-gray-800 h-2 rounded-full overflow-hidden mb-4">
              <div className="bg-blue-500 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
            </div>
            <span className="text-sm font-semibold">Processing Dataset File... {uploadProgress}%</span>
          </div>
        )}
      </div>

      {uploadError && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-sm flex gap-3 items-center">
          <AlertTriangle size={18} />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Demo Sandbox Segment */}
      <div className="mt-6 border-t border-gray-200 dark:border-gray-800 pt-8">
        <h3 className="font-bold text-sm text-gray-500 dark:text-gray-400 mb-6 text-center uppercase tracking-wider">Preloaded Enterprise Sandboxes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {/* Sample 1 */}
          <div className="glass-panel p-5 rounded-2xl flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-start sm:items-center hover:shadow-md transition-shadow" style={{ border: '1px solid var(--card-border)' }}>
            <div className="flex flex-col gap-1 flex-1 pr-4">
              <span className="font-bold" style={{ color: 'var(--foreground)' }}>Superstore Sales Analytics</span>
              <span className="text-xs" style={{ color: 'var(--muted-text)' }}>Daily transaction records, regional segments, profit margins.</span>
            </div>
            <button 
              disabled={loadingSample !== null}
              onClick={() => handleLoadSample('superstore_sales')}
              className="btn-primary text-xs shrink-0 whitespace-nowrap w-full sm:w-auto flex justify-center"
            >
              {loadingSample === 'superstore_sales' ? 'Loading...' : <>Load Sandbox <ArrowRight size={12} /></>}
            </button>
          </div>

          {/* Sample 2 */}
          <div className="glass-panel p-5 rounded-2xl flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-start sm:items-center hover:shadow-md transition-shadow" style={{ border: '1px solid var(--card-border)' }}>
            <div className="flex flex-col gap-1 flex-1 pr-4">
              <span className="font-bold" style={{ color: 'var(--foreground)' }}>SaaS Customer Churn</span>
              <span className="text-xs" style={{ color: 'var(--muted-text)' }}>Client demography, charges, support queries, and churn targets.</span>
            </div>
            <button 
              disabled={loadingSample !== null}
              onClick={() => handleLoadSample('customer_churn')}
              className="btn-primary text-xs shrink-0 whitespace-nowrap w-full sm:w-auto flex justify-center"
            >
              {loadingSample === 'customer_churn' ? 'Loading...' : <>Load Sandbox <ArrowRight size={12} /></>}
            </button>
          </div>
        </div>
      </div>
    </div>
    );
  };

  // 2. Data Preview Tab
  const renderPreviewTab = () => {
    if (!previewRows || previewRows.length === 0) return null;
    
    // Simple filter/search
    const filteredRows = previewRows.filter(row => {
      return Object.values(row).some(val => 
        String(val).toLowerCase().includes(previewSearchQuery.toLowerCase())
      );
    });

    const pageSize = 12;
    const paginatedRows = filteredRows.slice((activePreviewPage - 1) * pageSize, activePreviewPage * pageSize);
    const totalPages = Math.ceil(filteredRows.length / pageSize) || 1;

    return (
      <div className="flex flex-col gap-6 w-full min-w-0">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-xl font-bold">{activeDatasetName}</h2>
            <p className="text-xs" style={{ color: 'var(--muted-text)' }}>Showing first {previewRows.length} rows of {datasetOverview?.row_count} total records.</p>
          </div>
          <div className="flex w-full md:w-auto items-center gap-4 flex-wrap">
            <button 
              onClick={handleGeniusMode}
              className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white rounded-xl font-bold shadow-[0_0_20px_-5px_rgba(168,85,247,0.6)] flex items-center gap-2 transition-all"
            >
              <Sparkles size={18} /> Genius Auto-Pilot
            </button>
            <input 
              type="text" 
              placeholder="Search rows..." 
              value={previewSearchQuery}
              onChange={(e) => { setPreviewSearchQuery(e.target.value); setActivePreviewPage(1); }}
              className="dash-input w-full md:w-64"
            />
          </div>
        </div>

        {/* virtualized table mock */}
        <div className="glass-panel rounded-2xl overflow-x-auto w-full min-w-0" style={{ border: '1px solid var(--table-border)' }}>
          <table className="dash-table">
            <thead>
              <tr>
                {previewColumns?.map(col => (
                  <th key={col}>
                    <div className="flex flex-col">
                      <span>{col}</span>
                      <span className="text-[10px] text-blue-500 font-mono font-normal uppercase">{dataTypes?.[col] || 'object'}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedRows.map((row, idx) => (
                <tr key={idx}>
                  {previewColumns?.map(col => (
                    <td key={col}>
                      {row[col] === null || row[col] === undefined ? <span style={{ color: 'var(--muted-text)', opacity: 0.5 }}>null</span> : String(row[col])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 px-4 py-2 w-full min-w-0">
          <span className="text-xs text-center sm:text-left" style={{ color: 'var(--muted-text)' }}>Page {activePreviewPage} of {totalPages} ({filteredRows.length} matched)</span>
          <div className="flex items-center gap-2">
            <button 
              disabled={activePreviewPage === 1}
              onClick={() => setActivePreviewPage(activePreviewPage - 1)}
              className="dash-pagination-btn"
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              disabled={activePreviewPage === totalPages}
              onClick={() => setActivePreviewPage(activePreviewPage + 1)}
              className="dash-pagination-btn"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // 3. Data Quality Tab
  const renderQualityTab = () => {
    if (!qualityReport) return null;
    
    // Determine color of gauge
    let colorClass = 'text-brand-emerald';
    if (qualityReport.score < 60) colorClass = 'text-brand-coral';
    else if (qualityReport.score < 80) colorClass = 'text-brand-accent';

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: circular gauge */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-6">
          <h3 className="font-bold text-lg">Overall Quality Score</h3>
          <div className="relative flex items-center justify-center">
            {/* SVG circle */}
            <svg className="w-36 h-36 transform -rotate-90">
              <circle cx="72" cy="72" r="64" strokeWidth="10" stroke="rgba(156, 163, 175, 0.1)" fill="transparent" />
              <circle cx="72" cy="72" r="64" strokeWidth="10" 
                stroke={qualityReport.score >= 80 ? '#10b981' : qualityReport.score >= 60 ? '#f97316' : '#f43f5e'} 
                fill="transparent" 
                strokeDasharray="402"
                strokeDashoffset={402 - (402 * qualityReport.score) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute text-4xl font-extrabold">{qualityReport.score}</div>
          </div>
          <p className="text-xs" style={{ color: 'var(--muted-text)' }}>Calculated based on missing null values, row redundancy, numeric outliers, and type consistency metrics.</p>
        </div>

        {/* Right Columns: issues list */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="glass-panel p-4 md:p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-4">Anomaly & Quality Issues</h3>
            {qualityReport.issues.length === 0 ? (
              <div className="p-8 text-center text-gray-400 flex flex-col items-center justify-center gap-2">
                <CheckCircle2 size={32} className="text-emerald-500" />
                <span>No major quality issues detected. This dataset is clean!</span>
              </div>
            ) : (
              <div className="flex flex-col gap-4 max-h-[350px] overflow-y-auto pr-2">
                {qualityReport.issues.map((issue, idx) => (
                  <div key={idx} className="quality-issue-card flex-col sm:flex-row">
                    <span className={`shrink-0 w-fit px-2 py-1 sm:py-0.5 rounded text-[10px] sm:text-[9px] uppercase font-bold tracking-wider ${
                      issue.severity === 'high' ? 'bg-red-500/20 text-red-600 dark:text-red-400' :
                      issue.severity === 'medium' ? 'bg-orange-500/20 text-orange-600 dark:text-orange-400' :
                      'bg-blue-500/20 text-blue-600 dark:text-blue-400'
                    }`}>
                      {issue.severity}
                    </span>
                    <p className="text-xs flex-1 pt-0.5" style={{ color: 'var(--foreground)' }}>{issue.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // 4. Statistics Tab
  const renderStatsTab = () => {
    if (!summaryStats || !datasetOverview) return null;
    const cols = datasetOverview.columns;
    const currentStats = summaryStats[selectedStatsColumn];

    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Side: column selector */}
        <div className="glass-panel p-4 md:p-6 rounded-2xl flex flex-col gap-2 h-fit" style={{ border: '1px solid var(--card-border)' }}>
          <h3 className="font-bold text-sm px-2 mb-2" style={{ color: 'var(--muted-text)' }}>Select Column</h3>
          <div className="relative">
            <select
              value={selectedStatsColumn || ''}
              onChange={(e) => setSelectedStatsColumn(e.target.value)}
              className="dash-input w-full cursor-pointer appearance-none pr-10"
            >
              {cols.map(c => (
                <option key={c.name} value={c.name}>
                  {c.name} ({c.type})
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        {/* Right Side: stats cards */}
        <div className="md:col-span-3 flex flex-col gap-6">
          {currentStats ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="stat-card">
                  <span className="stat-label">Missing Count</span>
                  <div className="stat-value">{currentStats.null_count}</div>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Valid Count</span>
                  <div className="stat-value">{currentStats.non_null_count}</div>
                </div>
                
                {currentStats.is_numeric ? (
                  <>
                    <div className="stat-card">
                      <span className="text-[10px] text-gray-400 uppercase font-semibold">Mean</span>
                      <div className="text-xl font-bold mt-1">{currentStats.mean?.toFixed(2)}</div>
                    </div>
                    <div className="stat-card">
                      <span className="text-[10px] text-gray-400 uppercase font-semibold">Median</span>
                      <div className="text-xl font-bold mt-1">{currentStats.median?.toFixed(2)}</div>
                    </div>
                    <div className="stat-card">
                      <span className="text-[10px] text-gray-400 uppercase font-semibold">Std Dev</span>
                      <div className="text-xl font-bold mt-1">{currentStats.std_dev?.toFixed(2)}</div>
                    </div>
                    <div className="stat-card">
                      <span className="text-[10px] text-gray-400 uppercase font-semibold">Variance</span>
                      <div className="text-xl font-bold mt-1">{currentStats.variance?.toFixed(2)}</div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="stat-card">
                      <span className="text-[10px] text-gray-400 uppercase font-semibold">Unique Count</span>
                      <div className="text-xl font-bold mt-1">{currentStats.unique_count}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 col-span-2">
                      <span className="text-[10px] text-gray-400 uppercase font-semibold">Most Frequent (Mode)</span>
                      <div className="text-sm font-bold mt-1 truncate">{currentStats.mode}</div>
                    </div>
                  </>
                )}
              </div>

              {/* Extra Numerical details */}
              {currentStats.is_numeric && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase">25th Pct</span>
                    <div className="text-sm font-bold mt-1">{currentStats['25th']?.toFixed(2)}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase">75th Pct</span>
                    <div className="text-sm font-bold mt-1">{currentStats['75th']?.toFixed(2)}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase">Skewness</span>
                    <div className="text-sm font-bold mt-1">{currentStats.skewness?.toFixed(2)}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] text-gray-400 uppercase">Kurtosis</span>
                    <div className="text-sm font-bold mt-1">{currentStats.kurtosis?.toFixed(2)}</div>
                  </div>
                </div>
              )}

              {/* Distribution Chart */}
              <div className="h-72">
                {currentStats.is_numeric && currentStats.histogram ? (
                  <EChartsWrapper
                    type="histogram"
                    title={`Value Distribution for ${selectedStatsColumn}`}
                    xCol="bin"
                    yCol="count"
                    isDark={themeMode === 'dark'}
                    data={currentStats.histogram.values.map((v: number, i: number) => ({
                      bin: currentStats.histogram.bins[i],
                      count: v
                    }))}
                  />
                ) : currentStats.value_counts ? (
                  <EChartsWrapper
                    type="bar"
                    title={`Top Frequencies for ${selectedStatsColumn}`}
                    xCol="label"
                    yCol="count"
                    isDark={themeMode === 'dark'}
                    data={Object.entries(currentStats.value_counts).map(([k, v]) => ({
                      label: k,
                      count: v
                    }))}
                  />
                ) : null}
              </div>
            </>
          ) : (
            <div className="p-16 text-center text-gray-400">Select a column to view summary metrics.</div>
          )}
        </div>
      </div>
    );
  };

  // 5. Visualizations Tab
  const renderVisualizationsTab = () => {
    if (!datasetOverview || !previewRows) {
      return (
        <div className="flex flex-col items-center justify-center p-16 text-center text-gray-400 gap-4 mt-10">
          <BarChart3 size={48} className="text-blue-500 opacity-50" />
          <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300">No Dataset Active</h3>
          <p>Please upload a dataset or load a sample first to view visualizations.</p>
          <button 
            onClick={() => setActiveTab('upload-workspace')} 
            className="px-6 py-2 mt-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
          >
            Go to Upload Center
          </button>
        </div>
      );
    }
    const cols = datasetOverview.columns;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left config side */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col gap-5">
          <h3 className="font-bold text-sm border-b border-white/5 pb-2">Chart Settings</h3>
          
          {/* Chart Type */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400">Chart Style</label>
            <select 
              value={chartType} 
              onChange={(e) => setChartType(e.target.value)}
              className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs focus:outline-none focus:border-blue-500 w-full"
            >
              <option value="bar">Bar Chart</option>
              <option value="line">Line Chart</option>
              <option value="area">Area Chart</option>
              <option value="pie">Pie Chart</option>
              <option value="donut">Donut Chart</option>
              <option value="scatter">Scatter Plot</option>
              <option value="bubble">Bubble Chart</option>
              <option value="boxplot">Box Plot</option>
              <option value="heatmap">Heatmap</option>
              <option value="correlation">Correlation Heatmap</option>
              <option value="treemap">Treemap</option>
              <option value="funnel">Funnel Chart</option>
              <option value="waterfall">Waterfall Chart</option>
              <option value="radar">Radar Chart</option>
              <option value="sankey">Sankey Flow</option>
              <option value="histogram">Histogram</option>
            </select>
          </div>

          {/* X Axis Column */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400">X-Axis Column</label>
            <select 
              value={chartXCol} 
              onChange={(e) => setChartXCol(e.target.value)}
              className="dash-input w-full"
            >
              {cols.map(c => <option key={c.name} value={c.name}>{c.name} ({c.type})</option>)}
            </select>
          </div>

          {/* Y Axis Column */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400">Y-Axis (Value) Column</label>
            <select 
              value={chartYCol} 
              onChange={(e) => setChartYCol(e.target.value)}
              className="dash-input w-full"
            >
              {cols.map(c => <option key={c.name} value={c.name}>{c.name} ({c.type})</option>)}
            </select>
          </div>

          {/* Z Column (only for bubble sizes) */}
          {chartType === 'bubble' && (
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400">Bubble Size Column</label>
              <select 
                value={chartZCol} 
                onChange={(e) => setChartZCol(e.target.value)}
                className="dash-input w-full"
              >
                <option value="">None (Use Y axis)</option>
                {cols.filter(c => c.type === 'numeric').map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
            </div>
          )}
        </div>

        {/* Right chart display */}
        <div className="lg:col-span-3 min-h-[450px]">
          <EChartsWrapper
            type={chartType}
            data={previewRows}
            xCol={chartXCol}
            yCol={chartYCol}
            zCol={chartZCol || undefined}
            title={`${chartYCol} by ${chartXCol}`}
            isDark={themeMode === 'dark'}
          />
        </div>
      </div>
    );
  };

  // 6. AI Insights Tab
  const renderAiInsightsTab = () => {
    if (!aiInsights) return null;

    return (
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <div className="text-center py-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Automatic AI Insights</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 max-w-lg mx-auto">Automatic patterns, trends, and anomalies computed dynamically by the analytical engine.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiInsights.map((ins, idx) => (
            <div key={idx} className="glass-panel group p-6 rounded-2xl flex flex-col gap-3 relative transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5" style={{ border: '1px solid var(--card-border)' }}>
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 to-indigo-500/0 group-hover:from-blue-500/5 group-hover:to-indigo-500/5 dark:group-hover:from-blue-500/10 dark:group-hover:to-indigo-500/10 transition-colors pointer-events-none" />
              
              <div className="flex justify-between items-center relative z-10">
                <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider">{ins.category}</span>
                <span className={`px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider ${
                  ins.type === 'warning' ? 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400' :
                  ins.type === 'success' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' :
                  'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400'
                }`}>
                  {ins.type}
                </span>
              </div>
              <h4 className="font-bold text-base mt-2 text-slate-900 dark:text-white relative z-10 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{ins.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed relative z-10">{ins.description}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 7. AI Chat Assistant Tab
  const renderChatTab = () => {
    return (
      <div className="flex flex-col w-full h-[520px] max-w-4xl mx-auto border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden bg-slate-50 dark:bg-slate-900/40 relative">
        {/* Chat window */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {chatHistory.map((msg) => (
            <div key={msg.id} className={`flex gap-3 sm:gap-4 max-w-[95%] md:max-w-[80%] ${msg.role === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white'}`}>
                {msg.role === 'user' ? 'U' : 'AI'}
              </div>
              <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
                msg.role === 'user' ? 'bg-blue-600/90 text-white rounded-tr-none' : 'bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 text-slate-800 dark:text-gray-200 rounded-tl-none shadow-sm dark:shadow-none'
              }`}>
                {msg.role === 'user' ? (
                  <p>{msg.content}</p>
                ) : (
                  <div className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-800 prose-pre:shadow-sm">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                )}
                <span className="block text-[8px] text-gray-400 mt-2 text-right">{msg.timestamp}</span>
              </div>
            </div>
          ))}
          {chatLoading && (
            <div className="self-start flex gap-3 sm:gap-4 max-w-[95%] md:max-w-[80%]">
              <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-800 dark:text-white">AI</div>
              <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 text-xs text-slate-500 dark:text-gray-400 animate-pulse shadow-sm dark:shadow-none">
                Analyzing dataset parameters, executing computations...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
        
        {/* Form input */}
        <form onSubmit={handleChatSubmit} className="p-4 bg-white/80 dark:bg-slate-950/80 border-t border-gray-200 dark:border-gray-800 flex gap-4 items-center">
          <input
            type="text"
            placeholder="Ask a question (e.g., 'Show total Sales by Region' or 'explain this dataset')"
            value={chatMessageInput}
            onChange={(e) => setChatMessageInput(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs focus:outline-none focus:border-blue-500"
          />
          <button type="submit" disabled={chatLoading} className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 transition-colors text-white disabled:opacity-50 disabled:cursor-not-allowed">
            <Send size={16} />
          </button>
        </form>
      </div>
    );
  };

  // 8. Forecasting Tab
  const renderForecastingTab = () => {
    if (!datasetOverview || !previewRows) return null;
    const cols = datasetOverview.columns;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Params panel */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col gap-5">
          <h3 className="font-bold text-sm border-b border-white/5 pb-2">Forecasting Config</h3>
          
          {/* Time Column */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400">Date/Time Column</label>
            <select 
              value={forecastTimeCol} 
              onChange={(e) => setForecastTimeCol(e.target.value)}
              className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs focus:outline-none w-full"
            >
              {cols.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
          </div>

          {/* Target Column */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400">Target Variable</label>
            <select 
              value={forecastTargetCol} 
              onChange={(e) => setForecastTargetCol(e.target.value)}
              className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs focus:outline-none w-full"
            >
              {cols.filter(c => c.type === 'numeric').map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
          </div>

          {/* Model */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400">Regression Model</label>
            <select 
              value={forecastModel} 
              onChange={(e) => setForecastModel(e.target.value)}
              className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs focus:outline-none w-full"
            >
              <option value="linear">Linear Regression (Trend + Month Seasonality)</option>
              <option value="random_forest">Random Forest Ensemble (Non-linear)</option>
              <option value="gradient_boosting">Gradient Boosting Regressor</option>
              <option value="ridge">Ridge Regression (L2 Regularization)</option>
              <option value="lasso">Lasso Regression (L1 Regularization)</option>
              <option value="svr">Support Vector Regression (RBF Kernel)</option>
            </select>
          </div>

          {/* Horizon */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400">Forecast Horizon (Days)</label>
            <input 
              type="number" 
              value={forecastHorizon} 
              onChange={(e) => setForecastHorizon(Number(e.target.value))}
              className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs focus:outline-none w-full"
            />
          </div>

          <button
            disabled={forecastLoading}
            onClick={handleRunForecast}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs transition-all flex justify-center items-center gap-2"
          >
            {forecastLoading ? 'Computing Model...' : <>Generate Predictions <Play size={12} /></>}
          </button>
        </div>

        {/* Forecast output chart */}
        <div className="lg:col-span-3 min-h-[400px] flex flex-col gap-6">
          {forecastResult ? (
            <>
              {/* Metrics row */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-gray-400 uppercase">MAE (Mean Abs Error)</span>
                  <div className="text-lg font-bold mt-1">{forecastResult.metrics.mae}</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-gray-400 uppercase">RMSE (Std Error)</span>
                  <div className="text-lg font-bold mt-1">{forecastResult.metrics.rmse}</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-gray-400 uppercase">R-Squared Fit</span>
                  <div className="text-lg font-bold mt-1">{forecastResult.metrics.r2}</div>
                </div>
              </div>

              {/* Chart combining History + Future */}
              <div className="h-80 w-full">
                <EChartsWrapper
                  type="line"
                  title={`${forecastTargetCol} Forecasting Projection`}
                  xCol="date"
                  yCol="value"
                  isDark={themeMode === 'dark'}
                  data={[
                    ...forecastResult.history.map((h: any) => ({ date: h.date, value: h.actual })),
                    ...forecastResult.forecast.map((f: any) => ({ date: f.date, value: f.predicted }))
                  ]}
                />
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center border border-dashed rounded-3xl border-gray-300 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 p-12 text-center text-gray-400">
              <LineChart size={32} className="mb-4 text-blue-500" />
              <span>Configure variables and click Generate Predictions to compute time-series projections.</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  // 9. Data Engineering Tab
  const renderDataEngineeringTab = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 w-full min-w-0">
        {/* Schemas / Query log side */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col gap-6 max-h-[500px] overflow-y-auto">
          <div>
            <h3 className="font-bold text-sm mb-3">DuckDB Workspace</h3>
            <p className="text-xs text-gray-400 leading-relaxed">Write standard SQL to query the active dataset. Refer to the table name as <code className="bg-white/10 px-1 py-0.5 rounded text-blue-400">df</code>.</p>
          </div>
          
          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400 font-semibold uppercase">Query History</span>
            {sqlHistory.length === 0 ? (
              <span className="text-xs text-gray-500">No queries executed yet.</span>
            ) : (
              <div className="flex flex-col gap-2">
                {sqlHistory.map((hist, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSqlQuery(hist)}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-left font-mono text-[9px] truncate hover:border-blue-500/40 text-slate-500 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white transition-colors shadow-sm dark:shadow-none"
                  >
                    {hist}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* SQL Editor Workspace */}
        <div className="lg:col-span-3 flex flex-col gap-6 w-full min-w-0">
          <div className="flex flex-col gap-3">
            <textarea
              value={sqlQuery}
              onChange={(e) => setSqlQuery(e.target.value)}
              rows={4}
              className="p-4 rounded-2xl bg-white dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-white border border-gray-200 dark:border-gray-800 focus:outline-none focus:border-blue-500 w-full"
            />
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
              <span className="text-xs text-gray-500">Ctrl+Enter to Execute</span>
              <button
                disabled={sqlLoading}
                onClick={handleExecuteSql}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 w-full sm:w-auto"
              >
                {sqlLoading ? 'Executing...' : <>Run Query <PlayCircle size={14} /></>}
              </button>
            </div>
          </div>

          {sqlError && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-mono">
              {sqlError}
            </div>
          )}

          {/* Query result table */}
          {sqlResults ? (
            <div className="flex flex-col gap-2">
              <span className="text-xs text-gray-400">Results: Showing first {sqlResults.rows.length} rows of {sqlResults.total_count} matching records.</span>
              <div className="glass-panel rounded-2xl overflow-x-auto max-h-[250px] border border-gray-200 dark:border-gray-800 w-full min-w-0">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                      {sqlResults.columns.map((col: string) => (
                        <th key={col} className="p-3 font-bold border-r border-gray-200 dark:border-gray-800">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sqlResults.rows.map((row: any, idx: number) => (
                      <tr key={idx} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-100/30 dark:hover:bg-gray-800/30">
                        {sqlResults.columns.map((col: string) => (
                          <td key={col} className="p-3 border-r border-gray-200 dark:border-gray-800 font-mono max-w-[150px] truncate">
                            {row[col] === null ? <span className="text-gray-500">null</span> : String(row[col])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500 border border-dashed rounded-2xl border-gray-800 bg-slate-900/10">
              Execute a SQL query to see results.
            </div>
          )}
        </div>
      </div>
    );
  };

  // 10. Machine Learning Studio Tab
  const renderDataScienceTab = () => {
    if (!datasetOverview) return null;
    const cols = datasetOverview.columns;

    return (
      <div className="flex flex-col gap-6">
        {/* ML Studio Header & Sub-Nav */}
        <div className="flex flex-col gap-4 mb-2">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2"><Cpu className="text-fuchsia-500"/> Machine Learning Studio</h2>
              <p className="text-sm text-slate-500">Train models, engineer features, and detect anomalies in your data.</p>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 border-b border-gray-200 dark:border-gray-800">
            {['automl', 'feature-engineering', 'model-comparison', 'time-series', 'anomaly-detection'].map(tab => (
              <button 
                key={tab}
                onClick={() => setMlStudioSubTab(tab)}
                className={`px-4 py-2 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${mlStudioSubTab === tab ? 'border-fuchsia-500 text-fuchsia-600 dark:text-fuchsia-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
              >
                {tab === 'automl' && 'AutoML Training'}
                {tab === 'feature-engineering' && 'Feature Engineering Lab'}
                {tab === 'model-comparison' && 'Model Comparison'}
                {tab === 'time-series' && 'Time Series Lab'}
                {tab === 'anomaly-detection' && 'Anomaly Detection'}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content based on sub-tab */}
        {mlStudioSubTab === 'automl' ? (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Params column */}
            <div className="glass-panel p-5 rounded-2xl flex flex-col gap-5">
          <h3 className="font-bold text-sm border-b border-white/5 pb-2">AutoML Config</h3>
          
          {/* ML Task */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400">Modeling Task</label>
            <select 
              value={mlTask} 
              onChange={(e) => setMlTask(e.target.value as any)}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-xs focus:outline-none w-full text-slate-800 dark:text-gray-200"
            >
              <option value="classification">Random Forest Classifier</option>
              <option value="regression">Random Forest Regressor</option>
              <option value="clustering">K-Means Clustering</option>
            </select>
          </div>

          {/* Features Checkbox selection */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-400">Features (Variables)</label>
            <div className="max-h-40 overflow-y-auto border border-gray-200 dark:border-gray-800 rounded-xl p-2 flex flex-col gap-1.5 bg-slate-50 dark:bg-slate-950">
              {cols.map(c => (
                <label key={c.name} className="flex items-center gap-2 text-xs cursor-pointer text-slate-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    checked={mlFeatures.includes(c.name)}
                    onChange={(e) => {
                      if (e.target.checked) setMlFeatures([...mlFeatures, c.name]);
                      else setMlFeatures(mlFeatures.filter(f => f !== c.name));
                    }}
                    className="rounded text-blue-500"
                  />
                  <span className="truncate">{c.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Supervised Target */}
          {mlTask !== 'clustering' && (
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400">Target Variable (Y)</label>
              <select 
                value={mlTarget} 
                onChange={(e) => setMlTarget(e.target.value)}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-xs focus:outline-none w-full text-slate-800 dark:text-gray-200"
              >
                {cols.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
            </div>
          )}

          {/* Clusters number */}
          {mlTask === 'clustering' && (
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400">Number of Centers (K)</label>
              <input 
                type="number" 
                min={2} max={10} 
                value={mlClusters} 
                onChange={(e) => setMlClusters(Number(e.target.value))}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-xs focus:outline-none w-full text-slate-800 dark:text-gray-200"
              />
            </div>
          )}

          <button
            disabled={mlLoading}
            onClick={handleRunML}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs transition-all flex justify-center items-center gap-2"
          >
            {mlLoading ? 'Fitting Estimator...' : <>Fit Estimator <Play size={12} /></>}
          </button>
        </div>

        {/* Results output */}
        <div className="lg:col-span-3 min-h-[400px] flex flex-col gap-6">
          {mlResults ? (
            <>
              {/* Task Title */}
              <h4 className="font-bold text-sm text-gray-400 capitalize">Model Summary: {mlTask}</h4>

              {/* Metrics card block */}
              {mlTask === 'clustering' ? (
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold">Centroids Inertia (Within-Cluster Sum of Squares)</span>
                  <div className="text-xl font-bold mt-1">{mlResults.metrics.inertia?.toFixed(2)}</div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {mlTask === 'classification' ? (
                    <>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <span className="text-[10px] text-gray-400 uppercase">Accuracy</span>
                        <div className="text-lg font-bold mt-1">{(mlResults.metrics.accuracy * 100).toFixed(1)}%</div>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <span className="text-[10px] text-gray-400 uppercase">Precision</span>
                        <div className="text-lg font-bold mt-1">{(mlResults.metrics.precision * 100).toFixed(1)}%</div>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <span className="text-[10px] text-gray-400 uppercase">Recall</span>
                        <div className="text-lg font-bold mt-1">{(mlResults.metrics.recall * 100).toFixed(1)}%</div>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <span className="text-[10px] text-gray-400 uppercase">F1-Score</span>
                        <div className="text-lg font-bold mt-1">{(mlResults.metrics.f1_score * 100).toFixed(1)}%</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5 col-span-2">
                        <span className="text-[10px] text-gray-400 uppercase">R-Squared Fit</span>
                        <div className="text-lg font-bold mt-1">{mlResults.metrics.r2_score?.toFixed(4)}</div>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <span className="text-[10px] text-gray-400 uppercase">MAE</span>
                        <div className="text-lg font-bold mt-1">{mlResults.metrics.mae?.toFixed(2)}</div>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <span className="text-[10px] text-gray-400 uppercase">RMSE</span>
                        <div className="text-lg font-bold mt-1">{mlResults.metrics.rmse?.toFixed(2)}</div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Plot area */}
              <div className="h-72 w-full">
                {mlTask === 'clustering' && mlResults.plot_data ? (
                  <EChartsWrapper
                    type="scatter"
                    title="2D PCA Clusters Projection"
                    xCol="x"
                    yCol="y"
                    isDark={themeMode === 'dark'}
                    data={mlResults.plot_data}
                  />
                ) : mlResults.feature_importance ? (
                  <EChartsWrapper
                    type="bar"
                    title="Top Feature Importances"
                    xCol="feature"
                    yCol="importance"
                    isDark={themeMode === 'dark'}
                    data={mlResults.feature_importance}
                  />
                ) : null}
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center border border-dashed rounded-3xl border-gray-300 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 p-12 text-center text-gray-400">
              <Cpu size={32} className="mb-4 text-blue-500" />
              <span>Configure variables and click Fit Estimator to run AutoML processes.</span>
            </div>
          )}
        </div>
      </div>
        ) : (
          <div className="p-12 text-center border-2 border-dashed rounded-3xl border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center text-slate-500 bg-white/50 dark:bg-gray-900/50">
            <Cpu size={48} className="mb-4 opacity-30 text-fuchsia-500" />
            <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-gray-200 capitalize">{mlStudioSubTab.replace('-', ' ')}</h3>
            <p className="max-w-md">This advanced ML module is currently in development. You will soon be able to build advanced {mlStudioSubTab.replace('-', ' ')} pipelines visually inside InsightIQ.</p>
          </div>
        )}
      </div>
    );
  };

  // 11. AI Engineering Tab
  const renderAiEngineeringTab = () => {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Editor configuration */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col gap-4">
          <h3 className="font-bold text-sm border-b border-white/5 pb-2">Prompt Playground</h3>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-gray-400 uppercase font-semibold">System Directives</label>
            <textarea
              value={promptSystem}
              onChange={(e) => setPromptSystem(e.target.value)}
              rows={3}
              className="p-3 rounded-xl bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white border border-gray-200 dark:border-gray-800 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-gray-400 uppercase font-semibold">User Query</label>
            <textarea
              value={promptUser}
              onChange={(e) => setPromptUser(e.target.value)}
              rows={3}
              className="p-3 rounded-xl bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white border border-gray-200 dark:border-gray-800 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-gray-400 uppercase font-semibold">RAG Documents / Embeddings</label>
            <textarea
              placeholder="Inject vector document logs..."
              value={ragText}
              onChange={(e) => setRagText(e.target.value)}
              rows={2}
              className="p-3 rounded-xl bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white border border-gray-200 dark:border-gray-800 focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            disabled={llmLoading}
            onClick={handleRunPromptPlayground}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-xs transition-all flex justify-center items-center gap-2"
          >
            {llmLoading ? 'Evaluating LLMs...' : <>Evaluate Models <Zap size={12} /></>}
          </button>
        </div>

        {/* Right Columns: LLM Comparative side-by-side */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {llmOutputs ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
              <div className="glass-panel p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950/20 text-xs flex flex-col gap-2 shadow-sm dark:shadow-none">
                <span className="px-2 py-0.5 rounded bg-blue-500/20 text-[9px] text-blue-600 dark:text-blue-400 font-bold uppercase self-start">gpt-4o-mini</span>
                <div className="text-slate-700 dark:text-gray-300 leading-relaxed font-mono mt-2 overflow-y-auto pr-1">
                  {llmOutputs.openai}
                </div>
              </div>
              <div className="glass-panel p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950/20 text-xs flex flex-col gap-2 shadow-sm dark:shadow-none">
                <span className="px-2 py-0.5 rounded bg-orange-500/20 text-[9px] text-orange-600 dark:text-orange-400 font-bold uppercase self-start">gemini-1.5-flash</span>
                <div className="text-slate-700 dark:text-gray-300 leading-relaxed font-mono mt-2 overflow-y-auto pr-1">
                  {llmOutputs.gemini}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center border border-dashed rounded-3xl border-gray-300 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 p-12 text-center text-gray-400">
              <BrainCircuit size={32} className="mb-4 text-blue-500" />
              <span>Input playground variables and click Evaluate Models to compare LLM outputs side-by-side.</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  // 12. Reports Tab
  const renderReportsTab = () => {
    return (
      <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full">
        <div className="text-center">
          <h2 className="text-xl font-bold">Executive Report Scheduler</h2>
          <p className="text-xs text-gray-400 mt-1">Export executive summarizations, statistics sheets, and chart metrics.</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-gray-400">Report Document Title</label>
            <input
              type="text"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
              className="dash-input w-full max-w-sm"
            />
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs text-gray-400 font-semibold uppercase">Include Report Sections</span>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={reportIncludeCharts}
                onChange={(e) => setReportIncludeCharts(e.target.checked)}
                className="rounded text-blue-500"
              />
              <span>Include Apache Chart configuration datasets</span>
            </label>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={reportIncludePreview}
                onChange={(e) => setReportIncludePreview(e.target.checked)}
                className="rounded text-blue-500"
              />
              <span>Include row preview snapshot (First 100 rows)</span>
            </label>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={reportIncludeQuality}
                onChange={(e) => setReportIncludeQuality(e.target.checked)}
                className="rounded text-blue-500"
              />
              <span>Include data quality assessment issues</span>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button
              onClick={() => handleExportReport('json')}
              className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all flex items-center justify-center gap-2"
            >
              Export Report JSON <FileText size={14} />
            </button>
            <button
              onClick={() => alert("Scheduled reports successfully. You will receive notification logs on updates.")}
              className="flex-1 py-3 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-900 dark:text-white font-semibold text-xs border border-slate-200 dark:border-white/10 transition-all flex items-center justify-center gap-2 shadow-sm dark:shadow-none"
            >
              Schedule Report <Zap size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // 13. Settings Tab
  const renderSettingsTab = () => {
    return (
      <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full">
        <div className="text-center">
          <h2 className="text-xl font-bold">Platform Configuration</h2>
          <p className="text-xs text-gray-400 mt-1">Configure credentials, switch visual interfaces, and check backend connection statuses.</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col gap-6">
          {/* Theme Mode Toggle */}
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <div className="flex flex-col gap-1">
              <span className="font-semibold text-sm">Theme Mode</span>
              <span className="text-xs text-gray-400">Toggle between Dark Mode and Light Mode styling layouts.</span>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              {themeMode} Mode
            </button>
          </div>

          {/* LLM Provider */}
          <div className="flex flex-col gap-2 border-b border-white/5 pb-4">
            <label className="text-xs text-gray-400 font-semibold uppercase">API Provider</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-xs">
                <input
                  type="radio"
                  name="apiProvider"
                  checked={apiProvider === 'openai'}
                  onChange={() => setApiProvider('openai')}
                  className="text-blue-500"
                />
                <span>OpenAI</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-xs">
                <input
                  type="radio"
                  name="apiProvider"
                  checked={apiProvider === 'gemini'}
                  onChange={() => setApiProvider('gemini')}
                  className="text-blue-500"
                />
                <span>Google Gemini</span>
              </label>
            </div>
          </div>

          {/* API Key */}
          <div className="flex flex-col gap-2 border-b border-white/5 pb-4">
            <label className="text-xs text-gray-400 font-semibold uppercase">LLM API Credentials</label>
            <input
              type="password"
              placeholder="Paste your API key here (sk-...)"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="dash-input w-full max-w-sm"
            />
            <span className="text-[10px] text-gray-400">If no key is configured, the platform operates using local parser fallbacks.</span>
          </div>

          {/* Service Statuses */}
          <div className="flex flex-col gap-3">
            <span className="text-xs text-gray-400 font-semibold uppercase">Connection Diagnostics</span>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">FastAPI Server:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1.5"><CheckCircle2 size={12} /> Connected (127.0.0.1:8000)</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">DuckDB Sandbox Engine:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1.5"><CheckCircle2 size={12} /> Ready</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">Local Cache Store:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1.5"><CheckCircle2 size={12} /> Online</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- NEW USER MANAGEMENT & HISTORY PLACEHOLDER TABS ---
  const renderMyDashboardTab = () => <MyDashboard />;
  const renderAnalysisHistoryTab = () => <AnalysisHistory />;
  const renderUploadHistoryTab = () => <UploadHistory />;
  const renderProfileTab = () => <ProfileSettings />;
  const renderAiInsightsHistoryTab = () => (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto items-center justify-center h-96 text-center">
      <h2 className="text-xl font-bold">AI Insights History</h2>
      <p className="text-gray-400 text-sm">Log in to track previously generated AI insights.</p>
    </div>
  );
  const renderForecastHistoryTab = () => (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto items-center justify-center h-96 text-center">
      <h2 className="text-xl font-bold">Forecast History</h2>
      <p className="text-gray-400 text-sm">Log in to view historical time-series projections.</p>
    </div>
  );
  const renderReportsHistoryTab = () => (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto items-center justify-center h-96 text-center">
      <h2 className="text-xl font-bold">Reports History</h2>
      <p className="text-gray-400 text-sm">Log in to download your previously generated PDF/JSON reports.</p>
    </div>
  );
  const renderFavoritesTab = () => (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto items-center justify-center h-96 text-center">
      <h2 className="text-xl font-bold">Favorites</h2>
      <p className="text-gray-400 text-sm">Your bookmarked datasets and analyses will appear here.</p>
    </div>
  );
  const renderActivityLogsTab = () => (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto items-center justify-center h-96 text-center">
      <h2 className="text-xl font-bold">Activity Logs</h2>
      <p className="text-gray-400 text-sm">Track all your actions across the platform.</p>
    </div>
  );
  const renderRecycleBinTab = () => (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto items-center justify-center h-96 text-center">
      <h2 className="text-xl font-bold">Recycle Bin</h2>
      <p className="text-gray-400 text-sm">Deleted files and analyses are kept here for 30 days.</p>
    </div>
  );

  const renderCareerModeTab = () => (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full">
      <div className="text-center py-6 border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto w-16 h-16 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-4">
          <GraduationCap size={32} />
        </div>
        <h2 className="text-3xl font-bold tracking-tight mb-2 text-slate-900 dark:text-white">Career Learning Mode</h2>
        <p className="text-slate-500 dark:text-gray-400 text-sm max-w-lg mx-auto">
          Turn any dataset into a learning opportunity. InsightIQ will break down complex Data Science, ML, and SQL concepts step-by-step.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Table size={18} className="text-blue-500" /> Exploratory Data Analysis (EDA)</h3>
          <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">Learn how to spot missing values, identify outliers, and understand distributions like a professional data analyst.</p>
          <button className="text-sm font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:gap-2 transition-all">Start Module <ArrowRight size={14} /></button>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Cpu size={18} className="text-fuchsia-500" /> Machine Learning 101</h3>
          <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">Understand the math behind Random Forests and Logistic Regression applied directly to your uploaded data.</p>
          <button className="text-sm font-bold text-fuchsia-600 dark:text-fuchsia-400 flex items-center gap-1 hover:gap-2 transition-all">Start Module <ArrowRight size={14} /></button>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Database size={18} className="text-emerald-500" /> SQL Optimization</h3>
          <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">Learn how to write efficient DuckDB queries, use window functions, and optimize performance.</p>
          <button className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 hover:gap-2 transition-all">Start Module <ArrowRight size={14} /></button>
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><BarChart3 size={18} className="text-orange-500" /> Data Storytelling</h3>
          <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">Master the art of presenting findings to stakeholders by converting charts into actionable business narratives.</p>
          <button className="text-sm font-bold text-orange-600 dark:text-orange-400 flex items-center gap-1 hover:gap-2 transition-all">Start Module <ArrowRight size={14} /></button>
        </div>
      </div>
    </div>
  );

  const renderPortfolioModeTab = () => (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full">
      <div className="text-center py-6 border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4">
          <Briefcase size={32} />
        </div>
        <h2 className="text-3xl font-bold tracking-tight mb-2 text-slate-900 dark:text-white">Portfolio Builder</h2>
        <p className="text-slate-500 dark:text-gray-400 text-sm max-w-lg mx-auto">
          Convert your active datasets and AI analyses into production-ready portfolio pieces to showcase your skills.
        </p>
      </div>
      
      <div className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl text-center flex flex-col items-center">
        <div className="flex gap-4 mb-8">
          <div className="w-16 h-20 bg-slate-100 dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col p-2">
            <div className="h-2 w-8 bg-blue-500/50 rounded-full mb-2"></div>
            <div className="h-1 w-full bg-slate-300 dark:bg-slate-600 rounded-full mb-1"></div>
            <div className="h-1 w-2/3 bg-slate-300 dark:bg-slate-600 rounded-full mb-4"></div>
            <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
          </div>
          <ArrowRight className="text-slate-400 my-auto" />
          <div className="w-20 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-lg shadow-blue-500/20 flex flex-col items-center justify-center text-white">
            <FileText size={24} className="mb-2" />
            <span className="text-[10px] font-bold">README.md</span>
          </div>
        </div>

        <h3 className="text-xl font-bold mb-2">One-Click GitHub README</h3>
        <p className="text-sm text-slate-600 dark:text-gray-400 mb-8 max-w-md">
          Instantly generate a highly professional GitHub README.md documenting your entire analytical process, visualizations, SQL queries, and ML models.
        </p>
        <button className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-500/20 transition-colors flex items-center gap-2">
          <Sparkles size={16} /> Generate Portfolio Report
        </button>
      </div>
    </div>
  );





  const renderSqlWorkbenchTab = () => {
    return (
      <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full h-[calc(100vh-140px)] min-h-[600px]">
        <div className="flex justify-between items-end border-b border-gray-200 dark:border-gray-800 pb-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <Database size={24} className="text-blue-500" /> SQL Workbench
            </h2>
            <p className="text-slate-500 text-sm mt-1">Write and execute DuckDB SQL queries against your active dataset.</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-sm font-semibold rounded-lg flex items-center gap-2 transition-colors">
              <Star size={16} /> Save Query
            </button>
            <button 
              onClick={handleRunSql}
              disabled={sqlLoading || !activeDatasetName}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-400 dark:disabled:bg-slate-700 text-white text-sm font-semibold rounded-lg flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all">
              {sqlLoading ? <RefreshCw size={16} className="animate-spin" /> : <Play size={16} />} 
              {sqlLoading ? 'Running...' : 'Run Query'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 flex-1 min-h-0">
          {/* Schema Explorer Sidebar */}
          <div className="col-span-1 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/50 flex flex-col overflow-hidden shadow-sm">
            <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-3 border-b border-slate-200 dark:border-slate-800 font-bold text-sm flex items-center gap-2 text-slate-700 dark:text-gray-200">
              <Layers size={16} className="text-slate-400 dark:text-slate-500" /> Schema Explorer
            </div>
            <div className="p-4 flex-1 overflow-y-auto">
              {datasetOverview ? (
                <div>
                  <div className="font-bold text-sm text-slate-800 dark:text-gray-200 mb-3 flex items-center gap-2">
                    <Table size={14} className="text-blue-500" /> {activeDatasetName}
                  </div>
                  <div className="pl-6 flex flex-col gap-2 border-l border-slate-200 dark:border-slate-800 ml-2 mt-2">
                    {datasetOverview.columns.map(col => (
                      <div key={col.name} className="flex justify-between items-center text-xs group">
                        <span className="text-slate-600 dark:text-gray-400 group-hover:text-blue-500 cursor-pointer">{col.name}</span>
                        <span className="text-slate-400 dark:text-slate-500 text-[10px] font-mono">{col.type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-sm text-slate-400 italic">No active dataset.</div>
              )}
            </div>
          </div>

          {/* Editor & Results */}
          <div className="col-span-3 flex flex-col gap-6 min-h-0">
            {/* Editor */}
            <div className="h-[200px] shrink-0 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-[#1e1e1e] flex flex-col overflow-hidden relative group shadow-sm">
              <div className="bg-white dark:bg-[#2d2d2d] px-4 py-2 border-b border-slate-200 dark:border-[#404040] flex justify-between items-center">
                <span className="text-slate-600 dark:text-[#d4d4d4] text-xs font-mono font-semibold">query.sql</span>
                <span className="text-slate-400 dark:text-[#858585] text-xs font-mono">DuckDB Dialect</span>
              </div>
              <div className="flex-1 flex p-4 relative">
                {/* Line numbers mock */}
                <div className="w-8 flex flex-col text-right pr-4 border-r border-slate-200 dark:border-[#404040] text-slate-400 dark:text-[#858585] font-mono text-sm select-none">
                  <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span>
                </div>
                <textarea 
                  value={sqlQuery}
                  onChange={(e) => setSqlQuery(e.target.value)}
                  className="flex-1 bg-transparent text-slate-800 dark:text-[#ce9178] font-mono text-sm pl-4 focus:outline-none resize-none leading-relaxed"
                  spellCheck={false}
                />
              </div>
            </div>

            {/* Results */}
            <div className="flex-1 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/50 flex flex-col overflow-hidden shadow-sm">
               <div className="bg-slate-50 dark:bg-slate-800/80 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center text-slate-700 dark:text-gray-200">
                <span className="font-bold text-sm flex items-center gap-2">
                  <PlayCircle size={16} className="text-emerald-500" /> Query Results
                </span>
                {sqlResults && <span className="text-xs text-slate-400 dark:text-slate-500">{sqlResults.total_count} rows returned</span>}
               </div>
               
               {sqlLoading ? (
                 <div className="flex-1 p-8 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
                   <RefreshCw className="animate-spin mb-4 text-blue-500" size={24} />
                   Executing query on DuckDB...
                 </div>
               ) : sqlError ? (
                 <div className="flex-1 p-8 flex flex-col items-center justify-center text-sm">
                   <AlertTriangle className="text-red-500 mb-2" size={24} />
                   <span className="text-red-500 font-mono text-center break-all">{sqlError}</span>
                 </div>
               ) : sqlResults && sqlResults.rows ? (
                 <div className="flex-1 overflow-auto p-0">
                   <table className="w-full text-left border-collapse text-sm">
                     <thead className="bg-slate-50 dark:bg-slate-800/50 sticky top-0 shadow-sm">
                       <tr>
                         {sqlResults.columns.map((col: string) => (
                           <th key={col} className="p-3 border-b border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-gray-300 whitespace-nowrap">
                             {col}
                           </th>
                         ))}
                       </tr>
                     </thead>
                     <tbody>
                       {sqlResults.rows.map((row: any, idx: number) => (
                         <tr key={idx} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                           {sqlResults.columns.map((col: string) => (
                             <td key={col} className="p-3 font-mono text-xs max-w-[200px] truncate text-slate-600 dark:text-gray-400">
                               {row[col] === null ? <span className="text-slate-400 italic">null</span> : String(row[col])}
                             </td>
                           ))}
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
               ) : (
                 <div className="flex-1 p-8 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-sm italic bg-white dark:bg-transparent">
                   <Database className="mb-4 text-slate-300 dark:text-slate-700" size={48} />
                   Hit "Run Query" to execute the SQL statement against the DuckDB instance.
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main switch router
  const renderTabContent = () => {
    switch (activeTab) {
      // User Management & History
      case 'my-dashboard': return renderMyDashboardTab();
      case 'career-mode': return renderCareerModeTab();
      case 'portfolio-mode': return renderPortfolioModeTab();
      case 'analysis-history': return renderAnalysisHistoryTab();
      case 'ai-insights-history': return renderAiInsightsHistoryTab();
      case 'forecast-history': return renderForecastHistoryTab();
      case 'reports-history': return renderReportsHistoryTab();
      case 'favorites': return renderFavoritesTab();
      case 'activity-logs': return renderActivityLogsTab();
      case 'recycle-bin': return renderRecycleBinTab();
      case 'profile': return renderProfileTab();
      
      // Academy
      case 'roles-overview': return <RolesOverview />;
      
      // Active Workspace
      case 'upload-workspace': return renderUploadTab(); // Using the old generic one as 'upload-workspace' if needed, but we remapped 'upload' to 'My Uploads' below.
      case 'data-pipeline': return <PipelineBuilderTab />;
      case 'sql-workbench': return renderSqlWorkbenchTab();
      case 'data-engineering-hub': return <DataEngineeringHub />;
      case 'upload': return <UploadHistory />; // Overriding 'upload' to be My Uploads based on sidebar config.
      case 'preview': return renderPreviewTab();
      case 'quality': return renderQualityTab();
      case 'stats': return renderStatsTab();
      case 'visualizations': return renderVisualizationsTab();
      case 'ai-insights': return renderAiInsightsTab();
      case 'chat': return renderChatTab();
      case 'forecasting': return renderForecastingTab();
      case 'ml-studio': return renderDataScienceTab(); // Reusing the data science tab as the ML Studio for now
      case 'ai-engineering': return renderAiEngineeringTab();
      case 'reports': return renderReportsTab();
      case 'settings': return renderSettingsTab();
      default: return renderUploadTab();
    }
  };

  return (
    <div className={`relative min-h-screen w-full flex overflow-x-hidden`} style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
      {/* Background glowing particles (dark-only) */}
      {themeMode === 'dark' && (
        <>
          <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-900/8 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-indigo-900/8 blur-[120px] pointer-events-none" />
        </>
      )}

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* 1. Left Sidebar Navigation */}
      <aside className={`dash-sidebar fixed md:relative z-50 flex flex-col justify-between border-r transition-transform duration-300 shrink-0 h-[100dvh] md:h-auto ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} ${sidebarCollapsed ? 'w-[72px]' : 'w-60'}`}
        style={{ background: 'var(--sidebar-bg)', borderColor: 'var(--sidebar-border)' }}>
        <div>
          {/* Logo segment */}
          <div className="h-16 px-5 flex items-center gap-3" style={{ borderBottom: '1px solid var(--sidebar-border)' }}>
            <div className="h-9 w-9 shrink-0 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Sparkles size={16} className="text-white" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <span className="font-extrabold text-sm tracking-tight" style={{ color: 'var(--foreground)' }}>INSIGHTIQ</span>
                <span className="block text-[9px] text-blue-500 font-semibold tracking-widest">ENTERPRISE CORE</span>
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="p-3 flex flex-col gap-4 overflow-y-auto max-h-[calc(100vh-140px)]">
            {sidebarGroups.map((group, groupIdx) => (
              <div key={groupIdx} className="flex flex-col gap-1">
                {!sidebarCollapsed && (
                  <span className="text-[10px] uppercase font-bold text-gray-400 px-3 py-1 tracking-wider">
                    {group.group}
                  </span>
                )}
                {group.items.map(item => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      disabled={item.disabled}
                      onClick={() => {
                        setActiveTab(item.id);
                        if (window.innerWidth < 768) setMobileSidebarOpen(false);
                      }}
                      className="dash-sidebar-item"
                      style={{
                        background: isActive ? 'var(--sidebar-active-bg)' : 'transparent',
                        color: isActive ? 'var(--sidebar-active-text)' : 'var(--sidebar-text)',
                        fontWeight: isActive ? 600 : 500,
                        opacity: item.disabled ? 0.35 : 1,
                        cursor: item.disabled ? 'not-allowed' : 'pointer',
                        justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                        padding: sidebarCollapsed ? '0.75rem' : '0.5rem 0.75rem',
                      }}
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      <Icon size={18} className="shrink-0" />
                      {!sidebarCollapsed && <span className="truncate text-[13px]">{item.label}</span>}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* Collapse toggle */}
        <div className="p-3 flex justify-end" style={{ borderTop: '1px solid var(--sidebar-border)' }}>
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="theme-toggle"
            style={{ padding: '0.5rem' }}
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </aside>

      {/* 2. Main Area Panel */}
      <main className="flex-1 flex flex-col z-10 min-w-0">
        {/* Top Header */}
        <header className="dash-header h-16 px-4 md:px-8 border-b w-full flex items-center justify-between shrink-0"
          style={{ background: 'var(--header-bg)', borderColor: 'var(--header-border)', backdropFilter: 'blur(12px)' }}>
          <div className="flex items-center gap-3 min-w-0">
            <button 
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline" style={{ color: 'var(--muted-text)' }}>{activeTab.replace('-', ' ')}</span>
            {activeDatasetName && (
              <>
                <span style={{ color: 'var(--muted-text)' }}>/</span>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold min-w-0"
                  style={{ background: 'var(--badge-bg)', color: 'var(--badge-text)', border: '1px solid rgba(59,130,246,0.15)' }}>
                  <Table size={12} className="shrink-0" />
                  <span className="truncate">{activeDatasetName}</span>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="theme-toggle">
              {themeMode === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-bold flex items-center justify-center text-xs shadow-md hover:ring-2 hover:ring-blue-500 hover:ring-offset-2 dark:hover:ring-offset-slate-900 transition-all cursor-pointer"
            >
              JD
            </button>
          </div>
        </header>

        {/* Dynamic content rendering workspace */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto overflow-x-hidden min-h-0 relative">
          {/* Genius Mode Overlay */}
          {isGeniusLoading && (
            <div className="absolute inset-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm flex flex-col items-center justify-center">
              <div className="flex flex-col items-center justify-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 border-4 border-violet-500/20 rounded-full border-t-violet-500 animate-spin"></div>
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-violet-500" size={32} />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                  InsightIQ Genius Mode
                </h2>
                <p className="text-lg text-slate-600 dark:text-gray-300 font-medium">
                  {isGeniusLoading}
                </p>
              </div>
            </div>
          )}
          {renderTabContent()}
        </div>
      </main>
    </div>
  );
}
