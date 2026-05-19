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

type CardSize = "large" | "normal";

function FeatureCard({
  feature,
  size = "normal",
}: {
  feature: (typeof features)[0];
  size?: CardSize;
}) {
  return (
    <div className="bg-white rounded-2xl p-8 border border-zinc-200 flex flex-col gap-4 h-full">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-zinc-400">{feature.index}</span>
        <span className="text-xs text-orange-600 font-medium bg-orange-50 px-2.5 py-1 rounded-md">
          {feature.who}
        </span>
      </div>
      <h3
        className={`font-bold text-zinc-900 ${
          size === "large" ? "text-2xl" : "text-lg"
        }`}
      >
        {feature.name}
      </h3>
      <p className="text-zinc-600 text-sm leading-relaxed">{feature.description}</p>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8 mb-16 pb-6 border-b border-zinc-200">
          <span className="text-xs font-semibold tracking-widest text-orange-500 uppercase shrink-0">
            What It Does
          </span>
          <h2 className="text-2xl font-bold text-zinc-900">
            Built for the full estimation workflow
          </h2>
        </div>

        {/* Bento grid: 2+1 / 1+2 / 1+2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <FeatureCard feature={features[0]} size="large" />
          </div>
          <div>
            <FeatureCard feature={features[1]} />
          </div>
          <div>
            <FeatureCard feature={features[2]} />
          </div>
          <div className="md:col-span-2">
            <FeatureCard feature={features[3]} size="large" />
          </div>
          <div>
            <FeatureCard feature={features[4]} />
          </div>
          <div className="md:col-span-2">
            <FeatureCard feature={features[5]} size="large" />
          </div>
        </div>
      </div>
    </section>
  );
}
