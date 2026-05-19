const problems = [
  {
    number: "01",
    title: "Spreadsheets are slow and inconsistent",
    description:
      "Building estimates in Excel means starting from scratch every time. There are no shared assemblies, no standardised rates, and every estimator does it differently.",
  },
  {
    number: "02",
    title: "Manual takeoff leads to costly errors",
    description:
      "Counting quantities by hand from PDF drawings is time-consuming and error-prone. A missed item or miscalculation can turn a profitable job into a loss.",
  },
  {
    number: "03",
    title: "No single source of truth for pricing",
    description:
      "Material and labour rates are stored in personal files, emails, or memory. Outdated pricing gets used without anyone knowing — until the project is underway.",
  },
  {
    number: "04",
    title: "Estimators can't collaborate remotely",
    description:
      "Desktop-bound tools mean only one person can work on an estimate at a time. Handing files back and forth creates version conflicts and delays bid submission.",
  },
];

export default function ProblemSection() {
  return (
    <section id="problem" className="bg-zinc-900 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold tracking-widest text-orange-400 uppercase">
            The Challenge
          </span>
          <h2 className="text-4xl font-bold text-white mt-4 leading-tight">
            Estimation is broken
            <br />
            for MEP contractors
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-700">
          {problems.map((p) => (
            <div
              key={p.number}
              className="bg-zinc-900 p-10 hover:bg-zinc-800 transition-colors"
            >
              <span className="text-xs font-mono text-zinc-600 mb-5 block">
                {p.number}
              </span>
              <h3 className="text-lg font-semibold text-white mb-3">
                {p.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
