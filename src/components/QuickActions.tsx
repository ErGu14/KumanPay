"use client";

import React from "react";
import { Send, Plus, CreditCard, Landmark, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const actions = [
  { icon: Send, label: "Transfer Funds", color: "from-accent-cyan to-accent-cyan/80", shadow: "shadow-accent-cyan/20" },
  { icon: CreditCard, label: "Manage Cards", color: "from-accent-purple to-accent-purple/80", shadow: "shadow-accent-purple/20" },
  { icon: Landmark, label: "Loan Request", color: "from-zinc-800 to-zinc-900", shadow: "shadow-zinc-900/40" },
];

export function QuickActions() {
  return (
    <div className="glass-morphism rounded-3xl p-8 border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white mb-1">Quick Actions</h3>
          <p className="text-sm text-zinc-500 font-medium tracking-tight">One tap financial operations</p>
        </div>
      </div>

      <div className="space-y-4">
        {actions.map((action, idx) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full group/btn flex items-center justify-between p-5 rounded-2xl bg-gradient-to-br ${action.color} border border-white/10 shadow-xl ${action.shadow} transition-all duration-300 relative overflow-hidden`}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover/btn:scale-125 transition-transform duration-500 blur-2xl" />
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10 shadow-inner group-hover/btn:bg-white/20 transition-colors">
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <span className="font-black text-white uppercase tracking-widest text-sm">{action.label}</span>
            </div>
            <ArrowRight className="w-5 h-5 text-white/50 group-hover/btn:text-white transition-all transform group-hover/btn:translate-x-1" />
          </motion.button>
        ))}

        <motion.button
          whileHover={{ scale: 1.02 }}
          className="w-full flex items-center justify-center gap-3 p-5 rounded-2xl border-2 border-dashed border-white/10 text-zinc-500 hover:border-white/30 hover:text-white transition-all duration-300 uppercase font-black tracking-widest text-xs"
        >
          <Plus className="w-5 h-5" />
          Add Shortcut
        </motion.button>
      </div>

      <div className="mt-8 p-6 glass-morphism rounded-2xl relative overflow-hidden group/card">
        <div className="absolute top-0 right-0 w-24 h-24 bg-accent-cyan/20 blur-3xl opacity-0 group-hover/card:opacity-100 transition-opacity" />
        <p className="text-xs font-bold text-accent-cyan mb-2 tracking-widest uppercase">Kuman Pay Card</p>
        <p className="text-sm text-white font-medium mb-6">Virtual digital asset card. Link to any wallet instantly.</p>
        <button className="w-full py-3 bg-white text-black rounded-xl text-xs font-black tracking-widest uppercase hover:bg-zinc-200 transition-colors">
          Get It Now
        </button>
      </div>
    </div>
  );
}
