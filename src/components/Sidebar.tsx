/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { LayoutDashboard, FileText, Upload, Trophy, BarChart3, MessageSquare, Settings, Flame, LogOut, Code } from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onReset: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onReset }: SidebarProps) {
  const menuItems = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "campaign", label: "JD Spec Engine", icon: FileText },
    { id: "ingest", label: "Resume Ingest", icon: Upload },
    { id: "rankings", label: "Leaderboard", icon: Trophy },
    { id: "analytics", label: "Talent Analytics", icon: BarChart3 },
    { id: "chat", label: "Copilot Chat", icon: MessageSquare },
    { id: "settings", label: "System Config", icon: Settings }
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 h-[calc(100vh-4rem)]">
      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans font-medium text-sm transition-all cursor-pointer ${
                isActive
                  ? "bg-teal-500/10 text-teal-300 border-l-4 border-teal-400"
                  : "text-slate-400 hover:bg-slate-850 hover:text-slate-200"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-teal-400" : "text-slate-400"}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Utility Actions */}
      <div className="p-4 border-t border-slate-850 bg-slate-950/40">
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-slate-800 hover:border-red-500/20 hover:bg-red-500/5 text-slate-400 hover:text-red-300 rounded-lg text-xs font-mono transition-all cursor-pointer"
        >
          <Code className="w-3.5 h-3.5" />
          <span>Exit Platform</span>
        </button>
        <div className="text-center mt-3 text-[10px] font-mono text-slate-500">
          TalentMind AI • Hackathon v2.5
        </div>
      </div>
    </aside>
  );
}
