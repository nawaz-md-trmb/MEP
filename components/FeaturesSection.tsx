const features = [
  {
    index: "01",
    name: "Assembly-Based Estimating",
    who: "Estimators",
    description:
      "Build estimates from pre-defined assemblies of materials and labour. Reuse assemblies across projects to ensure consistency and dramatically reduce repetitive data entry.",
  },
  {
    index: "02",
    name: "Live Pricing Database",
    who: "Estimators & PMs",
    description:
      "Access up-to-date material and labour rates without manual lookups. Rates are maintained centrally so every estimate uses the same current pricing — no more outdated spreadsheet tabs.",
  },
  {
    index: "03",
    name: "Web-Based Access",
    who: "All Users",
    description:
      "No installation required. Estimation MEP runs entirely in the browser — enabling team collaboration, remote access, and consistent tooling across the whole estimating team.",
  },
  {
    index: "04",
    name: "Takeoff Tools",
    who: "Estimators",
    description:
      "Measure and count directly from digital drawings inside the platform. Takeoff quantities feed straight into the estimate — eliminating the manual transfer step that introduces errors.",
  },
  {
    index: "05",
    name: "Bid Summary & Reporting",
    who: "PMs & Principals",
    description:
      "Generate professional bid summaries and cost breakdowns at the click of a button. Export reports ready for client submission or internal review without reformatting spreadsheets.",
  },
  {
    index: "06",
    name: "Project Templates",
    who: "Estimators",
    description:
      "Start new estimates from templates built on past projects. Carry forward assemblies, scope structures, and baseline rates — and spend time on what's unique to each job.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-zinc-50 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
            What It Does
          </span>
          <h2 className="text-4xl font-bold text-zinc-900 mt-4">
            Built for the full estimation workflow
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.index}
              className="bg-white rounded-xl p-8 border border-zinc-200 flex flex-col gap-4"
            >
              <span className="text-xs font-mono text-zinc-400">{f.index}</span>
              <div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                  {f.name}
                </h3>
                <span className="inline-block text-xs text-orange-600 font-medium bg-orange-50 px-2.5 py-1 rounded-md">
                  {f.who}
                </span>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
