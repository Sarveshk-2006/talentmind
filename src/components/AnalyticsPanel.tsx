/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { RecruiterInsights } from "../types";
import { BarChart3, TrendingUp, AlertOctagon, HelpCircle, UserCheck, Activity, Award, ArrowUpRight, Sparkles } from "lucide-react";

interface AnalyticsPanelProps {
  analyticsData: {
    totalCandidates: number;
    avgMatchScore: number;
    fakeResumeCount: number;
    duplicatedCount: number;
    distribution: { high: number; medium: number; low: number };
    insights?: RecruiterInsights;
  } | null;
}

export default function AnalyticsPanel({ analyticsData }: AnalyticsPanelProps) {
  if (!analyticsData) {
    return (
      <div className="p-6 text-center text-slate-500 font-mono text-xs">
        No analytics compiled. Process campaigns and run leaderboard matching first.
      </div>
    );
  }

  const { totalCandidates, avgMatchScore, fakeResumeCount, duplicatedCount, distribution, insights } = analyticsData;

  return (
    <div id="analytics-workspace" className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex-1 font-sans">
      {/* Workspace Header */}
      <div className="border-b border-slate-800 pb-5">
        <h2 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-teal-400" />
          Hiring Telemetry Analytics
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Detailed metrics showing candidate distributions, credential risks, and strategic next steps.
        </p>
      </div>

      {/* Top row - Telemetry metrics bento */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-sm">
          <div className="absolute top-4 right-4 text-teal-400">
            <UserCheck className="w-5 h-5" />
          </div>
          <span className="text-slate-500 text-[10px] uppercase font-mono block">Registered Pool</span>
          <span className="text-3xl font-sans font-extrabold text-slate-100 mt-2 block">{totalCandidates}</span>
          <span className="text-[10px] font-mono text-slate-450 mt-1 block">Active Candidate Profiles</span>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-sm">
          <div className="absolute top-4 right-4 text-emerald-400">
            <Activity className="w-5 h-5" />
          </div>
          <span className="text-slate-500 text-[10px] uppercase font-mono block">Average Match Score</span>
          <span className="text-3xl font-sans font-extrabold text-emerald-400 mt-2 block">{avgMatchScore}%</span>
          <span className="text-[10px] font-mono text-slate-450 mt-1 block">Based on semantic cosine fit</span>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-sm">
          <div className="absolute top-4 right-4 text-red-400">
            <AlertOctagon className="w-5 h-5" />
          </div>
          <span className="text-slate-500 text-[10px] uppercase font-mono block">Suspicious CV Flags</span>
          <span className={`text-3xl font-sans font-extrabold mt-2 block ${fakeResumeCount > 0 ? "text-red-400" : "text-slate-100"}`}>
            {fakeResumeCount}
          </span>
          <span className="text-[10px] font-mono text-slate-450 mt-1 block">Anomalous graduation gaps / inflated metrics</span>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden shadow-sm">
          <div className="absolute top-4 right-4 text-yellow-500">
            <TrendingUp className="w-5 h-5" />
          </div>
          <span className="text-slate-500 text-[10px] uppercase font-mono block">Duplicate Profile Alerts</span>
          <span className="text-3xl font-sans font-extrabold text-slate-100 mt-2 block">{duplicatedCount}</span>
          <span className="text-[10px] font-mono text-slate-450 mt-1 block">Multiple resume registers matched</span>
        </div>
      </div>

      {/* Row 2 - Distribution charts & Strategic action plan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Fit Distribution Column */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-6">
          <h3 className="text-xs font-mono text-slate-450 uppercase tracking-wider pb-2 border-b border-slate-850">
            Pool Distribution
          </h3>

          <div className="space-y-4">
            {/* High fit */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-medium">High Match (Score &ge; 80%)</span>
                <span className="font-mono text-[10px] font-bold text-teal-400">{distribution.high} Candidates</span>
              </div>
              <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-teal-500 rounded-full"
                  style={{ width: `${(distribution.high / (totalCandidates || 1)) * 100}%` }}
                />
              </div>
            </div>

            {/* Medium fit */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-medium">Medium Match (50% - 79%)</span>
                <span className="font-mono text-[10px] font-bold text-yellow-500">{distribution.medium} Candidates</span>
              </div>
              <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-yellow-400 rounded-full"
                  style={{ width: `${(distribution.medium / (totalCandidates || 1)) * 100}%` }}
                />
              </div>
            </div>

            {/* Low fit */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-medium">Low Match (Score &lt; 50%)</span>
                <span className="font-mono text-[10px] font-bold text-red-400">{distribution.low} Candidates</span>
              </div>
              <div className="h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-red-400 rounded-full"
                  style={{ width: `${(distribution.low / (totalCandidates || 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl text-[11px] font-sans leading-relaxed text-slate-450">
            <span className="font-semibold text-slate-200 block mb-1">Statistical insight</span>
            "A balanced pool distribution indicating high-density specialized talent at the upper ceiling, with general platform engineering profiles in the intermediate range."
          </div>
        </div>

        {/* Recruiter Strategic Action plan & Key Insights */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full filter blur-xl" />
          
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-850 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-400" /> Executive Recruiter Insights
          </h3>

          {insights ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">Key Takeaway</span>
                  <p className="text-slate-200 text-xs leading-relaxed mt-1">{insights.keyTakeaway}</p>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-slate-500 block uppercase mb-2">Skill Demand Metrics</span>
                  <div className="space-y-1.5">
                    {insights.skillDemandAnalytics.map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-xs bg-slate-950 px-3 py-1.5 border border-slate-850 rounded-lg">
                        <span className="text-slate-300 font-medium">{item.skill}</span>
                        <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                          item.demandLevel === "High"
                            ? "bg-red-500/5 text-red-400 border border-red-500/10"
                            : "bg-yellow-500/5 text-yellow-400 border border-yellow-500/10"
                        }`}>
                          {item.count} hits • {item.demandLevel} Demand
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 block uppercase mb-2">Recommended Next Steps</span>
                  <div className="space-y-2">
                    {insights.recommendedNextSteps.map((step, i) => (
                      <div key={i} className="flex gap-2 text-xs text-slate-300 pl-2 border-l border-teal-500/30">
                        <span>•</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-slate-500 block uppercase mb-2">General Recruitment Trends</span>
                  <div className="space-y-1.5">
                    {insights.hiringTrends.slice(0, 2).map((trend, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] text-slate-400">
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-emerald-400 mt-0.5" />
                        <span>{trend}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-slate-500 font-mono text-xs">No strategic insights generated yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
