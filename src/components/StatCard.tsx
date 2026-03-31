"use client";

import React from "react";
import { Wallet, Coins, CreditCard, Zap, TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const iconMap = {
  Wallet,
  Coins,
  CreditCard,
  Zap,
};

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  isPositive: boolean;
  icon: string;
}

export function StatCard({ title, value, change, isPositive, icon }: StatCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] || Wallet;

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-morphism rounded-3xl p-6 relative overflow-hidden group border-white/10 hover:border-white/20 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full -mr-16 -mt-16 group-hover:from-white/10 transition-colors" />
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300",
          isPositive ? "bg-accent-cyan/10 text-accent-cyan cyan-glow" : "bg-accent-purple/10 text-accent-purple purple-glow"
        )}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={cn(
          "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all duration-300",
          isPositive ? "bg-green-500/10 text-green-400 group-hover:bg-green-500/20" : "bg-red-500/10 text-red-400 group-hover:bg-red-500/20"
        )}>
          {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {Math.abs(change)}%
        </div>
      </div>

      <div className="relative z-10">
        <h3 className="text-zinc-500 font-semibold text-sm mb-1 uppercase tracking-wider">{title}</h3>
        <p className="text-3xl font-bold tracking-tight text-white transition-all group-hover:text-accent-cyan">
          {value}
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-white/5 relative z-10">
        <div className="flex items-center justify-between">
          <span className="text-xs text-zinc-600 font-medium tracking-tight">VS PREVIOUS MONTH</span>
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-5 h-5 rounded-full border-2 border-zinc-900 bg-zinc-800 overflow-hidden shadow-xl">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + title}`} alt="avat" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
