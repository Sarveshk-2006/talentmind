/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Candidate } from "../types";
import { ChevronLeft, Scale, ShieldAlert, CheckCircle, Sparkles, AlertTriangle, Cpu, TrendingUp } from "lucide-react";

interface CandidateComparerProps {
  cand1: Candidate;
  cand2: Candidate;
  onBack: () => void;
}

export default function CandidateComparer({ cand1, cand2, onBack }: CandidateComparerProps) {
  const c1Scores = cand1.scores;
  const c2Scores = cand2.scores;

  const renderComparisonRow = (label: string, val1: number | undefined, val2: number | undefined) => {
    const v1 = val1 || 0;
    const v2 = val2 || 0;
    return (
      <div className="space-y-1.5 font-sans">
        <div className="flex justify-between items-center text-xs">
          <span className="font-mono text-[10px] text-teal-400 font-bold">{v1}%</span>
          <span className="text-slate-400 font-medium">{label}</span>
          <span className="font-mono text-[10px] text-emerald-400 font-bold">{v2}%</span>
        </div>
        <div className="h-2 bg-slate-950 rounded-full flex overflow-hidden border border-slate-850">
          {/* Candidate 1 side (reverses left-to-right representation or just side-by-side bars) */}
          <div className="w-1/2 flex justify-end pr-0.5">
            <div className="h-full bg-teal-500 rounded-l-full transition-all" style={{ width: `${v1}%` }} />
          </div>
          {/* Candidate 2 side */}
          <div className="w-1/2 flex justify-start pl-0.5">
            <div className="h-full bg-emerald-400 rounded-r-full transition-all" style={{ width: `${v2}%` }} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="candidate-comparer-workspace" className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex-1 font-sans">
      {/* Workspace Header */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-5">
        <button
          onClick={onBack}
          id="back-to-leaderboard-btn"
          className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-xl transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight flex items-center gap-2">
            <Scale className="w-6 h-6 text-teal-400" />
            Side-by-Side Dual Analysis
          </h2>
          <p className="text-slate-400 text-sm mt-0.5">
            Cross-referenced candidate telemetry evaluating individual strengths, skill alignments, and risk layers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar metrics scorecard block */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-teal-500/5 rounded-full filter blur-xl" />
          
          <div className="border-b border-slate-850 pb-3 flex justify-between items-center">
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              Cross-Radar Metrics
            </h3>
            <span className="text-[9px] font-mono bg-slate-950 border border-slate-850 px-2 py-0.5 text-slate-400 rounded">
              COCON MATCH
            </span>
          </div>

          <div className="space-y-4">
            {renderComparisonRow("Overall Match Score", c1Scores?.overallScore, c2Scores?.overallScore)}
            {renderComparisonRow("Technical Competence", c1Scores?.technicalScore, c2Scores?.technicalScore)}
            {renderComparisonRow("Experience Density", c1Scores?.experienceScore, c2Scores?.experienceScore)}
            {renderComparisonRow("Education standard", c1Scores?.educationScore, c2Scores?.educationScore)}
            {renderComparisonRow("Leadership alignment", c1Scores?.leadershipScore, c2Scores?.leadershipScore)}
            {renderComparisonRow("Domain specialty", c1Scores?.domainScore, c2Scores?.domainScore)}
            {renderComparisonRow("Culture Match", c1Scores?.cultureFitScore, c2Scores?.cultureFitScore)}
            {renderComparisonRow("Audit Certainty", c1Scores?.confidenceScore, c2Scores?.confidenceScore)}
          </div>

          <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl text-center font-sans text-xs space-y-2">
            <span className="font-semibold text-slate-200 block">Overall Analysis Focus</span>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              {cand1.name} leads in overall index matching by{" "}
              <span className="text-teal-400 font-bold font-mono">
                {Math.abs((c1Scores?.overallScore || 0) - (c2Scores?.overallScore || 0))}%
              </span>
              .
            </p>
          </div>
        </div>

        {/* Detailed Columns comparison */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Candidate 1 card detail */}
          <div className="bg-slate-900 border border-teal-500/10 rounded-2xl p-6 shadow-sm space-y-6 relative">
            <div className="absolute top-0 right-0 px-3 py-1 bg-teal-500/10 text-teal-400 border-b border-l border-teal-500/15 text-[9px] font-mono rounded-bl-xl font-bold">
              CANDIDATE A
            </div>
            <div>
              <span className="font-mono text-[9px] text-teal-400 font-bold block uppercase">Name</span>
              <h4 className="font-sans font-extrabold text-lg text-slate-100">{cand1.name}</h4>
              <span className="text-[11px] font-mono text-slate-500 block mt-0.5">{cand1.email}</span>
            </div>

            {/* Inconsistencies */}
            {cand1.fakeResumeFlags && cand1.fakeResumeFlags.length > 0 && (
              <div className="bg-red-500/5 p-3.5 border border-red-500/15 text-red-400 rounded-xl space-y-1.5 font-sans">
                <span className="font-mono text-[9px] uppercase font-bold flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Integrity Warnings
                </span>
                <p className="text-[10px] leading-relaxed text-slate-300">
                  {cand1.fakeResumeFlags.slice(0, 2).join("; ")}
                </p>
              </div>
            )}

            {/* Core Skills */}
            <div className="space-y-2">
              <span className="font-mono text-[9px] text-slate-500 font-bold block uppercase">Skill Grouping</span>
              <div className="flex flex-wrap gap-1">
                {cand1.parsedData.skills.slice(0, 10).map((sk, i) => (
                  <span key={i} className="bg-slate-950 text-slate-300 border border-slate-850 px-2 py-0.5 rounded text-[11px] font-sans">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience timeline */}
            <div className="space-y-3">
              <span className="font-mono text-[9px] text-slate-500 font-bold block uppercase">Latest Experience</span>
              {cand1.parsedData.experience.slice(0, 2).map((exp, i) => (
                <div key={i} className="bg-slate-950 p-3 border border-slate-850 rounded-xl font-sans text-xs">
                  <span className="text-slate-200 font-semibold block">{exp.role}</span>
                  <span className="text-slate-500 text-[10px] block mt-0.5">{exp.company} • {exp.duration}</span>
                </div>
              ))}
            </div>

            {/* Academic */}
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-slate-500 font-bold block uppercase">Academic Path</span>
              <span className="text-slate-200 font-semibold block text-xs">
                {cand1.parsedData.education[0]?.degree}
              </span>
              <span className="text-slate-550 text-[11px] block">
                {cand1.parsedData.education[0]?.institution}
              </span>
            </div>
          </div>

          {/* Candidate 2 card detail */}
          <div className="bg-slate-900 border border-emerald-500/10 rounded-2xl p-6 shadow-sm space-y-6 relative">
            <div className="absolute top-0 right-0 px-3 py-1 bg-emerald-500/10 text-emerald-400 border-b border-l border-emerald-500/15 text-[9px] font-mono rounded-bl-xl font-bold">
              CANDIDATE B
            </div>
            <div>
              <span className="font-mono text-[9px] text-emerald-400 font-bold block uppercase">Name</span>
              <h4 className="font-sans font-extrabold text-lg text-slate-100">{cand2.name}</h4>
              <span className="text-[11px] font-mono text-slate-500 block mt-0.5">{cand2.email}</span>
            </div>

            {/* Inconsistencies */}
            {cand2.fakeResumeFlags && cand2.fakeResumeFlags.length > 0 && (
              <div className="bg-red-500/5 p-3.5 border border-red-500/15 text-red-400 rounded-xl space-y-1.5 font-sans">
                <span className="font-mono text-[9px] uppercase font-bold flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Integrity Warnings
                </span>
                <p className="text-[10px] leading-relaxed text-slate-300">
                  {cand2.fakeResumeFlags.slice(0, 2).join("; ")}
                </p>
              </div>
            )}

            {/* Core Skills */}
            <div className="space-y-2">
              <span className="font-mono text-[9px] text-slate-500 font-bold block uppercase">Skill Grouping</span>
              <div className="flex flex-wrap gap-1">
                {cand2.parsedData.skills.slice(0, 10).map((sk, i) => (
                  <span key={i} className="bg-slate-950 text-slate-300 border border-slate-850 px-2 py-0.5 rounded text-[11px] font-sans">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience timeline */}
            <div className="space-y-3">
              <span className="font-mono text-[9px] text-slate-500 font-bold block uppercase">Latest Experience</span>
              {cand2.parsedData.experience.slice(0, 2).map((exp, i) => (
                <div key={i} className="bg-slate-950 p-3 border border-slate-850 rounded-xl font-sans text-xs">
                  <span className="text-slate-200 font-semibold block">{exp.role}</span>
                  <span className="text-slate-500 text-[10px] block mt-0.5">{exp.company} • {exp.duration}</span>
                </div>
              ))}
            </div>

            {/* Academic */}
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-slate-500 font-bold block uppercase">Academic Path</span>
              <span className="text-slate-200 font-semibold block text-xs">
                {cand2.parsedData.education[0]?.degree}
              </span>
              <span className="text-slate-550 text-[11px] block">
                {cand2.parsedData.education[0]?.institution}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
