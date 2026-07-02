/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Candidate } from "../types";
import { Trophy, Play, Cpu, Sparkles, Check, AlertTriangle, ShieldCheck, ChevronRight, Scale, Eye, HelpCircle } from "lucide-react";

interface RankingBoardProps {
  candidates: Candidate[];
  jobTitle: string;
  onTriggerRanking: () => Promise<void>;
  rankingLoading: boolean;
  onSelectCandidate: (cand: Candidate) => void;
  onCompareCandidates: (cand1: Candidate, cand2: Candidate) => void;
}

export default function RankingBoard({
  candidates,
  jobTitle,
  onTriggerRanking,
  rankingLoading,
  onSelectCandidate,
  onCompareCandidates
}: RankingBoardProps) {
  const [selectedForComparison, setSelectedForComparison] = useState<string[]>([]);

  const handleSelectCompare = (id: string) => {
    if (selectedForComparison.includes(id)) {
      setSelectedForComparison(selectedForComparison.filter((x) => x !== id));
    } else {
      if (selectedForComparison.length >= 2) {
        // Replace first
        setSelectedForComparison([selectedForComparison[1], id]);
      } else {
        setSelectedForComparison([...selectedForComparison, id]);
      }
    }
  };

  const handleRunComparison = () => {
    if (selectedForComparison.length === 2) {
      const c1 = candidates.find((c) => c.id === selectedForComparison[0]);
      const c2 = candidates.find((c) => c.id === selectedForComparison[1]);
      if (c1 && c2) {
        onCompareCandidates(c1, c2);
      }
    }
  };

  // Sort candidates by overall score if scores exist
  const sortedCandidates = [...candidates].sort((a, b) => {
    const scoreA = a.scores?.overallScore || 0;
    const scoreB = b.scores?.overallScore || 0;
    return scoreB - scoreA;
  });

  return (
    <div id="ranking-workspace" className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex-1 font-sans">
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-5">
        <div>
          <h2 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            Semantic Match Leaderboard
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Compute multi-dimensional semantic overlap scores against active campaign: <span className="text-teal-400 font-semibold">{jobTitle}</span>.
          </p>
        </div>

        {/* Trigger Button */}
        <button
          onClick={onTriggerRanking}
          disabled={rankingLoading || candidates.length === 0}
          id="trigger-agent-rank-btn"
          className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-teal-400 to-emerald-500 hover:from-teal-350 hover:to-emerald-400 text-slate-950 font-sans font-extrabold text-xs rounded-xl shadow-lg shadow-teal-500/10 active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          {rankingLoading ? (
            <>
              <Cpu className="w-4 h-4 animate-spin" />
              <span>Agents Matching Candidates...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-slate-950 text-slate-950" />
              <span>Execute Multi-Agent Evaluator</span>
            </>
          )}
        </button>
      </div>

      {/* Comparison Drawer Banner */}
      {selectedForComparison.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-sans text-slate-200">
                Candidates selected for comparison:{" "}
                <span className="font-bold text-teal-400">
                  {selectedForComparison.map((id) => candidates.find((c) => c.id === id)?.name).join(" vs ")}
                </span>
              </p>
              <p className="text-[10px] font-mono text-slate-500 mt-0.5">
                {selectedForComparison.length === 1 ? "Select 1 more candidate to launch visual cross-radar" : "Dual cross-radar is ready"}
              </p>
            </div>
          </div>
          {selectedForComparison.length === 2 && (
            <button
              onClick={handleRunComparison}
              id="launch-comparison-btn"
              className="w-full sm:w-auto px-4 py-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold text-xs rounded-lg shadow transition-colors cursor-pointer"
            >
              Launch Side-by-Side Radar
            </button>
          )}
        </div>
      )}

      {/* Candidates Leaderboard Table / Cards */}
      <div className="space-y-4">
        {sortedCandidates.map((cand, index) => {
          const hasScores = !!cand.scores;
          const isRankedOne = index === 0 && hasScores && (cand.scores?.overallScore || 0) >= 80;

          return (
            <div
              key={cand.id}
              className={`bg-slate-900 border rounded-2xl p-5 relative overflow-hidden transition-all shadow-sm ${
                isRankedOne ? "border-teal-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950/20" : "border-slate-800 hover:border-slate-750"
              }`}
            >
              {/* Leaderboard Position Tag */}
              {hasScores && (
                <div className={`absolute top-0 left-0 px-3.5 py-1 text-[10px] font-mono font-bold uppercase rounded-br-xl ${
                  index === 0 && (cand.scores?.overallScore || 0) >= 80
                    ? "bg-teal-500 text-slate-950"
                    : index === 1
                    ? "bg-slate-800 text-slate-300"
                    : "bg-slate-800/40 text-slate-500"
                }`}>
                  Rank #{index + 1}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
                {/* Checkbox & Basic details */}
                <div className="lg:col-span-4 flex items-start gap-4">
                  {/* Select box for comparison */}
                  <div className="pt-1.5">
                    <input
                      type="checkbox"
                      checked={selectedForComparison.includes(cand.id)}
                      onChange={() => handleSelectCompare(cand.id)}
                      className="w-4.5 h-4.5 rounded border-slate-800 text-teal-500 focus:ring-teal-500 bg-slate-950 cursor-pointer"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-slate-100 text-base flex items-center gap-2">
                      {cand.name}
                      {isRankedOne && (
                        <span className="bg-teal-400/10 text-teal-300 text-[9px] px-2 py-0.5 rounded-full border border-teal-500/20 font-mono font-bold flex items-center gap-0.5">
                          <Sparkles className="w-2.5 h-2.5" /> TOP PICK
                        </span>
                      )}
                    </h3>
                    <p className="text-slate-400 text-xs font-mono mt-0.5">{cand.email}</p>
                    <p className="text-slate-500 text-xs mt-2 font-sans line-clamp-1">
                      {cand.parsedData.experience[0]?.role} • {cand.parsedData.experience[0]?.company}
                    </p>
                    
                    {/* Risk Indicators */}
                    {cand.fakeResumeFlags && cand.fakeResumeFlags.length > 0 && (
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-red-400 font-mono bg-red-500/5 px-2.5 py-1 rounded-lg border border-red-500/15 max-w-fit">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Suspicious Profile Flags ({cand.fakeResumeFlags.length})</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Match metrics bento block */}
                <div className="lg:col-span-6">
                  {hasScores && cand.scores ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-sans text-xs">
                      {/* Tech Score */}
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                        <span className="text-slate-550 text-[10px] uppercase font-mono block">Technical</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="font-mono text-slate-200 font-bold">{cand.scores.technicalScore}%</span>
                          <div className="h-1.5 flex-1 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${cand.scores.technicalScore}%` }} />
                          </div>
                        </div>
                      </div>

                      {/* Experience Score */}
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                        <span className="text-slate-550 text-[10px] uppercase font-mono block">Experience</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="font-mono text-slate-200 font-bold">{cand.scores.experienceScore}%</span>
                          <div className="h-1.5 flex-1 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-teal-400 rounded-full" style={{ width: `${cand.scores.experienceScore}%` }} />
                          </div>
                        </div>
                      </div>

                      {/* Leadership Score */}
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                        <span className="text-slate-550 text-[10px] uppercase font-mono block">Leadership</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="font-mono text-slate-200 font-bold">{cand.scores.leadershipScore}%</span>
                          <div className="h-1.5 flex-1 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${cand.scores.leadershipScore}%` }} />
                          </div>
                        </div>
                      </div>

                      {/* Fair Hiring Score */}
                      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                        <span className="text-slate-550 text-[10px] uppercase font-mono block flex items-center gap-1">
                          <Scale className="w-3 h-3 text-slate-500" /> Fair Hiring
                        </span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="font-mono text-slate-200 font-bold">{cand.scores.fairHiringScore}%</span>
                          <div className="h-1.5 flex-1 bg-slate-900 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-400 rounded-full" style={{ width: `${cand.scores.fairHiringScore}%` }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-12 flex items-center justify-center border border-dashed border-slate-800 rounded-xl font-mono text-[11px] text-slate-500">
                      Scoring pending. Run multi-agent evaluator.
                    </div>
                  )}
                </div>

                {/* Overall big score & details call */}
                <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-6 border-t lg:border-t-0 border-slate-800 pt-4 lg:pt-0">
                  <div className="text-left lg:text-right">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase">Overall Match</span>
                    <span className={`font-sans font-extrabold text-2xl md:text-3xl tracking-tight ${
                      hasScores && cand.scores && cand.scores.overallScore >= 80 
                        ? "text-teal-400" 
                        : hasScores && cand.scores && cand.scores.overallScore >= 50 
                        ? "text-yellow-400" 
                        : "text-red-400"
                    }`}>
                      {hasScores && cand.scores ? `${cand.scores.overallScore}%` : "—"}
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectCandidate(cand)}
                    id={`view-details-${cand.id}`}
                    className="p-2.5 bg-slate-950 hover:bg-slate-850 text-slate-300 hover:text-teal-400 rounded-xl border border-slate-850 hover:border-teal-500/20 transition-all flex items-center gap-1.5 font-sans font-medium text-xs cursor-pointer"
                  >
                    Details <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {candidates.length === 0 && (
          <div className="text-center py-12 border border-dashed border-slate-800 rounded-2xl">
            <AlertTriangle className="w-8 h-8 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 text-sm font-sans font-medium">No candidates registered in active campaign pool.</p>
            <p className="text-slate-500 text-xs font-mono mt-1">Please head to the Ingest Room to register profiles.</p>
          </div>
        )}
      </div>
    </div>
  );
}
