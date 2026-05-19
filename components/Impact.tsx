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
    <section id="impact" className="bg-orange-500 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold tracking-widest text-orange-200 uppercase">
            Why It Matters
          </span>
          <h2 className="text-4xl font-bold text-white mt-4">
            Built to help contractors
            <br />
            win more work, profitably
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((s) => (
            <div key={s.value} className="border-t-2 border-orange-300 pt-6">
              <p className="text-3xl font-bold text-white mb-2">{s.value}</p>
              <p className="text-orange-100 text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {outcomes.map((o) => (
            <div key={o} className="flex gap-4 items-start">
              <div className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-300 shrink-0" />
              <p className="text-orange-100 text-sm leading-relaxed">{o}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
