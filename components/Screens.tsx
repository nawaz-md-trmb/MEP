import Image from "next/image";

const screens = [
  {
    src: "/screens/screen-1.png",
    label: "Projects",
    description:
      "The Projects home screen — lists all active projects with start/end dates, last modified details, and project ownership. Estimators create new projects or estimates directly from here.",
  },
  {
    src: "/screens/screen-2.png",
    label: "Estimates List",
    description:
      "Inside a project (Kantoor Bodegraven), all estimates are listed with their status, creator, submission date, and when last opened. Draft estimates can be edited or duplicated.",
  },
  {
    src: "/screens/screen-3.png",
    label: "Project Dashboard",
    description:
      "The project setup hub — four core tools at a glance: Drawings (import PDFs), Work Breakdowns (phases and milestones), Designations (specialty items), and Takeoff (measure and quantify).",
  },
  {
    src: "/screens/screen-4.png",
    label: "Takeoff — Estimate Items",
    description:
      "The Takeoff screen with 1,120 line items, filterable by system, phase, area, and drawing. Assemblies, favourites, and the material library are accessible via tabs at the top.",
  },
];

export default function ScreensSection() {
  return (
    <section id="screens" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8 mb-16 pb-6 border-b border-zinc-200">
          <span className="text-xs font-semibold tracking-widest text-orange-500 uppercase shrink-0">
            Product Screens
          </span>
          <h2 className="text-2xl font-bold text-zinc-900">
            Inside the platform
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {screens.map((screen) => (
            <div
              key={screen.src}
              className="border border-zinc-200 rounded-2xl overflow-hidden bg-white"
            >
              <div className="relative w-full" style={{ aspectRatio: "16/10" }}>
                <Image
                  src={screen.src}
                  alt={screen.label}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="px-6 py-5 border-t border-zinc-100">
                <p className="text-sm font-semibold text-zinc-900 mb-1">
                  {screen.label}
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {screen.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
