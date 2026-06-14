import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ColumnInfo {
  name: string;
  type: 'numeric' | 'categorical' | 'datetime' | 'boolean';
  raw_type: string;
  null_count: number;
  null_percentage: number;
  unique_count: number;
}

export interface DatasetOverview {
  row_count: number;
  column_count: number;
  memory_usage_mb: number;
  columns: ColumnInfo[];
  duplicate_rows: number;
  duplicate_percentage: number;
}

export interface QualityIssue {
  type: string;
  severity: 'low' | 'medium' | 'high';
  message: string;
}

export interface OutlierDetail {
  column: string;
  count: number;
  percentage: number;
}

export interface QualityReport {
  score: number;
  issues: QualityIssue[];
  outlier_summary: OutlierDetail[];
  missing_by_column: Record<string, number>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface DataState {
  // Navigation & Theme
  activeTab: string;
  setActiveTab: (tab: string) => void;
  themeMode: 'light' | 'dark';
  toggleTheme: () => void;

  // Dataset State
  activeDatasetName: string | null;
  setActiveDatasetName: (name: string | null) => void;
  datasetOverview: DatasetOverview | null;
  setDatasetOverview: (overview: DatasetOverview | null) => void;
  previewRows: any[] | null;
  setPreviewRows: (rows: any[] | null) => void;
  previewColumns: string[] | null;
  setPreviewColumns: (cols: string[] | null) => void;
  dataTypes: Record<string, string> | null;
  setDataTypes: (types: Record<string, string> | null) => void;
  
  // Stats & Quality State
  qualityReport: QualityReport | null;
  setQualityReport: (report: QualityReport | null) => void;
  summaryStats: Record<string, any> | null;
  setSummaryStats: (stats: Record<string, any> | null) => void;

  // AI & Chat State
  apiProvider: 'openai' | 'gemini';
  setApiProvider: (provider: 'openai' | 'gemini') => void;
  apiKey: string;
  setApiKey: (key: string) => void;
  chatHistory: ChatMessage[];
  addChatMessage: (msg: ChatMessage) => void;
  clearChatHistory: () => void;
  aiInsights: any[] | null;
  setAiInsights: (insights: any[] | null) => void;

  // Reset helper
  resetStore: () => void;

  // Advanced features
  pipelineType: 'ETL' | 'ELT' | null;
  setPipelineType: (type: 'ETL' | 'ELT' | null) => void;
}

export const useDataStore = create<DataState>()(
  persist(
    (set) => ({
      activeTab: 'upload-workspace',
  setActiveTab: (tab) => set({ activeTab: tab }),
  themeMode: 'light',
  toggleTheme: () => set((state) => ({ themeMode: state.themeMode === 'light' ? 'dark' : 'light' })),

  activeDatasetName: null,
  setActiveDatasetName: (name) => set({ activeDatasetName: name }),
  datasetOverview: null,
  setDatasetOverview: (overview) => set({ datasetOverview: overview }),
  previewRows: null,
  setPreviewRows: (rows) => set({ previewRows: rows }),
  previewColumns: null,
  setPreviewColumns: (cols) => set({ previewColumns: cols }),
  dataTypes: null,
  setDataTypes: (types) => set({ dataTypes: types }),

  qualityReport: null,
  setQualityReport: (report) => set({ qualityReport: report }),
  summaryStats: null,
  setSummaryStats: (stats) => set({ summaryStats: stats }),

  apiProvider: 'openai',
  setApiProvider: (provider) => set({ apiProvider: provider }),
  apiKey: '',
  setApiKey: (key) => set({ apiKey: key }),
  chatHistory: [
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I am **InsightIQ AI**, your intelligent data assistant. Drop a dataset in the **Upload** tab, and I'll be ready to help you analyze, write SQL queries, create visualizations, or run forecasting models. Ask me anything!",
      timestamp: new Date().toLocaleTimeString(),
    }
  ],
  addChatMessage: (msg) => set((state) => ({ chatHistory: [...state.chatHistory, msg] })),
  clearChatHistory: () => set({ chatHistory: [] }),
  aiInsights: null,
  setAiInsights: (insights) => set({ aiInsights: insights }),

  pipelineType: null,
  setPipelineType: (type) => set({ pipelineType: type }),

  resetStore: () => set({
    activeDatasetName: null,
    datasetOverview: null,
    previewRows: null,
    previewColumns: null,
    dataTypes: null,
    qualityReport: null,
    summaryStats: null,
    aiInsights: null,
    chatHistory: [
      {
        id: 'welcome',
        role: 'assistant',
        content: "Hello! I am **InsightIQ AI**, your intelligent data assistant. Drop a dataset in the **Upload** tab, and I'll be ready to help you analyze, write SQL queries, create visualizations, or run forecasting models. Ask me anything!",
        timestamp: new Date().toLocaleTimeString(),
      }
    ]
  })
}),
  {
    name: 'insightiq-storage',
    partialize: (state) => ({ 
      apiKey: state.apiKey, 
      apiProvider: state.apiProvider,
      themeMode: state.themeMode
    }),
  }
));
