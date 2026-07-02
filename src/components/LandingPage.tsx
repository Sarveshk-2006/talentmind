/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Brain, Cpu, Database, ShieldAlert, Sparkles, UserCheck, Terminal, Award, Zap, ChevronRight } from "lucide-react";

interface LandingPageProps {
  onLaunch: () => void;
}

export default function LandingPage({ onLaunch }: LandingPageProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div id="landing-container" className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden selection:bg-teal-500/30 selection:text-teal-200">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-35" />

      {/* Hero Header */}
      <header className="relative max-w-7xl mx-auto px-6 pt-12 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-teal-500 to-emerald-400 rounded-xl shadow-lg shadow-teal-500/20">
            <Brain className="w-6 h-6 text-slate-950" />
          </div>
          <span className="font-sans font-bold tracking-tight text-xl bg-gradient-to-r from-teal-200 to-emerald-400 bg-clip-text text-transparent">
            TalentMind AI
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-slate-400 bg-slate-900/80 px-3 py-1.5 border border-slate-800 rounded-full">
            v2.5.0 • Live Telemetry
          </span>
          <button
            onClick={onLaunch}
            id="launch-top-btn"
            className="hidden sm:flex items-center gap-1.5 bg-slate-900 hover:bg-slate-850 text-teal-300 font-sans font-medium text-sm px-4 py-2 rounded-lg border border-teal-500/30 hover:border-teal-400/50 transition-all cursor-pointer"
          >
            Launch Platform <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-5xl mx-auto px-6 pt-24 pb-12 text-center z-10">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 border border-teal-500/20 rounded-full text-teal-400 font-mono text-xs mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" /> Next-Gen Multi-Agentic Recruitment Architecture
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-sans font-extrabold text-5xl md:text-7xl tracking-tight text-white mb-6 leading-tight"
        >
          Stop Keyword Matching. <br />
          <span className="bg-gradient-to-r from-teal-300 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Hire Semantically.
          </span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-lg text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          TalentMind AI replicates the structured cognition of a FAANG hiring manager. 
          By deploying orchestrating AI Agents, we extract skills, evaluate career growth metrics, 
          uncover credential anomalies, and perform bias-free cognitive candidate rankings.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4"
        >
          <button
            onClick={onLaunch}
            id="launch-hero-btn"
            className="w-full sm:w-auto bg-gradient-to-r from-teal-400 to-emerald-500 hover:from-teal-350 hover:to-emerald-400 text-slate-950 font-sans font-semibold px-8 py-4 rounded-xl shadow-xl shadow-teal-500/25 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            Launch Hiring Copilot <Zap className="w-5 h-5 fill-slate-950" />
          </button>
          <a
            href="#architecture"
            className="w-full sm:w-auto bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-750 text-slate-300 px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            Explore System Spec
          </a>
        </motion.div>
      </section>

      {/* Multi-Agent Diagram Visualization */}
      <section id="architecture" className="relative max-w-7xl mx-auto px-6 py-16 z-10">
        <div className="text-center mb-16">
          <h2 className="font-sans font-bold text-3xl text-white tracking-tight mb-3">
            Harness the Agentic Recruitment Loop
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our specialized multi-agent mesh handles resume ingest, semantic alignment, and explainability reasoning.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Agent 1 */}
          <motion.div variants={itemVariants} className="bg-slate-900/60 border border-slate-850 rounded-2xl p-6 relative hover:border-teal-500/30 transition-all group">
            <div className="absolute top-4 right-4 bg-teal-500/10 text-teal-400 font-mono text-[10px] px-2 py-0.5 rounded-full border border-teal-500/20">
              Agent 01
            </div>
            <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-400 mb-6 group-hover:scale-110 transition-all">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-semibold text-lg text-white mb-2">JD Intelligence Agent</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Decouples complex job specifications. Deciphers exact seniority levels, core and auxiliary skill groups, leadership profiles, and domain scope.
            </p>
          </motion.div>

          {/* Agent 2 */}
          <motion.div variants={itemVariants} className="bg-slate-900/60 border border-slate-850 rounded-2xl p-6 relative hover:border-teal-500/30 transition-all group">
            <div className="absolute top-4 right-4 bg-teal-500/10 text-teal-400 font-mono text-[10px] px-2 py-0.5 rounded-full border border-teal-500/20">
              Agent 02
            </div>
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-all">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-semibold text-lg text-white mb-2">Resume Parsing Agent</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Accepts multimodal inputs (PDF/DOCX/TXT). Converts candidates' unstructured work histories into verified timelines, career trend indexes, and credentials.
            </p>
          </motion.div>

          {/* Agent 3 */}
          <motion.div variants={itemVariants} className="bg-slate-900/60 border border-slate-850 rounded-2xl p-6 relative hover:border-teal-500/30 transition-all group">
            <div className="absolute top-4 right-4 bg-teal-500/10 text-teal-400 font-mono text-[10px] px-2 py-0.5 rounded-full border border-teal-500/20">
              Agent 03
            </div>
            <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-all">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-semibold text-lg text-white mb-2">Retrieval & Embedding Agent</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Indexes candidate competencies semantically, representing experiences as dense vector dimensions to allow contextual calculations instead of static keyword matches.
            </p>
          </motion.div>

          {/* Agent 4 */}
          <motion.div variants={itemVariants} className="bg-slate-900/60 border border-slate-850 rounded-2xl p-6 relative hover:border-teal-500/30 transition-all group">
            <div className="absolute top-4 right-4 bg-teal-500/10 text-teal-400 font-mono text-[10px] px-2 py-0.5 rounded-full border border-teal-500/20">
              Agent 04
            </div>
            <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition-all">
              <UserCheck className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-semibold text-lg text-white mb-2">Semantic Matching Agent</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Measures matching densities across skills, domains, leading behaviors, and academic fits, prioritizing holistic profiles over arbitrary buzzword counts.
            </p>
          </motion.div>

          {/* Agent 5 */}
          <motion.div variants={itemVariants} className="bg-slate-900/60 border border-slate-850 rounded-2xl p-6 relative hover:border-teal-500/30 transition-all group">
            <div className="absolute top-4 right-4 bg-teal-500/10 text-teal-400 font-mono text-[10px] px-2 py-0.5 rounded-full border border-teal-500/20">
              Agent 05
            </div>
            <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-all">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-semibold text-lg text-white mb-2">Risk & Integrity Checker</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Analyzes candidate resumes for potential credential padding, unrealistic metrics, extreme career growth timelines, and duplicate file profiles.
            </p>
          </motion.div>

          {/* Agent 6 */}
          <motion.div variants={itemVariants} className="bg-slate-900/60 border border-slate-850 rounded-2xl p-6 relative hover:border-teal-500/30 transition-all group">
            <div className="absolute top-4 right-4 bg-teal-500/10 text-teal-400 font-mono text-[10px] px-2 py-0.5 rounded-full border border-teal-500/20">
              Agent 06
            </div>
            <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-all">
              <Terminal className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-semibold text-lg text-white mb-2">Explainability & RAG Copilot</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Decouples why candidates are matched or rejected. Drives real-time conversational chat allowing natural queries on candidate capabilities and skill roadmap gaps.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Embedded Feature Highlights */}
      <section className="relative max-w-7xl mx-auto px-6 py-12 z-10 border-t border-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-mono text-xs text-teal-400 font-semibold tracking-wider uppercase mb-2 block">
              Integrity-Aware Matching
            </span>
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-white tracking-tight mb-6">
              Sophisticated Bias Detection & Integrity Checks
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-teal-500/10 rounded-lg flex items-center justify-center shrink-0 text-teal-400">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-base">Neutral Bias Control</h4>
                  <p className="text-slate-450 text-sm mt-1">
                    Hiding age, demographic factors, or gender identifiers from core neural logic. Focuses strictly on verified experience, projects, and impact.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center shrink-0 text-red-400">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-base">Timeline & Fake Signal Scanner</h4>
                  <p className="text-slate-450 text-sm mt-1">
                    Flags impossible chronologies (e.g. Stanford PhD completed in 6 months) and extreme buzzword stuffing, generating clear recruiter warnings.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center shrink-0 text-emerald-400">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-base">Future Upskilling Roadmap</h4>
                  <p className="text-slate-450 text-sm mt-1">
                    Instantly translates skill gaps into a structured, visual learning journey for potential onboarding candidates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Mock Preview Box */}
          <div className="bg-gradient-to-tr from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full filter blur-xl" />
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              </div>
              <span className="font-mono text-[10px] text-slate-500">recruitment-sandbox:3000</span>
            </div>

            {/* Mock Card Preview */}
            <div className="space-y-4 font-sans text-xs">
              <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl flex items-center justify-between">
                <div>
                  <h5 className="font-semibold text-white">Dr. Aris Vance</h5>
                  <p className="text-slate-500 text-[10px] mt-0.5">PhD Computer Science • ex-OpenAI</p>
                </div>
                <div className="text-right">
                  <span className="bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2 py-1 rounded font-mono font-bold">
                    98% Match
                  </span>
                </div>
              </div>

              <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl flex items-center justify-between">
                <div>
                  <h5 className="font-semibold text-white">Brad Miller</h5>
                  <p className="text-slate-500 text-[10px] mt-0.5">Stanford AI Chief (Suspicious timeline)</p>
                </div>
                <div className="text-right">
                  <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-1 rounded font-mono font-bold">
                    45% Match
                  </span>
                </div>
              </div>

              <div className="bg-slate-950 p-3 border border-slate-850 rounded-xl">
                <span className="font-mono text-[10px] text-teal-400 block mb-1">🤖 EXPLAINABILITY AGENT SUMMARY</span>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  "Dr. Vance possesses advanced computational alignment credentials that exactly match our requirement for scalable agent infrastructures."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Footer */}
      <footer className="relative max-w-5xl mx-auto px-6 py-20 text-center z-10 border-t border-slate-900">
        <h3 className="font-sans font-bold text-3xl text-white tracking-tight mb-4">
          Ready to supercharge your recruiter telemetry?
        </h3>
        <p className="text-slate-450 max-w-xl mx-auto mb-8">
          Upload any PDF or paste raw work profiles to see TalentMind AI perform real-time agentic scoring.
        </p>
        <button
          onClick={onLaunch}
          id="launch-footer-btn"
          className="bg-gradient-to-r from-teal-400 to-emerald-500 text-slate-950 font-sans font-semibold px-8 py-4 rounded-xl active:scale-98 shadow-lg shadow-teal-500/10 hover:shadow-teal-500/20 transition-all cursor-pointer"
        >
          Launch Enterprise Dashboard
        </button>
        <p className="text-slate-600 text-xs font-mono mt-12">
          Designed by World-Class AI Architects. Built for Hackathon Excellence.
        </p>
      </footer>
    </div>
  );
}
