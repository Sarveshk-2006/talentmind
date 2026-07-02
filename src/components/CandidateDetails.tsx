/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Candidate } from "../types";
import { ChevronLeft, Award, Sparkles, ShieldCheck, ShieldAlert, CheckCircle, XCircle, FileText, ArrowRight, BookOpen, Clock, HelpCircle } from "lucide-react";

interface CandidateDetailsProps {
  candidate: Candidate;
  onBack: () => void;
}

export default function CandidateDetails({ candidate, onBack }: CandidateDetailsProps) {
  const [activeTab, setActiveTab] = useState<"explain" | "skills" | "questions">("explain");

  const hasScores = !!candidate.scores;
  const hasExplanation = !!candidate.explanation;
  const hasSkillGap = !!candidate.skillGap;
  const hasQuestions = !!candidate.interviewQuestions;

  return (
    <div id="candidate-details-workspace" className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex-1 font-sans">
      {/* Back button and title */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-5">
        <button
          onClick={onBack}
          id="back-to-rankings-btn"
          className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-xl transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight flex items-center gap-2">
            Candidate Profile Report
          </h2>
          <p className="text-slate-400 text-sm mt-0.5">
            Ingested profile details, multi-agent explainability models, and generated interview parameters for <span className="text-teal-400 font-semibold">{candidate.name}</span>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left column - Mini Summary Cards */}
        <div className="space-y-6">
          {/* Identity Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full filter blur-xl" />
            <div className="w-16 h-16 bg-teal-500/10 border border-teal-500/25 rounded-full flex items-center justify-center text-teal-400 mx-auto mb-4 font-sans font-bold text-lg">
              {candidate.name.split(" ").map(n => n[0]).join("")}
            </div>
            <h3 className="font-sans font-extrabold text-slate-100 text-lg leading-tight">{candidate.name}</h3>
            <p className="text-slate-500 text-xs mt-1">{candidate.email}</p>
            <p className="text-slate-400 text-xs font-mono bg-slate-950 border border-slate-850 px-2.5 py-1.5 rounded-lg mt-4 inline-block">
              Est. Salary: {candidate.parsedData.salaryExpectationEstimate || "$140k - $170k"}
            </p>

            <div className="border-t border-slate-850 mt-5 pt-4 grid grid-cols-2 gap-4 text-left">
              <div>
                <span className="text-[10px] font-mono text-slate-500 block uppercase">Overall Match</span>
                <span className={`font-sans font-extrabold text-xl mt-0.5 block ${
                  hasScores && candidate.scores && candidate.scores.overallScore >= 80 
                    ? "text-teal-400" 
                    : hasScores && candidate.scores && candidate.scores.overallScore >= 50 
                    ? "text-yellow-400" 
                    : "text-red-400"
                }`}>
                  {hasScores && candidate.scores ? `${candidate.scores.overallScore}%` : "Pending"}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 block uppercase">Confidence</span>
                <span className="font-sans font-extrabold text-xl mt-0.5 text-slate-300 block">
                  {hasScores && candidate.scores ? `${candidate.scores.confidenceScore}%` : "Pending"}
                </span>
              </div>
            </div>
          </div>

          {/* Credentials Audit Indicator Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-850 flex items-center gap-2">
              {candidate.fakeResumeFlags && candidate.fakeResumeFlags.length > 0 ? (
                <>
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                  <span className="text-red-400">Credentials Audit: FAILED</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-300">Credentials Audit: OK</span>
                </>
              )}
            </h4>

            {candidate.fakeResumeFlags && candidate.fakeResumeFlags.length > 0 ? (
              <div className="space-y-3">
                <p className="text-[11px] font-sans text-red-300 leading-relaxed bg-red-500/5 p-2 rounded-lg border border-red-500/10">
                  Credential Audit Agent highlighted critical inconsistencies inside this profile. Use extreme caution prior to active client presentations.
                </p>
                <div className="space-y-2">
                  {candidate.fakeResumeFlags.map((flag, index) => (
                    <div key={index} className="flex gap-2 pl-2 border-l-2 border-red-500 font-mono text-[10px] text-slate-400">
                      <span>•</span>
                      <span>{flag}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs font-sans">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle className="w-4 h-4" />
                  <span>Verified academic timeline</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle className="w-4 h-4" />
                  <span>Credible metrics density</span>
                </div>
                <p className="text-[11px] text-slate-450 leading-relaxed">
                  No anomalous claims, short-duration doctorates, or multi-billion scale claims were triggered. Resume represents authentic software engineering histories.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right column - Deep Dive Workspace Tabs */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col min-h-[480px]">
          {/* Tab selectors */}
          <div className="flex border-b border-slate-800 pb-3 mb-6 gap-6 shrink-0">
            <button
              onClick={() => setActiveTab("explain")}
              className={`text-xs font-mono uppercase pb-2 px-1 relative transition-all cursor-pointer ${
                activeTab === "explain" ? "text-teal-400 font-bold border-b-2 border-teal-500" : "text-slate-500 hover:text-slate-350"
              }`}
            >
              Recruiter Insight & Explanation
            </button>
            <button
              onClick={() => setActiveTab("skills")}
              className={`text-xs font-mono uppercase pb-2 px-1 relative transition-all cursor-pointer ${
                activeTab === "skills" ? "text-teal-400 font-bold border-b-2 border-teal-500" : "text-slate-500 hover:text-slate-350"
              }`}
            >
              Skill Gap & Roadmap
            </button>
            <button
              onClick={() => setActiveTab("questions")}
              className={`text-xs font-mono uppercase pb-2 px-1 relative transition-all cursor-pointer ${
                activeTab === "questions" ? "text-teal-400 font-bold border-b-2 border-teal-500" : "text-slate-500 hover:text-slate-350"
              }`}
            >
              Generated Interview Guide
            </button>
          </div>

          {/* Tab Content Panels */}
          <div className="flex-1 overflow-y-auto">
            {/* Tab 1: Agentic Explainability */}
            {activeTab === "explain" && (
              <div className="space-y-6">
                {hasExplanation && candidate.explanation ? (
                  <>
                    {/* Strengths Bento Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl">
                        <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <CheckCircle className="w-4 h-4" /> Core Structural Strengths
                        </h4>
                        <ul className="space-y-2 text-slate-300 text-xs leading-relaxed">
                          {candidate.explanation.strengths.map((str, i) => (
                            <li key={i} className="flex gap-2">
                              <span>•</span>
                              <span>{str}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl">
                        <h4 className="text-xs font-mono text-red-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <XCircle className="w-4 h-4" /> Shortcomings / Gaps
                        </h4>
                        <ul className="space-y-2 text-slate-300 text-xs leading-relaxed">
                          {candidate.explanation.weaknesses.map((weak, i) => (
                            <li key={i} className="flex gap-2">
                              <span>•</span>
                              <span>{weak}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Why Selected Reasoning Card */}
                    <div className="bg-slate-950 p-5 border border-slate-850 rounded-xl">
                      <h4 className="text-xs font-mono text-teal-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" /> Cognitive Selection Reasoning
                      </h4>
                      <p className="text-slate-300 text-xs leading-relaxed font-sans">
                        {candidate.explanation.whySelected}
                      </p>
                      {candidate.explanation.whyRejected && (
                        <p className="text-red-400/90 text-xs leading-relaxed font-sans mt-3 border-t border-slate-850 pt-3">
                          <strong className="text-red-400 font-mono">Rejection parameters:</strong> {candidate.explanation.whyRejected}
                        </p>
                      )}
                    </div>

                    {/* Improvement Suggestions */}
                    <div>
                      <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-slate-500" /> Hiring Manager Suggestions
                      </h4>
                      <ul className="space-y-1.5 text-slate-300 text-xs pl-1">
                        {candidate.explanation.improvementSuggestions.map((sug, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-slate-500">•</span>
                            <span>{sug}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bias Evaluation Check */}
                    {candidate.explanation.biasCheck && (
                      <div className="border-t border-slate-850 pt-4 flex items-center gap-2 text-[10px] font-mono text-slate-500">
                        <ShieldCheck className="w-4 h-4 text-blue-400" />
                        <span>NEUTRAL EVAL BIAS CHECK: PASSED — {candidate.explanation.biasCheck}</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-12 text-slate-550 font-mono text-xs">
                    Please execute the Multi-Agent matching evaluator on the Leaderboard to populate explanations.
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Skill Gap & Roadmap */}
            {activeTab === "skills" && (
              <div className="space-y-6">
                {hasSkillGap && candidate.skillGap ? (
                  <>
                    {/* Visual match panels */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Existing overlapping skills */}
                      <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl">
                        <h4 className="text-xs font-mono text-teal-400 uppercase tracking-wider mb-3">
                          Campaign Skills Covered ({candidate.skillGap.existing.length})
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {candidate.skillGap.existing.map((sk, i) => (
                            <span key={i} className="bg-teal-500/5 text-teal-300 border border-teal-500/15 px-2.5 py-1 rounded text-xs font-sans font-medium">
                              {sk}
                            </span>
                          ))}
                          {candidate.skillGap.existing.length === 0 && (
                            <span className="text-slate-500 text-xs font-mono">No direct overlap detected.</span>
                          )}
                        </div>
                      </div>

                      {/* Missing skills */}
                      <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl">
                        <h4 className="text-xs font-mono text-red-400 uppercase tracking-wider mb-3">
                          Identified Skill Gaps ({candidate.skillGap.missing.length})
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {candidate.skillGap.missing.map((sk, i) => (
                            <span key={i} className="bg-red-500/5 text-red-300 border border-red-500/15 px-2.5 py-1 rounded text-xs font-sans font-medium">
                              {sk}
                            </span>
                          ))}
                          {candidate.skillGap.missing.length === 0 && (
                            <span className="text-emerald-400 text-xs font-mono flex items-center gap-1">
                              <CheckCircle className="w-4 h-4" /> 100% Core Competency Match
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Skill Learning Roadmap */}
                    <div className="bg-slate-950 p-5 border border-slate-850 rounded-xl">
                      <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-indigo-400" /> Onboarding & Upskilling Roadmap
                      </h4>
                      
                      <div className="space-y-4">
                        {candidate.skillGap.roadmap.map((step, index) => (
                          <div key={index} className="flex items-start gap-3 relative group">
                            <div className="w-6 h-6 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono text-xs font-bold rounded-full flex items-center justify-center shrink-0">
                              0{index + 1}
                            </div>
                            <div className="font-sans text-xs">
                              <span className="text-slate-200 font-semibold block">Stage 0{index + 1}</span>
                              <span className="text-slate-400 leading-relaxed block mt-0.5">{step}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-slate-550 font-mono text-xs">
                    Please execute the Multi-Agent matching evaluator on the Leaderboard to compile skill gap telemetry.
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Generated Interview Questions */}
            {activeTab === "questions" && (
              <div className="space-y-4">
                {hasQuestions && candidate.interviewQuestions ? (
                  <>
                    <p className="text-xs font-sans text-slate-400 mb-2 leading-relaxed">
                      Below are high-fidelity interview questions generated uniquely based on <span className="font-semibold text-slate-200">{candidate.name}'s</span> specific project and credential gaps.
                    </p>
                    <div className="space-y-4">
                      {candidate.interviewQuestions.map((q, i) => (
                        <div key={i} className="bg-slate-950 border border-slate-850 rounded-xl p-4 space-y-2.5">
                          <div className="flex justify-between items-center gap-4">
                            <span className="bg-indigo-500/10 text-indigo-300 font-mono text-[9px] uppercase tracking-wider border border-indigo-500/15 px-2 py-0.5 rounded">
                              {q.category} Question
                            </span>
                            <span className={`font-mono text-[9px] uppercase tracking-wider border px-2 py-0.5 rounded ${
                              q.difficulty === "Hard"
                                ? "bg-red-500/5 text-red-300 border-red-500/15"
                                : q.difficulty === "Medium"
                                ? "bg-yellow-500/5 text-yellow-300 border-yellow-500/15"
                                : "bg-emerald-500/5 text-emerald-300 border-emerald-500/15"
                            }`}>
                              Difficulty: {q.difficulty}
                            </span>
                          </div>

                          <h5 className="font-sans font-bold text-slate-100 text-xs leading-relaxed">
                            {q.question}
                          </h5>

                          <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-850">
                            <span className="text-[9px] font-mono text-slate-500 block uppercase mb-1">Expected Answer Criteria</span>
                            <p className="text-slate-400 font-mono text-[10px] leading-relaxed">
                              {q.expectedAnswer}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-slate-550 font-mono text-xs">
                    Please execute the Multi-Agent matching evaluator on the Leaderboard to generate personalized interview guides.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
