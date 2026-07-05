import Image from "next/image";

const projectStats = [
  { value: "08", label: "builds" },
  { value: "03", label: "systems" },
  { value: "2026", label: "active" },
];

const projectHighlights = ["Websites", "Systems", "Interfaces"];

export default function ProjectsHero() {
  return (
    <section
      className="relative overflow-hidden bg-[#fcf9f8] px-4 pb-14 pt-6 sm:px-6 lg:px-[30px] lg:pb-20 lg:pt-10"
      aria-labelledby="projects-hero-title"
    >
      {/* Ambient blobs — consistent with site hero */}
      <div
        className="pointer-events-none absolute -top-16 right-0 h-[360px] w-[360px] rounded-full bg-[color:var(--accent-orange)]/8 blur-[80px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-10 h-[260px] w-[260px] rounded-full bg-[color:var(--accent-blue)]/7 blur-[60px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-1/4 h-[200px] w-[200px] rounded-full bg-[color:var(--accent-green)]/5 blur-[50px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px]">
        {/* ── Top eyebrow + divider + inline stats ── */}
        <div className="flex items-center gap-4">
          <p className="inline-flex shrink-0 items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.38em] text-[color:var(--accent-orange)]">
            <span
              className="h-px w-5 bg-[color:var(--accent-orange)]/50"
              aria-hidden="true"
            />
            Selected work
          </p>

          {/* Divider line */}
          <div
            className="h-px flex-1 bg-black/8"
            aria-hidden="true"
          />

          {/* Stats — desktop only */}
          <div className="hidden shrink-0 items-center gap-6 sm:flex" aria-label="Project statistics">
            {projectStats.map((stat) => (
              <span key={stat.label} className="text-[11px] leading-none text-[#8b9098]">
                <span className="mr-1 font-black text-[color:var(--foreground)]">
                  {stat.value}
                </span>
                {stat.label}
              </span>
            ))}
          </div>
        </div>

        {/* ── Giant headline ── */}
        <h1
          id="projects-hero-title"
          className="mt-3 text-[clamp(4.6rem,13.5vw,11rem)] font-black leading-[0.84] tracking-[-0.075em] text-[color:var(--foreground)]"
        >
          Projects.
        </h1>

        {/* ── Bottom row: description + chips ── */}
        <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-[44ch] text-[clamp(0.95rem,1.25vw,1.08rem)] leading-[1.6] text-[#61666c]">
            A curated archive of websites, internal systems, and interface
            work — arranged to feel like a deliberate portfolio rather than
            a generic gallery.
          </p>

          {/* Category chips — ornamental, mirrors the filter below */}
          <div className="flex shrink-0 flex-wrap items-center gap-2" aria-hidden="true">
            {projectHighlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-full border border-[color:var(--accent-orange)]/22 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold text-[#3e4349] shadow-[0_2px_8px_rgba(17,22,29,0.05)] backdrop-blur-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ── Mobile stats strip ── */}
        <div
          className="mt-6 flex items-center gap-5 sm:hidden"
          aria-label="Project statistics"
        >
          {projectStats.map((stat, i) => (
            <span key={stat.label} className="flex items-center gap-5">
              <span className="text-[11px] leading-none text-[#8b9098]">
                <span className="mr-1 font-black text-[color:var(--foreground)]">
                  {stat.value}
                </span>
                {stat.label}
              </span>
              {i < projectStats.length - 1 && (
                <span className="h-3 w-px bg-black/15" aria-hidden="true" />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
