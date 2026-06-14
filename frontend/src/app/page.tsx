'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LineChart, BarChart3, Database, Shield, Zap, Sparkles, ArrowRight, CheckCircle2, 
  Layers, BrainCircuit, Cpu, TrendingUp, Play, Star, ChevronRight, ChevronLeft, X
} from 'lucide-react';
import { useDataStore } from '../store/useDataStore';
import { supabase } from '@/lib/supabase';

export default function LandingPage() {
  const router = useRouter();
  const { setActiveTab } = useDataStore();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const testimonials = [
    {
      quote: "InsightIQ completely replaced our fragmented analytics stack. We went from writing complex Python scripts and managing pipelines manually to getting instant AI insights and regression models in seconds.",
      author: "Sarah Jenkins",
      role: "VP of Data & Analytics at StripeFlow",
      rating: 5
    },
    {
      quote: "The DuckDB integration is mind-blowing. Running queries on millions of rows of sales data instantly in the browser and exporting forecasts in one click has changed how our executive team operates.",
      author: "Marcus Chen",
      role: "Head of BI at RetailGiant",
      rating: 5
    },
    {
      quote: "Our AI engineering team loves the Prompt Playground and Vector search emulator. It's the first tool that bridges the gap between raw data analysis and LLM application design.",
      author: "Elena Rostova",
      role: "AI Tech Lead at DeepCognition",
      rating: 5
    }
  ];

  const handleDemoClick = async () => {
    setActiveTab('upload-workspace');
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      router.push('/dashboard');
    } else {
      router.push('/login');
    }
  };

  const handleVisualizeClick = async () => {
    setActiveTab('visualizations');
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      router.push('/dashboard');
    } else {
      router.push('/login');
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <div className="relative min-h-screen w-full bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-white overflow-x-hidden font-sans selection:bg-blue-500/30">
      {/* Dynamic Background Effects */}

      <div className="fixed inset-0 z-0 pointer-events-none grid-bg"></div>
      
      {/* Glowing Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-900/20 blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none" 
      />
      <div className="absolute top-[30%] right-[10%] w-[350px] h-[350px] rounded-full bg-orange-600/10 blur-[100px] pointer-events-none" />

      {/* Navigation Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-50 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between sticky top-0 bg-white/70 dark:bg-[#020617]/70 backdrop-blur-xl border-b border-slate-200 dark:border-white/5"
      >
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => router.push('/')}>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300 transform group-hover:scale-105">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:via-slate-200 dark:to-slate-400 bg-clip-text text-transparent">INSIGHTIQ</span>
            <span className="block text-[10px] text-blue-600 dark:text-blue-400 font-medium tracking-widest uppercase">Enterprise AI</span>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
          <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">Features</a>
          <a href="#analytics" className="hover:text-slate-900 dark:hover:text-white transition-colors">Capabilities</a>
          <a href="#testimonials" className="hover:text-slate-900 dark:hover:text-white transition-colors">Testimonials</a>
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={() => useDataStore.getState().toggleTheme()}
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-slate-300"
            aria-label="Toggle Theme"
          >
            {useDataStore.getState().themeMode === 'dark' ? <Star size={16} /> : <Zap size={16} />}
          </button>
          <button 
            onClick={handleDemoClick}
            className="hidden sm:inline-flex text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={handleDemoClick}
            className="group px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 font-semibold text-sm transition-all shadow-lg hover:shadow-xl dark:hover:shadow-white/20 flex items-center gap-2"
          >
            Launch Platform <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <main>
      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="max-w-5xl mx-auto flex flex-col items-center">
          
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 font-semibold mb-8 hover:bg-blue-500/20 transition-colors cursor-pointer backdrop-blur-md">
            <Sparkles size={14} className="text-blue-400" /> Introducing InsightIQ AI Assistant 2.0 <ChevronRight size={14} className="opacity-50" />
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-fluid-h1 font-extrabold tracking-tighter mb-8 leading-[1.1] text-slate-900 dark:text-white">
            Analyze. Visualize.<br/>
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-500 dark:from-blue-400 dark:via-indigo-400 dark:to-orange-400 bg-clip-text text-transparent">Predict.</span>
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            Transform raw dataset files into production-ready insights. Instantly inspect quality, run SQL queries in DuckDB, generate 16+ interactive charts, fit forecasting curves, and design AI models.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-24 w-full sm:w-auto">
            <button 
              onClick={handleDemoClick}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-base font-semibold transition-all shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)] hover:shadow-[0_0_60px_-15px_rgba(59,130,246,0.7)] flex items-center justify-center gap-3 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative z-10 flex items-center gap-3">Start Free Analysis <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
            </button>
            <button 
              onClick={() => setShowVideoModal(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 backdrop-blur-md text-slate-900 dark:text-white text-base font-semibold transition-all flex items-center justify-center gap-3 hover:border-slate-300 dark:hover:border-white/20 shadow-sm dark:shadow-none"
            >
              <Play size={18} className="text-orange-500 fill-orange-500" /> Watch 2m Demo
            </button>
          </motion.div>
        </motion.div>

        {/* Live Preview Container Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative w-full max-w-5xl mx-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0f172a]/80 p-2 shadow-2xl shadow-slate-200 dark:shadow-blue-900/20 backdrop-blur-xl group"
        >
          {/* Animated glow on hover */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-indigo-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="absolute top-[-1px] left-20 w-32 h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-50" />
          
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-white/5">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 shadow-[0_0_10px_rgba(244,63,94,0.5)]" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <span className="ml-4 font-mono text-xs text-slate-500 dark:text-slate-400">insightiq_platform_preview.py</span>
            </div>
            <div className="flex gap-2">
              <span className="h-6 w-6 rounded bg-slate-100 dark:bg-white/5 flex items-center justify-center border border-slate-200 dark:border-white/5"><LineChart size={12} className="text-slate-500 dark:text-slate-400"/></span>
              <span className="h-6 w-6 rounded bg-slate-100 dark:bg-white/5 flex items-center justify-center border border-slate-200 dark:border-white/5"><Database size={12} className="text-slate-500 dark:text-slate-400"/></span>
            </div>
          </div>
          
          <div className="p-6 bg-slate-50 dark:bg-[#020617]/90 rounded-b-xl overflow-hidden min-h-[340px] flex flex-col md:flex-row gap-8 items-center relative">
            {/* Grid overlay for mockup inner */}

            
            {/* Mock stats card */}
            <div className="w-full md:w-[40%] flex flex-col gap-4 z-10">
              <motion.div 
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}
                className="p-5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-blue-500/30 transition-colors text-left backdrop-blur-md relative overflow-hidden shadow-sm dark:shadow-none"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[30px] rounded-full"></div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Revenue Forecast</span>
                  <span className="text-xs text-emerald-400 font-semibold bg-emerald-400/10 px-2 py-1 rounded">+18.4%</span>
                </div>
                <div className="text-3xl font-bold font-mono tracking-tight">$1.24M</div>
                <div className="w-full bg-slate-800 h-2 rounded-full mt-4 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} animate={{ width: "80%" }} transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                  />
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0 }}
                className="p-5 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-indigo-500/30 transition-colors text-left backdrop-blur-md relative overflow-hidden shadow-sm dark:shadow-none"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[30px] rounded-full"></div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">AI Core Insights</span>
                  <span className="px-2 py-1 rounded bg-blue-500/20 text-[10px] text-blue-300 font-semibold border border-blue-500/20">98% Quality</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                  "Anomaly detected in sales volume on March 14th (+340%). Strong positive correlation (0.84) between <span className="text-blue-600 dark:text-blue-300 font-medium">Marketing Spend</span> and <span className="text-blue-600 dark:text-blue-300 font-medium">Conversions</span>."
                </p>
              </motion.div>
            </div>

            {/* Mock Chart representation */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 0.5 }}
              className="w-full md:w-[60%] h-[260px] flex flex-col justify-end gap-2 p-5 rounded-xl bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 relative z-10"
            >
              <div className="absolute top-5 left-5 flex gap-2">
                <span className="px-2.5 py-1 rounded bg-slate-200 dark:bg-white/10 text-[10px] text-slate-700 dark:text-white font-medium border border-slate-300 dark:border-white/10 backdrop-blur-md">Linear Regression</span>
                <span className="px-2.5 py-1 rounded bg-slate-200 dark:bg-white/5 text-[10px] text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-white/5">Confidence Band 95%</span>
              </div>
              
              {/* Chart Grid Lines */}
              <div className="absolute inset-0 p-5 pt-16 pb-8 flex flex-col justify-between pointer-events-none opacity-20">
                {[1, 2, 3, 4].map(i => <div key={i} className="w-full h-px bg-slate-500"></div>)}
              </div>

              <div className="flex items-end justify-between h-[180px] w-full gap-3 px-2 z-10">
                {[30, 45, 40, 60, 70].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 1.5 + (i * 0.1), duration: 0.5, ease: "easeOut" }}
                    className={`w-full rounded-t-md relative group ${i >= 3 ? 'bg-blue-500/80' : 'bg-slate-300 dark:bg-slate-700/80'} hover:brightness-125 transition-all cursor-pointer`}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Value</div>
                  </motion.div>
                ))}
                
                {/* Forecast Bar */}
                <motion.div 
                  initial={{ height: 0 }} animate={{ height: '85%' }} transition={{ delay: 2.0, duration: 0.6, type: 'spring' }}
                  className="bg-gradient-to-t from-indigo-600 to-indigo-400 w-full rounded-t-md relative shadow-[0_0_20px_rgba(99,102,241,0.6)] cursor-pointer hover:brightness-110"
                >
                  <motion.span 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5 }}
                    className="absolute -top-9 left-1/2 -translate-x-1/2 bg-white text-slate-900 text-[11px] px-2.5 py-1 rounded font-bold shadow-lg"
                  >
                    $1.24M
                  </motion.span>
                </motion.div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 px-2 mt-2 font-medium">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span className="text-indigo-400">Jun (Forecast)</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Feature Section */}
      <section id="features" className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32 border-t border-slate-200 dark:border-white/5">
        <div className="text-center w-full max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 dark:text-blue-400 text-sm font-bold uppercase tracking-widest">Platform Features</span>
          <h2 className="text-fluid-h2 font-bold mt-4 mb-6 text-slate-900 dark:text-white">Core Analytics Suite</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Everything a professional data scientist, business intelligence analyst, and data engineer needs in a single unified dashboard.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {[
            {
              icon: <Database size={28} className="text-blue-400" />,
              title: "DuckDB SQL Sandbox",
              desc: "Query CSV, JSON, Parquet, and Excel files natively in your browser using standard SQL. Join, transform, and aggregate data instantly.",
              color: "blue",
              colorVal: { base: '#3b82f6', text: '#60a5fa', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.2)', gradient: 'linear-gradient(to bottom right, rgba(59,130,246,0.2), transparent)' },
              delay: 0.1
            },
            {
              icon: <BrainCircuit size={28} className="text-indigo-400" />,
              title: "Time Series Forecasting",
              desc: "Fit trend curves and model seasonality using recursive machine learning models. Project sales, revenue, or demand with custom horizons.",
              color: "indigo",
              colorVal: { base: '#6366f1', text: '#818cf8', bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.2)', gradient: 'linear-gradient(to bottom right, rgba(99,102,241,0.2), transparent)' },
              delay: 0.2
            },
            {
              icon: <Cpu size={28} className="text-orange-400" />,
              title: "AutoML Core",
              desc: "Train regression, classification, or clustering models in one click. Review accuracy curves, feature importance charts, and centroids.",
              color: "orange",
              colorVal: { base: '#f97316', text: '#fb923c', bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.2)', gradient: 'linear-gradient(to bottom right, rgba(249,115,22,0.2), transparent)' },
              delay: 0.3
            }
          ].map((feature, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: feature.delay, duration: 0.5 }}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all group relative overflow-hidden flex flex-col justify-between h-full min-h-[300px]"
            >
              {/* Hover gradient border effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: feature.colorVal.gradient }} />
              
              <div className="relative z-10">
                <div className="h-14 w-14 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500" style={{ background: feature.colorVal.bg, border: `1px solid ${feature.colorVal.border}` }}>
                  {feature.icon}
                </div>
                <h3 className="text-fluid-h3 font-bold mb-4 text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="text-fluid-body text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {feature.desc}
                </p>
              </div>
              <span className="relative z-10 text-sm font-semibold flex items-center gap-2 cursor-pointer group-hover:translate-x-2 transition-transform" style={{ color: feature.colorVal.text }} onClick={handleDemoClick}>
              </span>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="analytics" className="relative z-10 w-full border-t border-slate-200 dark:border-white/5 bg-slate-100/50 dark:bg-[#080d1e]/50 py-32">
        <div className="flex flex-col lg:flex-row gap-20 items-center w-full max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-blue-600 dark:text-blue-400 text-sm font-bold uppercase tracking-widest">Enterprise Performance</span>
            <h2 className="text-fluid-h2 font-bold mt-4 mb-6 leading-tight text-slate-900 dark:text-white">Interactive Visualizations</h2>
            <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mb-8">
              Generate 16 premium Apache ECharts dynamically. Toggle between bar charts, area plots, box plots, Treemaps, heatmaps, and complex Sankey flows depending on your data columns.
            </p>
            <ul className="flex flex-col gap-5 text-slate-700 dark:text-slate-300 text-base mb-10">
              <li className="flex items-center gap-4 bg-white dark:bg-white/5 p-3 rounded-lg border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none"><CheckCircle2 size={20} className="text-emerald-500 dark:text-emerald-400 shrink-0" /> <span className="font-medium">Standard charts:</span> Bar, Line, Area, Pie, Donut, Scatter</li>
              <li className="flex items-center gap-4 bg-white dark:bg-white/5 p-3 rounded-lg border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none"><CheckCircle2 size={20} className="text-emerald-500 dark:text-emerald-400 shrink-0" /> <span className="font-medium">Advanced analysis:</span> Boxplots, Heatmaps, Correlation Matrices</li>
              <li className="flex items-center gap-4 bg-white dark:bg-white/5 p-3 rounded-lg border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none"><CheckCircle2 size={20} className="text-emerald-500 dark:text-emerald-400 shrink-0" /> <span className="font-medium">Complex diagrams:</span> Sankey, Radar, Treemaps, Waterfalls</li>
            </ul>
            <button 
              onClick={handleVisualizeClick}
              className="mt-6 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-base transition-all shadow-lg shadow-blue-600/20 text-white"
            >
              Open Visualization Center
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full lg:w-1/2 grid grid-cols-2 gap-4"
          >
            {[
              { icon: <BarChart3 size={24} className="text-blue-400" />, title: "Interactive Tooltips", desc: "Drill down into data nodes and view hover value matrices instantly.", delay: 0 },
              { icon: <Layers size={24} className="text-indigo-400" />, title: "Export Formats", desc: "Export high-resolution PNG/SVG configurations directly from charts.", delay: 0.1 },
              { icon: <TrendingUp size={24} className="text-orange-400" />, title: "Data Quality Score", desc: "Get a comprehensive data health score (0-100) before plotting.", delay: 0.2 },
              { icon: <Zap size={24} className="text-emerald-400" />, title: "DuckDB Execution", desc: "Run queries on up to 5GB dataset files with sub-second execution.", delay: 0.3 }
            ].map((cap, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: cap.delay + 0.3, duration: 0.4 }}
                className="p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-white/10 flex flex-col gap-4 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all group shadow-sm dark:shadow-none"
              >
                <div className="bg-slate-50 dark:bg-white/5 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-100 dark:border-white/5 group-hover:bg-slate-100 dark:group-hover:bg-white/10 transition-colors">{cap.icon}</div>
                <span className="font-bold text-lg text-slate-900 dark:text-white">{cap.title}</span>
                <span className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{cap.desc}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Customer Testimonial Showcase */}
      <section id="testimonials" className="relative z-10 w-full max-w-5xl mx-auto px-6 py-32 border-t border-slate-200 dark:border-white/5 text-center">
        <span className="text-blue-600 dark:text-blue-400 text-sm font-bold uppercase tracking-widest">Testimonials</span>
        <h2 className="text-fluid-h2 font-bold mt-4 mb-16 text-slate-900 dark:text-white">Trusted by Data Teams</h2>
        
        <div className="relative p-8 md:p-10 rounded-3xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 backdrop-blur-md max-w-4xl mx-auto text-left shadow-xl dark:shadow-2xl overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[50px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 blur-[50px] rounded-full pointer-events-none"></div>
          
          <motion.div
            key={activeTestimonial}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <div className="flex justify-between items-start gap-4 mb-4">
              <p className="text-xl md:text-3xl font-medium leading-relaxed mb-10 text-slate-700 dark:text-slate-300">
                "{testimonials[activeTestimonial].quote}"
              </p>
              <div className="flex gap-0.5 shrink-0 pt-1">
                {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-orange-400 text-orange-400" />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 p-[2px]">
                <div className="h-full w-full bg-white dark:bg-[#0f172a] rounded-full flex items-center justify-center font-bold text-xl text-slate-900 dark:text-white">
                  {testimonials[activeTestimonial].author.charAt(0)}
                </div>
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">{testimonials[activeTestimonial].author}</h4>
                <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">{testimonials[activeTestimonial].role}</p>
              </div>
            </div>
          </motion.div>
          
          <div className="absolute bottom-10 right-10 flex gap-3">
            <button 
              onClick={() => setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
              className="h-10 w-10 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-white/10 transition-colors shadow-sm dark:shadow-none text-slate-600 dark:text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
              className="h-10 w-10 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-white/10 transition-colors shadow-sm dark:shadow-none text-slate-600 dark:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        
        <div className="flex justify-center gap-3 mt-12 mb-8">
          {testimonials.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveTestimonial(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${idx === activeTestimonial ? 'bg-blue-500 w-8 shadow-[0_0_10px_rgba(59,130,246,0.6)]' : 'bg-slate-700 w-2.5 hover:bg-slate-500'}`}
              aria-label={`Show testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </section>


      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#020617] text-sm text-slate-500 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <Sparkles size={20} className="text-blue-600 dark:text-blue-500" />
            <span className="font-semibold text-slate-900 dark:text-slate-300 text-base tracking-widest">INSIGHTIQ</span>
          </div>
          <div>
            <span>&copy; {new Date().getFullYear()} InsightIQ Inc. All rights reserved.</span>
          </div>
          <div className="flex gap-8 font-medium">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </footer>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <button 
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
            >
              <X size={20} />
            </button>
            <img 
              className="w-full h-full object-cover"
              src="/demo.webp" 
              alt="InsightIQ Platform Demo"
            />
          </div>
        </div>
      )}
    </div>
  );
}
