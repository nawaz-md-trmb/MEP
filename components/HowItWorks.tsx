const estimatingSteps = [
  {
    step: "1",
    title: "Create a project",
    detail: "Start a new estimate from scratch or from a saved template",
  },
  {
    step: "2",
    title: "Define scope",
    detail: "Add the MEP disciplines and systems in scope for the project",
  },
  {
    step: "3",
    title: "Run takeoff",
    detail: "Measure quantities directly from digital drawings in the platform",
  },
  {
    step: "4",
    title: "Apply assemblies",
    detail: "Attach material and labour assemblies to each scope item",
  },
  {
    step: "5",
    title: "Review pricing",
    detail: "Adjust quantities, apply markups, and validate against live rates",
  },
];

const outputSteps = [
  {
    step: "6",
    title: "Generate bid summary",
    detail: "Produce a formatted cost breakdown ready for internal review",
  },
  {
    step: "7",
    title: "Get approval",
    detail: "Project manager or principal reviews and signs off on the estimate",
  },
  {
    step: "8",
    title: "Submit to client",
    detail: "Export and deliver the bid — on time, with confidence",
  },
];

function StepList({
  steps,
  accent,
}: {
  steps: typeof estimatingSteps;
  accent: boolean;
}) {
  return (
    <div className="flex flex-col gap-0">
      {steps.map((s, i) => (
        <div key={s.step} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 ${
                accent
                  ? "bg-orange-500 text-white"
                  : "bg-zinc-700 text-zinc-300"
              }`}
            >
              {s.step}
            </div>
            {i < steps.length - 1 && (
              <div className="w-px flex-1 bg-zinc-800 my-1" />
            )}
          </div>
          <div className="pb-7">
            <p className="font-medium text-white text-sm">{s.title}</p>
            <p className="text-zinc-400 text-sm mt-0.5 leading-relaxed">
              {s.detail}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-zinc-950 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold tracking-widest text-orange-400 uppercase">
            The Flow
          </span>
          <h2 className="text-4xl font-bold text-white mt-4">
            From blank page to submitted bid
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-8">
              Building the estimate
            </p>
            <StepList steps={estimatingSteps} accent={true} />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-8">
              Delivering the bid
            </p>
            <StepList steps={outputSteps} accent={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
