import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Bookmark, GitBranch, LayoutDashboard, Trash2, User as UserIcon } from "lucide-react";
import { apiFetch } from "../lib/api";
import { useApp } from "../context/AppContext";

interface OverviewData {
  student_name: string;
  current_level: string;
  marks_percentage?: number;
  saved_courses_count: number;
  simulations_count: number;
  recommended_courses: Array<{
    id: number;
    code: string;
    title_en: string;
    duration: string;
    approx_fees: string;
    future_opportunities: string;
  }>;
}

interface SavedCourseItem {
  id: number;
  course_id: number;
  course?: { id: number; code: string; title_en: string; duration: string; approx_fees: string };
}

interface SimHistoryItem {
  id: number;
  scenario_key: string;
  decision_inputs: { starting_level: string; target_career: string; budget_tier: string };
  summary: { total_duration_years: number; estimated_cost_lakhs: number; entry_salary_lpa: number };
}

export const DashboardPage: React.FC = () => {
  const { user, loadingUser } = useApp();
  const [tab, setTab] = useState<"overview" | "saved" | "simulations" | "profile">("overview");
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [saved, setSaved] = useState<SavedCourseItem[]>([]);
  const [sims, setSims] = useState<SimHistoryItem[]>([]);

  const loadData = () => {
    apiFetch<OverviewData>("/api/dashboard/overview").then(setOverview).catch(() => {});
    apiFetch<SavedCourseItem[]>("/api/dashboard/saved-courses").then(setSaved).catch(() => {});
    apiFetch<SimHistoryItem[]>("/api/simulator/history").then(setSims).catch(() => {});
  };

  useEffect(() => {
    if (user) loadData();
  }, [user]);

  if (loadingUser) return <div className="p-16 text-center text-sm">Loading dashboard...</div>;
  if (!user) return <Navigate to="/login" replace />;

  const removeSaved = async (id: number) => {
    await apiFetch(`/api/dashboard/saved-courses/${id}`, { method: "DELETE" });
    loadData();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar */}
      <aside className="lg:col-span-3 glass-card rounded-3xl p-5 h-fit space-y-2">
        <div className="pb-4 mb-2 border-b border-slate-200 dark:border-white/10">
          <p className="text-xs text-cyan-400 font-semibold">Student Portal</p>
          <h2 className="font-display font-bold text-lg truncate">{user.profile?.full_name || user.email}</h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {user.profile?.current_education_level} • {user.profile?.district || "Karnataka"}
          </p>
        </div>

        {[
          { id: "overview", label: "Overview", icon: LayoutDashboard },
          { id: "saved", label: `Saved Courses (${saved.length})`, icon: Bookmark },
          { id: "simulations", label: `Simulations (${sims.length})`, icon: GitBranch },
          { id: "profile", label: "My Profile", icon: UserIcon },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as typeof tab)}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                tab === item.id
                  ? "bg-gradient-to-r from-electric-500 to-royal-500 text-white"
                  : "hover:bg-slate-100 dark:hover:bg-white/5"
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </aside>

      {/* Main Content */}
      <main className="lg:col-span-9 space-y-6">
        {tab === "overview" && overview && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card rounded-2xl p-5">
                <p className="text-xs text-slate-400">Current Level</p>
                <p className="font-display text-2xl font-bold text-cyan-400 mt-1">{overview.current_level}</p>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <p className="text-xs text-slate-400">Saved Courses</p>
                <p className="font-display text-2xl font-bold text-electric-400 mt-1">{overview.saved_courses_count}</p>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <p className="text-xs text-slate-400">What-If Scenarios</p>
                <p className="font-display text-2xl font-bold text-royal-500 mt-1">{overview.simulations_count}</p>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg">Recommended Next-Step Courses</h3>
                <Link to="/courses" className="text-xs text-cyan-400 font-semibold hover:underline">Browse All</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {overview.recommended_courses.map((c) => (
                  <div key={c.id} className="p-4 rounded-2xl bg-slate-100/70 dark:bg-white/5 space-y-1.5">
                    <span className="text-[11px] font-bold text-cyan-400">{c.duration}</span>
                    <p className="font-display font-bold text-sm">{c.title_en}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{c.approx_fees}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === "saved" && (
          <div className="glass-card rounded-3xl p-6 space-y-4">
            <h3 className="font-display font-bold text-lg">Saved Courses</h3>
            {saved.length === 0 ? (
              <p className="text-xs text-slate-400">No saved courses yet. Visit Explore Courses to bookmark options.</p>
            ) : (
              <div className="space-y-3">
                {saved.map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-100/70 dark:bg-white/5">
                    <div>
                      <p className="font-semibold text-sm">{s.course?.title_en}</p>
                      <p className="text-xs text-slate-400">{s.course?.duration} • {s.course?.approx_fees}</p>
                    </div>
                    <button onClick={() => removeSaved(s.id)} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "simulations" && (
          <div className="glass-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg">Saved What-If Simulations</h3>
              <Link to="/simulator" className="text-xs text-cyan-400 font-semibold hover:underline">New Simulation</Link>
            </div>
            {sims.length === 0 ? (
              <p className="text-xs text-slate-400">No saved simulations yet. Run & Save a scenario in the What-If Simulator!</p>
            ) : (
              <div className="space-y-3">
                {sims.map((s) => (
                  <div key={s.id} className="p-4 rounded-2xl bg-slate-100/70 dark:bg-white/5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-sm">{s.decision_inputs.starting_level} → {s.decision_inputs.target_career}</p>
                      <p className="text-xs text-slate-400">Budget: {s.decision_inputs.budget_tier}</p>
                    </div>
                    <div className="text-right text-xs">
                      <p className="text-cyan-400 font-bold">{s.summary.total_duration_years} Yrs • ₹{s.summary.estimated_cost_lakhs}L</p>
                      <p className="text-emerald-400">Entry: ₹{s.summary.entry_salary_lpa} LPA</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "profile" && user.profile && (
          <div className="glass-card rounded-3xl p-6 space-y-3 text-xs sm:text-sm">
            <h3 className="font-display font-bold text-lg mb-2">Student Profile Details</h3>
            <p><strong>Full Name:</strong> {user.profile.full_name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Location:</strong> {user.profile.district}, {user.profile.state}</p>
            <p><strong>Education Level:</strong> {user.profile.current_education_level}</p>
            <p><strong>Marks:</strong> {user.profile.marks_percentage ?? "N/A"}%</p>
            <p><strong>Favourite Subjects:</strong> {user.profile.favourite_subjects}</p>
            <p><strong>Interests:</strong> {user.profile.interests}</p>
          </div>
        )}
      </main>
    </div>
  );
};
