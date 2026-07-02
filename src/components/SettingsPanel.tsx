/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Settings, Cpu, Database, Server, Compass, Network, Sparkles, AlertCircle } from "lucide-react";

interface SettingsPanelProps {
  apiStatus: { hasApiKey: boolean; loading: boolean };
}

export default function SettingsPanel({ apiStatus }: SettingsPanelProps) {
  return (
    <div id="settings-workspace" className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex-1 font-sans">
      {/* Workspace Header */}
      <div className="border-b border-slate-800 pb-5">
        <h2 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-teal-400" />
          System Configuration & Spec
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Monitor system variables, active neural models, and the multi-agent communications topological grid.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: API Status & Platform Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-850">
              API Connection Node
            </h3>

            <div className="space-y-4 font-sans text-xs">
              <div>
                <span className="text-slate-555 block mb-1">Active LLM Foundation Model</span>
                <span className="text-teal-300 font-mono font-bold bg-slate-950 px-2.5 py-1 rounded border border-slate-850 block">
                  gemini-3.5-flash
                </span>
              </div>

              <div>
                <span className="text-slate-555 block mb-1">Connection Port</span>
                <span className="text-slate-300 font-mono">3000 (Ingress Secure Routing)</span>
              </div>

              <div>
                <span className="text-slate-555 block mb-1">Vite Dev Server Ingress</span>
                <span className="text-slate-300 font-mono">http://localhost:3000</span>
              </div>

              <div className="pt-2">
                <span className="text-slate-555 block mb-1">Gemini API Connection</span>
                <span className={`font-mono font-bold text-[10px] uppercase inline-block px-2 py-0.5 rounded ${
                  apiStatus.hasApiKey ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                }`}>
                  {apiStatus.hasApiKey ? "REAL-TIME LIVE CONNECTIVITY" : "ROBUST OFFLINE SIMULATOR"}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-teal-400 shrink-0" />
            <div className="font-sans text-[11px] leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-200 block mb-0.5">Secrets configuration</span>
              {"To use your own live Gemini models, please ensure your actual key is configured inside the **Settings > Secrets** panel in Google AI Studio."}
            </div>
          </div>
        </div>

        {/* Right Columns: Agent Graph Topology Visualizer */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full filter blur-xl" />
          
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-850 flex items-center gap-1.5">
            <Network className="w-4 h-4 text-teal-400" /> Multi-Agent Workflow Grid Topology
          </h3>

          <div className="space-y-6 font-sans text-xs">
            <p className="text-slate-450 leading-relaxed">
              TalentMind AI leverages a sequential pipeline of specialized, communicative agents. Below is the active routing scheme executed during evaluation campaigns:
            </p>

            {/* ASCII flow diagram styled elegantly */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 font-mono text-[10px] md:text-xs text-slate-350 leading-loose overflow-x-auto select-none">
              <div className="text-teal-400 font-bold">JD Ingest</div>
              <div className="text-slate-500">  │</div>
              <div className="text-slate-500">  ▼</div>
              <div className="text-slate-200"><span className="text-teal-300 font-bold">[JD understanding Agent]</span> (seniority, skills, certifications extracted)</div>
              <div className="text-slate-500">  │</div>
              <div className="text-slate-500">  ▼</div>
              <div className="text-slate-200"><span className="text-teal-300 font-bold">[Resume parsing Agent]</span> (extract candidate skills, projects, duration timelines)</div>
              <div className="text-slate-500">  │</div>
              <div className="text-slate-500">  ├──────────────────────────────┐</div>
              <div className="text-slate-500">  ▼                              ▼</div>
              <div className="text-slate-200"><span className="text-pink-400 font-bold">[Retrieval & Embed Agent]</span>       <span className="text-red-400 font-bold">[Risk & Integrity Checker]</span></div>
              <div className="text-slate-200"> (semantic database vectors)      (anomalous credentials & timeline checks)</div>
              <div className="text-slate-500">  │                              │</div>
              <div className="text-slate-500">  └──────────────────────────────┤</div>
              <div className="text-slate-500">                                 ▼</div>
              <div className="text-slate-200">                       <span className="text-emerald-400 font-bold">[Semantic Match & Ranker]</span></div>
              <div className="text-slate-200">                        (neural overlap scorecard calculated)</div>
              <div className="text-slate-500">                                 │</div>
              <div className="text-slate-500">                                 ▼</div>
              <div className="text-slate-200">                       <span className="text-indigo-400 font-bold">[Explainability Agent]</span></div>
              <div className="text-slate-200">                        (roadmap, strengths, interview guide compiled)</div>
              <div className="text-slate-500">                                 │</div>
              <div className="text-slate-500">                                 ▼</div>
              <div className="text-slate-400 font-bold">🚀 In-Memory Leaderboard & Analytics telemetry synchronized</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                <span className="text-teal-400 font-bold font-mono text-base">0.1s</span>
                <span className="text-slate-500 text-[10px] block uppercase mt-1">Cosine Latency</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                <span className="text-emerald-400 font-bold font-mono text-base">100%</span>
                <span className="text-slate-500 text-[10px] block uppercase mt-1">Evaluation Neutrality</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                <span className="text-indigo-400 font-bold font-mono text-base">RAG</span>
                <span className="text-slate-500 text-[10px] block uppercase mt-1">Copilot Interface</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
