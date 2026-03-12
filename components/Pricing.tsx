import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get a feel for AI-coached interview prep.",
    features: [
      "5 mock interview sessions / month",
      "3 role categories",
      "Basic STAR scoring",
      "Post-session summary report",
    ],
    cta: "Get started free",
    href: "/practice",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "For active job seekers who can't afford to guess.",
    features: [
      "Unlimited mock interviews",
      "200+ roles & 5,000+ companies",
      "Full performance analytics",
      "Company-specific prep packs",
      "Weekly progress reports",
      "Email coaching tips",
    ],
    cta: "Start Pro trial",
    href: "/practice",
    highlight: true,
  },
  {
    name: "Teams",
    price: "$49",
    period: "per seat / month",
    description: "For bootcamps, career coaches, and outplacement firms.",
    features: [
      "Everything in Pro",
      "Cohort dashboard & analytics",
      "Bulk session scheduling",
      "Branded coaching experience",
      "Slack & Notion integrations",
      "Dedicated account manager",
    ],
    cta: "Contact sales",
    href: "mailto:sales@interviewiq.ai",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Pricing
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Start free. Scale when
            <br />
            you&apos;re ready.
          </h2>
          <p className="text-lg text-slate-500 max-w-lg mx-auto">
            Most candidates land their offer within 3–4 weeks of consistent
            practice. At $19/month, that&apos;s an obvious bet.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border ${
                plan.highlight
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-2xl shadow-indigo-200 scale-[1.02]"
                  : "bg-white border-slate-200"
              }`}
            >
              <div className="mb-6">
                <p
                  className={`text-sm font-semibold mb-1 ${
                    plan.highlight ? "text-indigo-200" : "text-slate-500"
                  }`}
                >
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span
                    className={`text-4xl font-bold ${
                      plan.highlight ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.highlight ? "text-indigo-200" : "text-slate-500"
                    }`}
                  >
                    / {plan.period}
                  </span>
                </div>
                <p
                  className={`text-sm ${
                    plan.highlight ? "text-indigo-100" : "text-slate-500"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        plan.highlight ? "text-indigo-200" : "text-indigo-600"
                      }`}
                    />
                    <span
                      className={
                        plan.highlight ? "text-indigo-50" : "text-slate-700"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.highlight
                    ? "bg-white text-indigo-600 hover:bg-indigo-50"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-400 mt-8">
          All plans include SOC 2-compliant data handling. Your interview
          responses are never shared.
        </p>
      </div>
    </section>
  );
}
