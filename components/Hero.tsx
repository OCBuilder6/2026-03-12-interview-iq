"use client";
import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp, Shield } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Subtle gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/60 via-white to-violet-50/40 pointer-events-none" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-slate-900 text-lg tracking-tight">
            InterviewIQ
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <a href="#features" className="hover:text-slate-900 transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="hover:text-slate-900 transition-colors">
            How it works
          </a>
          <a href="#insights" className="hover:text-slate-900 transition-colors">
            Live insights
          </a>
          <a href="#pricing" className="hover:text-slate-900 transition-colors">
            Pricing
          </a>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
            Sign in
          </button>
          <Link
            href="/practice"
            className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            Start free
          </Link>
        </div>
      </nav>

      {/* Hero body */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 text-sm text-indigo-700 font-medium mb-8">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>1 in 3 hiring processes now use AI screening</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
          Beat the bots.
          <br />
          <span className="text-indigo-600">Land the job.</span>
        </h1>

        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10">
          AI-powered interview coaching that adapts to your role, industry, and
          the specific screening tools companies use. Know exactly what the
          algorithm is looking for — before you step in the room.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/practice"
            className="flex items-center gap-2 bg-indigo-600 text-white px-7 py-3.5 rounded-xl hover:bg-indigo-700 transition-all font-semibold text-base shadow-lg shadow-indigo-200"
          >
            Start mock interview
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#how-it-works"
            className="flex items-center gap-2 text-slate-700 font-medium text-base hover:text-slate-900 transition-colors"
          >
            See how it works
          </a>
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-green-500" />
            <span>No credit card required</span>
          </div>
          <span className="hidden sm:block text-slate-300">·</span>
          <span>5 free mock interviews per month</span>
          <span className="hidden sm:block text-slate-300">·</span>
          <span>Used by 12,000+ job seekers</span>
        </div>
      </div>

      {/* Preview card */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pb-24">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-100 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-5 py-3 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-3 text-xs text-slate-400 font-mono">
              InterviewIQ — Mock Interview Session
            </span>
          </div>
          <div className="p-6 md:p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="bg-indigo-50 rounded-2xl rounded-tl-sm px-5 py-4 max-w-lg">
                <p className="text-slate-800 text-sm leading-relaxed">
                  <span className="font-semibold text-indigo-600 block mb-1">
                    AI Screener · Question 3/8
                  </span>
                  "Tell me about a time you had to make a difficult decision
                  with incomplete information. What was the outcome?"
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 justify-end mb-6">
              <div className="bg-slate-900 rounded-2xl rounded-tr-sm px-5 py-4 max-w-lg">
                <p className="text-white text-sm leading-relaxed">
                  "In my last role, we had to launch a product feature with only
                  partial user research due to a competitor announcement..."
                </p>
              </div>
              <div className="w-9 h-9 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-slate-600 text-xs font-bold">
                You
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-100">
              {[
                { label: "STAR Structure", score: 87, color: "bg-indigo-500" },
                { label: "Specificity", score: 92, color: "bg-violet-500" },
                { label: "Clarity", score: 78, color: "bg-blue-500" },
              ].map((m) => (
                <div key={m.label} className="text-center">
                  <div className="text-2xl font-bold text-slate-900 mb-1">
                    {m.score}
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 mb-1.5">
                    <div
                      className={`h-1.5 rounded-full ${m.color}`}
                      style={{ width: `${m.score}%` }}
                    />
                  </div>
                  <div className="text-xs text-slate-500">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
