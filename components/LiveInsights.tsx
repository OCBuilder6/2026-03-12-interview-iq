"use client";
import { useEffect, useState } from "react";
import { TrendingUp, Loader2, RefreshCw } from "lucide-react";

interface SkillTrend {
  skill: string;
  count: number;
  category: string;
  change: string;
}

interface InsightsData {
  topSkills: SkillTrend[];
  totalPostings: number;
  topRoles: string[];
  lastUpdated: string;
  source: string;
}

export default function LiveInsights() {
  const [data, setData] = useState<InsightsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/insights");
      if (!res.ok) throw new Error("Failed to load");
      const json = await res.json();
      setData(json);
    } catch {
      setError("Could not load live data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const categoryColors: Record<string, string> = {
    Languages: "bg-blue-100 text-blue-700",
    Frameworks: "bg-violet-100 text-violet-700",
    Infrastructure: "bg-orange-100 text-orange-700",
    "AI/ML": "bg-indigo-100 text-indigo-700",
    Data: "bg-emerald-100 text-emerald-700",
    Other: "bg-slate-100 text-slate-600",
  };

  return (
    <section id="insights" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
                Live market data
              </p>
              <span className="flex items-center gap-1 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                Live
              </span>
            </div>
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">
              What employers are
              <br />
              actually hiring for
            </h2>
            <p className="text-slate-500">
              Real-time skill demand from the HN Who&apos;s Hiring thread.
              We match your prep to what&apos;s trending.
            </p>
          </div>
          <button
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-2 text-sm text-slate-600 border border-slate-200 rounded-lg px-4 py-2 hover:bg-slate-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center text-red-600">
            {error}
          </div>
        )}

        {data && !loading && (
          <>
            {/* Stats bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                {
                  label: "Job postings analysed",
                  value: data.totalPostings.toLocaleString(),
                },
                { label: "Top skill in demand", value: data.topSkills[0]?.skill ?? "—" },
                { label: "Fastest growing role", value: data.topRoles[0] ?? "—" },
                { label: "Data source", value: data.source },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-slate-50 rounded-xl p-4 border border-slate-200"
                >
                  <div className="text-lg font-bold text-slate-900 mb-1 truncate">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Skills grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {data.topSkills.map((skill, i) => {
                const maxCount = data.topSkills[0].count;
                const pct = Math.round((skill.count / maxCount) * 100);
                return (
                  <div
                    key={skill.skill}
                    className="flex items-center gap-4 bg-slate-50 rounded-xl p-4 border border-slate-200"
                  >
                    <span className="text-slate-400 text-sm font-mono w-6 text-right flex-shrink-0">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-slate-900 text-sm">
                          {skill.skill}
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            categoryColors[skill.category] ??
                            categoryColors["Other"]
                          }`}
                        >
                          {skill.category}
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full bg-indigo-500 transition-all duration-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col items-end flex-shrink-0">
                      <span className="text-sm font-bold text-slate-900">
                        {skill.count}
                      </span>
                      <span className="text-xs text-emerald-600 font-medium">
                        {skill.change}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-slate-400 mt-4 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              Last updated: {data.lastUpdated}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
