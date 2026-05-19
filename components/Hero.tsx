export default function Hero() {
  return (
    <section className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-center px-6 py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_70%,rgba(249,115,22,0.06),transparent)]" />

      <div className="relative max-w-4xl w-full">
        <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-10 block">
          Trimble Construction — MEP
        </span>

        <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight leading-none mb-2">
          Stop guesstimating.
        </h1>
        <h2 className="text-6xl md:text-8xl font-bold text-orange-400 tracking-tight leading-none mb-14">
          Start estimating.
        </h2>

        <div className="w-12 h-px bg-zinc-700 mx-auto mb-10" />

        <p className="text-lg font-semibold text-zinc-200 mb-3">
          Trimble Estimation MEP
        </p>
        <p className="text-zinc-500 text-sm max-w-xl mx-auto mb-12 leading-relaxed">
          A web-based estimation platform for mechanical, electrical, and
          plumbing contractors — assembly-driven takeoff, live pricing, and team
          collaboration. No installation required.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          {["Browser-Based", "Assembly-Driven", "Built for MEP Contractors"].map(
            (tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-zinc-800 text-zinc-300 text-sm rounded-full border border-zinc-700"
              >
                {tag}
              </span>
            )
          )}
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
