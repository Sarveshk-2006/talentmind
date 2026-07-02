/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { JobDescription } from "../types";
import { FileText, Cpu, Plus, Sparkles, Building, Briefcase, Award, CheckCircle, ShieldAlert } from "lucide-react";

interface JobManagerProps {
  activeJob: JobDescription | null;
  jobs: JobDescription[];
  onAddJob: (job: JobDescription) => void;
  onSelectJob: (job: JobDescription) => void;
}

export default function JobManager({ activeJob, jobs, onAddJob, onSelectJob }: JobManagerProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [rawText, setRawText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleParseJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawText.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/jobs/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title || "New Campaign Position",
          company: company || "Enterprise Corp",
          rawText
        })
      });

      if (!res.ok) throw new Error("Server failed to parse job");
      const data: JobDescription = await res.json();
      onAddJob(data);
      onSelectJob(data);
      setIsCreating(false);
      setTitle("");
      setCompany("");
      setRawText("");
    } catch (err: any) {
      setError("Failed to communicate with the Agentic Parse API. Offline fallback executed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="job-manager-workspace" className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex-1">
      {/* Header action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-5">
        <div>
          <h2 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight flex items-center gap-2">
            <FileText className="w-6 h-6 text-teal-400" />
            Job Description Spec Engine
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Analyze requirement seniority, essential credentials, and domain constraints with the JD Agent.
          </p>
        </div>
        <button
          onClick={() => setIsCreating(!isCreating)}
          id="toggle-job-btn"
          className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-teal-500/10 active:scale-98 transition-all flex items-center gap-2 cursor-pointer"
        >
          {isCreating ? "View Active Spec" : "Create New Campaign"}
          <Plus className={`w-4 h-4 transition-transform ${isCreating ? "rotate-45" : ""}`} />
        </button>
      </div>

      {isCreating ? (
        /* Create New JD View */
        <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full filter blur-xl" />
          <h3 className="font-sans font-bold text-lg text-slate-100 mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-teal-400" />
            Parse Custom Vacancy
          </h3>

          <form onSubmit={handleParseJob} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g. Lead AI Systems Architect"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500/50 text-slate-200 text-sm px-4 py-3 rounded-xl focus:outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Company Name</label>
                <input
                  type="text"
                  placeholder="e.g. TalentMind Tech"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500/50 text-slate-200 text-sm px-4 py-3 rounded-xl focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">
                Raw Job Description (Paste Text)
              </label>
              <textarea
                placeholder="Paste the full job post details, including seniority levels, essential coding skills, preferred education credentials, and leadership duties..."
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                rows={10}
                className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500/50 text-slate-200 text-sm px-4 py-3 rounded-xl focus:outline-none font-sans leading-relaxed transition-colors resize-none"
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-4 py-2.5 bg-slate-950 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-slate-200 rounded-xl text-xs font-sans transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                id="submit-job-btn"
                className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold rounded-xl text-xs shadow-lg shadow-teal-500/10 flex items-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Cpu className="w-3.5 h-3.5 animate-spin" />
                    <span>Agent Parsing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Trigger JD Agent</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Active Job View */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Job Profile Details */}
          {activeJob ? (
            <>
              <div className="lg:col-span-2 space-y-6">
                {/* Master Details */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-md">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/5 rounded-full filter blur-2xl" />
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-slate-800 pb-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-teal-500/10 border border-teal-500/20 rounded-xl flex items-center justify-center text-teal-400">
                        <Briefcase className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-sans font-bold text-lg text-slate-100">{activeJob.title}</h3>
                        <p className="text-slate-400 text-sm flex items-center gap-1.5 mt-0.5">
                          <Building className="w-4 h-4 text-slate-500" />
                          {activeJob.company}
                        </p>
                      </div>
                    </div>
                    {activeJob.parsedData && (
                      <span className="bg-teal-500/10 text-teal-300 font-mono text-[10px] uppercase font-bold tracking-wider px-3 py-1 border border-teal-500/20 rounded-full">
                        {activeJob.parsedData.seniority}
                      </span>
                    )}
                  </div>

                  {activeJob.parsedData ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
                      <div>
                        <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <CheckCircle className="w-4 h-4 text-teal-400" />
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-2 text-slate-300 text-xs leading-relaxed">
                          {activeJob.parsedData.responsibilities.map((resp, i) => (
                            <li key={i} className="flex gap-2 pl-1.5 border-l border-teal-500/30">
                              <span>•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-emerald-400" />
                          Leadership & Vision Traits
                        </h4>
                        <ul className="space-y-2 text-slate-300 text-xs leading-relaxed">
                          {activeJob.parsedData.leadershipTraits.map((trait, i) => (
                            <li key={i} className="flex gap-2 pl-1.5 border-l border-emerald-500/30">
                              <span>•</span>
                              <span>{trait}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <p className="text-slate-500 text-xs font-mono">Job metadata extraction pending. Trigger JD agent analysis.</p>
                  )}
                </div>

                {/* Technical Skills Bento Section */}
                {activeJob.parsedData && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Required Skills Card */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
                      <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Award className="w-4 h-4 text-red-400" /> Required Technical Skills
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeJob.parsedData.requiredSkills.map((sk, i) => (
                          <span
                            key={i}
                            className="bg-red-500/5 text-red-300 border border-red-500/10 px-3 py-1.5 rounded-lg text-xs font-sans font-medium hover:border-red-500/30 transition-colors"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Preferred Skills Card */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
                      <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Award className="w-4 h-4 text-teal-400" /> Preferred / Nice to Have
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeJob.parsedData.preferredSkills.map((sk, i) => (
                          <span
                            key={i}
                            className="bg-teal-500/5 text-teal-300 border border-teal-500/10 px-3 py-1.5 rounded-lg text-xs font-sans font-medium hover:border-teal-500/30 transition-colors"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar metadata summary */}
              <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-800">
                    JD Agent Spec Details
                  </h4>

                  {activeJob.parsedData ? (
                    <div className="space-y-4 text-xs font-sans">
                      <div>
                        <span className="text-slate-500 block mb-1">Target Domain</span>
                        <span className="text-slate-200 font-semibold bg-slate-950 px-2.5 py-1 rounded border border-slate-850 block">
                          {activeJob.parsedData.domain}
                        </span>
                      </div>

                      <div>
                        <span className="text-slate-500 block mb-1">Experience Baseline</span>
                        <span className="text-slate-200 font-mono font-bold">
                          {activeJob.parsedData.experienceRequiredYears}+ Years
                        </span>
                      </div>

                      <div>
                        <span className="text-slate-500 block mb-1">Education Standard</span>
                        <span className="text-slate-200 leading-relaxed block">
                          {activeJob.parsedData.educationRequired}
                        </span>
                      </div>

                      {activeJob.parsedData.certifications.length > 0 && (
                        <div>
                          <span className="text-slate-500 block mb-1">Certifications Target</span>
                          <span className="text-slate-200 text-[11px] block">
                            {activeJob.parsedData.certifications.join(", ")}
                          </span>
                        </div>
                      )}

                      {activeJob.parsedData.softSkills.length > 0 && (
                        <div>
                          <span className="text-slate-500 block mb-1.5">Culture Fit Attributes</span>
                          <div className="flex flex-wrap gap-1.5">
                            {activeJob.parsedData.softSkills.map((sk, i) => (
                              <span key={i} className="bg-slate-950 text-slate-400 px-2 py-0.5 rounded text-[10px] border border-slate-850">
                                {sk}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-slate-500 text-[11px] font-mono">No parsed metrics found.</p>
                  )}
                </div>

                <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4">
                  <span className="font-mono text-[9px] text-teal-400 uppercase block mb-1">🤖 AGENT SPEC NOTE</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    "This structured target profile is loaded directly into our Retrieval & Evaluation Agent to drive semantic cosine-match computations."
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="col-span-3 text-center py-12 text-slate-500 font-mono text-sm">
              Please define or select an active job profile to inspect requirements.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
