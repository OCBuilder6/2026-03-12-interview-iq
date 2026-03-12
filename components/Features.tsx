import {
  Brain,
  BarChart3,
  Target,
  Zap,
  Users,
  FileText,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI that thinks like a recruiter",
    description:
      "Our coaching model is trained on thousands of real AI screening sessions. It knows the exact evaluation criteria used by HireVue, Pymetrics, Paradox, and modern ATS platforms.",
    accent: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: Target,
    title: "Role-specific question banks",
    description:
      "Curated interview questions for 200+ job roles across Engineering, Sales, Finance, Marketing, and Operations — updated weekly based on live job posting trends.",
    accent: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    icon: BarChart3,
    title: "Real-time performance scoring",
    description:
      "Every answer is instantly scored across STAR structure, specificity, tone confidence, and keyword relevance — the same signals AI screening tools measure.",
    accent: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Zap,
    title: "Interview pacing & pressure",
    description:
      "Train under realistic conditions: timed responses, follow-up probing questions, and dynamic difficulty scaling that adapts as you improve.",
    accent: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: FileText,
    title: "Skill gap reports",
    description:
      "After each session, get a detailed breakdown of your weak points with targeted exercises. Track improvement over time with session history.",
    accent: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: Users,
    title: "Company-specific prep",
    description:
      "Select your target company and we surface the interview process, known AI screening tools used, and candidate-reported questions from recent hires.",
    accent: "text-rose-600",
    bg: "bg-rose-50",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Features
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Everything you need to pass
            <br />
            any screening system
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Modern hiring is 60% algorithm. InterviewIQ closes the information
            gap so you walk in prepared — not surprised.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg hover:shadow-slate-100 transition-all"
              >
                <div
                  className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-5 h-5 ${f.accent}`} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2 text-base">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
