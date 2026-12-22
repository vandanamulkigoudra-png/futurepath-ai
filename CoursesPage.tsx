import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Bookmark, BookOpen, Check, Search } from "lucide-react";
import { apiFetch } from "../lib/api";
import { useApp } from "../context/AppContext";

interface CourseItem {
  id: number;
  code: string;
  level_code: string;
  stream_name: string;
  title_en: string;
  title_kn: string;
  title_hi: string;
  duration: string;
  approx_fees: string;
  eligibility_summary: string;
  admission_process: string;
  advantages: string;
  future_opportunities: string;
}

export const CoursesPage: React.FC = () => {
  const { user, language } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [level, setLevel] = useState(searchParams.get("level") || "");
  const [search, setSearch] = useState("");
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [savedIds, setSavedIds] = useState<number[]>([]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (level) params.set("level_code", level);
    if (search) params.set("search", search);
    apiFetch<CourseItem[]>(`/api/catalog/courses?${params.toString()}`).then(setCourses).catch(() => {});
  }, [level, search]);

  const handleSave = async (courseId: number) => {
    if (!user) {
      alert("Please login to save courses to your dashboard.");
      return;
    }
    await apiFetch("/api/dashboard/saved-courses", {
      method: "POST",
      body: JSON.stringify({ course_id: courseId }),
    });
    setSavedIds((prev) => [...prev, courseId]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Explore Courses</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Verified Karnataka & Indian courses across SSLC, PUC, Diploma, ITI, Undergraduate & Postgraduate levels.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses (e.g. AI, MBBS, Diploma, CA, Law)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["", "PUC", "DIPLOMA", "ITI", "DEGREE", "PG"].map((lvl) => (
            <button
              key={lvl || "ALL"}
              onClick={() => {
                setLevel(lvl);
                setSearchParams(lvl ? { level: lvl } : {});
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                level === lvl ? "bg-electric-500 text-white" : "glass-pill hover:border-cyan-400/50"
              }`}
            >
              {lvl || "All Levels"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((c) => {
          const title = language === "kn" ? c.title_kn : language === "hi" ? c.title_hi : c.title_en;
          const isSaved = savedIds.includes(c.id);
          return (
            <div key={c.id} className="glass-card rounded-3xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-400 text-[11px] font-bold">
                    {c.level_code} • {c.duration}
                  </span>
                  <button
                    onClick={() => handleSave(c.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg glass-pill text-xs hover:text-cyan-400 transition"
                  >
                    {isSaved ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Bookmark className="w-3.5 h-3.5" />}
                    {isSaved ? "Saved" : "Save"}
                  </button>
                </div>
                <h2 className="font-display font-bold text-lg flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-electric-400 shrink-0" />
                  {title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Eligibility:</strong> {c.eligibility_summary}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Approx. Fees:</strong> {c.approx_fees}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Admission:</strong> {c.admission_process}</p>
                <p className="text-xs text-emerald-500 dark:text-emerald-400"><strong>Future Scope:</strong> {c.future_opportunities}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
