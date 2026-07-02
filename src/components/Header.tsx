/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Brain, Cpu, Database, Flame, Wifi, HelpCircle } from "lucide-react";
import { JobDescription } from "../types";

interface HeaderProps {
  activeJob: JobDescription | null;
  jobs: JobDescription[];
  onSelectJob: (job: JobDescription) => void;
  apiStatus: { hasApiKey: boolean; loading: boolean };
}

export default function Header({ activeJob, jobs, onSelectJob, apiStatus }: HeaderProps) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 h-16 px-6 flex items-center justify-between shrink-0 sticky top-0 z-40">
      {/* Platform Identity */}
      <div className="flex items-center gap-2.5">
        <div className="p-1.5 bg-teal-500/10 border border-teal-500/20 rounded-lg text-teal-400">
          <Brain className="w-5 h-5" />
        </div>
        <div className="hidden sm:block">
          <h1 className="font-sans font-bold text-sm text-slate-100 tracking-tight leading-none">
            TalentMind AI
          </h1>
          <span className="font-mono text-[9px] text-slate-400">
            Enterprise Copilot
          </span>
        </div>
      </div>

      {/* Active Position / Job Target Selector */}
      <div className="flex items-center gap-2 max-w-sm sm:max-w-md md:max-w-lg">
        <span className="text-slate-400 text-xs font-sans font-medium whitespace-nowrap hidden md:inline">
          Active Campaign:
        </span>
        <select
          value={activeJob?.id || ""}
          onChange={(e) => {
            const found = jobs.find((j) => j.id === e.target.value);
            if (found) onSelectJob(found);
          }}
          className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-sans font-medium px-3 py-1.5 rounded-lg focus:outline-none focus:border-teal-500/50 max-w-[200px] sm:max-w-xs transition-colors"
        >
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title} • {job.company}
            </option>
          ))}
        </select>
      </div>

      {/* Connection & Telemetry Status Indicators */}
      <div className="flex items-center gap-3">
        {/* Gemini API Status Badge */}
        <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-mono">
          <Wifi className={`w-3.5 h-3.5 ${apiStatus.hasApiKey ? "text-emerald-400" : "text-amber-400"}`} />
          <span className="text-slate-400 text-[10px] hidden sm:inline">GEMINI NODE:</span>
          <span className={apiStatus.hasApiKey ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
            {apiStatus.hasApiKey ? "ACTIVE" : "OFFLINE DEMO"}
          </span>
        </div>

        {/* Database Status Indicator */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-950 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs font-mono text-[10px] text-slate-400">
          <Database className="w-3.5 h-3.5 text-blue-400" />
          <span>VEC STORE: OK</span>
        </div>
      </div>
    </header>
  );
}
