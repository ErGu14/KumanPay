"use client";

import React from "react";
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Wallet, 
  PieChart, 
  Settings, 
  HelpCircle,
  Menu,
  ChevronRight,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: ArrowLeftRight, label: "Transactions", active: false },
  { icon: Wallet, label: "Accounts", active: false },
  { icon: PieChart, label: "Analytics", active: false },
];

const secondaryItems = [
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Support" },
];

export function Sidebar() {
  return (
    <aside className="w-64 h-screen border-r border-white/10 bg-zinc-950/50 backdrop-blur-xl flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center purple-glow">
          <span className="text-2xl font-bold text-white">K</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
          KumanPay
        </h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider px-2 mb-4">
          Main Menu
        </div>
        {menuItems.map((item) => (
          <motion.div
            key={item.label}
            whileHover={{ x: 4 }}
            className={cn(
              "group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-300",
              item.active 
                ? "bg-white/10 text-accent-cyan border border-white/5 shadow-[0_0_20px_rgba(50,250,250,0.1)]" 
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className={cn("w-5 h-5", item.active && "text-accent-cyan")} />
            <span className="font-medium">{item.label}</span>
            {item.active && (
              <motion.div 
                layoutId="active-pill"
                className="ml-auto w-1 h-4 rounded-full bg-accent-cyan shadow-[0_0_10px_#32FAFA]" 
              />
            )}
          </motion.div>
        ))}

        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider px-2 mt-8 mb-4">
          Preference
        </div>
        {secondaryItems.map((item) => (
          <motion.div
            key={item.label}
            whileHover={{ x: 4 }}
            className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer transition-all"
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </motion.div>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="glass-morphism rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-accent-cyan cyan-glow animate-pulse" />
            <span className="text-xs font-medium text-zinc-400 text-nowrap">Pro Account Active</span>
          </div>
          <button className="w-full py-2 bg-gradient-to-r from-accent-purple/20 to-accent-cyan/20 border border-white/10 rounded-lg text-xs font-bold hover:from-accent-purple/30 hover:to-accent-cyan/30 transition-all">
            UPGRADE NOW
          </button>
        </div>

        <div className="flex items-center gap-3 px-3 py-4 border-t border-white/5">
          <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 overflow-hidden">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-white">Eray G.</p>
            <p className="text-xs text-zinc-500 truncate">Mimari & UI</p>
          </div>
          <LogOut className="w-5 h-5 text-zinc-500 hover:text-red-400 cursor-pointer transition-colors" />
        </div>
      </div>
    </aside>
  );
}
