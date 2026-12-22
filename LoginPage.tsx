import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, Sparkles } from "lucide-react";
import { apiFetch, setAuthToken } from "../lib/api";
import { User, useApp } from "../context/AppContext";

export const LoginPage: React.FC = () => {
  const { setUser } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("student@futurepath.ai");
  const [password, setPassword] = useState("Student@123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await apiFetch<{ access_token: string; user: User }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setAuthToken(res.access_token);
      setUser(res.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="glass-card rounded-3xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400 to-royal-500 flex items-center justify-center">
            <LogIn className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold">Welcome Back</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sign in to access your saved courses, What-If simulations & AI guidance.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-[11px] flex items-center gap-2 text-cyan-500 dark:text-cyan-300">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>Demo student pre-filled: <strong>student@futurepath.ai</strong> / <strong>Student@123</strong></span>
        </div>

        {error && <div className="p-3 rounded-xl bg-rose-500/15 text-rose-400 text-xs">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-electric-500 to-royal-500 text-white font-semibold text-sm shadow-lg hover:opacity-95 transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
          New to FuturePath AI?{" "}
          <Link to="/register" className="text-cyan-400 font-semibold hover:underline">
            Create Student Account
          </Link>
        </p>
      </div>
    </div>
  );
};
