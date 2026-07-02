/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import JobManager from "./components/JobManager";
import ResumeUploader from "./components/ResumeUploader";
import RankingBoard from "./components/RankingBoard";
import CandidateDetails from "./components/CandidateDetails";
import CandidateComparer from "./components/CandidateComparer";
import AnalyticsPanel from "./components/AnalyticsPanel";
import CopilotChat from "./components/CopilotChat";
import SettingsPanel from "./components/SettingsPanel";
import { JobDescription, Candidate, ChatMessage, RecruiterInsights } from "./types";
import { LayoutDashboard, Award, Sparkles, AlertTriangle, ShieldCheck, Scale, Cpu, Trophy, ArrowRight, Eye, Briefcase, ChevronRight } from "lucide-react";

export default function App() {
  const [launched, setLaunched] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // Domain states
  const [jobs, setJobs] = useState<JobDescription[]>([]);
  const [activeJob, setActiveJob] = useState<JobDescription | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [analyticsData, setAnalyticsData] = useState<any>(null);

  // Focus detail states
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [compareSelection, setCompareSelection] = useState<{ cand1: Candidate; cand2: Candidate } | null>(null);

  // Loading states
  const [rankingLoading, setRankingLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState({ hasApiKey: false, loading: true });

  // Initial synchronization
  useEffect(() => {
    fetchSystemHealth();
    fetchJobs();
    fetchCandidates();
    fetchChatHistory();
    fetchAnalytics();
  }, []);

  const fetchSystemHealth = async () => {
    try {
      const res = await fetch("/api/health");
      if (res.ok) {
        const data = await res.json();
        setApiStatus({ hasApiKey: data.hasApiKey, loading: false });
      }
    } catch (err) {
      setApiStatus({ hasApiKey: false, loading: false });
    }
  };

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs");
      if (res.ok) {
        const data: JobDescription[] = await res.json();
        setJobs(data);
        if (data.length > 0 && !activeJob) {
          setActiveJob(data[0]);
        }
      }
    } catch (err) {
      console.error("Failed to fetch jobs");
    }
  };

  const fetchCandidates = async (jobId?: string) => {
    try {
      const id = jobId || activeJob?.id || "job-1";
      const res = await fetch(`/api/candidates?jobId=${id}`);
      if (res.ok) {
        const data: Candidate[] = await res.json();
        setCandidates(data);
      }
    } catch (err) {
      console.error("Failed to fetch candidates");
    }
  };

  const fetchChatHistory = async () => {
    try {
      const res = await fetch("/api/chat/history");
      if (res.ok) {
        const data: ChatMessage[] = await res.json();
        setChatHistory(data);
      }
    } catch (err) {
      console.error("Failed to fetch chat history");
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await fetch("/api/analytics");
      if (res.ok) {
        const data = await res.json();
        setAnalyticsData(data);
      }
    } catch (err) {
      console.error("Failed to fetch analytics");
    }
  };

  // Sync candidates when active job campaign shifts
  const handleSelectJob = (job: JobDescription) => {
    setActiveJob(job);
    fetchCandidates(job.id);
  };

  const handleAddJob = (job: JobDescription) => {
    setJobs((prev) => [...prev, job]);
    handleSelectJob(job);
  };

  const handleAddCandidate = (cand: Candidate) => {
    setCandidates((prev) => [...prev, cand]);
    fetchAnalytics();
  };

  const handleRemoveCandidate = async (id: string) => {
    // Local filtering
    setCandidates((prev) => prev.filter((c) => c.id !== id));
    if (selectedCandidate?.id === id) setSelectedCandidate(null);
    if (compareSelection?.cand1.id === id || compareSelection?.cand2.id === id) setCompareSelection(null);
    setTimeout(() => {
      fetchAnalytics();
    }, 100);
  };

  // Trigger Multi-Agent scoring
  const handleTriggerRanking = async () => {
    if (!activeJob) return;
    setRankingLoading(true);

    try {
      const res = await fetch("/api/evaluations/rank", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: activeJob.id })
      });

      if (res.ok) {
        await fetchCandidates(activeJob.id);
        await fetchAnalytics();
        setActiveTab("rankings"); // Move to leaderboard
      }
    } catch (err) {
      console.error("Evaluation run failed");
    } finally {
      setRankingLoading(false);
    }
  };

  // Chat message send
  const handleSendMessage = async (text: string) => {
    setChatLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });

      if (res.ok) {
        const data = await res.json();
        setChatHistory(data.history);
      }
    } catch (err) {
      console.error("Chat communication failed");
    } finally {
      setChatLoading(false);
    }
  };

  const handleResetChat = async () => {
    try {
      const res = await fetch("/api/chat/reset", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setChatHistory(data);
      }
    } catch (err) {
      console.error("Reset chat failed");
    }
  };

  const handleResetTelemetry = () => {
    setLaunched(false);
    setActiveTab("overview");
  };

  // Render the current view
  const renderWorkspace = () => {
    if (selectedCandidate) {
      return (
        <CandidateDetails
          candidate={selectedCandidate}
          onBack={() => setSelectedCandidate(null)}
        />
      );
    }

    if (compareSelection) {
      return (
        <CandidateComparer
          cand1={compareSelection.cand1}
          cand2={compareSelection.cand2}
          onBack={() => setCompareSelection(null)}
        />
      );
    }

    switch (activeTab) {
      case "overview":
        return renderOverviewDashboard();
      case "campaign":
        return (
          <JobManager
            activeJob={activeJob}
            jobs={jobs}
            onAddJob={handleAddJob}
            onSelectJob={handleSelectJob}
          />
        );
      case "ingest":
        return (
          <ResumeUploader
            candidates={candidates}
            onAddCandidate={handleAddCandidate}
            onRemoveCandidate={handleRemoveCandidate}
          />
        );
      case "rankings":
        return (
          <RankingBoard
            candidates={candidates}
            jobTitle={activeJob?.title || "Active Campaign"}
            onTriggerRanking={handleTriggerRanking}
            rankingLoading={rankingLoading}
            onSelectCandidate={(cand) => setSelectedCandidate(cand)}
            onCompareCandidates={(c1, c2) => setCompareSelection({ cand1: c1, cand2: c2 })}
          />
        );
      case "analytics":
        return <AnalyticsPanel analyticsData={analyticsData} />;
      case "chat":
        return (
          <CopilotChat
            chatHistory={chatHistory}
            onSendMessage={handleSendMessage}
            onResetChat={handleResetChat}
            chatLoading={chatLoading}
          />
        );
      case "settings":
        return <SettingsPanel apiStatus={apiStatus} />;
      default:
        return renderOverviewDashboard();
    }
  };

  // Render the Inline Overview/Dashboard tab
  const renderOverviewDashboard = () => {
    const totalCount = candidates.length;
    const scoredCount = candidates.filter((c) => !!c.scores).length;
    const highestScore = candidates.reduce((max, c) => Math.max(max, c.scores?.overallScore || 0), 0);
    const hasFlagsAlert = candidates.some((c) => c.fakeResumeFlags && c.fakeResumeFlags.length > 0);

    return (
      <div id="overview-workspace" className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex-1 font-sans">
        {/* Workspace Intro Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-5">
          <div>
            <h2 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight flex items-center gap-2">
              <LayoutDashboard className="w-6 h-6 text-teal-400" />
              Recruitment Command Center
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Active Campaign Overview, Candidate Telemetry, and Multi-Agent Ingestion status.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-slate-500">Campaign Target:</span>
            <span className="bg-slate-900 border border-slate-800 text-teal-300 font-mono text-xs font-bold px-3 py-1.5 rounded-lg">
              {activeJob?.title || "Pending"}
            </span>
          </div>
        </div>

        {/* Overview Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full filter blur-xl" />
            <span className="text-slate-500 text-[10px] font-mono uppercase">Campaign Coverage</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-bold text-slate-100">{totalCount}</span>
              <span className="text-slate-550 text-xs font-mono">registered profiles</span>
            </div>
            <p className="text-slate-450 text-[11px] mt-2">
              {scoredCount} evaluated via deep semantic similarity.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full filter blur-xl" />
            <span className="text-slate-500 text-[10px] font-mono uppercase">Top Candidate Fit</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-bold text-emerald-400">{highestScore > 0 ? `${highestScore}%` : "—"}</span>
              <span className="text-slate-550 text-xs font-mono">match rating</span>
            </div>
            <p className="text-slate-450 text-[11px] mt-2">
              Best-in-class profile aligned to campaign requirements.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full filter blur-xl" />
            <span className="text-slate-500 text-[10px] font-mono uppercase">Risk Mitigation Flags</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className={`text-3xl font-bold ${hasFlagsAlert ? "text-red-400 animate-pulse" : "text-slate-100"}`}>
                {hasFlagsAlert ? "ALERT" : "SECURE"}
              </span>
            </div>
            <p className="text-slate-450 text-[11px] mt-2">
              Credentials timeline and inflation audits active.
            </p>
          </div>
        </div>

        {/* Split grid for active Job breakdown & Top Ranked Candidates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Active Campaign Spec Summary */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Target Requirements Spec
              </h3>
              <button
                onClick={() => setActiveTab("campaign")}
                className="text-[10px] font-mono text-teal-400 hover:underline cursor-pointer flex items-center gap-1"
              >
                Open Editor <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {activeJob ? (
              <div className="space-y-4 text-xs font-sans">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-500/10 border border-teal-500/15 rounded-lg flex items-center justify-center text-teal-400 shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200">{activeJob.title}</h4>
                    <span className="text-slate-500 text-[10px] block mt-0.5">{activeJob.company}</span>
                  </div>
                </div>

                {activeJob.parsedData ? (
                  <>
                    <div>
                      <span className="text-slate-500 text-[10px] uppercase font-mono block mb-1">Target Skillsets</span>
                      <div className="flex flex-wrap gap-1">
                        {activeJob.parsedData.requiredSkills.slice(0, 5).map((sk, i) => (
                          <span key={i} className="bg-slate-950 text-slate-350 border border-slate-850 px-2 py-0.5 rounded text-[10px]">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-500 text-[10px] uppercase font-mono block mb-1">Domain & Seniority</span>
                      <span className="text-slate-300 font-semibold leading-relaxed">
                        {activeJob.parsedData.domain} • {activeJob.parsedData.seniority}
                      </span>
                    </div>
                  </>
                ) : (
                  <p className="text-slate-500 font-mono text-[11px]">No structural requirements parsed yet.</p>
                )}
              </div>
            ) : (
              <p className="text-slate-500 font-mono text-xs">No active campaign defined.</p>
            )}
          </div>

          {/* Right Column: Mini Ranked list */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Ranked Candidates Summary
              </h3>
              <button
                onClick={() => setActiveTab("rankings")}
                className="text-[10px] font-mono text-teal-400 hover:underline cursor-pointer flex items-center gap-1"
              >
                Go to Leaderboard <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {candidates.slice(0, 3).map((cand, index) => {
                const hasScores = !!cand.scores;
                return (
                  <div
                    key={cand.id}
                    className="bg-slate-950 p-3 border border-slate-850 hover:border-slate-800 rounded-xl flex justify-between items-center transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 bg-slate-900 border border-slate-850 rounded-full flex items-center justify-center font-mono text-[10px] text-slate-300 font-bold">
                        #{index + 1}
                      </div>
                      <div>
                        <h5 className="font-sans font-bold text-slate-200 text-xs">{cand.name}</h5>
                        <p className="text-[10px] text-slate-500 truncate max-w-[200px] mt-0.5">
                          {cand.parsedData.experience[0]?.role || "Parsed Profile"}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      {hasScores && cand.scores ? (
                        <span className={`font-mono text-xs font-bold px-2 py-1 rounded border ${
                          cand.scores.overallScore >= 80
                            ? "bg-teal-500/10 text-teal-400 border-teal-500/20"
                            : cand.scores.overallScore >= 50
                            ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                            : "bg-red-500/10 text-red-400 border-red-500/20"
                        }`}>
                          {cand.scores.overallScore}% Match
                        </span>
                      ) : (
                        <span className="text-[9px] font-mono text-slate-500 border border-slate-850 px-2 py-1 rounded">
                          SCORING REQ
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {candidates.length === 0 && (
                <p className="text-center py-8 text-slate-550 font-mono text-xs">
                  No registered profiles. Load candidates in Resume Ingest.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Informative footer RAG notice */}
        <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 flex items-center gap-4">
          <div className="p-2.5 bg-teal-500/10 rounded-xl text-teal-400 shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div className="font-sans text-xs text-slate-450 leading-relaxed">
            <span className="font-semibold text-slate-200 block mb-0.5">Agentic RAG telemetry is active</span>
            "Ready to parse, analyze, and index candidate portfolios semantically. Execute the Multi-Agent matching evaluator on the Leaderboard tab to trigger deep score calculations."
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="app-root-container" className="h-screen bg-slate-950 text-slate-100 flex flex-col overflow-hidden select-none">
      {!launched ? (
        <LandingPage onLaunch={() => setLaunched(true)} />
      ) : (
        <>
          {/* Platform Header */}
          <Header
            activeJob={activeJob}
            jobs={jobs}
            onSelectJob={handleSelectJob}
            apiStatus={apiStatus}
          />

          {/* Platform Core Content Workspace */}
          <div className="flex-1 flex min-h-0">
            {/* Sidebar Navigator */}
            <Sidebar
              activeTab={activeTab}
              setActiveTab={(tab) => {
                // When changing tabs, we reset drill downs to preserve clean state
                setSelectedCandidate(null);
                setCompareSelection(null);
                setActiveTab(tab);
              }}
              onReset={handleResetTelemetry}
            />

            {/* Ingress Active Workspace */}
            <main className="flex-1 bg-slate-950 flex flex-col min-w-0">
              {renderWorkspace()}
            </main>
          </div>
        </>
      )}
    </div>
  );
}
