import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold text-slate-900">InterviewIQ</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-900 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-900 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-slate-900 transition-colors">
              Blog
            </a>
            <a href="#" className="hover:text-slate-900 transition-colors">
              Careers
            </a>
            <a
              href="mailto:hello@interviewiq.ai"
              className="hover:text-slate-900 transition-colors"
            >
              Contact
            </a>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 InterviewIQ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
