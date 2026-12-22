import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Briefcase,
  ChevronDown,
  Compass,
  GitBranch,
  GraduationCap,
  Layers,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { UI_TEXT } from "../data/translations";
import { HeroIllustration } from "../components/HeroIllustration";
import { apiFetch } from "../lib/api";

interface LevelItem {
  id: number;
  code: string;
  name_en: string;
  name_kn: string;
  name_hi: string;
  description_en: string;
  description_kn: string;
  description_hi: string;
}

const FAQS = [
  {
    q: "How does the WHAT IF? Career Simulation work?",
    a: "Choose your current education level (SSLC, PUC, Diploma, ITI, Degree, or PG), stream, budget tier, and target career. Our engine builds an interactive React Flow roadmap and a 10-year salary vs. cost projection tailored to Karnataka and India.",
  },
  {
    q: "Does FuturePath AI cover Karnataka state exams like KCET, DCET, and PGCET?",
    a: "Yes! We cover KEA exams (KCET, DCET, PGCET), COMEDK UGET, DTE Karnataka Polytechnic Diploma, DET Karnataka ITI trades, alongside national exams like JEE Main, NEET UG, CLAT, GATE, and CAT.",
  },
  {
    q: "Can I use FuturePath AI in Kannada or Hindi?",
    a: "Yes. Switch between English, Kannada (ಕನ್ನಡ), and Hindi (हिंदी) anytime from the top navbar or ask the AI Counsellor directly in your preferred language.",
  },
  {
    q: "Is FuturePath AI free for students?",
    a: "Core course exploration, entrance exam guides, What-If simulations, and AI counselling are completely free for students.",
  },
];

export const HomePage: React.FC = () => {
  const { language } = useApp();
  const t = UI_TEXT[language];
  const [levels, setLevels] = useState<LevelItem[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    apiFetch<LevelItem[]>("/api/catalog/levels").then(setLevels).catch(() => {});
  }, []);

  const getLevelTitle = (l: LevelItem) =>
    language === "kn" ? l.name_kn : language === "hi" ? l.name_hi : l.name_en;
  const getLevelDesc = (l: LevelItem) =>
    language === "kn" ? l.description_kn : language === "hi" ? l.description_hi : l.description_en;

  return (
    <div className="hero-mesh">
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-semibold text-cyan-500 dark:text-cyan-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>WHAT IF? Interactive Career Simulation Platform • Karnataka & India</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
              {t.heroTitle.split(".").slice(0, 2).join(".")}.{" "}
              <span className="gradient-text">
                {t.heroTitle.split(".").slice(2).join(".") || "Your Future."}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {t.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/pathways"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-electric-500 to-royal-500 text-white font-semibold text-sm shadow-lg shadow-royal-500/30 hover:scale-[1.02] transition"
              >
                <Compass className="w-4 h-4" />
                {t.explorePathBtn}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/simulator"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card font-semibold text-sm border-cyan-400/40 hover:border-cyan-400 transition"
              >
                <GitBranch className="w-4 h-4 text-cyan-400" />
                {t.startSimBtn}
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div className="glass-card rounded-2xl p-3 text-center">
                <p className="font-display text-xl font-bold text-cyan-400">6 Levels</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">SSLC to PG</p>
              </div>
              <div className="glass-card rounded-2xl p-3 text-center">
                <p className="font-display text-xl font-bold text-electric-400">KEA & NTA</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Verified Exams</p>
              </div>
              <div className="glass-card rounded-2xl p-3 text-center">
                <p className="font-display text-xl font-bold text-royal-500">Gemini AI</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">EN • KN • HI</p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* 2. Explore by Education Level */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Structured Milestones</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">Explore by Education Level</h2>
          </div>
          <Link to="/courses" className="text-sm font-semibold text-cyan-400 hover:underline inline-flex items-center gap-1">
            View all courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {levels.map((lvl) => (
            <Link
              key={lvl.code}
              to={`/courses?level=${lvl.code}`}
              className="glass-card rounded-2xl p-6 hover:border-cyan-400/50 hover:-translate-y-1 transition group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-1 rounded-lg bg-electric-500/15 text-electric-500 dark:text-cyan-400 text-xs font-bold">
                  {lvl.code}
                </span>
                <GraduationCap className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition" />
              </div>
              <h3 className="font-display font-bold text-lg">{getLevelTitle(lvl)}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{getLevelDesc(lvl)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Popular Career Pathways & Trending Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card rounded-3xl p-7 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold">Popular Career Pathways</h2>
            <Layers className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="space-y-3">
            {[
              { title: "SSLC → 2nd PUC (PCMC) → B.E. CSE/AI", tag: "KCET / JEE Main" },
              { title: "SSLC → 3-Yr Diploma → DCET → B.E. Lateral", tag: "DTE Karnataka" },
              { title: "2nd PUC (PCMB) → NEET UG → MBBS / Allied", tag: "KEA Medical" },
              { title: "2nd PUC Commerce → B.Com + CA / MBA", tag: "ICAI / PGCET" },
            ].map((p) => (
              <Link
                key={p.title}
                to="/pathways"
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-100/70 dark:bg-white/5 hover:bg-electric-500/10 transition"
              >
                <span className="text-sm font-medium">{p.title}</span>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-royal-500/20 text-royal-500 dark:text-lavender-200">
                  {p.tag}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-7 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold">Trending Courses</h2>
            <TrendingUp className="w-5 h-5 text-electric-400" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "B.E. / B.Tech in AI & ML", sub: "4 Yrs • KCET / COMEDK" },
              { name: "Diploma in Computer Science", sub: "3 Yrs • DTE Karnataka" },
              { name: "ITI Electrician / EV Tech", sub: "2 Yrs • DET Karnataka" },
              { name: "B.A. LL.B (Hons.) Law", sub: "5 Yrs • CLAT / NLSIU" },
            ].map((c) => (
              <Link
                key={c.name}
                to="/courses"
                className="p-4 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-transparent hover:border-cyan-400/40 transition"
              >
                <BookOpen className="w-4 h-4 text-cyan-400 mb-2" />
                <p className="font-semibold text-sm">{c.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{c.sub}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Entrance Exams & How FuturePath AI Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        <div className="glass-card rounded-3xl p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold">Key Entrance Examinations</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Syllabus, exam patterns, eligibility, and official KEA/NTA portals.
              </p>
            </div>
            <Link to="/exams" className="px-4 py-2 rounded-xl bg-electric-500 text-white text-xs font-semibold">
              Explore All Exams
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {["KCET", "DCET", "COMEDK", "JEE Main", "NEET UG", "PGCET / GATE"].map((ex) => (
              <Link
                key={ex}
                to="/exams"
                className="p-4 rounded-2xl bg-slate-100/80 dark:bg-white/5 text-center hover:border-cyan-400/50 border border-transparent transition"
              >
                <Award className="w-5 h-5 mx-auto text-cyan-400 mb-2" />
                <p className="font-display font-bold text-sm">{ex}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* How FuturePath AI Works */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center mb-8">How FuturePath AI Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Build Your Student Profile",
                desc: "Enter your SSLC/PUC/Diploma/UG level, marks, district, favourite subjects, and preferred language.",
              },
              {
                step: "02",
                title: "Run WHAT IF? Simulations",
                desc: "Compare PUC vs Diploma, Government vs Private fees, and view interactive React Flow roadmaps & 10-year ROI.",
              },
              {
                step: "03",
                title: "Consult AI & Explore Jobs",
                desc: "Chat with our Gemini-powered counsellor in EN/KN/HI and bookmark courses & job targets on your dashboard.",
              },
            ].map((item) => (
              <div key={item.step} className="glass-card rounded-2xl p-6 space-y-2">
                <span className="font-display text-3xl font-bold gradient-text">{item.step}</span>
                <h3 className="font-display font-bold text-lg">{item.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What-If Preview, AI Counsellor Preview & Career Opportunities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-3xl p-7 flex flex-col justify-between space-y-4 border-cyan-400/30">
          <div className="space-y-3">
            <GitBranch className="w-8 h-8 text-cyan-400" />
            <h3 className="font-display text-xl font-bold">WHAT IF? Simulator</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Test scenarios like "What if I choose Diploma + DCET instead of 2nd PUC?" with live roadmap graphs and salary charts.
            </p>
          </div>
          <Link to="/simulator" className="text-xs font-bold text-cyan-400 inline-flex items-center gap-1 hover:underline">
            Launch Simulator <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-7 flex flex-col justify-between space-y-4 border-royal-500/30">
          <div className="space-y-3">
            <Bot className="w-8 h-8 text-royal-500" />
            <h3 className="font-display text-xl font-bold">AI Career Counsellor</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              24/7 multilingual guidance powered by Google Gemini API with Karnataka-specific KEA, DTE, and NTA context.
            </p>
          </div>
          <Link to="/counsellor" className="text-xs font-bold text-royal-500 dark:text-lavender-300 inline-flex items-center gap-1 hover:underline">
            Ask Counsellor <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-7 flex flex-col justify-between space-y-4 border-electric-500/30">
          <div className="space-y-3">
            <Briefcase className="w-8 h-8 text-electric-400" />
            <h3 className="font-display text-xl font-bold">Job Explorer</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Discover real salary ranges, required skills, certifications, and selection processes across IT, Core, Healthcare, and Govt PSUs.
            </p>
          </div>
          <Link to="/jobs" className="text-xs font-bold text-electric-400 inline-flex items-center gap-1 hover:underline">
            Browse Jobs <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((f, idx) => (
            <div key={f.q} className="glass-card rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-sm"
              >
                <span>{f.q}</span>
                <ChevronDown className={`w-4 h-4 transition ${openFaq === idx ? "rotate-180 text-cyan-400" : ""}`} />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
