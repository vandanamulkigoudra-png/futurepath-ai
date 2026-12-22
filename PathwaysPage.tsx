import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, GitBranch } from "lucide-react";
import { apiFetch } from "../lib/api";

interface RoadmapItem {
  id: number;
  title_en: string;
  starting_level: string;
  target_stream: string;
  steps: Array<{ step: number; title: string; detail: string }>;
  estimated_duration: string;
  approx_cost_range: string;
}

interface CareerOpt {
  id: number;
  title_en: string;
  category: string;
  summary_en: string;
  required_education: string;
  growth_outlook: string;
}

export const PathwaysPage: React.FC = () => {
  const [roadmaps, setRoadmaps] = useState<RoadmapItem[]>([]);
  const [careers, setCareers] = useState<CareerOpt[]>([]);

  useEffect(() => {
    apiFetch<RoadmapItem[]>("/api/catalog/roadmaps").then(setRoadmaps).catch(() => {});
    apiFetch<CareerOpt[]>("/api/catalog/careers").then(setCareers).catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Career Pathways & Roadmaps</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Step-by-step progression from SSLC, PUC, Diploma, and ITI to high-growth careers.
          </p>
        </div>
        <Link
          to="/simulator"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-electric-500 to-royal-500 text-white text-xs font-semibold"
        >
          <GitBranch className="w-4 h-4" /> Customize in What-If Simulator
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {roadmaps.map((rm) => (
          <div key={rm.id} className="glass-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-royal-500/20 text-royal-500 dark:text-lavender-200 text-xs font-bold">
                Start: {rm.starting_level} • {rm.estimated_duration}
              </span>
              <span className="text-xs font-semibold text-cyan-400">{rm.approx_cost_range}</span>
            </div>
            <h2 className="font-display text-xl font-bold">{rm.title_en}</h2>
            <div className="space-y-3">
              {rm.steps.map((st) => (
                <div key={st.step} className="flex items-start gap-3 p-3 rounded-xl bg-slate-100/70 dark:bg-white/5">
                  <div className="w-6 h-6 rounded-full bg-electric-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {st.step}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{st.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{st.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="font-display text-2xl font-bold">High-Growth Career Domains</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {careers.map((c) => (
            <div key={c.id} className="glass-card rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-cyan-400">{c.category}</span>
                <Compass className="w-4 h-4 text-slate-400" />
              </div>
              <h3 className="font-display font-bold text-base">{c.title_en}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">{c.summary_en}</p>
              <p className="text-xs"><strong>Path:</strong> {c.required_education}</p>
              <p className="text-xs text-emerald-400 font-semibold">{c.growth_outlook}</p>
              <Link to="/simulator" className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 pt-1 hover:underline">
                Simulate this career <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
