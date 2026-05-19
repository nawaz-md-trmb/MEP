const screens = [
  {
    src: "/screens/screen-1.png",
    label: "Screenshot 1",
    description: "Add your screenshot and update this label.",
  },
  {
    src: "/screens/screen-2.png",
    label: "Screenshot 2",
    description: "Add your screenshot and update this label.",
  },
  {
    src: "/screens/screen-3.png",
    label: "Screenshot 3",
    description: "Add your screenshot and update this label.",
  },
  {
    src: "/screens/screen-4.png",
    label: "Screenshot 4",
    description: "Add your screenshot and update this label.",
  },
];

function PlaceholderFrame({ label }: { label: string }) {
  return (
    <div className="border border-zinc-200 rounded-xl overflow-hidden">
      <div className="h-72 bg-zinc-50 flex flex-col items-center justify-center gap-3 border-b border-zinc-100">
        <svg
          className="w-8 h-8 text-zinc-300"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="3"
            width="18"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M3 17l4-4 3 3 4-5 4 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 21h8M12 17v4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <p className="text-xs text-zinc-400">Screenshot coming soon</p>
      </div>
      <div className="px-6 py-5">
        <p className="text-sm font-semibold text-zinc-900">{label}</p>
      </div>
    </div>
  );
}

export default function ScreensSection() {
  return (
    <section id="screens" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold tracking-widest text-orange-500 uppercase">
            Product Screens
          </span>
          <h2 className="text-4xl font-bold text-zinc-900 mt-4">
            Inside the platform
          </h2>
          <p className="text-zinc-500 text-sm mt-4 max-w-lg">
            A walkthrough of the core screens estimators and project managers
            use to build, review, and submit bids.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {screens.map((screen) => (
            <PlaceholderFrame key={screen.src} label={screen.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
