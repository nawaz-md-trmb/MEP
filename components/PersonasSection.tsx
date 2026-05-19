const personas = [
  {
    role: "MEP Estimator",
    tag: "Primary User",
    description:
      "Specialist estimator responsible for building detailed bids for mechanical, electrical, or plumbing scopes of work.",
    goal: "Produce accurate, competitive estimates quickly — without spending hours on manual takeoff and pricing lookups.",
    frustration:
      "Repetitive data entry, outdated pricing files, and no way to reuse previous work across similar projects.",
  },
  {
    role: "Project Manager",
    tag: "Reviewer",
    description:
      "Oversees project delivery and is involved in reviewing estimates before they are submitted or handed to operations.",
    goal: "Quickly understand estimate scope and cost breakdown to approve bids with confidence.",
    frustration:
      "Estimates arrive as raw spreadsheets with no clear structure, making review time-consuming and error-prone.",
  },
  {
    role: "Business Owner / Principal",
    tag: "Decision Maker",
    description:
      "Runs the contracting business and is accountable for the company winning enough profitable work to sustain growth.",
    goal: "Submit more bids, win more jobs, and know that estimates reflect true costs — not guesses.",
    frustration:
      "Slow estimation cycles mean missing bid deadlines, and inaccurate bids lead to unprofitable jobs.",
  },
];

export default function PersonasSection() {
  return (
    <section id="personas" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8 mb-16 pb-6 border-b border-zinc-200">
          <span className="text-xs font-semibold tracking-widest text-orange-500 uppercase shrink-0">
            Who Uses It
          </span>
          <h2 className="text-2xl font-bold text-zinc-900">
            Three roles. One confident bid.
          </h2>
        </div>

        <div className="divide-y divide-zinc-100">
          {personas.map((p, i) => (
            <div
              key={p.role}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10"
            >
              <div>
                <span className="text-xs font-mono text-zinc-400 block mb-2">
                  0{i + 1}
                </span>
                <h3 className="text-xl font-bold text-zinc-900 mb-2">
                  {p.role}
                </h3>
                <span className="inline-block text-xs bg-orange-50 text-orange-600 px-2.5 py-1 rounded-md font-medium mb-3">
                  {p.tag}
                </span>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {p.description}
                </p>
              </div>
              <div className="border-l border-zinc-100 pl-8">
                <p className="text-xs font-semibold text-zinc-900 uppercase tracking-wide mb-3">
                  Goal
                </p>
                <p className="text-zinc-600 text-sm leading-relaxed">{p.goal}</p>
              </div>
              <div className="border-l border-zinc-100 pl-8">
                <p className="text-xs font-semibold text-zinc-900 uppercase tracking-wide mb-3">
                  Without this tool
                </p>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  {p.frustration}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
