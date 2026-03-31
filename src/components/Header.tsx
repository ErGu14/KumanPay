"use client";

import React from "react";
import { Search, Bell, Menu, ChevronDown, PlusCircle } from "lucide-react";
import { motion } from "framer-motion";

export function Header() {
  return (
    <header className="h-20 border-b border-white/10 bg-zinc-950/50 backdrop-blur-xl flex items-center justify-between px-8 sticky top-0 z-40">
      <div className="flex items-center gap-6 flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search transactions, assets..." 
            className="w-full h-11 bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-accent-cyan/20 focus:border-accent-cyan/40 transition-all font-medium placeholder:text-zinc-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-3">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-xl text-sm font-bold shadow-[0_4px_20px_rgba(157,80,255,0.3)] transition-all hover:shadow-[0_4px_30px_rgba(50,250,250,0.4)]"
          >
            <PlusCircle className="w-4 h-4" />
            Quick Transfer
          </motion.button>
        </div>

        <div className="flex items-center gap-4 border-l border-white/10 pl-6">
          <div className="relative cursor-pointer group">
            <Bell className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent-cyan rounded-full border-2 border-zinc-950 cyan-glow animate-pulse" />
          </div>

          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/10 overflow-hidden group-hover:border-accent-cyan/50 transition-all">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                alt="Profile" 
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-white group-hover:text-accent-cyan transition-colors">Eray G.</p>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Premium</p>
            </div>
            <ChevronDown className="w-4 h-4 text-zinc-500" />
          </div>
        </div>
      </div>
    </header>
  );
}
