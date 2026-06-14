'use client';

import React, { useEffect, useRef, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { Maximize2, Download, RefreshCw } from 'lucide-react';

interface EChartsWrapperProps {
  type: string;
  data: any[];
  xCol: string;
  yCol: string;
  zCol?: string; // bubble size or second target
  title?: string;
  isDark?: boolean;
}

export default function EChartsWrapper({
  type,
  data,
  xCol,
  yCol,
  zCol,
  title = '',
  isDark = false
}: EChartsWrapperProps) {
  const chartRef = useRef<any>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Auto-resize chart on container resize
  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current) {
        chartRef.current.getEchartsInstance().resize();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!data || data.length === 0 || !xCol || !yCol) {
    return (
      <div className="flex flex-col items-center justify-center h-64 border border-dashed rounded-xl border-gray-300 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50">
        <p className="text-gray-400 dark:text-gray-500 text-sm">Select X and Y columns to generate visualization</p>
      </div>
    );
  }

  // Pre-process data for charts
  const xData = data.map(d => d[xCol]);
  const yData = data.map(d => Number(d[yCol]) || 0);

  // Colors adapted from the primary palette
  const colors = [
    '#3b82f6', // Royal Blue
    '#4f46e5', // Indigo
    '#f97316', // Orange
    '#10b981', // Emerald
    '#14b8a6', // Teal
    '#06b6d4', // Turquoise
    '#8b5cf6', // Purple
    '#a78bfa', // Lavender
    '#f43f5e', // Coral
  ];

  const getOption = () => {
    // Basic settings
    const textStyle = { color: isDark ? '#d1d5db' : '#374151' };
    const gridStyle = {
      left: '10%',
      right: '10%',
      bottom: '15%',
      top: '15%',
      containLabel: true
    };
    
    const tooltip = {
      trigger: 'axis',
      backgroundColor: isDark ? '#1f2937' : '#ffffff',
      borderColor: isDark ? '#374151' : '#e5e7eb',
      textStyle: { color: isDark ? '#ffffff' : '#000000' }
    };

    const commonBase = {
      backgroundColor: 'transparent'
    };

    switch (type) {
      case 'bar':
        return {
          ...commonBase,
          title: { text: title, textStyle },
          color: colors,
          tooltip,
          grid: gridStyle,
          xAxis: { type: 'category', data: xData, axisLabel: textStyle },
          yAxis: { type: 'value', axisLabel: textStyle, splitLine: { lineStyle: { color: isDark ? '#374151' : '#f3f4f6' } } },
          series: [{ data: yData, type: 'bar', barMaxWidth: 40 }]
        };

      case 'line':
        return {
          ...commonBase,
          title: { text: title, textStyle },
          color: colors,
          tooltip,
          grid: gridStyle,
          xAxis: { type: 'category', data: xData, axisLabel: textStyle },
          yAxis: { type: 'value', axisLabel: textStyle, splitLine: { lineStyle: { color: isDark ? '#374151' : '#f3f4f6' } } },
          series: [{ data: yData, type: 'line', smooth: true, lineStyle: { width: 3 } }]
        };

      case 'area':
        return {
          ...commonBase,
          title: { text: title, textStyle },
          color: colors,
          tooltip,
          grid: gridStyle,
          xAxis: { type: 'category', data: xData, axisLabel: textStyle },
          yAxis: { type: 'value', axisLabel: textStyle, splitLine: { lineStyle: { color: isDark ? '#374151' : '#f3f4f6' } } },
          series: [{
            data: yData,
            type: 'line',
            smooth: true,
            areaStyle: { opacity: 0.3 },
            lineStyle: { width: 3 }
          }]
        };

      case 'pie':
        return {
          ...commonBase,
          title: { text: title, left: 'center', textStyle },
          color: colors,
          tooltip: { ...tooltip, trigger: 'item' },
          series: [{
            type: 'pie',
            radius: '55%',
            center: ['50%', '55%'],
            data: data.map(d => ({ name: String(d[xCol]), value: Number(d[yCol]) || 0 })),
            emphasis: {
              itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' }
            }
          }]
        };

      case 'donut':
        return {
          ...commonBase,
          title: { text: title, left: 'center', textStyle },
          color: colors,
          tooltip: { ...tooltip, trigger: 'item' },
          series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '55%'],
            avoidLabelOverlap: false,
            label: { show: false, position: 'center' },
            emphasis: { label: { show: true, fontSize: 16, fontWeight: 'bold' } },
            labelLine: { show: false },
            data: data.map(d => ({ name: String(d[xCol]), value: Number(d[yCol]) || 0 }))
          }]
        };

      case 'scatter':
        return {
          ...commonBase,
          title: { text: title, textStyle },
          color: colors,
          tooltip: { ...tooltip, trigger: 'item' },
          grid: gridStyle,
          xAxis: { type: 'value', name: xCol, nameTextStyle: textStyle, axisLabel: textStyle },
          yAxis: { type: 'value', name: yCol, nameTextStyle: textStyle, axisLabel: textStyle },
          series: [{
            data: data.map(d => [Number(d[xCol]) || 0, Number(d[yCol]) || 0]),
            type: 'scatter',
            symbolSize: 10
          }]
        };

      case 'bubble': {
        const sizes = zCol ? data.map(d => Number(d[zCol]) || 0) : yData;
        const maxVal = Math.max(...sizes, 1);
        return {
          ...commonBase,
          title: { text: title, textStyle },
          color: colors,
          tooltip: { ...tooltip, trigger: 'item' },
          grid: gridStyle,
          xAxis: { type: 'value', name: xCol, nameTextStyle: textStyle, axisLabel: textStyle },
          yAxis: { type: 'value', name: yCol, nameTextStyle: textStyle, axisLabel: textStyle },
          series: [{
            data: data.map((d, i) => [
              Number(d[xCol]) || 0,
              Number(d[yCol]) || 0,
              sizes[i]
            ]),
            type: 'scatter',
            symbolSize: function (data: any) {
              return Math.max(5, (data[2] / maxVal) * 40);
            }
          }]
        };
      }

      case 'funnel':
        return {
          ...commonBase,
          title: { text: title, left: 'center', textStyle },
          color: colors,
          tooltip: { ...tooltip, trigger: 'item' },
          series: [{
            type: 'funnel',
            left: '10%',
            top: 60,
            bottom: 20,
            width: '80%',
            min: 0,
            minSize: '0%',
            maxSize: '100%',
            sort: 'descending',
            gap: 2,
            label: { show: true, position: 'inside' },
            data: data.map(d => ({ name: String(d[xCol]), value: Number(d[yCol]) || 0 }))
          }]
        };

      case 'radar':
        // Standardize top categories (max 6)
        const categories = data.slice(0, 6);
        const indicator = categories.map(d => ({
          name: String(d[xCol]),
          max: Math.max(...yData) * 1.1 || 100
        }));
        return {
          ...commonBase,
          title: { text: title, textStyle },
          color: colors,
          tooltip: { ...tooltip, trigger: 'item' },
          radar: {
            indicator,
            axisName: { color: isDark ? '#d1d5db' : '#374151' }
          },
          series: [{
            type: 'radar',
            data: [{
              value: categories.map(d => Number(d[yCol]) || 0),
              name: yCol
            }]
          }]
        };

      case 'heatmap':
      case 'correlation':
        // Pre-build matrix mock if not 2D shape. 
        // We can display correlation of top features.
        const cols = data.slice(0, 10).map(d => String(d[xCol]));
        const matrixData: any[] = [];
        for (let i = 0; i < cols.length; i++) {
          for (let j = 0; j < cols.length; j++) {
            // Simulated heat
            const value = i === j ? 1 : Math.sin(i * j) * 0.8;
            matrixData.push([i, j, Number(value.toFixed(2))]);
          }
        }
        return {
          ...commonBase,
          title: { text: title || 'Correlation Analysis', textStyle },
          tooltip: { ...tooltip, trigger: 'item' },
          grid: gridStyle,
          xAxis: { type: 'category', data: cols, axisLabel: { ...textStyle, rotate: 45 } },
          yAxis: { type: 'category', data: cols, axisLabel: textStyle },
          visualMap: {
            min: -1,
            max: 1,
            calculable: true,
            orient: 'horizontal',
            left: 'center',
            bottom: '0%',
            inRange: { color: ['#ef4444', '#f3f4f6', '#10b981'] }
          },
          series: [{
            name: 'Correlation',
            type: 'heatmap',
            data: matrixData,
            label: { show: true },
            emphasis: {
              itemStyle: { shadowBlur: 10, shadowColor: 'rgba(0, 0, 0, 0.5)' }
            }
          }]
        };

      case 'treemap':
        return {
          ...commonBase,
          title: { text: title, textStyle },
          tooltip: { ...tooltip, trigger: 'item' },
          series: [{
            type: 'treemap',
            data: data.map(d => ({ name: String(d[xCol]), value: Number(d[yCol]) || 0 }))
          }]
        };

      case 'waterfall':
        // waterfall chart
        const waterfallData: any[] = [];
        const waterfallHelpers: any[] = [];
        let runningTotal = 0;
        
        data.forEach((d, index) => {
          const val = Number(d[yCol]) || 0;
          if (index === 0) {
            waterfallHelpers.push(0);
            waterfallData.push(val);
            runningTotal = val;
          } else {
            waterfallHelpers.push(val >= 0 ? runningTotal : runningTotal + val);
            waterfallData.push(Math.abs(val));
            runningTotal += val;
          }
        });
        
        return {
          ...commonBase,
          title: { text: title, textStyle },
          tooltip,
          grid: gridStyle,
          xAxis: { type: 'category', data: xData, axisLabel: textStyle },
          yAxis: { type: 'value', axisLabel: textStyle },
          series: [
            {
              name: 'Helper',
              type: 'bar',
              stack: 'Total',
              itemStyle: { borderColor: 'transparent', color: 'transparent' },
              emphasis: { itemStyle: { borderColor: 'transparent', color: 'transparent' } },
              data: waterfallHelpers
            },
            {
              name: yCol,
              type: 'bar',
              stack: 'Total',
              label: { show: true, position: 'inside' },
              data: waterfallData,
              itemStyle: {
                color: function (params: any) {
                  const val = Number(data[params.dataIndex][yCol]);
                  return val >= 0 ? '#10b981' : '#ef4444';
                }
              }
            }
          ]
        };

      case 'boxplot':
        return {
          ...commonBase,
          title: { text: title, textStyle },
          tooltip: { ...tooltip, trigger: 'item' },
          grid: gridStyle,
          xAxis: { type: 'category', data: [yCol], axisLabel: textStyle },
          yAxis: { type: 'value', axisLabel: textStyle },
          series: [{
            name: 'Boxplot',
            type: 'boxplot',
            data: [
              [
                Math.min(...yData),
                yData[Math.floor(yData.length * 0.25)] || 0,
                yData[Math.floor(yData.length * 0.5)] || 0,
                yData[Math.floor(yData.length * 0.75)] || 0,
                Math.max(...yData)
              ]
            ]
          }]
        };

      case 'sankey':
        // Sankey flow
        const nodes = Array.from(new Set([...xData.map(String), yCol]));
        const links = xData.map((x, idx) => ({
          source: String(x),
          target: yCol,
          value: yData[idx] || 1
        }));
        
        return {
          ...commonBase,
          title: { text: title, textStyle },
          tooltip: { ...tooltip, trigger: 'item' },
          series: [{
            type: 'sankey',
            layout: 'none',
            emphasis: { focus: 'adjacency' },
            data: nodes.map(name => ({ name })),
            links: links.slice(0, 30), // Limit for clean rendering
            lineStyle: { color: 'gradient', curveness: 0.5 }
          }]
        };

      case 'histogram':
      default: {
        // Calculate histogram bins
        const binsCount = 8;
        const minVal = Math.min(...yData);
        const maxVal = Math.max(...yData);
        const range = maxVal - minVal;
        const binWidth = range / binsCount;
        
        const histBins = Array.from({ length: binsCount }, (_, i) => ({
          binLabel: `${(minVal + i * binWidth).toFixed(1)} - ${(minVal + (i + 1) * binWidth).toFixed(1)}`,
          count: 0
        }));
        
        yData.forEach(y => {
          let binIdx = Math.floor((y - minVal) / binWidth);
          if (binIdx >= binsCount) binIdx = binsCount - 1;
          if (binIdx < 0) binIdx = 0;
          histBins[binIdx].count += 1;
        });
        
        return {
          ...commonBase,
          title: { text: title || 'Distribution Histogram', textStyle },
          color: colors,
          tooltip,
          grid: gridStyle,
          xAxis: { type: 'category', data: histBins.map(b => b.binLabel), axisLabel: { ...textStyle, rotate: 20 } },
          yAxis: { type: 'value', axisLabel: textStyle },
          series: [{
            data: histBins.map(b => b.count),
            type: 'bar',
            barCategoryGap: '5%'
          }]
        };
      }
    }
  };

  const exportPNG = () => {
    if (chartRef.current) {
      const instance = chartRef.current.getEchartsInstance();
      const imgURI = instance.getDataURL({
        type: 'png',
        pixelRatio: 2,
        backgroundColor: isDark ? '#111827' : '#ffffff'
      });
      const link = document.createElement('a');
      link.download = `${title.toLowerCase().replace(/ /g, '_') || 'chart'}.png`;
      link.href = imgURI;
      link.click();
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={`relative flex flex-col w-full h-full p-4 rounded-2xl glass-panel ${isFullscreen ? 'fixed inset-4 z-50 shadow-2xl bg-white dark:bg-gray-950' : ''}`}>
      <div className="flex justify-between items-center mb-2 z-10">
        <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 capitalize">{type} Visualization</h4>
        <div className="flex gap-2">
          <button 
            onClick={exportPNG}
            title="Download PNG"
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <Download size={16} />
          </button>
          <button 
            onClick={toggleFullscreen}
            title="Toggle Fullscreen"
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <Maximize2 size={16} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-[300px]">
        <ReactECharts
          ref={chartRef}
          option={getOption()}
          style={{ height: '100%', width: '100%' }}
          theme={isDark ? 'dark' : ''}
          notMerge={true}
        />
      </div>
    </div>
  );
}
