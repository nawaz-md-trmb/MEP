export default function Hero() {
  return (
    <section className="relative min-h-screen bg-zinc-950 flex items-center overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(249,115,22,0.08),transparent)]" />

      <div className="relative max-w-6xl mx-auto px-6 py-32 w-full">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-semibold tracking-widest text-orange-400 uppercase mb-6">
            Trimble Construction — MEP
          </span>
          <p className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            Stop guesstimating.
            <br />
            <span className="text-orange-400">Start estimating.</span>
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            Estimation MEP
          </h1>
          <p className="text-xl text-zinc-300 mb-4 max-w-xl">
            Helps MEP contractors complete estimates faster and with more
            confidence — straight from a web browser.
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-xl mb-12">
            A web-based estimation platform that gives mechanical, electrical,
            and plumbing contractors assembly-driven takeoff tools, live pricing
            databases, and collaborative workflows — all without installing a
            single piece of software.
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              "Browser-Based",
              "Assembly-Driven",
              "Built for MEP Contractors",
            ].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-zinc-800 text-zinc-300 text-sm rounded-full border border-zinc-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <svg
          className="w-4 h-4 animate-bounce"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 3v10M3 9l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
