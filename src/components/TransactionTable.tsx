"use client";

import React from "react";
import { transactions } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { MoreHorizontal, ArrowUpRight, ArrowDownLeft, Clock, CheckCircle2 } from "lucide-react";

export function TransactionTable() {
  return (
    <div className="glass-morphism rounded-3xl border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <div className="p-8 flex items-center justify-between border-b border-white/5 bg-white/2">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white mb-1">Recent Transactions</h3>
          <p className="text-sm text-zinc-500 font-medium tracking-tight">Real-time update from all accounts</p>
        </div>
        <button className="px-5 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-xs font-bold text-white hover:bg-zinc-800 hover:border-white/20 transition-all tracking-wider uppercase">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 text-zinc-500 text-xs font-bold uppercase tracking-widest bg-black/20">
              <th className="px-8 py-5">Transaction ID</th>
              <th className="px-6 py-5">Description</th>
              <th className="px-6 py-5">Date</th>
              <th className="px-6 py-5">Amount</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-8 py-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {transactions.map((tx) => (
              <tr key={tx.id} className="group hover:bg-white/5 transition-all duration-200 cursor-pointer">
                <td className="px-8 py-5 text-sm font-semibold text-zinc-400 group-hover:text-accent-cyan transition-colors">{tx.id}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center border-white/5",
                      tx.type === "income" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                    )}>
                      {tx.type === "income" ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{tx.description}</p>
                      <p className="text-xs text-zinc-500 font-medium uppercase tracking-tight">{tx.category}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-sm font-semibold text-zinc-400">{tx.date}</td>
                <td className={cn(
                  "px-6 py-5 text-sm font-black tracking-tighter",
                  tx.type === "income" ? "text-green-400" : "text-white"
                )}>
                  {tx.type === "income" ? "+" : ""}{tx.amount.toFixed(2)} USD
                </td>
                <td className="px-6 py-5">
                  <div className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                    tx.status === "Completed" ? "bg-green-500/10 text-green-400 border border-green-500/20" : 
                    tx.status === "Pending" ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" :
                    "bg-red-500/10 text-red-500 border border-red-500/20"
                  )}>
                    {tx.status === "Completed" ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3 animate-spin duration-1000" />}
                    {tx.status}
                  </div>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="p-2.5 rounded-xl hover:bg-white/10 text-zinc-500 hover:text-white transition-all">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
