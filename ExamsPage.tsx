import React, { useEffect, useState } from "react";
import { Award, ExternalLink, Search } from "lucide-react";
import { apiFetch } from "../lib/api";

interface ExamItem {
  id: number;
  code: string;
  name_en: string;
  conducting_body: string;
  purpose: string;
  eligibility: string;
  syllabus_overview: string;
  exam_pattern: string;
  preparation_strategy: string;
  official_website: string;
}

export const ExamsPage: React.FC = () => {
  const [exams, setExams] = useState<ExamItem[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const q = search ? `?search=${encodeURIComponent(search)}` : "";
    apiFetch<ExamItem[]>(`/api/catalog/exams${q}`).then(setExams).catch(() => {});
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Entrance Examinations</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Karnataka (KCET, DCET, COMEDK, PGCET) and National (JEE Main, NEET UG, CLAT) exam guides.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search exams..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exams.map((ex) => (
          <div key={ex.id} className="glass-card rounded-3xl p-6 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="px-2.5 py-1 rounded-lg bg-electric-500/15 text-cyan-400 text-xs font-bold">
                  {ex.code}
                </span>
                <h2 className="font-display font-bold text-lg mt-2">{ex.name_en}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{ex.conducting_body}</p>
              </div>
              <Award className="w-6 h-6 text-cyan-400 shrink-0" />
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Purpose:</strong> {ex.purpose}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Eligibility:</strong> {ex.eligibility}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Exam Pattern:</strong> {ex.exam_pattern}</p>
            <p className="text-xs text-emerald-500 dark:text-emerald-400"><strong>Prep Strategy:</strong> {ex.preparation_strategy}</p>

            <a
              href={ex.official_website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:underline pt-1"
            >
              Official Portal <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
