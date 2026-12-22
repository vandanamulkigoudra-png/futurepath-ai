import React, { useEffect, useState } from "react";
import { Briefcase, Search, TrendingUp } from "lucide-react";
import { apiFetch } from "../lib/api";

interface JobItem {
  id: number;
  title_en: string;
  category: string;
  required_qualification: string;
  required_skills: string;
  additional_certifications: string;
  selection_process: string;
  career_growth: string;
  indicative_salary_range: string;
  salary_location_date_source: string;
}

export const JobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const q = search ? `?search=${encodeURIComponent(search)}` : "";
    apiFetch<JobItem[]>(`/api/catalog/jobs${q}`).then(setJobs).catch(() => {});
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Job Explorer</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Explore qualifications, skills, certifications, and indicative salary benchmarks across Karnataka & India.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search job roles or skills..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map((j) => (
          <div key={j.id} className="glass-card rounded-3xl p-6 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="px-2.5 py-1 rounded-lg bg-royal-500/20 text-royal-500 dark:text-lavender-200 text-[11px] font-bold">
                  {j.category}
                </span>
                <h2 className="font-display font-bold text-lg mt-2 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-cyan-400 shrink-0" />
                  {j.title_en}
                </h2>
              </div>
              <span className="px-3 py-1 rounded-xl bg-emerald-500/15 text-emerald-400 text-xs font-bold shrink-0">
                {j.indicative_salary_range}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Qualification:</strong> {j.required_qualification}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Core Skills:</strong> {j.required_skills}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Certifications:</strong> {j.additional_certifications}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Selection:</strong> {j.selection_process}</p>
            <p className="text-xs text-cyan-400 flex items-center gap-1.5 pt-1">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              <span><strong>Growth:</strong> {j.career_growth}</span>
            </p>
            <p className="text-[10px] text-slate-400">{j.salary_location_date_source}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
