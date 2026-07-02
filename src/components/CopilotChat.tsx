/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { ChatMessage } from "../types";
import { MessageSquare, Send, Cpu, Trash2, HelpCircle, User, Sparkles, AlertCircle } from "lucide-react";

interface CopilotChatProps {
  chatHistory: ChatMessage[];
  onSendMessage: (text: string) => Promise<void>;
  onResetChat: () => void;
  chatLoading: boolean;
}

export default function CopilotChat({ chatHistory, onSendMessage, onResetChat, chatLoading }: CopilotChatProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Quick prompt suggestions
  const prompts = [
    "Compare Dr. Vance and Sarah Jenkins.",
    "Which candidates have deep Python experience?",
    "Show me candidates with leadership credentials.",
    "Do any resumes look suspicious or fake?",
    "Who fits this systems architect campaign?"
  ];

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || chatLoading) return;
    const text = inputText;
    setInputText("");
    await onSendMessage(text);
  };

  const handleQuickPromptClick = async (prompt: string) => {
    if (chatLoading) return;
    await onSendMessage(prompt);
  };

  // Scroll to bottom on updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, chatLoading]);

  return (
    <div id="copilot-chat-workspace" className="p-6 flex flex-col h-[calc(100vh-4rem)] flex-1 font-sans">
      {/* Header Panel */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4 shrink-0">
        <div>
          <h2 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-teal-400" />
            Recruiter AI Copilot Room
          </h2>
          <p className="text-slate-400 text-sm mt-0.5">
            Ask conversational questions about candidates, fit comparisons, or risk audits.
          </p>
        </div>

        <button
          onClick={onResetChat}
          id="reset-chat-btn"
          className="p-2 border border-slate-800 hover:border-red-500/20 text-slate-400 hover:text-red-300 rounded-xl hover:bg-red-500/5 transition-colors cursor-pointer"
          title="Reset Chat History"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto py-6 space-y-4 pr-1 min-h-0">
        {chatHistory.map((msg) => {
          const isAI = msg.sender === "ai";
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-3xl ${isAI ? "" : "ml-auto flex-row-reverse"}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                isAI 
                  ? "bg-teal-500/10 border-teal-500/20 text-teal-400" 
                  : "bg-slate-850 border-slate-800 text-slate-350"
              }`}>
                {isAI ? <Cpu className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              {/* Bubble */}
              <div className={`rounded-2xl p-4 shadow-sm relative text-xs leading-relaxed font-sans ${
                isAI
                  ? "bg-slate-900 border border-slate-850 text-slate-200"
                  : "bg-teal-500 text-slate-950 font-medium"
              }`}>
                {/* Parse Markdown-like titles manually or render as standard text with linebreaks */}
                <div className="whitespace-pre-line space-y-1">
                  {msg.text}
                </div>
                <span className={`text-[8px] font-mono block mt-2 text-right ${isAI ? "text-slate-500" : "text-slate-950/60"}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {chatLoading && (
          <div className="flex gap-3 max-w-xl animate-pulse">
            <div className="w-8 h-8 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
              <Cpu className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 text-xs font-mono text-slate-400 flex items-center gap-2">
              <span>Agentic Copilot is searching candidates...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Shortcut Prompt chips block */}
      <div className="pb-4 shrink-0 overflow-x-auto whitespace-nowrap flex gap-2 pr-2 no-scrollbar border-t border-slate-900 pt-4">
        {prompts.map((p, i) => (
          <button
            key={i}
            onClick={() => handleQuickPromptClick(p)}
            className="inline-block bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-750 text-slate-400 hover:text-slate-200 px-3 py-1.5 rounded-full text-[11px] font-sans transition-colors cursor-pointer shrink-0"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="flex gap-2 shrink-0">
        <input
          type="text"
          placeholder="Ask Copilot (e.g., 'Compare candidates by leadership score', 'Do any resumes have fake flags?')..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={chatLoading}
          className="flex-1 bg-slate-950 border border-slate-850 focus:border-teal-500/50 text-slate-200 text-xs px-4 py-3 rounded-xl focus:outline-none transition-colors"
          required
        />
        <button
          type="submit"
          disabled={chatLoading || !inputText.trim()}
          id="send-chat-btn"
          className="bg-teal-500 hover:bg-teal-400 text-slate-950 p-3 rounded-xl shadow-lg shadow-teal-500/10 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4 fill-slate-950" />
        </button>
      </form>
    </div>
  );
}
