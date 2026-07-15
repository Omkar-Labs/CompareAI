"use client";

import { useState, useRef, useEffect } from "react";

interface ResponseData {
  openai: string;
  anthropic: string;
  gemini: string;
  best: string;
}

export default function CompareAIPage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"compare" | "single">("compare");
  const [selectedModel, setSelectedModel] = useState<"openai" | "anthropic" | "gemini">("openai");
  const [responses, setResponses] = useState<ResponseData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedModel, setCopiedModel] = useState<string | null>(null);
  const [currentPromptSubmitted, setCurrentPromptSubmitted] = useState("");

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Quick prompt suggestions
  const suggestions = [
    "Explain React Server Components simply",
    "Compare SQL vs NoSQL database architectures",
    "Write a TypeScript utility for deep merging two objects",
  ];

  // Adjust textarea height dynamically
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [prompt]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError(null);
    setCurrentPromptSubmitted(prompt);

    try {
      // Space for API Integration: Post prompt to the NextJS route.ts
      const res = await fetch("/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      const data = await res.json();
      if (data.success && data.result) {
        setResponses(data.result);
      } else {
        throw new Error(data.message || "Failed to generate responses. Please try again.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred. Please verify your API keys and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const copyToClipboard = (text: string, modelKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedModel(modelKey);
    setTimeout(() => setCopiedModel(null), 2000);
  };

  // Helper to check if a response is selected as the best response
  const isBestResponse = (responseText: string) => {
    if (!responses || !responses.best) return false;
    const clean = (str: string) => str.trim().replace(/\s+/g, " ");
    return clean(responseText) === clean(responses.best);
  };

  // Determine if a model has the best response
  const bestModelKey = (() => {
    if (!responses) return null;
    if (isBestResponse(responses.openai)) return "openai";
    if (isBestResponse(responses.anthropic)) return "anthropic";
    if (isBestResponse(responses.gemini)) return "gemini";
    return null;
  })();

  // Render SVG Logos
  const OpenAIIcon = () => (
    <svg className="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.7,11.3c0.1-0.5,0-1-0.2-1.4c-0.3-0.8-0.9-1.4-1.8-1.6c-0.2,0-0.3-0.1-0.5-0.2c-0.3-0.5-0.7-0.9-1.2-1.2C17,6.3,16,6.2,15.1,6.5c-0.1,0-0.3,0-0.4,0c-0.3-0.5-0.8-0.9-1.3-1.1c-1-0.4-2.1-0.2-2.9,0.4C10.4,5.9,10.2,6,10,6.1C9.6,5.7,9.1,5.4,8.5,5.3C7.5,5.1,6.5,5.5,5.8,6.2c-0.1,0.1-0.2,0.1-0.3,0.1c-0.5-0.2-1-0.2-1.5,0c-0.8,0.3-1.4,1-1.6,1.8c0,0.2-0.1,0.3-0.2,0.5c-0.5,0.3-0.9,0.7-1.2,1.2c-0.6,1-0.5,2.1-0.2,3c0.1,0.1,0,0.3,0,0.4c-0.3,0.5-0.4,1.1-0.3,1.6c0.2,0.8,0.8,1.5,1.6,1.7c0.2,0.1,0.3,0.1,0.5,0.2c0.3,0.5,0.7,0.9,1.2,1.2c0.7,0.4,1.5,0.5,2.3,0.4c0.2,0,0.4,0.1,0.5,0.2c0.3,0.4,0.7,0.8,1.2,1.1c1,0.5,2.2,0.4,3.1-0.2c0.1-0.1,0.3-0.1,0.4-0.1c0.4,0.3,0.9,0.6,1.5,0.7c1,0.2,2.1-0.2,2.7-0.9c0.1-0.1,0.2-0.1,0.3-0.1c0.5,0.2,1,0.2,1.5,0c0.9-0.3,1.5-1,1.7-1.9c0-0.2,0.1-0.3,0.2-0.5c0.5-0.3,0.9-0.7,1.2-1.2C22.2,13.6,22.1,12.4,21.7,11.3z M12.8,20.4c-0.6,0-1.1-0.2-1.6-0.5c0.1,0,0.1-0.1,0.2-0.1l3.9-2.3c0.2-0.1,0.3-0.3,0.3-0.5V11.5l1.7-1c0,0,0,0,0.1,0l0,0l0,0c0.1,0,0.2,0,0.2,0.1c0.4,0.7,0.5,1.6,0.2,2.4C17.5,18.4,15.3,20.4,12.8,20.4z M5.1,16.5c-0.3-0.5-0.4-1.1-0.2-1.6c0-0.1,0.1-0.1,0.1-0.2l3.9-2.3c0.2-0.1,0.3-0.3,0.3-0.5V6.5l-1.7-1c0,0,0,0-0.1,0c-0.1,0-0.1,0-0.2,0.1c-0.7,0.4-1.2,1.1-1.4,1.9C5.4,8.5,5,9.6,5.1,10.6C5.2,12,5.8,13.3,6.8,14.2L5.1,16.5z M4,9.6C4.1,9.1,4.4,8.6,4.8,8.2c0,0.1,0,0.1,0,0.2l0,4.5c0,0.2,0.1,0.4,0.3,0.5l3.9,2.3L7.3,16.7c0,0-0.1,0.1-0.1,0.1c-0.1,0-0.1,0.1-0.2,0.1c-0.7,0.4-1.5,0.5-2.3,0.2C3.1,16.5,1.7,14.6,1.7,12C1.7,11.1,2.5,10,4,9.6z M11.2,3.6c0.6,0,1.1,0.2,1.6,0.5c-0.1,0-0.1,0.1-0.2,0.1L8.7,6.5C8.5,6.6,8.4,6.8,8.4,7V12.5l-1.7,1c0,0,0,0-0.1,0c-0.1,0-0.2,0-0.2-0.1C5.9,12.7,5.8,11.8,6.1,11C6.5,8.6,8.7,6.6,11.2,3.6z M18.9,7.5c0.3,0.5,0.4,1.1,0.2,1.6c0,0.1-0.1,0.1-0.1,0.2l-3.9,2.3C14.9,11.7,14.8,11.9,14.8,12.1v5.4l1.7,1c0,0,0,0,0.1,0c0.1,0,0.1,0,0.2-0.1c0.7-0.4,1.2-1.1,1.4-1.9c0.5-1,0.7-2.3,0.5-3.5c-0.2-1.3-0.9-2.5-1.9-3.4L18.9,7.5z M20,14.4c-0.1,0.5-0.4,1-0.8,1.4c0-0.1,0-0.1,0-0.2v-4.5c0-0.2-0.1-0.4-0.3-0.5l-3.9-2.3l1.7-1c0,0,0.1-0.1,0.1-0.1c0.1,0,0.1-0.1,0.2-0.1c0.7-0.4,1.5-0.5,2.3-0.2C20.9,7.5,22.3,9.4,22.3,12C22.3,12.9,21.5,14,20,14.4z M9,10.6l3-1.7l3,1.7v3.5l-3,1.7l-3-1.7V10.6z"/>
    </svg>
  );

  const ClaudeIcon = () => (
    <svg className="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12,2A10,10,0,0,0,2,12c0,4.8,3.4,8.8,8,9.8V15.5H8.2V12.7H10V10.6c0-1.8,1.1-2.8,2.7-2.8a11.1,11.1,0,0,1,1.6.1v1.8H13.4c-.9,0-1.1.5-1.1,1.1v1.3h2.1l-.3,2.8H12.3v6.3c4.6-1,8-5,8-9.8A10,10,0,0,0,12,2Z" style={{ display: "none" }} />
      <text x="50%" y="65%" dominantBaseline="middle" textAnchor="middle" fontSize="16" fontWeight="bold" fontFamily="monospace">C</text>
    </svg>
  );

  const GeminiIcon = () => (
    <svg className="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12,2A10,10,0,0,0,2,12A10,10,0,0,0,12,22A10,10,0,0,0,22,12A10,10,0,0,0,12,2 M12,6A1.5,1.5,0,0,1,13.5,7.5A1.5,1.5,0,0,1,12,9A1.5,1.5,0,0,1,10.5,7.5A1.5,1.5,0,0,1,12,6 M12,18A1.5,1.5,0,0,1,10.5,16.5A1.5,1.5,0,0,1,12,15A1.5,1.5,0,0,1,13.5,16.5A1.5,1.5,0,0,1,12,18 M16.5,13.5A1.5,1.5,0,0,1,15,12A1.5,1.5,0,0,1,16.5,10.5A1.5,1.5,0,0,1,18,12A1.5,1.5,0,0,1,16.5,13.5 M7.5,13.5A1.5,1.5,0,0,1,6,12A1.5,1.5,0,0,1,7.5,10.5A1.5,1.5,0,0,1,9,12A1.5,1.5,0,0,1,7.5,13.5Z" style={{ display: "none" }} />
      <path d="M12,3c0,4.97-4.03,9-9,9c4.97,0,9,4.03,9,9c0-4.97,4.03-9,9-9C16.03,12,12,7.97,12,3z" />
    </svg>
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#030014] text-zinc-100 bg-grid-glow relative selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[350px] bg-gradient-to-b from-indigo-600/10 via-purple-600/5 to-transparent rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-zinc-800/60 backdrop-blur-md px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 ring-1 ring-white/10">
            <span className="text-xl font-black tracking-tighter text-white">C</span>
          </div>
          <div>
            <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-50 via-zinc-100 to-zinc-400 flex items-center gap-2">
              CompareAI
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 tracking-wide uppercase">
                Consensus v1.0
              </span>
            </h1>
            <p className="text-[11px] text-zinc-400">Self-Consistent Agent Aggregator</p>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex items-center p-1 rounded-lg bg-zinc-900/90 border border-zinc-800/80">
          <button
            onClick={() => setMode("compare")}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all duration-200 flex items-center gap-2 ${
              mode === "compare"
                ? "bg-zinc-800 text-white shadow-sm ring-1 ring-white/5"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
            </svg>
            Compare Grid
          </button>
          <button
            onClick={() => setMode("single")}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all duration-200 flex items-center gap-2 ${
              mode === "single"
                ? "bg-zinc-800 text-white shadow-sm ring-1 ring-white/5"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Single Focus
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
        
        {/* Input prompt Section */}
        <section className="w-full max-w-3xl mx-auto flex flex-col gap-4">
          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-600 to-emerald-500 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
            <div className="relative glass-panel rounded-xl overflow-hidden shadow-2xl">
              <textarea
                ref={textareaRef}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Ask CompareAI a complex question..."
                className="w-full bg-zinc-950/40 min-h-[90px] text-zinc-100 placeholder-zinc-500 text-sm px-4 py-4 pr-16 focus:outline-none resize-none border-none focus:ring-0"
              />
              <div className="flex items-center justify-between px-4 py-2 bg-zinc-950/70 border-t border-zinc-900/60">
                <span className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                  <span className="px-1 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono text-[9px]">Enter</span> to submit • <span className="px-1 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono text-[9px]">Shift+Enter</span> for new line
                </span>
                <button
                  type="submit"
                  disabled={loading || !prompt.trim()}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 ${
                    loading || !prompt.trim()
                      ? "bg-zinc-800/50 text-zinc-500 cursor-not-allowed border border-zinc-800"
                      : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 active:scale-95 border border-indigo-400/20"
                  }`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-1 h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Reaching Consensus...
                    </>
                  ) : (
                    <>
                      Ask Agents
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Quick Suggestions (only show if no responses yet and not loading) */}
          {!loading && !responses && (
            <div className="flex flex-wrap gap-2 justify-center mt-1">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(s)}
                  className="px-3 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 hover:border-zinc-700 text-xs transition-all duration-200"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Error Alert */}
        {error && (
          <div className="max-w-3xl w-full mx-auto p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex gap-3 items-start animate-fadeIn">
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="font-semibold mb-1">API Query Error</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Display Current Prompt Header if replies exist */}
        {currentPromptSubmitted && (responses || loading) && (
          <div className="max-w-7xl w-full mx-auto flex flex-col gap-2 border-b border-zinc-800/40 pb-6">
            <span className="text-[10px] text-zinc-500 tracking-wider uppercase font-bold">Query Input</span>
            <h2 className="text-xl font-medium text-zinc-200 italic">"{currentPromptSubmitted}"</h2>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && (
          <div className="flex-1 w-full">
            {mode === "compare" ? (
              // Compare mode loading skeleton
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="glass-panel rounded-xl p-5 border border-zinc-800/40 flex flex-col gap-4 animate-pulse">
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded bg-zinc-800" />
                        <div className="h-4 w-20 bg-zinc-800 rounded" />
                      </div>
                      <div className="h-4 w-12 bg-zinc-800 rounded" />
                    </div>
                    <div className="space-y-2 mt-2">
                      <div className="h-3 w-full bg-zinc-800/70 rounded" />
                      <div className="h-3 w-[90%] bg-zinc-800/70 rounded" />
                      <div className="h-3 w-[95%] bg-zinc-800/70 rounded" />
                      <div className="h-3 w-[80%] bg-zinc-800/70 rounded" />
                      <div className="h-3 w-[85%] bg-zinc-800/70 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Single view loading skeleton
              <div className="max-w-3xl w-full mx-auto glass-panel rounded-xl p-6 border border-zinc-800/40 flex flex-col gap-5 animate-pulse">
                <div className="flex items-center justify-between border-b border-zinc-800/60 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-zinc-800" />
                    <div className="h-5 w-24 bg-zinc-800 rounded" />
                  </div>
                  <div className="h-4 w-16 bg-zinc-800 rounded" />
                </div>
                <div className="space-y-3 mt-2">
                  <div className="h-3.5 w-full bg-zinc-800/70 rounded" />
                  <div className="h-3.5 w-[95%] bg-zinc-800/70 rounded" />
                  <div className="h-3.5 w-[98%] bg-zinc-800/70 rounded" />
                  <div className="h-3.5 w-[85%] bg-zinc-800/70 rounded" />
                  <div className="h-3.5 w-[90%] bg-zinc-800/70 rounded" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Responses Display */}
        {!loading && responses && (
          <div className="flex-1 w-full flex flex-col gap-6">
            
            {/* Compare Mode View */}
            {mode === "compare" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                
                {/* OpenAI Card */}
                <div className={`glass-panel glass-panel-interactive rounded-xl p-5 flex flex-col justify-between ${
                  bestModelKey === "openai" ? "animate-glow-gold ring-1 ring-amber-500/40" : "hover:border-indigo-500/30"
                }`}>
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                          <OpenAIIcon />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-zinc-100">OpenAI</p>
                          <p className="text-[10px] text-zinc-500">gpt-4o</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {bestModelKey === "openai" && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                            ★ BEST CHOICE
                          </span>
                        )}
                        <button
                          onClick={() => copyToClipboard(responses.openai, "openai")}
                          className="p-1 rounded bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-all duration-200"
                          title="Copy Answer"
                        >
                          {copiedModel === "openai" ? (
                            <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m-5 4h6m-6 4h6m-2 4h2" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap font-sans min-h-[120px]">
                      {responses.openai}
                    </div>
                  </div>
                </div>

                {/* Anthropic Card */}
                <div className={`glass-panel glass-panel-interactive rounded-xl p-5 flex flex-col justify-between ${
                  bestModelKey === "anthropic" ? "animate-glow-gold ring-1 ring-amber-500/40" : "hover:border-indigo-500/30"
                }`}>
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1 rounded bg-amber-500/10 border border-amber-500/20">
                          <ClaudeIcon />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-zinc-100">Anthropic</p>
                          <p className="text-[10px] text-zinc-500">claude-opus-4-5</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {bestModelKey === "anthropic" && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                            ★ BEST CHOICE
                          </span>
                        )}
                        <button
                          onClick={() => copyToClipboard(responses.anthropic, "anthropic")}
                          className="p-1 rounded bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-all duration-200"
                          title="Copy Answer"
                        >
                          {copiedModel === "anthropic" ? (
                            <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m-5 4h6m-6 4h6m-2 4h2" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap font-sans min-h-[120px]">
                      {responses.anthropic}
                    </div>
                  </div>
                </div>

                {/* Gemini Card */}
                <div className={`glass-panel glass-panel-interactive rounded-xl p-5 flex flex-col justify-between ${
                  bestModelKey === "gemini" ? "animate-glow-gold ring-1 ring-amber-500/40" : "hover:border-indigo-500/30"
                }`}>
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1 rounded bg-indigo-500/10 border border-indigo-500/20">
                          <GeminiIcon />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-zinc-100">Google</p>
                          <p className="text-[10px] text-zinc-500">gemini-3.1-flash-lite</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {bestModelKey === "gemini" && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                            ★ BEST CHOICE
                          </span>
                        )}
                        <button
                          onClick={() => copyToClipboard(responses.gemini, "gemini")}
                          className="p-1 rounded bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-all duration-200"
                          title="Copy Answer"
                        >
                          {copiedModel === "gemini" ? (
                            <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m-5 4h6m-6 4h6m-2 4h2" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap font-sans min-h-[120px]">
                      {responses.gemini}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Single Model View */}
            {mode === "single" && (
              <div className="max-w-3xl w-full mx-auto flex flex-col gap-6">
                
                {/* Model Selector Bar */}
                <div className="flex p-1 rounded-xl bg-zinc-900/60 border border-zinc-850 backdrop-blur-sm justify-between sm:justify-start gap-2">
                  <button
                    onClick={() => setSelectedModel("openai")}
                    className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                      selectedModel === "openai"
                        ? "bg-zinc-850 text-white shadow-md ring-1 ring-white/5 border-b border-zinc-700"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30"
                    }`}
                  >
                    <OpenAIIcon />
                    OpenAI
                  </button>
                  <button
                    onClick={() => setSelectedModel("anthropic")}
                    className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                      selectedModel === "anthropic"
                        ? "bg-zinc-850 text-white shadow-md ring-1 ring-white/5 border-b border-zinc-700"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30"
                    }`}
                  >
                    <ClaudeIcon />
                    Claude
                  </button>
                  <button
                    onClick={() => setSelectedModel("gemini")}
                    className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
                      selectedModel === "gemini"
                        ? "bg-zinc-850 text-white shadow-md ring-1 ring-white/5 border-b border-zinc-700"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30"
                    }`}
                  >
                    <GeminiIcon />
                    Gemini
                  </button>
                </div>

                {/* Selected Model Focus Panel */}
                <div className={`glass-panel rounded-2xl p-6 flex flex-col justify-between min-h-[300px] relative overflow-hidden ${
                  bestModelKey === selectedModel ? "animate-glow-indigo border-indigo-500/30" : ""
                }`}>
                  {/* Decorative background grid inside panel */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

                  <div className="relative">
                    <div className="flex items-center justify-between border-b border-zinc-800/60 pb-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          selectedModel === "openai" ? "bg-emerald-500/10 border border-emerald-500/20" :
                          selectedModel === "anthropic" ? "bg-amber-500/10 border border-amber-500/20" :
                          "bg-indigo-500/10 border border-indigo-500/20"
                        }`}>
                          {selectedModel === "openai" && <OpenAIIcon />}
                          {selectedModel === "anthropic" && <ClaudeIcon />}
                          {selectedModel === "gemini" && <GeminiIcon />}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-zinc-50">
                            {selectedModel === "openai" && "OpenAI GPT-4o"}
                            {selectedModel === "anthropic" && "Anthropic Claude Opus 4.5"}
                            {selectedModel === "gemini" && "Google Gemini 3.1 Flash Lite"}
                          </p>
                          <p className="text-[11px] text-zinc-500">Active focused session</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {bestModelKey === selectedModel && (
                          <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1.5 shadow-md shadow-amber-500/5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                            ★ CONSENSUS BEST CHOICE
                          </span>
                        )}
                        <button
                          onClick={() => {
                            const val = selectedModel === "openai" ? responses.openai :
                                        selectedModel === "anthropic" ? responses.anthropic :
                                        responses.gemini;
                            copyToClipboard(val, selectedModel);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 shadow-sm"
                        >
                          {copiedModel === selectedModel ? (
                            <>
                              <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                              Copied!
                            </>
                          ) : (
                            <>
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m-5 4h6m-6 4h6m-2 4h2" />
                              </svg>
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="text-zinc-250 text-base leading-relaxed whitespace-pre-wrap font-sans pl-1">
                      {selectedModel === "openai" && responses.openai}
                      {selectedModel === "anthropic" && responses.anthropic}
                      {selectedModel === "gemini" && responses.gemini}
                    </div>
                  </div>
                </div>

              </div>
            )}
            
          </div>
        )}

        {/* Empty state when no response has been loaded yet */}
        {!loading && !responses && (
          <section className="flex-1 flex flex-col items-center justify-center text-center p-12 glass-panel rounded-2xl border border-zinc-800/40 max-w-3xl w-full mx-auto my-auto min-h-[300px]">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 shadow-inner text-indigo-400">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-zinc-200 mb-2">No active analysis session</h3>
            <p className="text-sm text-zinc-500 max-w-md leading-relaxed mb-6">
              Input a prompt or query above to run parallel inference on GPT-4o, Claude Opus, and Gemini. 
              Our consensus engine will automatically identify the self-consistent best answer.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-xs text-zinc-600 bg-zinc-950/40 px-3 py-1.5 rounded-lg border border-zinc-900">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                OpenAI Active
              </div>
              <div className="flex items-center gap-1.5 text-xs text-zinc-600 bg-zinc-950/40 px-3 py-1.5 rounded-lg border border-zinc-900">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Claude Active
              </div>
              <div className="flex items-center gap-1.5 text-xs text-zinc-600 bg-zinc-950/40 px-3 py-1.5 rounded-lg border border-zinc-900">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                Gemini Active
              </div>
            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="w-full py-6 px-8 border-t border-zinc-900/60 text-center text-xs text-zinc-600 mt-auto">
        <p>© 2026 CompareAI. Designed for Agentic self-consistency and consensus benchmarking.</p>
      </footer>
    </div>
  );
}
