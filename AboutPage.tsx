import React from "react";
import { Award, Compass, Globe, ShieldCheck } from "lucide-react";

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      <div className="text-center space-y-3">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          About <span className="gradient-text">FuturePath AI</span>
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          FuturePath AI is an advanced educational and career guidance platform built for Karnataka and Indian students — bridging SSLC, PUC, Polytechnic Diploma, ITI, Undergraduate, and Postgraduate decisions with interactive AI simulations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            icon: Compass,
            title: "Karnataka-First + National Coverage",
            desc: "Grounded in official KEA (KCET, DCET, PGCET), DTE Karnataka Polytechnic, DET ITI, DPUE, VTU, and national NTA (JEE Main, NEET UG, CLAT, GATE) pathways.",
          },
          {
            icon: Award,
            title: "WHAT IF? Interactive Simulator",
            desc: "Visualize multi-year educational roadmaps using React Flow and evaluate 10-year salary vs. tuition ROI projections before committing to a stream.",
          },
          {
            icon: Globe,
            title: "Multilingual Access (EN / KN / HI)",
            desc: "Designed for students across Bengaluru, Mysuru, Hubballi-Dharwad, Mangaluru, Kalaburagi, and rural Karnataka in English, Kannada, and Hindi.",
          },
          {
            icon: ShieldCheck,
            title: "Transparent & Verified Guidance",
            desc: "Every course, exam, and salary benchmark includes realistic eligibility rules, fee ranges, and official portal links.",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="glass-card rounded-3xl p-6 space-y-3">
              <Icon className="w-7 h-7 text-cyan-400" />
              <h3 className="font-display font-bold text-lg">{card.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{card.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
