const steps = [
  {
    number: "01",
    title: "Select your role & company",
    description:
      "Tell us the job title, industry, and target company. We personalise every question to match the actual screening criteria for that role.",
    detail: "200+ roles · 5,000+ companies in our database",
  },
  {
    number: "02",
    title: "Run a timed mock interview",
    description:
      "Answer questions as if it's the real thing. Our AI simulates the exact format and follow-up style of modern video and chatbot screeners.",
    detail: "Video, audio, or text response modes",
  },
  {
    number: "03",
    title: "Get your performance report",
    description:
      "Receive an instant breakdown of every answer — what scored well, what didn't, and exactly how to improve each response.",
    detail: "STAR score · tone · keyword alignment · pacing",
  },
  {
    number: "04",
    title: "Repeat until ready",
    description:
      "New question variants every session. Track your improvement week over week and know exactly when you're ready to apply.",
    detail: "Unlimited practice on Pro plan",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider mb-3">
              How it works
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
              From zero prep
              <br />
              to offer-ready
              <br />
              in four steps
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              InterviewIQ isn&apos;t flashcards. It&apos;s a full simulation
              environment that puts you under the same conditions as the real
              screening — so there are no surprises.
            </p>
          </div>

          <div className="space-y-8">
            {steps.map((step, i) => (
              <div key={step.number} className="flex gap-5">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1 text-base">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-1.5">
                    {step.description}
                  </p>
                  <span className="text-xs text-indigo-500 font-medium">
                    {step.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
