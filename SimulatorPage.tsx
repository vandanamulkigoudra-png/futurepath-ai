import React, { useEffect, useState } from "react";
import {
  Background,
  Controls,
  Edge,
  Handle,
  Node,
  Position,
  ReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CheckCircle2, GitBranch, Play, Sparkles, AlertTriangle } from "lucide-react";
import { apiFetch } from "../lib/api";

interface SimResponse {
  id?: number;
  scenario_key: string;
  roadmap_nodes: Array<{ id: string; position: { x: number; y: number }; data: { label: string; subtitle: string; badge: string } }>;
  roadmap_edges: Array<{ id: string; source: string; target: string; animated?: boolean }>;
  summary: {
    total_duration_years: number;
    estimated_cost_lakhs: number;
    entry_salary_lpa: number;
    five_year_salary_lpa: number;
    primary_entrance_exam: string;
    feasibility_rating: string;
    roi_verdict: string;
    key_advantages: string[];
    watchouts: string[];
  };
  projections: Array<{ year: string; expected_salary_lpa: number; cumulative_cost_lakhs: number }>;
}

const CustomRoadmapNode: React.FC<{ data: { label: string; subtitle: string; badge: string } }> = ({ data }) => (
  <div className="px-4 py-3 rounded-2xl bg-navy-900/95 border border-cyan-400/50 text-white shadow-lg min-w-[200px]">
    <Handle type="target" position={Position.Left} className="!bg-cyan-400" />
    <span className="inline-block px-2 py-0.5 rounded-full bg-royal-500/30 text-cyan-300 text-[10px] font-bold mb-1">
      {data.badge}
    </span>
    <p className="font-display font-bold text-xs">{data.label}</p>
    <p className="text-[10px] text-slate-300 mt-0.5">{data.subtitle}</p>
    <Handle type="source" position={Position.Right} className="!bg-cyan-400" />
  </div>
);

const nodeTypes = { default: CustomRoadmapNode };

export const SimulatorPage: React.FC = () => {
  const [form, setForm] = useState({
    starting_level: "SSLC",
    stream_choice: "Science (PCMC)",
    target_career: "AI & Software Engineer",
    budget_tier: "moderate",
    study_mode: "full_time",
    location_preference: "Bengaluru, Karnataka",
    marks_percentage: 85,
  });
  const [result, setResult] = useState<SimResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const runSim = async (save = false) => {
    setLoading(true);
    try {
      const data = await apiFetch<SimResponse>("/api/simulator/run", {
        method: "POST",
        body: JSON.stringify({ ...form, save_simulation: save }),
      });
      setResult(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSim(false);
  }, []);

  const nodes: Node[] = result?.roadmap_nodes || [];
  const edges: Edge[] = result?.roadmap_edges || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-semibold text-cyan-400 mb-2">
            <GitBranch className="w-3.5 h-3.5" />
            <span>WHAT IF? Interactive Career Simulation Platform</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Simulate Your Future Pathway</h1>
        </div>
        <button
          onClick={() => runSim(true)}
          disabled={loading}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-electric-500 to-royal-500 text-white text-sm font-semibold shadow-lg hover:opacity-95 transition disabled:opacity-60"
        >
          <Play className="w-4 h-4" />
          {loading ? "Simulating..." : "Run & Save Scenario"}
        </button>
      </div>

      {/* Controls */}
      <div className="glass-card rounded-3xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Starting Level</label>
          <select
            value={form.starting_level}
            onChange={(e) => setForm({ ...form, starting_level: e.target.value })}
            className="w-full px-3 py-2 rounded-xl glass-pill text-xs bg-transparent"
          >
            <option value="SSLC" className="text-slate-900">SSLC (10th)</option>
            <option value="PUC" className="text-slate-900">PUC (11th & 12th)</option>
            <option value="DIPLOMA" className="text-slate-900">Polytechnic Diploma</option>
            <option value="ITI" className="text-slate-900">ITI Trade</option>
            <option value="DEGREE" className="text-slate-900">Undergraduate Degree</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Stream / Track</label>
          <select
            value={form.stream_choice}
            onChange={(e) => setForm({ ...form, stream_choice: e.target.value })}
            className="w-full px-3 py-2 rounded-xl glass-pill text-xs bg-transparent"
          >
            <option value="Science (PCMC)" className="text-slate-900">Science (PCMC)</option>
            <option value="Science (PCMB)" className="text-slate-900">Science (PCMB)</option>
            <option value="Polytechnic Diploma" className="text-slate-900">Polytechnic Diploma</option>
            <option value="Commerce" className="text-slate-900">Commerce</option>
            <option value="Arts & Humanities" className="text-slate-900">Arts & Humanities</option>
            <option value="ITI Vocational" className="text-slate-900">ITI Vocational</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Target Career</label>
          <select
            value={form.target_career}
            onChange={(e) => setForm({ ...form, target_career: e.target.value })}
            className="w-full px-3 py-2 rounded-xl glass-pill text-xs bg-transparent"
          >
            <option value="AI & Software Engineer" className="text-slate-900">AI & Software Engineer</option>
            <option value="Medical Doctor (MBBS)" className="text-slate-900">Medical Doctor (MBBS)</option>
            <option value="Chartered Accountant & FinTech" className="text-slate-900">Chartered Accountant & FinTech</option>
            <option value="EV & Industrial Automation Technician" className="text-slate-900">EV & Automation Technician</option>
            <option value="Corporate Lawyer / IAS-KAS" className="text-slate-900">Corporate Lawyer / IAS-KAS</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Study Mode</label>
          <select
            value={form.study_mode}
            onChange={(e) => setForm({ ...form, study_mode: e.target.value })}
            className="w-full px-3 py-2 rounded-xl glass-pill text-xs bg-transparent"
          >
            <option value="full_time" className="text-slate-900">Full-Time Academic (PUC/UG)</option>
            <option value="lateral_entry" className="text-slate-900">Diploma + DCET Lateral Entry</option>
            <option value="skill_first" className="text-slate-900">ITI Skill-First + Apprenticeship</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Budget Tier</label>
          <select
            value={form.budget_tier}
            onChange={(e) => setForm({ ...form, budget_tier: e.target.value })}
            className="w-full px-3 py-2 rounded-xl glass-pill text-xs bg-transparent"
          >
            <option value="government" className="text-slate-900">Government / KEA Quota</option>
            <option value="moderate" className="text-slate-900">Moderate (Aided / KCET)</option>
            <option value="private" className="text-slate-900">Private / COMEDK</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Marks Percentage ({form.marks_percentage}%)</label>
          <input
            type="range"
            min={35}
            max={99}
            value={form.marks_percentage}
            onChange={(e) => setForm({ ...form, marks_percentage: Number(e.target.value) })}
            className="w-full accent-cyan-400 mt-2"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Target Hub</label>
          <input
            value={form.location_preference}
            onChange={(e) => setForm({ ...form, location_preference: e.target.value })}
            className="w-full px-3 py-2 rounded-xl glass-pill text-xs"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={() => runSim(false)}
            className="w-full py-2.5 rounded-xl bg-electric-500/20 text-cyan-400 border border-cyan-400/40 text-xs font-bold hover:bg-electric-500/30 transition"
          >
            Update Simulation
          </button>
        </div>
      </div>

      {result && (
        <>
          {/* Summary KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="glass-card rounded-2xl p-4">
              <p className="text-[11px] text-slate-400">Total Duration</p>
              <p className="font-display text-xl font-bold text-cyan-400 mt-1">{result.summary.total_duration_years} Years</p>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <p className="text-[11px] text-slate-400">Est. Total Cost</p>
              <p className="font-display text-xl font-bold text-electric-400 mt-1">₹{result.summary.estimated_cost_lakhs} Lakhs</p>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <p className="text-[11px] text-slate-400">Entry Salary</p>
              <p className="font-display text-xl font-bold text-emerald-400 mt-1">₹{result.summary.entry_salary_lpa} LPA</p>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <p className="text-[11px] text-slate-400">5-Yr Projection</p>
              <p className="font-display text-xl font-bold text-royal-500 mt-1">₹{result.summary.five_year_salary_lpa} LPA</p>
            </div>
            <div className="glass-card rounded-2xl p-4 col-span-2 lg:col-span-1">
              <p className="text-[11px] text-slate-400">Key Entrance</p>
              <p className="font-display text-sm font-bold mt-1">{result.summary.primary_entrance_exam}</p>
            </div>
          </div>

          {/* React Flow Roadmap */}
          <div className="glass-card rounded-3xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                Interactive Career Roadmap (Drag & Zoom)
              </h2>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-semibold">
                {result.summary.feasibility_rating} • {result.summary.roi_verdict}
              </span>
            </div>
            <div className="h-[320px] rounded-2xl overflow-hidden border border-white/10 bg-navy-950/70">
              <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
                <Background color="#334155" gap={18} />
                <Controls />
              </ReactFlow>
            </div>
          </div>

          {/* Recharts + Pros/Watchouts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 glass-card rounded-3xl p-6">
              <h3 className="font-display font-bold text-lg mb-4">10-Year Salary vs. Cumulative Cost Projection</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={result.projections}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                    <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#0A1026", borderColor: "#22D3EE", borderRadius: "12px", fontSize: "12px" }}
                    />
                    <Area type="monotone" dataKey="expected_salary_lpa" name="Expected Salary (LPA)" stroke="#22D3EE" fill="#22D3EE" fillOpacity={0.25} />
                    <Area type="monotone" dataKey="cumulative_cost_lakhs" name="Cumulative Cost (Lakhs)" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 glass-card rounded-3xl p-6 space-y-5">
              <div>
                <h4 className="font-display font-bold text-sm text-emerald-400 flex items-center gap-1.5 mb-2">
                  <CheckCircle2 className="w-4 h-4" /> Key Advantages
                </h4>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {result.summary.key_advantages.map((a) => (
                    <li key={a}>• {a}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-amber-400 flex items-center gap-1.5 mb-2">
                  <AlertTriangle className="w-4 h-4" /> Important Watchouts
                </h4>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {result.summary.watchouts.map((w) => (
                    <li key={w}>• {w}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
