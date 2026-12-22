import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { apiFetch, setAuthToken } from "../lib/api";
import { User, useApp } from "../context/AppContext";

const KARNATAKA_DISTRICTS = [
  "Bengaluru Urban",
  "Bengaluru Rural",
  "Mysuru",
  "Dakshina Kannada",
  "Udupi",
  "Belagavi",
  "Dharwad",
  "Hubballi",
  "Kalaburagi",
  "Shivamogga",
  "Tumakuru",
  "Ballari",
  "Davangere",
  "Hassan",
  "Mandya",
  "Other",
];

export const RegisterPage: React.FC = () => {
  const { setUser } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    confirm_password: "",
    age: "17",
    state: "Karnataka",
    district: "Bengaluru Urban",
    current_education_level: "SSLC",
    current_stream: "Science (PCMC)",
    favourite_subjects: "Mathematics, Science",
    interests: "AI, Software Engineering",
    marks_percentage: "82",
    preferred_language: "en",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm_password) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const res = await apiFetch<{ access_token: string; user: User }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          age: form.age ? Number(form.age) : null,
          marks_percentage: form.marks_percentage ? Number(form.marks_percentage) : null,
        }),
      });
      setAuthToken(res.access_token);
      setUser(res.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="glass-card rounded-3xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-cyan-400 to-royal-500 flex items-center justify-center">
            <UserPlus className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold">Student Registration</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Personalize your FuturePath AI career roadmap across Karnataka and India.
          </p>
        </div>

        {error && <div className="p-3 rounded-xl bg-rose-500/15 text-rose-400 text-xs">{error}</div>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Full Name *</label>
            <input
              required
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              placeholder="e.g. Kavya Kulkarni"
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="student@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Password *</label>
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Confirm Password *</label>
            <input
              type="password"
              required
              minLength={6}
              value={form.confirm_password}
              onChange={(e) => setForm({ ...form, confirm_password: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Age</label>
            <input
              type="number"
              min={12}
              max={60}
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">State</label>
            <input
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">District</label>
            <select
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm bg-transparent focus:outline-none focus:border-cyan-400"
            >
              {KARNATAKA_DISTRICTS.map((d) => (
                <option key={d} value={d} className="text-slate-900">{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Current Education Level</label>
            <select
              value={form.current_education_level}
              onChange={(e) => setForm({ ...form, current_education_level: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm bg-transparent focus:outline-none focus:border-cyan-400"
            >
              <option value="SSLC" className="text-slate-900">SSLC (10th)</option>
              <option value="PUC" className="text-slate-900">PUC (11th & 12th)</option>
              <option value="DIPLOMA" className="text-slate-900">Polytechnic Diploma</option>
              <option value="ITI" className="text-slate-900">ITI</option>
              <option value="DEGREE" className="text-slate-900">Undergraduate Degree</option>
              <option value="PG" className="text-slate-900">Postgraduate Degree</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Current Stream</label>
            <input
              value={form.current_stream}
              onChange={(e) => setForm({ ...form, current_stream: e.target.value })}
              placeholder="PCMC / PCMB / Commerce / Arts"
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Marks / Percentage (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              step="0.1"
              value={form.marks_percentage}
              onChange={(e) => setForm({ ...form, marks_percentage: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Favourite Subjects</label>
            <input
              value={form.favourite_subjects}
              onChange={(e) => setForm({ ...form, favourite_subjects: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Preferred Language</label>
            <select
              value={form.preferred_language}
              onChange={(e) => setForm({ ...form, preferred_language: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm bg-transparent focus:outline-none focus:border-cyan-400"
            >
              <option value="en" className="text-slate-900">English</option>
              <option value="kn" className="text-slate-900">Kannada (ಕನ್ನಡ)</option>
              <option value="hi" className="text-slate-900">Hindi (हिंदी)</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">Career Interests</label>
            <input
              value={form.interests}
              onChange={(e) => setForm({ ...form, interests: e.target.value })}
              placeholder="e.g. AI, Medicine, Chartered Accountancy, EV Engineering"
              className="w-full px-3.5 py-2.5 rounded-xl glass-pill text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-electric-500 to-royal-500 text-white font-semibold text-sm shadow-lg hover:opacity-95 transition disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create FuturePath Account"}
            </button>
          </div>
        </form>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
          Already registered?{" "}
          <Link to="/login" className="text-cyan-400 font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};
