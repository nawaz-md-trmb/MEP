const estimatingSteps = [
  {
    step: "1",
    title: "Create a project",
    detail: "Start a new estimate from scratch or from a saved template",
    phase: "estimating",
  },
  {
    step: "2",
    title: "Define scope",
    detail: "Add the MEP disciplines and systems in scope for the project",
    phase: "estimating",
  },
  {
    step: "3",
    title: "Run takeoff",
    detail: "Measure quantities directly from digital drawings in the platform",
    phase: "estimating",
  },
  {
    step: "4",
    title: "Apply assemblies",
    detail: "Attach material and labour assemblies to each scope item",
    phase: "estimating",
  },
  {
    step: "5",
    title: "Review pricing",
    detail: "Adjust quantities, apply markups, and validate against live rates",
    phase: "estimating",
  },
];

const outputSteps = [
  {
    step: "6",
    title: "Generate bid summary",
    detail: "Produce a formatted cost breakdown ready for internal review",
    phase: "output",
  },
  {
    step: "7",
    title: "Get approval",
    detail:
      "Project manager or principal reviews and signs off on the estimate",
    phase: "output",
  },
  {
    step: "8",
    title: "Submit to client",
    detail: "Export and deliver the bid — on time, with confidence",
    phase: "output",
  },
];

const allSteps = [...estimatingSteps, ...outputSteps];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-zinc-950 py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8 mb-16 pb-6 border-b border-zinc-800">
          <span className="text-xs font-semibold tracking-widest text-orange-400 uppercase shrink-0">
            The Flow
          </span>
          <h2 className="text-2xl font-bold text-white">
            From blank page to submitted bid
          </h2>
        </div>

        {/* Horizontal step timeline */}
        <div className="overflow-x-auto pb-4">
          <div className="flex items-start gap-0 min-w-max">
            {allSteps.map((s, i) => {
              const isEstimating = s.phase === "estimating";
              const isLast = i === allSteps.length - 1;
              return (
                <div key={s.step} className="flex items-start">
                  <div className="flex flex-col items-start" style={{ width: 148 }}>
                    <div
                      className={`w-9 h-9 rounded-full text-xs font-bold flex items-center justify-center mb-5 ${
                        isEstimating
                          ? "bg-orange-500 text-white"
                          : "bg-zinc-700 text-zinc-300"
                      }`}
                    >
                      {s.step}
                    </div>
                    <p className="text-white font-medium text-sm mb-1.5 leading-snug pr-4">
                      {s.title}
                    </p>
                    <p className="text-zinc-500 text-xs leading-relaxed pr-4">
                      {s.detail}
                    </p>
                  </div>
                  {!isLast && (
                    <div className="mt-4 text-zinc-700 text-lg mx-1 shrink-0">
                      →
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-6 mt-10 pt-6 border-t border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span className="text-xs text-zinc-500">
              Building the estimate (steps 1–5)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-zinc-700" />
            <span className="text-xs text-zinc-500">
              Delivering the bid (steps 6–8)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
