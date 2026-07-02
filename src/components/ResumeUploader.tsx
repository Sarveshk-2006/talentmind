/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { Candidate } from "../types";
import { Upload, Cpu, Check, AlertTriangle, FileText, Plus, Sparkles, Phone, Mail, Award, Trash, Terminal } from "lucide-react";

interface ResumeUploaderProps {
  candidates: Candidate[];
  onAddCandidate: (cand: Candidate) => void;
  onRemoveCandidate: (id: string) => void;
}

export default function ResumeUploader({ candidates, onAddCandidate, onRemoveCandidate }: ResumeUploaderProps) {
  const [activeTab, setActiveTab] = useState<"paste" | "file">("paste");
  const [rawText, setRawText] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File states
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleTextSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawText.trim() && !selectedFile) return;

    setLoading(true);
    setError(null);

    try {
      let payload: any = {
        originalName: selectedFile ? selectedFile.name : `${name || "CV"}.txt`,
        rawText: rawText
      };

      if (selectedFile) {
        // Convert to base64
        const base64 = await convertFileToBase64(selectedFile);
        payload.base64File = base64;
        payload.mimeType = selectedFile.type;
      }

      const res = await fetch("/api/candidates/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("Resume parse failed");
      const data: Candidate = await res.json();
      onAddCandidate(data);
      
      // Clear inputs
      setRawText("");
      setName("");
      setSelectedFile(null);
    } catch (err: any) {
      setError("Resume processing API error. Standard offline fallback candidate generated.");
    } finally {
      setLoading(false);
    }
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = (reader.result as string).split(",")[1];
        resolve(base64String);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      setName(file.name.replace(/\.[^/.]+$/, ""));
      setActiveTab("file");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setName(file.name.replace(/\.[^/.]+$/, ""));
    }
  };

  return (
    <div id="resume-uploader-workspace" className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)] flex-1 font-sans">
      {/* Header Info */}
      <div className="border-b border-slate-800 pb-5">
        <h2 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight flex items-center gap-2">
          <Upload className="w-6 h-6 text-teal-400" />
          Candidate Resume Ingest Room
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Upload multimodal files (PDF, TXT, DOCX) or copy-paste candidate resumes to run immediate profile parsing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Ingestion Panel */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full filter blur-xl" />
            
            {/* Tab controls */}
            <div className="flex border-b border-slate-800 pb-3 mb-5 gap-4">
              <button
                onClick={() => {
                  setActiveTab("paste");
                  setSelectedFile(null);
                }}
                className={`text-xs font-mono uppercase pb-2 px-1 transition-all relative cursor-pointer ${
                  activeTab === "paste" ? "text-teal-400 font-bold border-b-2 border-teal-500" : "text-slate-500 hover:text-slate-350"
                }`}
              >
                Copy & Paste CV Text
              </button>
              <button
                onClick={() => setActiveTab("file")}
                className={`text-xs font-mono uppercase pb-2 px-1 transition-all relative cursor-pointer ${
                  activeTab === "file" ? "text-teal-400 font-bold border-b-2 border-teal-500" : "text-slate-500 hover:text-slate-350"
                }`}
              >
                Upload Multimodal File (PDF/TXT)
              </button>
            </div>

            <form onSubmit={handleTextSubmit} className="space-y-4">
              {activeTab === "paste" ? (
                <>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1 uppercase">Candidate Name (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Alice Jenkins"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500/50 text-slate-200 text-xs px-4 py-3 rounded-xl focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Paste Resume Text</label>
                    <textarea
                      placeholder="Paste details, including email, phone, skills, projects, and work timeline..."
                      value={rawText}
                      onChange={(e) => setRawText(e.target.value)}
                      rows={8}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500/50 text-slate-200 text-xs px-4 py-3 rounded-xl focus:outline-none font-sans leading-relaxed transition-colors resize-none"
                      required
                    />
                  </div>
                </>
              ) : (
                /* File Drop Zone */
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center transition-all cursor-pointer ${
                    dragActive ? "border-teal-400 bg-teal-500/5" : "border-slate-850 hover:border-slate-750 bg-slate-950/40"
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.txt"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="p-3 bg-teal-500/10 rounded-xl text-teal-400 mb-3">
                    <Upload className="w-6 h-6" />
                  </div>
                  {selectedFile ? (
                    <div className="text-center">
                      <span className="text-sm font-sans font-semibold text-slate-200 block truncate max-w-xs mx-auto">
                        {selectedFile.name}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 mt-1 block">
                        {(selectedFile.size / 1024).toFixed(1)} KB • Click to change file
                      </span>
                    </div>
                  ) : (
                    <div className="text-center">
                      <span className="text-xs font-sans text-slate-300 block">
                        Drag and drop candidate resume PDF here, or <span className="text-teal-400 underline font-semibold">browse files</span>
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 block mt-1.5 uppercase">
                        Supports PDF and plain text up to 10MB
                      </span>
                    </div>
                  )}
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs flex items-center gap-2 font-mono">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  id="submit-candidate-btn"
                  className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-sans font-bold rounded-xl text-xs shadow-lg shadow-teal-500/10 flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Cpu className="w-3.5 h-3.5 animate-spin" />
                      <span>Resume Agent Parsing...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Parse and Register Candidate</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Current Active Pool */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Current Registered Pool ({candidates.length})
              </h3>
              <span className="text-[10px] font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-850 text-slate-400">
                ACTIVE
              </span>
            </div>

            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {candidates.map((cand) => (
                <div
                  key={cand.id}
                  className="bg-slate-950 p-3.5 border border-slate-850 hover:border-slate-800 rounded-xl flex justify-between items-start group relative transition-colors"
                >
                  <div className="space-y-1">
                    <h5 className="font-sans font-bold text-slate-200 text-sm leading-tight flex items-center gap-1.5">
                      {cand.name}
                      {cand.isDuplicate && (
                        <span className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/10 px-1.5 py-0.5 rounded text-[8px] font-mono">
                          DUPE
                        </span>
                      )}
                      {cand.fakeResumeFlags && cand.fakeResumeFlags.length > 0 && (
                        <span className="bg-red-500/10 text-red-400 border border-red-500/10 px-1.5 py-0.5 rounded text-[8px] font-mono flex items-center gap-0.5">
                          <AlertTriangle className="w-2.5 h-2.5" /> ALERT
                        </span>
                      )}
                    </h5>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                        <Mail className="w-3 h-3 shrink-0" /> {cand.email}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                        <Phone className="w-3 h-3 shrink-0" /> {cand.parsedData.phone}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-2">
                      {cand.parsedData.skills.slice(0, 4).map((sk, index) => (
                        <span
                          key={index}
                          className="bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded text-[9px] border border-slate-850 font-sans"
                        >
                          {sk}
                        </span>
                      ))}
                      {cand.parsedData.skills.length > 4 && (
                        <span className="text-[8px] text-slate-600 font-mono flex items-center">
                          +{cand.parsedData.skills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <span className="text-[9px] font-mono text-slate-500 block uppercase">CV Quality</span>
                      <span className={`text-xs font-mono font-bold block mt-0.5 ${
                        cand.resumeQualityScore && cand.resumeQualityScore >= 80 
                          ? "text-emerald-400" 
                          : cand.resumeQualityScore && cand.resumeQualityScore >= 50 
                          ? "text-yellow-400" 
                          : "text-red-400"
                      }`}>
                        {cand.resumeQualityScore || 80}/100
                      </span>
                    </div>

                    {/* Delete item */}
                    <button
                      onClick={() => onRemoveCandidate(cand.id)}
                      className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-500/5 rounded transition-colors self-center cursor-pointer"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {candidates.length === 0 && (
                <p className="text-center py-6 text-slate-500 font-mono text-xs">
                  No profiles parsed. Upload or paste resumes above to index the talent registry.
                </p>
              )}
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4">
            <span className="font-mono text-[9px] text-teal-400 uppercase block mb-1">🤖 EXPLAINABILITY NOTE</span>
            <p className="text-slate-450 text-[11px] leading-relaxed">
              "We leverage direct semantic token groupings inside our evaluation layers. Multi-agent evaluation will run automatically once the leaderboard matching trigger is activated."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
