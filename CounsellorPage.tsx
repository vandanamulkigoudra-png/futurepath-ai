import React, { useState } from "react";
import { Bot, Send, Sparkles, User as UserIcon } from "lucide-react";
import { apiFetch } from "../lib/api";
import { useApp } from "../context/AppContext";

interface Message {
  role: "user" | "ai";
  text: string;
  mode?: string;
}

export const CounsellorPage: React.FC = () => {
  const { language, user } = useApp();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Hello! I am FuturePath AI Career Counsellor. Ask me anything about SSLC, PUC, Diploma, ITI, KCET, DCET, NEET, JEE, or career roadmaps in Karnataka and India.",
    },
  ]);
  const [followups, setFollowups] = useState<string[]>([
    "Best options after SSLC in Karnataka",
    "Compare KCET vs COMEDK for Engineering",
    "How does DCET lateral entry work?",
  ]);

  const sendMessage = async (textToSend?: string) => {
    const msg = (textToSend ?? input).trim();
    if (!msg || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: msg }]);
    setLoading(true);
    try {
      const res = await apiFetch<{
        session_id: string;
        ai_response: string;
        ai_mode: string;
        suggested_followups: string[];
      }>("/api/counsellor/chat", {
        method: "POST",
        body: JSON.stringify({
          message: msg,
          session_id: sessionId,
          language,
          context_level: user?.profile?.current_education_level || null,
        }),
      });
      setSessionId(res.session_id);
      setMessages((prev) => [...prev, { role: "ai", text: res.ai_response, mode: res.ai_mode }]);
      if (res.suggested_followups?.length) setFollowups(res.suggested_followups);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: err instanceof Error ? err.message : "Could not reach AI Counsellor." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-xs font-semibold text-cyan-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Powered by Google Gemini API + Verified Karnataka Knowledge</span>
          </div>
          <h1 className="font-display text-3xl font-bold">AI Career Counsellor</h1>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5 h-[460px] flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "ai" && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-royal-500 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                  m.role === "user"
                    ? "bg-gradient-to-r from-electric-500 to-royal-500 text-white"
                    : "bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-slate-100"
                }`}
              >
                {m.text}
              </div>
              {m.role === "user" && (
                <div className="w-8 h-8 rounded-xl bg-slate-200 dark:bg-white/10 flex items-center justify-center shrink-0">
                  <UserIcon className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
          {loading && <p className="text-xs text-cyan-400 animate-pulse pl-11">Thinking...</p>}
        </div>

        {/* Suggested followups */}
        <div className="flex flex-wrap gap-2 py-3 border-t border-slate-200 dark:border-white/10 mt-3">
          {followups.map((f) => (
            <button
              key={f}
              onClick={() => sendMessage(f)}
              className="px-3 py-1.5 rounded-full glass-pill text-[11px] hover:border-cyan-400 transition"
            >
              {f}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about KCET, Diploma vs PUC, NEET, AI careers..."
            className="flex-1 px-4 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-electric-500 text-white font-semibold flex items-center gap-1.5 text-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
