"use client";

import React from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { StatCard } from "@/components/StatCard";
import { RevenueChart } from "@/components/RevenueChart";
import { TransactionTable } from "@/components/TransactionTable";
import { QuickActions } from "@/components/QuickActions";
import { stats } from "@/data/mockData";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Dashboard() {
  return (
    <div className="flex bg-zinc-950 text-white min-h-screen">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen overflow-y-auto">
        <Header />
        
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="p-8 space-y-8"
        >
          {/* Page Intro */}
          <motion.div variants={item} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-black tracking-tighter sm:text-4xl text-white">
                DASHBOARD OVERVIEW
              </h1>
              <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mt-1">
                KUMANPAY FINANCIAL ECOSYSTEM
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 glass-morphism rounded-xl border-white/10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Network Live</span>
              </div>
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                Last Sync: Just Now
              </p>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div key={stat.title} variants={item}>
                <StatCard {...stat} />
              </motion.div>
            ))}
          </div>

          {/* Charts and Actions Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div variants={item} className="lg:col-span-2">
              <RevenueChart />
            </motion.div>
            <motion.div variants={item} className="lg:col-span-1">
              <QuickActions />
            </motion.div>
          </div>

          {/* Transactions Section */}
          <motion.div variants={item} className="pb-8">
            <TransactionTable />
          </motion.div>

          {/* Footer Branding */}
          <motion.div 
            variants={item}
            className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 opacity-50 text-[10px] font-black tracking-[0.3em] uppercase"
          >
            <p>© 2024 KUMANPAY TECHNOLOGIES</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <span className="cursor-pointer hover:text-accent-cyan transition-colors">Privacy Policy</span>
              <span className="cursor-pointer hover:text-accent-purple transition-colors">Terms of Service</span>
              <span className="cursor-pointer hover:text-white transition-colors">Cookies</span>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
