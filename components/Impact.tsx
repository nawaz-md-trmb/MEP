const stats = [
  { value: "Faster", label: "Estimates completed per estimator" },
  { value: "Fewer", label: "Errors from manual pricing and takeoff" },
  { value: "More", label: "Bids submitted per month" },
];

const outcomes = [
  "Assembly-based workflows mean estimators spend less time on data entry and more time on winning strategy.",
  "Centralised, up-to-date pricing eliminates the risk of building bids on outdated material or labour rates.",
  "Web-based access means the whole team works from the same platform — no file versions, no handoffs.",
  "Faster estimation cycles let contractors respond to more opportunities without growing the estimating team.",
];

export default function Impact() {
  return (
    <section id="impact" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8 mb-16 pb-6 border-b border-zinc-200">
          <span className="text-xs font-semibold tracking-widest text-orange-500 uppercase shrink-0">
            Why It Matters
          </span>
          <h2 className="text-2xl font-bold text-zinc-900">
            Built to help contractors win more work, profitably
          </h2>
        </div>

        {/* Oversized editorial stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200 border border-zinc-200 rounded-2xl overflow-hidden mb-16">
          {stats.map((s) => (
            <div key={s.value} className="px-10 py-10">
              <p className="text-5xl font-bold text-orange-500 mb-3">
                {s.value}
              </p>
              <p className="text-zinc-500 text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Outcomes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y divide-zinc-100">
          {outcomes.map((o) => (
            <div key={o} className="flex gap-5 items-start py-6">
              <span className="text-orange-400 font-bold text-xl leading-none mt-0.5 shrink-0">
                —
              </span>
              <p className="text-zinc-600 text-sm leading-relaxed">{o}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
