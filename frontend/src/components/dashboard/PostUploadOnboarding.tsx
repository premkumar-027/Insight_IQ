'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database, Shield, FileText, BarChart3, LayoutDashboard, Zap, Users,
  ArrowRight, CheckCircle2, Sparkles, ChevronRight, TrendingUp
} from 'lucide-react';

const FEATURES = [
  {
    id: 'collection',
    tabId: 'upload-workspace',
    icon: Database,
    title: 'Data Collection',
    desc: 'Gather data from databases, ERP systems, CRM systems, and Excel files.',
    color: '#3b82f6',
    bg: 'rgba(59,130,246,0.12)',
    border: 'rgba(59,130,246,0.22)',
  },
  {
    id: 'cleaning',
    tabId: 'quality',
    icon: Shield,
    title: 'Data Cleaning & Validation',
    desc: 'Check for missing values, duplicates, and errors. Ensure accuracy and consistency.',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.12)',
    border: 'rgba(16,185,129,0.22)',
  },
  {
    id: 'reports',
    tabId: 'visualizations',
    icon: FileText,
    title: 'Report Creation',
    desc: 'Create daily, weekly, and monthly reports. Generate performance dashboards and KPIs.',
    color: '#f97316',
    bg: 'rgba(249,115,22,0.12)',
    border: 'rgba(249,115,22,0.22)',
  },
  {
    id: 'analysis',
    tabId: 'stats',
    icon: BarChart3,
    title: 'Data Analysis',
    desc: 'Analyze sales, operations, finance, and business performance. Identify trends and patterns.',
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.12)',
    border: 'rgba(139,92,246,0.22)',
  },
  {
    id: 'dashboard',
    tabId: 'visualizations',
    icon: LayoutDashboard,
    title: 'Dashboard Development',
    desc: 'Build interactive dashboards using tools like Power BI and Tableau.',
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.12)',
    border: 'rgba(6,182,212,0.22)',
  },
  {
    id: 'database',
    tabId: 'sql-workbench',
    icon: TrendingUp,
    title: 'Database Management',
    desc: 'Write SQL queries to extract and manipulate data. Maintain and update databases.',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.12)',
    border: 'rgba(99,102,241,0.22)',
  },
  {
    id: 'automation',
    tabId: 'sql-workbench',
    icon: Zap,
    title: 'Automation',
    desc: 'Automate repetitive reporting tasks using Excel, VBA, Python, or Power BI.',
    color: '#ec4899',
    bg: 'rgba(236,72,153,0.12)',
    border: 'rgba(236,72,153,0.22)',
  },
  {
    id: 'management',
    tabId: 'chat',
    icon: Users,
    title: 'Management Support',
    desc: 'Provide insights and reports to managers and stakeholders for decision-making.',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.22)',
  },
];

interface Props {
  datasetName: string;
  rowCount?: number;
  colCount?: number;
  onStart: () => void;
  onNavigate: (tabId: string) => void;
}

export default function PostUploadOnboarding({ datasetName, rowCount, colCount, onStart, onNavigate }: Props) {
  const [exiting, setExiting] = useState(false);
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const handleStart = () => {
    setExiting(true);
    setTimeout(onStart, 750);
  };

  const handleCardClick = (tabId: string, cardId: string) => {
    setActiveCard(cardId);
    setTimeout(() => onNavigate(tabId), 400);
  };

  return (
    <AnimatePresence mode="wait">
      {!exiting ? (
        <motion.div
          key="onboarding"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60, scale: 0.97 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-8 w-full"
        >
          {/* ── Success Header ── */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="flex flex-col items-center text-center gap-3 pt-2"
          >
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 280, damping: 18 }}
              className="h-16 w-16 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(16,185,129,0.12)', border: '1.5px solid rgba(16,185,129,0.28)' }}
            >
              <CheckCircle2 size={32} className="text-emerald-500" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-3xl font-extrabold tracking-tight"
              style={{ color: 'var(--foreground)' }}
            >
              Dataset Ready! 🎉
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              className="text-sm"
              style={{ color: 'var(--muted-text)' }}
            >
              <span className="font-semibold" style={{ color: 'var(--foreground)' }}>{datasetName}</span>
              {rowCount && colCount && (
                <>
                  {' '}·{' '}
                  <span className="font-mono text-blue-500">{rowCount.toLocaleString()}</span> rows,{' '}
                  <span className="font-mono text-blue-500">{colCount}</span> columns
                </>
              )}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="h-px w-24 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="text-[11px] font-bold uppercase tracking-widest"
              style={{ color: 'var(--muted-text)' }}
            >
              Click any feature to jump straight in
            </motion.p>
          </motion.div>

          {/* ── Feature Cards (clickable) ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f, idx) => {
              const Icon = f.icon;
              const isClicked = activeCard === f.id;
              return (
                <motion.button
                  key={f.id}
                  initial={{ opacity: 0, y: 28, scale: 0.94 }}
                  animate={{
                    opacity: isClicked ? 0.6 : 1,
                    y: 0,
                    scale: isClicked ? 0.96 : 1,
                  }}
                  transition={{
                    opacity: { delay: 0.5 + idx * 0.065, duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                    y: { delay: 0.5 + idx * 0.065, duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                    scale: { delay: 0.5 + idx * 0.065, duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                  }}
                  whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.18 } }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleCardClick(f.tabId, f.id)}
                  className="glass-panel rounded-2xl p-5 flex flex-col gap-3 group text-left cursor-pointer hover:shadow-xl transition-shadow"
                  style={{
                    borderColor: f.border,
                    boxShadow: isClicked ? `0 0 20px -4px ${f.color}60` : undefined,
                  }}
                >
                  {/* icon */}
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: f.bg }}
                  >
                    <Icon size={20} style={{ color: f.color }} />
                  </div>

                  {/* text */}
                  <div className="flex flex-col gap-1 flex-1">
                    <span
                      className="font-bold text-sm leading-snug"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {f.title}
                    </span>
                    <span
                      className="text-xs leading-relaxed"
                      style={{ color: 'var(--muted-text)' }}
                    >
                      {f.desc}
                    </span>
                  </div>

                  {/* hover CTA */}
                  <div
                    className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider
                                opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-0 group-hover:translate-x-1"
                    style={{ color: f.color }}
                  >
                    Open module <ChevronRight size={11} />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* ── CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.45 }}
            className="flex flex-col items-center gap-2 pb-4"
          >
            <motion.button
              onClick={handleStart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="relative px-10 py-4 rounded-2xl font-bold text-base text-white overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                boxShadow: '0 0 36px -4px rgba(99,102,241,0.55)',
              }}
            >
              {/* shimmer sweep */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)',
                  backgroundSize: '200% 100%',
                }}
                animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', repeatDelay: 0.8 }}
              />
              <span className="relative flex items-center gap-3">
                <Sparkles size={18} />
                Start Analyzing
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight size={18} />
                </motion.span>
              </span>
            </motion.button>
            <p className="text-xs" style={{ color: 'var(--muted-text)' }}>
              Opens Data Explorer · or click any card above to jump to that module
            </p>
          </motion.div>
        </motion.div>
      ) : (
        /* ── Exit / Loading state ── */
        <motion.div
          key="exiting"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center justify-center min-h-[50vh]"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
              className="h-12 w-12 rounded-full border-[3px] border-blue-500/20 border-t-blue-500"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-sm font-semibold"
              style={{ color: 'var(--muted-text)' }}
            >
              Loading your workspace...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
