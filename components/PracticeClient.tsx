"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowLeft,
  Clock,
  ChevronRight,
  RotateCcw,
  CheckCircle,
} from "lucide-react";

const ROLES = [
  "Software Engineer",
  "Product Manager",
  "Data Scientist",
  "Sales Executive",
  "Marketing Manager",
  "UX Designer",
  "DevOps Engineer",
  "ML Engineer",
];

type Question = {
  text: string;
  type: "behavioral" | "situational" | "competency";
  tip: string;
  keywords: string[];
};

const QUESTION_BANK: Record<string, Question[]> = {
  "Software Engineer": [
    {
      text: "Tell me about a time you had to debug a critical production issue under pressure. What was your approach?",
      type: "behavioral",
      tip: "Use the STAR method: describe the system, the failure, your diagnostic steps, and the outcome.",
      keywords: ["root cause", "logs", "team", "resolved", "learned"],
    },
    {
      text: "Describe a project where you had to make a significant technical trade-off. How did you decide?",
      type: "behavioral",
      tip: "Highlight your evaluation criteria — performance, maintainability, time-to-market.",
      keywords: ["trade-off", "decided", "team", "result", "measured"],
    },
    {
      text: "How do you approach code reviews? Walk me through what you look for and how you give feedback.",
      type: "competency",
      tip: "Cover both technical depth and interpersonal effectiveness. Mention empathy and consistency.",
      keywords: ["readability", "security", "performance", "feedback", "team"],
    },
    {
      text: "Tell me about a time you had to learn a new technology quickly to deliver a project. What was your strategy?",
      type: "behavioral",
      tip: "Demonstrate learning agility: what resources you used, how you validated your understanding.",
      keywords: ["documentation", "prototype", "shipped", "days", "weeks"],
    },
  ],
  "Product Manager": [
    {
      text: "Walk me through how you prioritised your product roadmap in your last role. What framework did you use?",
      type: "competency",
      tip: "Mention frameworks like RICE, ICE, or impact/effort. Show stakeholder alignment.",
      keywords: ["impact", "effort", "stakeholder", "data", "shipped"],
    },
    {
      text: "Describe a time a product launch didn't go as planned. What happened and what did you do?",
      type: "behavioral",
      tip: "Show ownership, fast recovery, and what you changed going forward.",
      keywords: ["metrics", "users", "learned", "improved", "post-mortem"],
    },
    {
      text: "How do you decide whether to build a feature or not when there's pressure from multiple teams?",
      type: "situational",
      tip: "Demonstrate user-centric thinking and how you handle competing priorities diplomatically.",
      keywords: ["user", "data", "aligned", "said no", "decision"],
    },
  ],
  "Data Scientist": [
    {
      text: "Tell me about a model you built that had real business impact. How did you measure success?",
      type: "behavioral",
      tip: "Quantify the impact. Mention the problem, your approach, validation, and deployment.",
      keywords: ["accuracy", "business", "deployed", "improved", "baseline"],
    },
    {
      text: "How do you explain a complex machine learning model to a non-technical stakeholder?",
      type: "competency",
      tip: "Use analogies, visuals, and focus on outcomes rather than methods.",
      keywords: ["analogy", "outcome", "business", "simple", "understood"],
    },
    {
      text: "Describe a situation where your data analysis led to a counterintuitive conclusion. What did you do?",
      type: "behavioral",
      tip: "Show intellectual honesty and how you validated your findings before presenting them.",
      keywords: ["validated", "checked", "stakeholder", "surprised", "correct"],
    },
  ],
};

// Fallback questions for roles not in the bank
const GENERIC_QUESTIONS: Question[] = [
  {
    text: "Tell me about yourself and what brought you to apply for this role.",
    type: "behavioral",
    tip: "Keep it concise: past, present, future. Tailor to the role.",
    keywords: ["experience", "skills", "passion", "goal"],
  },
  {
    text: "What's the most challenging project you've worked on? How did you handle it?",
    type: "behavioral",
    tip: "Use STAR. Quantify the challenge and your contribution.",
    keywords: ["challenge", "team", "delivered", "learned"],
  },
  {
    text: "Where do you see your career in 3–5 years?",
    type: "behavioral",
    tip: "Show ambition but align it with the company's direction.",
    keywords: ["grow", "learn", "lead", "impact"],
  },
  {
    text: "Tell me about a time you disagreed with your manager. How did you handle it?",
    type: "situational",
    tip: "Show maturity, communication, and respect for hierarchy while maintaining your perspective.",
    keywords: ["respectfully", "data", "outcome", "aligned"],
  },
];

function scoreAnswer(answer: string, keywords: string[]): {
  structure: number;
  specificity: number;
  keywords: number;
  overall: number;
} {
  const lower = answer.toLowerCase();
  const wordCount = answer.trim().split(/\s+/).length;

  // Structure: looks for STAR signals
  const starSignals = [
    "when i", "in my", "at my", "we had", "the result", "outcome was",
    "as a result", "which led", "i decided", "ultimately",
  ];
  const structureHits = starSignals.filter((s) => lower.includes(s)).length;
  const structure = Math.min(100, 40 + structureHits * 12 + (wordCount > 80 ? 15 : 0));

  // Specificity: numbers, dates, proper nouns signal
  const specificSignals = /\b(\d+%?|\d{4}|q[1-4]|days?|weeks?|months?|million|k\b|\$)/g;
  const specificHits = (lower.match(specificSignals) ?? []).length;
  const specificity = Math.min(100, 45 + specificHits * 15 + (wordCount > 60 ? 10 : 0));

  // Keywords
  const kwHits = keywords.filter((k) => lower.includes(k.toLowerCase())).length;
  const keywordScore = Math.min(100, 40 + kwHits * 20);

  const overall = Math.round((structure + specificity + keywordScore) / 3);

  return {
    structure: Math.round(structure),
    specificity: Math.round(specificity),
    keywords: Math.round(keywordScore),
    overall,
  };
}

function ScoreBar({ label, score, color }: { label: string; score: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-600">{label}</span>
        <span className="text-sm font-bold text-slate-900">{score}</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${color} transition-all duration-700`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

export default function PracticeClient() {
  const [role, setRole] = useState("");
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [scores, setScores] = useState<ReturnType<typeof scoreAnswer> | null>(null);
  const [answers, setAnswers] = useState<{ q: Question; a: string; s: ReturnType<typeof scoreAnswer> }[]>([]);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    setTimeLeft(120);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  function handleStart() {
    const bank = QUESTION_BANK[role] ?? GENERIC_QUESTIONS;
    const shuffled = [...bank].sort(() => Math.random() - 0.5).slice(0, 4);
    setQuestions(shuffled);
    setQIndex(0);
    setAnswer("");
    setSubmitted(false);
    setAnswers([]);
    setDone(false);
    setStarted(true);
    startTimer();
  }

  function handleSubmit() {
    if (timerRef.current) clearInterval(timerRef.current);
    const s = scoreAnswer(answer, questions[qIndex].keywords);
    setScores(s);
    setSubmitted(true);
  }

  function handleNext() {
    const newAnswers = [...answers, { q: questions[qIndex], a: answer, s: scores! }];
    setAnswers(newAnswers);

    if (qIndex + 1 >= questions.length) {
      setDone(true);
    } else {
      setQIndex((i) => i + 1);
      setAnswer("");
      setSubmitted(false);
      setScores(null);
      startTimer();
    }
  }

  function handleRestart() {
    setStarted(false);
    setRole("");
    setDone(false);
    setAnswers([]);
  }

  const avgScore =
    answers.length > 0
      ? Math.round(answers.reduce((sum, a) => sum + a.s.overall, 0) / answers.length)
      : 0;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  if (done) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-8">
            <CheckCircle className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Session complete
            </h1>
            <p className="text-slate-500">
              You answered {answers.length} questions as a{" "}
              <strong>{role}</strong> candidate.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-indigo-600 mb-1">
                {avgScore}
              </div>
              <div className="text-slate-500 text-sm">Overall score</div>
            </div>
            <div className="space-y-4">
              {answers.map((item, i) => (
                <div key={i} className="border border-slate-100 rounded-xl p-4">
                  <p className="text-sm font-medium text-slate-800 mb-2">
                    Q{i + 1}: {item.q.text.slice(0, 80)}…
                  </p>
                  <div className="flex gap-4 text-xs text-slate-500">
                    <span>
                      Structure:{" "}
                      <strong className="text-slate-800">{item.s.structure}</strong>
                    </span>
                    <span>
                      Specificity:{" "}
                      <strong className="text-slate-800">{item.s.specificity}</strong>
                    </span>
                    <span>
                      Keywords:{" "}
                      <strong className="text-slate-800">{item.s.keywords}</strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleRestart}
              className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              New session
            </button>
            <Link
              href="/"
              className="flex-1 flex items-center justify-center gap-2 border border-slate-200 text-slate-700 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-lg w-full">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-500 text-sm mb-8 hover:text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-900 text-lg">
              InterviewIQ
            </span>
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Start your mock interview
          </h1>
          <p className="text-slate-500 mb-8">
            Choose your role. You&apos;ll get 4 real interview questions with a
            2-minute timer each. Answer as if it&apos;s the real thing.
          </p>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Target role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 mb-6"
            >
              <option value="">Select a role…</option>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <button
              onClick={handleStart}
              disabled={!role}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Begin interview
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-400 mt-4 text-center">
            Free plan · 5 sessions/month · No account required
          </p>
        </div>
      </div>
    );
  }

  const q = questions[qIndex];

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold text-slate-900">InterviewIQ</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">
              {qIndex + 1} / {questions.length}
            </span>
            {!submitted && (
              <div
                className={`flex items-center gap-1.5 text-sm font-mono font-medium px-3 py-1.5 rounded-lg ${
                  timeLeft <= 30
                    ? "bg-red-100 text-red-600"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {minutes}:{seconds.toString().padStart(2, "0")}
              </div>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-200 rounded-full h-1 mb-8">
          <div
            className="h-1 bg-indigo-500 rounded-full transition-all"
            style={{ width: `${((qIndex + (submitted ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>

        {/* Question */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                q.type === "behavioral"
                  ? "bg-indigo-100 text-indigo-700"
                  : q.type === "situational"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-violet-100 text-violet-700"
              }`}
            >
              {q.type.charAt(0).toUpperCase() + q.type.slice(1)}
            </span>
            <span className="text-xs text-slate-400">Role: {role}</span>
          </div>

          <p className="text-xl font-medium text-slate-900 leading-relaxed mb-2">
            {q.text}
          </p>

          {!submitted && (
            <p className="text-sm text-indigo-600 mt-3 italic">
              💡 {q.tip}
            </p>
          )}
        </div>

        {/* Answer area */}
        {!submitted ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-3">
              Your answer
            </label>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here… Be specific, use real examples, and include outcomes."
              className="w-full h-40 resize-none border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 leading-relaxed"
            />
            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-slate-400">
                {answer.trim().split(/\s+/).filter(Boolean).length} words
              </span>
              <button
                onClick={handleSubmit}
                disabled={answer.trim().length < 20}
                className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Submit answer
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          scores && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 mb-4">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-slate-900">Performance analysis</h3>
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-600">
                    {scores.overall}
                  </div>
                  <div className="text-xs text-slate-500">overall</div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <ScoreBar
                  label="STAR Structure"
                  score={scores.structure}
                  color="bg-indigo-500"
                />
                <ScoreBar
                  label="Specificity"
                  score={scores.specificity}
                  color="bg-violet-500"
                />
                <ScoreBar
                  label="Keyword alignment"
                  score={scores.keywords}
                  color="bg-blue-500"
                />
              </div>

              <div className="bg-indigo-50 rounded-xl p-4 text-sm text-indigo-800 mb-6">
                <strong>Coaching tip:</strong>{" "}
                {scores.specificity < 60
                  ? "Add concrete numbers, timelines, or measurable outcomes to increase specificity."
                  : scores.structure < 60
                  ? "Structure your answer more clearly with Situation → Task → Action → Result."
                  : scores.keywords < 60
                  ? `Try incorporating terms like: ${q.keywords.slice(0, 3).join(", ")}.`
                  : "Strong answer! Refine the opening sentence to hook the interviewer immediately."}
              </div>

              <button
                onClick={handleNext}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
              >
                {qIndex + 1 < questions.length ? "Next question" : "View results"}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}
