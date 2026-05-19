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
    <section id="problem" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8 mb-16 pb-6 border-b border-zinc-200">
          <span className="text-xs font-semibold tracking-widest text-orange-500 uppercase shrink-0">
            The Challenge
          </span>
          <h2 className="text-2xl font-bold text-zinc-900">
            Estimation is broken for MEP contractors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-14">
          {problems.map((p) => (
            <div key={p.number} className="flex gap-6 items-start">
              <span className="text-7xl font-bold text-zinc-100 leading-none shrink-0 select-none -mt-2">
                {p.number}
              </span>
              <div>
                <h3 className="font-semibold text-zinc-900 mb-2 text-base">
                  {p.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
