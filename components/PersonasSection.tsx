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
        <div className="mb-16">
          <span className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
            Who Uses It
          </span>
          <h2 className="text-4xl font-bold text-zinc-900 mt-4">
            Three roles. One confident bid.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {personas.map((p) => (
            <div
              key={p.role}
              className="border border-zinc-200 rounded-xl p-8 flex flex-col gap-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-zinc-900">
                  {p.role}
                </h3>
                <span className="text-xs bg-zinc-100 text-zinc-600 px-2.5 py-1 rounded-md shrink-0">
                  {p.tag}
                </span>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed -mt-2">
                {p.description}
              </p>
              <div className="border-t border-zinc-100 pt-6 flex flex-col gap-4">
                <div>
                  <p className="text-xs font-semibold text-zinc-900 uppercase tracking-wide mb-1.5">
                    Goal
                  </p>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {p.goal}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-900 uppercase tracking-wide mb-1.5">
                    Without this tool
                  </p>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {p.frustration}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
