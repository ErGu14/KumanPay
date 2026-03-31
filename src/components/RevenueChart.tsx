"use client";

import React from "react";
import { 
  Area, 
  AreaChart, 
  CartesianGrid, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis 
} from "recharts";
import { chartData } from "@/data/mockData";

export function RevenueChart() {
  return (
    <div className="glass-morphism rounded-3xl p-8 h-[400px] border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white mb-1">Cash Flow Analytics</h3>
          <p className="text-sm text-zinc-500 font-medium">Income vs Expenses over the past 7 months</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent-cyan cyan-glow" />
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Income</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent-purple purple-glow" />
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Expenses</span>
          </div>
        </div>
      </div>
      
      <div className="w-full h-full pb-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#32FAFA" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#32FAFA" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9D50FF" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#9D50FF" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#4b5563" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false}
              tick={{ fill: '#4b5563', fontWeight: 600 }}
              dy={10}
            />
            <YAxis 
              stroke="#4b5563" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false}
              tick={{ fill: '#4b5563', fontWeight: 600 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#09090b', 
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                color: '#fff'
              }}
              itemStyle={{ fontSize: '12px', fontWeight: '600' }}
            />
            <Area 
              type="monotone" 
              dataKey="income" 
              stroke="#32FAFA" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorIncome)" 
              animationDuration={2000}
            />
            <Area 
              type="monotone" 
              dataKey="expense" 
              stroke="#9D50FF" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorExpense)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
